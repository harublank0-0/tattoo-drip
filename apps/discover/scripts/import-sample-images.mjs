/**
 * Adds images to the sample gallery (docs/discover/sample-gallery.md):
 *
 *   node scripts/import-sample-images.mjs <folder>
 *
 * Each file is named after its piece (`courtyard-grid.png`) or studio cover
 * (`cover-kalo-phool.png`). It writes the 320, 640 and 1280 px JPEG copies
 * the platform's photos have to public/sample-art, and records the size in
 * src/lib/sample-images.json, which turns the placeholder into the picture.
 */
import { mkdir, readdir, readFile, writeFile } from "node:fs/promises";
import { join, parse } from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const folder = process.argv[2];
if (!folder) {
	console.error("Usage: node scripts/import-sample-images.mjs <folder>");
	process.exit(1);
}
const out = fileURLToPath(new URL("../public/sample-art/", import.meta.url));
const manifest = new URL("../src/lib/sample-images.json", import.meta.url);
const data = new URL("../src/lib/sample-data.ts", import.meta.url);

const source = await readFile(data, "utf8");
// Pieces are indented deeper than artists and studios.
const pieces = [...source.matchAll(/^\t{4}slug: "([^"]+)"/gm)];
const studios = source.slice(source.indexOf("SAMPLE_STUDIOS"));
const covers = [...studios.matchAll(/^\t{2}slug: "([^"]+)"/gm)];
const known = new Set([
	...pieces.map((each) => each[1]),
	...covers.map((each) => `cover-${each[1]}`),
]);
const images = JSON.parse(await readFile(manifest, "utf8"));
await mkdir(out, { recursive: true });

for (const file of (await readdir(folder)).sort()) {
	const { name, ext } = parse(file);
	if (!/^\.(png|jpe?g|webp)$/i.test(ext)) continue;
	if (!known.has(name)) {
		console.warn(`Skipped ${file}: no sample piece or studio has that name.`);
		continue;
	}
	const image = sharp(join(folder, file)).rotate();
	const full = await image
		.clone()
		.resize({ width: 1280, withoutEnlargement: true })
		.jpeg({ quality: 82, mozjpeg: true })
		.toBuffer({ resolveWithObject: true });
	const { width, height } = full.info;
	await writeFile(join(out, `${name}-${width}.jpg`), full.data);
	for (const copy of [320, 640])
		if (copy < width)
			await image
				.clone()
				.resize({ width: copy })
				.jpeg({ quality: 82, mozjpeg: true })
				.toFile(join(out, `${name}-${copy}.jpg`));
	images[name] = { width, height };
	console.log(`${name}: ${width}x${height}`);
}
const sorted = Object.fromEntries(
	Object.entries(images).sort(([a], [b]) => a.localeCompare(b)),
);
await writeFile(manifest, `${JSON.stringify(sorted, null, "\t")}\n`);
