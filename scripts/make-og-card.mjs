// Builds the 1200x630 social card at public/images/og.png.
import { dataUrl, renderCard } from "./card.mjs";

const archivo = dataUrl("public/fonts/archivo-var.woff2", "font/woff2");
const erode400 = dataUrl("public/fonts/erode-400.woff2", "font/woff2");
const erodeItalic = dataUrl("public/fonts/erode-400-italic.woff2", "font/woff2");
const report = dataUrl("public/images/work/tj-report.webp", "image/webp");
const court = dataUrl("public/images/work/court.webp", "image/webp");
const appIcon = dataUrl("public/images/work/sportscam-icon-light.webp", "image/webp");

const html = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<title>zocoi social card</title>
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
    grid-template-columns: 660px 540px;
    background: #0b100e;
    color: #f3efe5;
    font-family: "Erode", Georgia, serif;
    -webkit-font-smoothing: antialiased;
  }
  .left {
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    padding: 48px 54px 44px 58px;
  }
  .mark {
    font-family: "Archivo", Arial, sans-serif;
    font-size: 34px;
    font-weight: 800;
    font-stretch: 112%;
    letter-spacing: -0.055em;
    line-height: 1;
    color: #f08a2c;
  }
  h1 {
    font-family: "Archivo", Arial, sans-serif;
    font-size: 57px;
    font-weight: 750;
    font-stretch: 106%;
    line-height: 0.92;
    letter-spacing: -0.05em;
    color: #f3efe5;
  }
  h1 em {
    font-family: "Erode", Georgia, serif;
    font-style: italic;
    font-weight: 400;
    font-size: 0.95em;
    letter-spacing: -0.02em;
    color: #f08a2c;
  }
  .foot {
    display: flex;
    align-items: flex-end;
    justify-content: space-between;
    gap: 24px;
  }
  .who {
    max-width: 21ch;
    color: #aeb9b0;
    font-size: 19px;
    line-height: 1.4;
  }
  .products {
    display: grid;
    gap: 7px;
    font-family: "Archivo", Arial, sans-serif;
    font-size: 16px;
    font-weight: 650;
    line-height: 1.3;
    color: #f08a2c;
    text-align: right;
  }
  .right { display: grid; grid-template-rows: 315px 315px; }
  .panel { position: relative; overflow: hidden; }
  .panel--june { background: #dcefe3; color: #101512; }
  .panel--june img {
    position: absolute;
    right: 26px;
    top: 50%;
    width: 318px;
    height: auto;
    padding: 9px;
    background: #fbfaf6;
    transform: translateY(-50%);
  }
  .panel--sport { background: #0b100e; color: #f3efe5; }
  .panel--sport > img.court {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    object-fit: cover;
    object-position: 50% 58%;
  }
  .panel--sport::after {
    content: "";
    position: absolute;
    inset: 0;
    background: rgb(5 10 8 / 0.52);
  }
  .label {
    position: absolute;
    left: 30px;
    bottom: 26px;
    z-index: 2;
    display: flex;
    align-items: center;
    gap: 13px;
    font-family: "Archivo", Arial, sans-serif;
    font-size: 25px;
    font-weight: 750;
    font-stretch: 104%;
    letter-spacing: -0.035em;
    line-height: 1;
  }
  .label img { width: 46px; flex: none; }
  .panel--june .label { top: 26px; bottom: auto; }
  .panel--june .line {
    position: absolute;
    left: 30px;
    top: 64px;
    z-index: 2;
    max-width: 16ch;
    font-family: "Erode", Georgia, serif;
    font-style: italic;
    font-size: 17px;
    line-height: 1.3;
    color: #3b443d;
  }
</style>
</head>
<body>
  <section class="left">
    <div class="mark">zocoi</div>
    <h1>I build technology<br>solutions <em>for a living.</em></h1>
    <div class="foot">
      <p class="who">Independent builder in San Francisco.</p>
      <div class="products"><span>Toward June</span><span>Sports Camera AI</span></div>
    </div>
  </section>
  <section class="right">
    <div class="panel panel--june">
      <img src="${report}" alt="">
      <div class="label">Toward June</div>
      <p class="line">A report card that becomes a plan.</p>
    </div>
    <div class="panel panel--sport">
      <img class="court" src="${court}" alt="">
      <div class="label"><img src="${appIcon}" alt="">Sports Camera AI</div>
    </div>
  </section>
</body>
</html>
`;

renderCard({ html, out: "public/images/og.png" });
