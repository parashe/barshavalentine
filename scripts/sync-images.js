#!/usr/bin/env node
/**
 * Copies images from /images to /public/images.
 * Converts .heic (e.g. barsha.heic) to .jpg using sips on macOS.
 * Run: node scripts/sync-images.js
 */

const fs = require("fs");
const path = require("path");
const { execSync } = require("child_process");

const projectRoot = path.join(__dirname, "..");
const srcDir = path.join(projectRoot, "images");
const destDir = path.join(projectRoot, "public", "images");

if (!fs.existsSync(srcDir)) {
  console.log("No images/ folder found. Create it and add barsha.heic (or barsha.jpg).");
  process.exit(0);
}

if (!fs.existsSync(destDir)) {
  fs.mkdirSync(destDir, { recursive: true });
}

const files = fs.readdirSync(srcDir);

function toJpg(filename) {
  const ext = path.extname(filename).toLowerCase();
  const base = path.basename(filename, ext);
  return base + ".jpg";
}

files.forEach((file) => {
  const src = path.join(srcDir, file);
  if (!fs.statSync(src).isFile()) return;

  const ext = path.extname(file).toLowerCase();
  const isHeic = ext === ".heic" || ext === ".heif";
  const destName = isHeic ? toJpg(file) : file;
  const dest = path.join(destDir, destName);

  if (isHeic) {
    try {
      execSync(`sips -s format jpeg "${src}" --out "${dest}"`, { stdio: "inherit" });
      console.log("Converted:", file, "->", destName);
    } catch (e) {
      console.warn("Could not convert (install sips or convert manually):", file);
      fs.copyFileSync(src, path.join(destDir, file));
    }
  } else if (/\.(jpe?g|png|webp|gif)$/i.test(file)) {
    fs.copyFileSync(src, dest);
    console.log("Copied:", file);
  }
});

console.log("Done. Barsha image should be at public/images/barsha.jpg if you had barsha.heic in images/.");
