// Builds the 1200x630 share image for /sports-camera-ai/ at
// public/images/sports-camera-ai/og.png.
import { dataUrl, renderCard, sportscamaiVersion } from "./card.mjs";

const archivo = dataUrl("public/fonts/archivo-var.woff2", "font/woff2");
const erode400 = dataUrl("public/fonts/erode-400.woff2", "font/woff2");
const erodeItalic = dataUrl("public/fonts/erode-400-italic.woff2", "font/woff2");
const appIcon = dataUrl("public/images/work/sportscam-icon-light.webp", "image/webp");
const home = dataUrl("public/images/sports-camera-ai/home.webp", "image/webp");
const watch = dataUrl("public/images/sports-camera-ai/watch.webp", "image/webp");
const version = sportscamaiVersion();

const html = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<title>Sports Camera AI share image</title>
<style>
  @font-face {
    font-family: "Archivo";
    src: url(${archivo}) format("woff2");
    font-weight: 100 900;
    font-stretch: 62% 125%;
    font-style: normal;
  }
  @font-face {
    font-family: "Erode";
    src: url(${erode400}) format("woff2");
    font-weight: 400;
    font-style: normal;
  }
  @font-face {
    font-family: "Erode";
    src: url(${erodeItalic}) format("woff2");
    font-weight: 400;
    font-style: italic;
  }
  * { box-sizing: border-box; margin: 0; }
  html, body { width: 1200px; height: 630px; overflow: hidden; }
  body {
    display: grid;
    grid-template-columns: 640px 560px;
    background: #0b100e;
    color: #f3efe5;
    font-family: "Erode", Georgia, serif;
    -webkit-font-smoothing: antialiased;
  }
  .left {
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    padding: 48px 40px 44px 56px;
  }
  .meta { display: flex; align-items: center; gap: 14px; }
  .meta img { width: 58px; height: 58px; flex: none; }
  .name {
    font-family: "Archivo", Arial, sans-serif;
    font-size: 28px;
    font-weight: 700;
    letter-spacing: -0.02em;
    line-height: 1;
  }
  .version {
    margin-left: 4px;
    color: #f08a2c;
    font-family: "Archivo", Arial, sans-serif;
    font-size: 16px;
    font-weight: 650;
    line-height: 1;
  }
  h1 {
    font-family: "Archivo", Arial, sans-serif;
    font-size: 56px;
    font-weight: 750;
    font-stretch: 106%;
    line-height: 0.92;
    letter-spacing: -0.05em;
    color: #f3efe5;
  }
  h1 span,
  h1 em { display: block; }
  h1 em {
    margin-top: 0.08em;
    color: #f08a2c;
    font-family: "Erode", Georgia, serif;
    font-size: 0.95em;
    font-style: italic;
    font-weight: 400;
    letter-spacing: -0.02em;
    line-height: 0.95;
  }
  .foot {
    display: flex;
    align-items: flex-end;
    justify-content: space-between;
    gap: 24px;
  }
  .line {
    color: #aeb9b0;
    font-size: 21px;
    font-style: italic;
    line-height: 1.3;
  }
  .url {
    color: #f08a2c;
    font-family: "Archivo", Arial, sans-serif;
    font-size: 16px;
    font-weight: 650;
    line-height: 1.3;
    white-space: nowrap;
  }
  .right {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 20px;
    align-items: center;
    padding: 48px 36px;
    background: #f4f1ea;
  }
  .right figure {
    padding: 10px;
    background: #fbfaf6;
  }
  .right figure:first-child { translate: 0 -14px; }
  .right figure:last-child { translate: 0 14px; }
  .right img { display: block; width: 100%; height: auto; }
</style>
</head>
<body>
  <section class="left">
    <div class="meta">
      <img src="${appIcon}" alt="">
      <span class="name">Sports Camera AI</span>
      <span class="version">Version ${version}</span>
    </div>
    <h1><span>Record every angle.</span><em>Keep every score.</em></h1>
    <div class="foot">
      <p class="line">Two phones. One follow video.</p>
      <p class="url">zocoi.com/sports-camera-ai</p>
    </div>
  </section>
  <section class="right">
    <figure><img src="${home}" alt=""></figure>
    <figure><img src="${watch}" alt=""></figure>
  </section>
</body>
</html>
`;

renderCard({ html, out: "public/images/sports-camera-ai/og.png" });
