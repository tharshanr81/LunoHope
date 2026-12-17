import { NextRequest, NextResponse } from "next/server";
import { requireApiUser } from "@/lib/auth";
import {
	checkRateLimit,
	getClientIp,
	rateLimitResponse,
} from "@/lib/rate-limit";
import {
	ALLOWED_DOC_TYPES,
	ALLOWED_IMAGE_TYPES,
	MAX_DOC_BYTES,
	MAX_IMAGE_BYTES,
	PRIVATE_DOCS_BUCKET,
	PUBLIC_MEDIA_BUCKET,
	getServiceRoleClient,
	sanitizeFileName,
	validateFileMagicBytes,
} from "@/lib/storage";
import { logAuditEvent } from "@/lib/audit";

export async function POST(request: NextRequest) {
	const ip = getClientIp(request);
	const rl = checkRateLimit(`upload:${ip}`, 20, 60_000);
	if (!rl.allowed) return rateLimitResponse(rl.retryAfterSeconds);

	const auth = await requireApiUser();
	if (auth.errorResponse) return auth.errorResponse;

	try {
		const formData = await request.formData();
		const file = formData.get("file");
		const kind = String(formData.get("kind") || "document"); // "cover" | "situation" | "avatar" | "document"

		if (!(file instanceof File)) {
			return NextResponse.json(
				{ error: "No file provided." },
				{ status: 400 },
			);
		}

		const isImageOnly =
			kind === "cover" || kind === "situation" || kind === "avatar";
		const allowedTypes = isImageOnly ? ALLOWED_IMAGE_TYPES : ALLOWED_DOC_TYPES;
		const maxBytes = isImageOnly ? MAX_IMAGE_BYTES : MAX_DOC_BYTES;

		if (!allowedTypes.has(file.type)) {
			return NextResponse.json(
				{
					error: isImageOnly
						? "Only JPEG, PNG, and WebP images are allowed."
						: "Only PDF, JPEG, PNG, and WebP files are allowed.",
				},
				{ status: 400 },
			);
		}

		if (file.size <= 0 || file.size > maxBytes) {
			return NextResponse.json(
				{
					error: `File size must be under ${Math.round(maxBytes / (1024 * 1024))}MB.`,
				},
				{ status: 400 },
			);
		}

		const arrayBuffer = await file.arrayBuffer();
		const buffer = Buffer.from(arrayBuffer);

		if (!validateFileMagicBytes(buffer, file.type)) {
			return NextResponse.json(
				{ error: "File content does not match its declared type." },
				{ status: 400 },
			);
		}

		const supabaseAdmin = getServiceRoleClient();
		if (!supabaseAdmin) {
			return NextResponse.json(
				{
					error:
						"Storage service is not configured. Please set SUPABASE_SERVICE_ROLE_KEY.",
				},
				{ status: 503 },
			);
		}

		const bucket = isImageOnly ? PUBLIC_MEDIA_BUCKET : PRIVATE_DOCS_BUCKET;

		// Ensure bucket exists with proper visibility
		const { data: existingBucket } = await supabaseAdmin.storage.getBucket(
			bucket,
		);
		if (!existingBucket) {
			await supabaseAdmin.storage.createBucket(bucket, {
				public: isImageOnly,
				fileSizeLimit: maxBytes,
			});
		}

		const safeName = sanitizeFileName(file.name || "upload");
		const storagePath = `${auth.user.id}/${kind}/${Date.now()}-${safeName}`;

		const { error: uploadError } = await supabaseAdmin.storage
			.from(bucket)
			.upload(storagePath, buffer, {
				contentType: file.type,
				upsert: false,
			});

		if (uploadError) {
			console.error("Supabase storage upload error:", uploadError);
			return NextResponse.json(
				{ error: "Failed to upload file to storage." },
				{ status: 500 },
			);
		}

		let fileUrl = storagePath;
		if (isImageOnly) {
			const { data: publicUrlData } = supabaseAdmin.storage
				.from(bucket)
				.getPublicUrl(storagePath);
			fileUrl = publicUrlData.publicUrl;
		}

		await logAuditEvent({
			actorId: auth.user.id,
			action: "FILE_UPLOADED",
			entityType: "Storage",
			entityId: storagePath,
			details: { kind, mimeType: file.type, fileSize: file.size, bucket },
			ipAddress: ip,
		});

		return NextResponse.json(
			{
				fileUrl,
				storagePath,
				mimeType: file.type,
				fileSize: file.size,
				isPublic: isImageOnly,
			},
			{ status: 201 },
		);
	} catch (err) {
		console.error("Upload route error:", err);
		return NextResponse.json(
			{ error: "Unexpected error during file upload." },
			{ status: 500 },
		);
	}
}
