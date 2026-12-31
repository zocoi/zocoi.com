// Shared renderer for the 1200x630 social cards.
// It writes a temporary, self-contained page, renders it in headless Chrome at
// 2x, then downsizes it. Needs Google Chrome and ImageMagick (`magick`).
// Set CHROME or MAGICK to use other binaries.
import { execFileSync } from "node:child_process";
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

const chrome =
  process.env.CHROME ??
  "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";
const magick = process.env.MAGICK ?? "magick";
const root = fileURLToPath(new URL("..", import.meta.url));

// Returns a repo file as a data URL, so the card page needs no local server.
export function dataUrl(path, mime) {
  const bytes = readFileSync(join(root, path));
  return `data:${mime};base64,${bytes.toString("base64")}`;
}

// Reads the Sports Camera AI version from _config.yml.
export function sportscamaiVersion() {
  const config = readFileSync(join(root, "_config.yml"), "utf8");
  const block = config.match(/^sportscamai:\s*\n((?:[ \t]+.*\n?)*)/m);
  const version = block?.[1].match(/^[ \t]+version:\s*["']?([^"'\s]+)["']?\s*$/m);
  if (!version) {
    throw new Error("No sportscamai.version in _config.yml");
  }
  return version[1];
}

// Renders the card HTML and writes a PNG at `out`, relative to the repo root.
export function renderCard({ html, out, width = 1200, height = 630 }) {
  const run = (cmd, args) =>
    execFileSync(cmd, args, {
      stdio: ["ignore", "ignore", "pipe"],
      timeout: 60_000,
    });

  let failed = false;
  const dir = mkdtempSync(join(tmpdir(), "og-card-"));
  try {
    const page = join(dir, "card.html");
    const shot = join(dir, "card-2x.png");
    writeFileSync(page, html);

    run(chrome, [
      "--headless",
      "--disable-gpu",
      "--no-first-run",
      "--no-default-browser-check",
      `--user-data-dir=${join(dir, "profile")}`,
      "--force-device-scale-factor=2",
      `--window-size=${width},${height}`,
      `--screenshot=${shot}`,
      `file://${page}`,
    ]);

    run(magick, [
      shot,
      "-resize",
      `${width}x${height}`,
      "-strip",
      "-define",
      "png:compression-level=9",
      join(root, out),
    ]);
  } catch (error) {
    failed = true;
    console.error("Could not build the card.");
    console.error(error.stderr?.toString().trim() || error.message);
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }

  if (failed) process.exit(1);
  console.log(`wrote ${out} (${width}x${height})`);
}
