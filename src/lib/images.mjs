// Photos live in public/images at up to 1600px, which is far more than a card or a phone
// needs. This lists the smaller WebP copies built for each one. They are generated at
// build time by src/pages/images/sized/[width]/[...path].webp.js; nothing extra to commit.
import { existsSync } from 'node:fs';
import { readdir } from 'node:fs/promises';
import { join } from 'node:path';
import sharp from 'sharp';

const PUBLIC_DIR = join(process.cwd(), 'public');

// Folders that get smaller copies, and the widths to make for each.
const WIDTHS = {
	'/images/books/': [200, 400],
	'/images/travel/': [480, 800, 1200],
};

const sizes = new Map();

/** Width and height of an image in public/, or null if it is not a local raster image. */
export async function imageSize(src) {
	if (!/^\/images\/.+\.(jpe?g|png)$/i.test(src)) return null;
	const file = join(PUBLIC_DIR, src);
	if (!existsSync(file)) return null;
	if (!sizes.has(src)) {
		const { width, height } = await sharp(file).metadata();
		sizes.set(src, { width, height });
	}
	return sizes.get(src);
}

async function widthsFor(src) {
	const folder = Object.keys(WIDTHS).find((prefix) => src.startsWith(prefix));
	const size = folder && (await imageSize(src));
	return size ? WIDTHS[folder].filter((width) => width < size.width) : [];
}

/** Attributes for an <img>: its dimensions, so the page does not jump, and a srcset. */
export async function imageAttributes(src, displaySizes) {
	const size = await imageSize(src);
	if (!size) return {};
	const widths = await widthsFor(src);
	if (widths.length === 0) return { ...size };
	const srcset = widths.map((width) => `/images/sized/${width}${src.replace(/^\/images/, '')}.webp ${width}w`);
	// The original stays in the list for large, high-density screens.
	return { ...size, srcset: [...srcset, `${src} ${size.width}w`].join(', '), sizes: displaySizes };
}

/** Every resized copy to build, as { width, src }. */
export async function listSizedImages() {
	const all = [];
	for (const folder of Object.keys(WIDTHS)) {
		for (const name of await readdir(join(PUBLIC_DIR, folder))) {
			const src = `${folder}${name}`;
			for (const width of await widthsFor(src)) all.push({ width, src });
		}
	}
	return all;
}

export function resizeToWebp(src, width) {
	return sharp(join(PUBLIC_DIR, src)).resize({ width }).webp({ quality: 78 }).toBuffer();
}

/** Markdown plugin: adds the attributes above to images inside posts and stories. */
export function optimizeImages() {
	return async (tree) => {
		const images = [];
		(function walk(node) {
			if (node.type === 'element' && node.tagName === 'img') images.push(node);
			if (Array.isArray(node.children)) node.children.forEach(walk);
		})(tree);

		for (const [index, node] of images.entries()) {
			const attributes = await imageAttributes(node.properties.src ?? '', '(max-width: 700px) 100vw, 650px');
			node.properties = {
				...attributes,
				// The first image is often near the top, so it loads right away.
				...(index > 0 && { loading: 'lazy' }),
				decoding: 'async',
				...node.properties,
			};
		}
	};
}
