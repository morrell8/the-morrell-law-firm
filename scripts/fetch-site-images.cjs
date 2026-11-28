// Downloads the site's images into public/ and checks each file against
// scripts/site-images.json (SHA-256). Run once before building:
//   node scripts/fetch-site-images.cjs
// Set SITE_IMAGES_BASE_URL to download from a different copy of the site.
const { createHash } = require("node:crypto");
const { mkdir, readFile, writeFile } = require("node:fs/promises");
const path = require("node:path");

const root = path.resolve(__dirname, "..");

async function main() {
  const manifest = JSON.parse(
    await readFile(path.join(root, "scripts", "site-images.json"), "utf8")
  );
  const baseUrl = (process.env.SITE_IMAGES_BASE_URL || manifest.source).replace(/\/$/, "");

  const sha256 = (bytes) => createHash("sha256").update(bytes).digest("hex");

  let downloaded = 0;
  let present = 0;
  const failed = [];

  for (const file of manifest.files) {
    const target = path.join(root, "public", file.path);
    try {
      if (sha256(await readFile(target)) === file.sha256) {
        present++;
        continue;
      }
    } catch {
      // Not downloaded yet.
    }

    try {
      const url = baseUrl + file.path.split("/").map(encodeURIComponent).join("/");
      const response = await fetch(url);
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      const bytes = Buffer.from(await response.arrayBuffer());
      if (sha256(bytes) !== file.sha256) throw new Error("checksum mismatch");
      await mkdir(path.dirname(target), { recursive: true });
      await writeFile(target, bytes);
      downloaded++;
    } catch (error) {
      failed.push(`${file.path}: ${error.message}`);
    }
  }

  console.log(
    `${manifest.files.length} images: ${downloaded} downloaded, ${present} already present, ${failed.length} failed.`
  );
  if (failed.length) {
    console.error(failed.join("\n"));
    process.exit(1);
  }
}

main();
