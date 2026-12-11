// Builds the 1200x630 social card at public/images/og.png.
// It writes a temporary, self-contained page, renders it in headless Chrome at
// 2x, then downsizes it. Needs Google Chrome and ImageMagick (`magick`).
// Set CHROME or MAGICK to use other binaries.
import { execFileSync } from "node:child_process";
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

const chrome =
  process.env.CHROME ??
  "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";
const magick = process.env.MAGICK ?? "magick";

const b64 = (path, mime) =>
  `data:${mime};base64,${readFileSync(path).toString("base64")}`;

const font400 = b64("public/fonts/erode-400.woff2", "font/woff2");
const font500 = b64("public/fonts/erode-500.woff2", "font/woff2");
const report = b64("public/images/work/tj-report.webp", "image/webp");
const court = b64("public/images/work/court.webp", "image/webp");
const appIcon = b64("public/images/work/sportscam-icon-light.webp", "image/webp");

const html = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<title>zocoi social card</title>
<style>
  @font-face {
    font-family: "Erode";
    src: url(${font400}) format("woff2");
    font-weight: 400;
    font-style: normal;
  }
  @font-face {
    font-family: "Erode";
    src: url(${font500}) format("woff2");
    font-weight: 500;
    font-style: normal;
  }
  * { box-sizing: border-box; margin: 0; }
  html, body { width: 1200px; height: 630px; overflow: hidden; }
  body {
    display: grid;
    grid-template-columns: 700px 500px;
    background: #f4f1ea;
    color: #111513;
    font-family: "Erode", Georgia, serif;
    -webkit-font-smoothing: antialiased;
  }
  .left {
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    padding: 54px 62px 46px;
  }
  .mark {
    font-size: 30px;
    font-weight: 500;
    letter-spacing: 0.02em;
    line-height: 1;
  }
  h1 {
    font-size: 58px;
    font-weight: 500;
    line-height: 1.02;
    letter-spacing: -0.035em;
    max-width: 14ch;
  }
  .foot {
    display: flex;
    align-items: flex-end;
    justify-content: space-between;
    gap: 24px;
  }
  .who {
    max-width: 19ch;
    color: #3b443d;
    font-size: 19px;
    line-height: 1.35;
  }
  .products {
    display: grid;
    gap: 6px;
    color: #1e5b45;
    font-size: 18px;
    line-height: 1.3;
    text-align: right;
  }
  .right { display: grid; grid-template-rows: 315px 315px; }
  .panel { position: relative; overflow: hidden; }
  .panel--june { background: #e3efe7; }
  .panel--june img {
    position: absolute;
    top: 12px;
    right: -34px;
    width: 336px;
    height: auto;
    border-radius: 3px;
    box-shadow: 0 18px 40px rgb(17 21 19 / 0.14);
  }
  .panel--sport > img {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    object-fit: cover;
  }
  .panel--sport::after {
    content: "";
    position: absolute;
    inset: 0;
    background: linear-gradient(180deg, rgb(12 18 16 / 0.05) 40%, rgb(12 18 16 / 0.62) 100%);
  }
  .label {
    position: absolute;
    left: 30px;
    bottom: 24px;
    z-index: 2;
    display: flex;
    align-items: center;
    gap: 14px;
    font-size: 21px;
    font-weight: 500;
    letter-spacing: -0.01em;
  }
  .label img { width: 56px; flex: none; }
  .panel--sport .label { color: #eef3ee; }
</style>
</head>
<body>
  <section class="left">
    <div class="mark">zocoi</div>
    <h1>I build technology solution for a living.</h1>
    <div class="foot">
      <p class="who">Independent builder in San Francisco.</p>
      <div class="products"><span>Toward June</span><span>Sports Camera AI</span></div>
    </div>
  </section>
  <section class="right">
    <div class="panel panel--june">
      <img src="${report}" alt="">
      <div class="label">Toward June</div>
    </div>
    <div class="panel panel--sport">
      <img src="${court}" alt="">
      <div class="label"><img src="${appIcon}" alt="">Sports Camera AI</div>
    </div>
  </section>
</body>
</html>
`;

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
    "--window-size=1200,630",
    `--screenshot=${shot}`,
    `file://${page}`,
  ]);

  run(magick, [
    shot,
    "-resize",
    "1200x630",
    "-strip",
    "-define",
    "png:compression-level=9",
    "public/images/og.png",
  ]);
} catch (error) {
  failed = true;
  console.error("Could not build the card.");
  console.error(error.stderr?.toString().trim() || error.message);
} finally {
  rmSync(dir, { recursive: true, force: true });
}

if (failed) process.exit(1);
console.log("wrote public/images/og.png (1200x630)");
