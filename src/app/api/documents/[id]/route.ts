import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireApiUser } from "@/lib/auth";
import { PRIVATE_DOCS_BUCKET, getServiceRoleClient } from "@/lib/storage";
import { logAuditEvent } from "@/lib/audit";
import { getClientIp } from "@/lib/rate-limit";

export async function GET(
	request: NextRequest,
	context: { params: Promise<{ id: string }> },
) {
	const auth = await requireApiUser();
	if (auth.errorResponse) return auth.errorResponse;

	const { id } = await context.params;
	const doc = await prisma.document.findUnique({
		where: { id },
		include: {
			request: {
				select: { id: true, requesterId: true },
			},
		},
	});

	if (!doc) {
		return NextResponse.json(
			{ error: "Document not found." },
			{ status: 404 },
		);
	}

	const isOwner = doc.request.requesterId === auth.user.id;
	const isAdmin = auth.user.role === "ADMIN";

	if (!isOwner && !isAdmin) {
		return NextResponse.json(
			{ error: "You do not have permission to access this document." },
			{ status: 403 },
		);
	}

	const path = doc.storagePath || doc.fileUrl;
	if (!path) {
		return NextResponse.json(
			{ error: "Document path is unavailable." },
			{ status: 404 },
		);
	}

	// If it's already an external HTTPS URL (legacy/seeded), return it only to authorized users
	if (path.startsWith("https://")) {
		return NextResponse.json({ url: path, title: doc.title });
	}

	const supabaseAdmin = getServiceRoleClient();
	if (!supabaseAdmin) {
		return NextResponse.json(
			{ error: "Storage service is not configured." },
			{ status: 503 },
		);
	}

	const { data, error } = await supabaseAdmin.storage
		.from(PRIVATE_DOCS_BUCKET)
		.createSignedUrl(path, 60);

	if (error || !data?.signedUrl) {
		return NextResponse.json(
			{ error: "Failed to generate secure document link." },
			{ status: 500 },
		);
	}

	await logAuditEvent({
		actorId: auth.user.id,
		action: "DOCUMENT_SIGNED_URL_ISSUED",
		entityType: "Document",
		entityId: doc.id,
		details: { requestId: doc.requestId },
		ipAddress: getClientIp(request),
	});

	return NextResponse.json({
		url: data.signedUrl,
		title: doc.title,
		expiresInSeconds: 60,
	});
}
