// Serves smaller WebP copies of the photos in public/images. See src/lib/images.mjs.
import { listSizedImages, resizeToWebp } from '../../../../lib/images.mjs';

export async function getStaticPaths() {
	return (await listSizedImages()).map(({ width, src }) => ({
		params: { width: String(width), path: src.replace(/^\/images\//, '') },
		props: { width, src },
	}));
}

export async function GET({ props }) {
	return new Response(await resizeToWebp(props.src, props.width), { headers: { 'Content-Type': 'image/webp' } });
}
