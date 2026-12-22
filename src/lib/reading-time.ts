// Shared by the blog index and the post page, so both show the same reading time.

// Ignores markdown/HTML syntax and footnote definitions.
export function countWords(body = ''): number {
	return body
		.replace(/^\[\^[^\]]+\]:.*$/gm, '')
		.replace(/<[^>]+>|!?\[([^\]]*)\]\([^)]*\)|[#*_`>|-]/g, ' $1 ')
		.split(/\s+/)
		.filter(Boolean).length;
}

// ~230 words a minute.
export function readingMinutes(body = ''): number {
	return Math.max(1, Math.round(countWords(body) / 230));
}
