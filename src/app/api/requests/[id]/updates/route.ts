import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireApiUser } from "@/lib/auth";
import { createRequestUpdateSchema } from "@/lib/validation";
import { logAuditEvent } from "@/lib/audit";
import { getClientIp } from "@/lib/rate-limit";

export async function POST(
	request: NextRequest,
	context: { params: Promise<{ id: string }> },
) {
	const auth = await requireApiUser();
	if (auth.errorResponse) return auth.errorResponse;

	const { id } = await context.params;
	const helpRequest = await prisma.helpRequest.findUnique({
		where: { id },
		select: {
			id: true,
			title: true,
			requesterId: true,
			status: true,
		},
	});

	if (!helpRequest) {
		return NextResponse.json(
			{ error: "Help request not found." },
			{ status: 404 },
		);
	}

	if (helpRequest.requesterId !== auth.user.id && auth.user.role !== "ADMIN") {
		return NextResponse.json(
			{ error: "You do not have permission to post updates to this request." },
			{ status: 403 },
		);
	}

	try {
		const body = await request.json();
		const parsed = createRequestUpdateSchema.safeParse(body);
		if (!parsed.success) {
			return NextResponse.json(
				{
					error: "Invalid update details.",
					details: parsed.error.flatten().fieldErrors,
				},
				{ status: 400 },
			);
		}

		const update = await prisma.$transaction(async (tx) => {
			const createdUpdate = await tx.requestUpdate.create({
				data: {
					requestId: id,
					title: parsed.data.title,
					description: parsed.data.description,
					updateType: parsed.data.updateType ?? null,
					attachmentUrl: parsed.data.attachmentUrl ?? null,
				},
			});

			// Notify unique donors who contributed to this request
			const donors = await tx.donation.findMany({
				where: {
					requestId: id,
					status: "SUCCESS",
					donorId: { not: null },
				},
				distinct: ["donorId"],
				select: { donorId: true },
			});

			const donorIds = donors
				.map((d) => d.donorId)
				.filter((dId): dId is string => Boolean(dId) && dId !== auth.user.id);

			if (donorIds.length > 0) {
				await tx.notification.createMany({
					data: donorIds.map((donorId) => ({
						userId: donorId,
						type: "REQUEST",
						title: "New Progress Update",
						message: `New update on "${helpRequest.title}": ${parsed.data.title}`,
						link: `/request/${id}`,
					})),
				});
			}

			return createdUpdate;
		});

		await logAuditEvent({
			actorId: auth.user.id,
			action: "REQUEST_UPDATE_POSTED",
			entityType: "RequestUpdate",
			entityId: update.id,
			details: { requestId: id },
			ipAddress: getClientIp(request),
		});

		return NextResponse.json({ update }, { status: 201 });
	} catch (err) {
		console.error("POST /api/requests/[id]/updates error:", err);
		return NextResponse.json(
			{ error: "Failed to publish update." },
			{ status: 500 },
		);
	}
}
