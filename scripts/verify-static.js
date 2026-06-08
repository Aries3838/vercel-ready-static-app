const fs = require("fs");
const path = require("path");

const root = path.resolve(__dirname, "..");
const publicDir = path.join(root, "public");
const indexPath = path.join(publicDir, "index.html");
const vercelConfigPath = path.join(root, "vercel.json");

function assert(condition, message) {
  if (!condition) {
    throw new Error(message);
  }
}

function readJson(filePath) {
  return JSON.parse(fs.readFileSync(filePath, "utf8"));
}

assert(fs.existsSync(publicDir), "Missing public output directory.");
assert(fs.statSync(publicDir).isDirectory(), "public must be a directory.");
assert(fs.existsSync(indexPath), "Missing public/index.html.");
assert(fs.statSync(indexPath).isFile(), "public/index.html must be a file.");
assert(fs.existsSync(vercelConfigPath), "Missing vercel.json.");

const html = fs.readFileSync(indexPath, "utf8");
assert(/<!doctype html>/i.test(html), "public/index.html must include a doctype.");
assert(/<meta\s+name="viewport"/i.test(html), "Missing responsive viewport meta tag.");

const vercelConfig = readJson(vercelConfigPath);
assert(
  vercelConfig.outputDirectory === "public",
  'vercel.json must set "outputDirectory" to "public".'
);
assert(
  typeof vercelConfig.buildCommand === "string" &&
    vercelConfig.buildCommand.length > 0,
  "vercel.json must define a buildCommand."
);

console.log("Static Vercel deployment checks passed.");
