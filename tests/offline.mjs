import { readFileSync, writeFileSync } from "node:fs";
const types = {
  webp: "image/webp",
  jpg: "image/jpeg",
  woff2: "font/woff2",
  svg: "image/svg+xml",
};
let html = readFileSync("dist/index.html", "utf8");
html = html.replace(
  /<link rel="stylesheet" href="([^"]+)"[^>]*>/g,
  (_, path) => "<style>" + readFileSync("dist" + path, "utf8") + "</style>",
);
html = html.replace(
  /(?<=[("' ,])\/(?:_astro\/[^") ,]+\.(?:webp|woff2|jpg)|favicon\.svg)/g,
  (path) =>
    "data:" +
    types[path.split(".").pop()] +
    ";base64," +
    readFileSync("dist" + path).toString("base64"),
);
if (!html.includes("data:font/woff2") || !html.includes("data:image/webp"))
  throw Error("Kontrollera statiska resurser");
writeFileSync("forhandsvisning.html", html);
