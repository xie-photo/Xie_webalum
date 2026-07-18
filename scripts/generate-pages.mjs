import { mkdir, writeFile } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { albums } from "../assets/js/albums.js";

const projectRoot = join(dirname(fileURLToPath(import.meta.url)), "..");

function escapeAttribute(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll('"', "&quot;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;");
}

function pageTemplate({ base, page, title, description, album = "", photo = "" }) {
  const bodyAttributes = [
    `data-page="${escapeAttribute(page)}"`,
    album ? `data-album="${escapeAttribute(album)}"` : "",
    photo ? `data-photo="${escapeAttribute(photo)}"` : ""
  ].filter(Boolean).join(" ");

  return `<!doctype html>
<html lang="zh-CN">
  <head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
    <meta name="theme-color" content="#090909">
    <meta name="color-scheme" content="dark">
    <meta name="description" content="${escapeAttribute(description)}">
    <meta property="og:type" content="website">
    <meta property="og:title" content="${escapeAttribute(title)}">
    <meta property="og:description" content="${escapeAttribute(description)}">
    <base href="${base}">
    <title>${escapeAttribute(title)}</title>
    <link rel="icon" href="assets/favicon.svg" type="image/svg+xml">
    <link rel="stylesheet" href="assets/css/site.css">
    <script type="module" src="assets/js/app.js"></script>
  </head>
  <body ${bodyAttributes}>
    <a class="skip-link" href="#content">跳到内容</a>
    <div id="app"></div>
    <noscript>这个相册需要 JavaScript 来生成页面内容。</noscript>
  </body>
</html>
`;
}

const pages = [
  {
    file: "index.html",
    base: "./",
    page: "home",
    title: "XIE — Photo Journal",
    description: "XIE 的个人摄影相册，记录日常、途中与光线经过的时刻。"
  },
  {
    file: "albums/index.html",
    base: "../",
    page: "albums",
    title: "Albums — XIE",
    description: "浏览 XIE 的摄影相册。"
  },
  {
    file: "about/index.html",
    base: "../",
    page: "about",
    title: "About — XIE",
    description: "关于摄影师 XIE 与联系方式。"
  }
];

for (const album of albums) {
  pages.push({
    file: `albums/${album.slug}/index.html`,
    base: "../../",
    page: "album",
    album: album.slug,
    title: `${album.title} — XIE`,
    description: album.description
  });

  for (const photo of album.photos) {
    pages.push({
      file: `albums/${album.slug}/${photo.id}/index.html`,
      base: "../../../",
      page: "photo",
      album: album.slug,
      photo: photo.id,
      title: `${photo.caption} · ${album.title} — XIE`,
      description: photo.alt
    });
  }
}

for (const page of pages) {
  const destination = join(projectRoot, page.file);
  await mkdir(dirname(destination), { recursive: true });
  await writeFile(destination, pageTemplate(page), "utf8");
}

console.log(`Generated ${pages.length} static pages.`);
