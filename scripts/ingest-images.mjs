import fs from "node:fs/promises";
import path from "node:path";
import crypto from "node:crypto";
import sharp from "sharp";

const rootDir = process.cwd();
const sourceDir = path.join(rootDir, "203 Paku Drive Photos");
const outputDir = path.join(rootDir, "public", "assets", "images");
const manifestPath = path.join(rootDir, "src", "data", "images.generated.json");

const allowedExtensions = new Set([".jpg", ".jpeg", ".png", ".webp"]);
const widths = [640, 960, 1280, 1920];

function slugify(fileName) {
  return fileName
    .toLowerCase()
    .replace(/\.[^/.]+$/, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

function detectMime(buffer) {
  if (buffer.length < 12) return null;
  if (buffer[0] === 0xff && buffer[1] === 0xd8) return "image/jpeg";
  if (buffer[0] === 0x89 && buffer[1] === 0x50 && buffer[2] === 0x4e && buffer[3] === 0x47) {
    return "image/png";
  }
  if (
    buffer[0] === 0x52 &&
    buffer[1] === 0x49 &&
    buffer[2] === 0x46 &&
    buffer[3] === 0x46 &&
    buffer[8] === 0x57 &&
    buffer[9] === 0x45 &&
    buffer[10] === 0x42 &&
    buffer[11] === 0x50
  ) {
    return "image/webp";
  }
  return null;
}

function extFromMime(mime) {
  if (mime === "image/jpeg") return ".jpg";
  if (mime === "image/png") return ".png";
  if (mime === "image/webp") return ".webp";
  return ".img";
}

function inferCategory(relativePath, fileName) {
  const token = `${relativePath} ${fileName}`.toLowerCase();
  if (token.includes("drone markings")) return "location";
  if (token.includes("jpg-with-dim") || token.includes("jpg-without-dim") || token.includes("floor")) {
    return "floorplan";
  }
  if (fileName.toLowerCase().startsWith("dji_")) return "exterior";
  if (fileName.toLowerCase().startsWith("_dsc") || fileName.toLowerCase().startsWith("dsc")) {
    return "interior";
  }
  return "exterior";
}

function titleFromSlug(slug) {
  return slug
    .split("-")
    .filter(Boolean)
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
}

async function walk(dirPath) {
  const entries = await fs.readdir(dirPath, { withFileTypes: true });
  const files = await Promise.all(
    entries.map(async (entry) => {
      const fullPath = path.join(dirPath, entry.name);
      if (entry.isDirectory()) return walk(fullPath);
      return fullPath;
    }),
  );
  return files.flat();
}

async function clearOutputDir() {
  await fs.rm(outputDir, { recursive: true, force: true });
  await fs.mkdir(outputDir, { recursive: true });
}

async function main() {
  await clearOutputDir();
  const allFiles = await walk(sourceDir);
  const selected = [];
  const seenHashes = new Set();
  const usedSlugs = new Set();

  // Prefer clean floorplans (without dimensions) when both exist for same floor.
  const preferred = allFiles.filter((filePath) => {
    const relative = path.relative(sourceDir, filePath).toLowerCase();
    // Still include with-dim; UI can choose. Keep all floorplans.
    return true;
  });

  for (const filePath of preferred) {
    const relativePath = path.relative(sourceDir, filePath);
    const ext = path.extname(filePath).toLowerCase();
    const name = path.basename(filePath);
    const buffer = await fs.readFile(filePath);
    const mime = detectMime(buffer);

    if (!allowedExtensions.has(ext) && !mime) continue;

    const hash = crypto.createHash("sha1").update(buffer).digest("hex");
    if (seenHashes.has(hash)) continue;
    seenHashes.add(hash);

    const category = inferCategory(relativePath, name);
    const finalExt = allowedExtensions.has(ext) ? ext : extFromMime(mime);

    let slug = slugify(name || `image-${selected.length + 1}`);
    // Disambiguate same filenames across folders (e.g. with-dim vs without-dim).
    if (relativePath.toLowerCase().includes("jpg-with-dim")) {
      slug = `${slug}-with-dim`;
    } else if (relativePath.toLowerCase().includes("jpg-without-dim")) {
      slug = `${slug}-without-dim`;
    } else if (relativePath.toLowerCase().includes("drone markings")) {
      slug = `location-${slug}`;
    }

    if (usedSlugs.has(slug)) {
      slug = `${slug}-${selected.length + 1}`;
    }
    usedSlugs.add(slug);

    const originalTarget = path.join(outputDir, `${slug}${finalExt}`);
    await fs.writeFile(originalTarget, buffer);

    const webVariants = [];
    for (const width of widths) {
      const variantName = `${slug}-${width}.webp`;
      const variantPath = path.join(outputDir, variantName);
      await sharp(buffer)
        .resize({ width, withoutEnlargement: true })
        .webp({ quality: 80 })
        .toFile(variantPath);
      webVariants.push(`/assets/images/${variantName}`);
    }

    selected.push({
      src: `/assets/images/${slug}${finalExt}`,
      alt: titleFromSlug(slug),
      category,
      sourcePath: relativePath.replace(/\\/g, "/"),
      responsiveWebp: webVariants,
    });
  }

  // Stable order: location, exterior, interior, floorplan (without-dim before with-dim)
  const order = { location: 0, exterior: 1, interior: 2, floorplan: 3 };
  selected.sort((a, b) => {
    const catDiff = (order[a.category] ?? 9) - (order[b.category] ?? 9);
    if (catDiff !== 0) return catDiff;
    if (a.category === "floorplan") {
      const aWithout = a.src.includes("without-dim") ? 0 : 1;
      const bWithout = b.src.includes("without-dim") ? 0 : 1;
      if (aWithout !== bWithout) return aWithout - bWithout;
    }
    return a.alt.localeCompare(b.alt);
  });

  await fs.writeFile(manifestPath, JSON.stringify(selected, null, 2));
  console.log(`Ingested ${selected.length} images from "${path.basename(sourceDir)}".`);
  console.log(
    Object.entries(
      selected.reduce((acc, image) => {
        acc[image.category] = (acc[image.category] || 0) + 1;
        return acc;
      }, {}),
    )
      .map(([key, value]) => `${key}: ${value}`)
      .join(", "),
  );
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
