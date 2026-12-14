import { createClient } from "@supabase/supabase-js";

export const PUBLIC_MEDIA_BUCKET = "campaign-media";
export const PRIVATE_DOCS_BUCKET = "verification-documents";

export const MAX_IMAGE_BYTES = 5 * 1024 * 1024; // 5 MB
export const MAX_DOC_BYTES = 10 * 1024 * 1024; // 10 MB

export const ALLOWED_IMAGE_TYPES = new Set([
	"image/jpeg",
	"image/png",
	"image/webp",
]);

export const ALLOWED_DOC_TYPES = new Set([
	"application/pdf",
	"image/jpeg",
	"image/png",
	"image/webp",
]);

export function getServiceRoleClient() {
	const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
	const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
	if (!url || !serviceKey) {
		return null;
	}
	return createClient(url, serviceKey, {
		auth: {
			persistSession: false,
			autoRefreshToken: false,
		},
	});
}

export function validateFileMagicBytes(
	buffer: Buffer,
	mimeType: string,
): boolean {
	if (buffer.length < 4) return false;

	if (mimeType === "application/pdf") {
		return buffer.subarray(0, 4).toString("ascii") === "%PDF";
	}
	if (mimeType === "image/jpeg") {
		return buffer[0] === 0xff && buffer[1] === 0xd8 && buffer[2] === 0xff;
	}
	if (mimeType === "image/png") {
		return (
			buffer[0] === 0x89 &&
			buffer[1] === 0x50 &&
			buffer[2] === 0x4e &&
			buffer[3] === 0x47
		);
	}
	if (mimeType === "image/webp") {
		return (
			buffer.length >= 12 &&
			buffer.subarray(0, 4).toString("ascii") === "RIFF" &&
			buffer.subarray(8, 12).toString("ascii") === "WEBP"
		);
	}
	return false;
}

export function sanitizeFileName(name: string): string {
	return name
		.replace(/[^a-zA-Z0-9._-]/g, "_")
		.replace(/_{2,}/g, "_")
		.slice(0, 80);
}
