import { randomUUID } from 'node:crypto';
import { mkdir, writeFile } from 'node:fs/promises';
import path from 'node:path';

const MIME_EXTENSIONS: Record<string, string> = {
	'image/jpeg': '.jpg',
	'image/jpg': '.jpg',
	'image/png': '.png',
	'image/webp': '.webp',
	'image/gif': '.gif',
	'image/avif': '.avif'
};

function getExtension(file: File): string {
	const byMime = MIME_EXTENSIONS[file.type];
	if (byMime) return byMime;

	const ext = path.extname(file.name || '').toLowerCase();
	if (ext && ['.jpg', '.jpeg', '.png', '.webp', '.gif', '.avif'].includes(ext)) {
		return ext === '.jpeg' ? '.jpg' : ext;
	}

	throw new Error('Unsupported image format');
}

export async function saveUploadedImage(file: File, subDir: string): Promise<string> {
	if (!file || file.size === 0) {
		throw new Error('No file uploaded');
	}

	if (!file.type.startsWith('image/')) {
		throw new Error('Only image files are allowed');
	}

	if (file.size > 10 * 1024 * 1024) {
		throw new Error('Image file is too large (max 10MB)');
	}

	const extension = getExtension(file);
	const fileName = `${randomUUID()}${extension}`;
	const relativeDir = path.join('uploads', subDir);
	const absoluteDir = path.join(process.cwd(), 'static', relativeDir);
	const absoluteFilePath = path.join(absoluteDir, fileName);

	await mkdir(absoluteDir, { recursive: true });
	const buffer = Buffer.from(await file.arrayBuffer());
	await writeFile(absoluteFilePath, buffer);

	return `/${path.posix.join(relativeDir.replaceAll('\\', '/'), fileName)}`;
}
