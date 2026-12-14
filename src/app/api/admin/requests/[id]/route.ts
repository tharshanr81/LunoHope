import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireApiUser } from "@/lib/auth";
import { adminVerifyRequestSchema } from "@/lib/validation";
import { logAuditEvent } from "@/lib/audit";
import { getClientIp } from "@/lib/rate-limit";

export async function PATCH(
	request: NextRequest,
	context: { params: Promise<{ id: string }> },
) {
	const auth = await requireApiUser(["ADMIN"]);
	if (auth.errorResponse) return auth.errorResponse;

	const { id } = await context.params;
	const existing = await prisma.helpRequest.findUnique({ where: { id } });

	if (!existing) {
		return NextResponse.json(
			{ error: "Help request not found." },
			{ status: 404 },
		);
	}

	try {
		const body = await request.json();
		const parsed = adminVerifyRequestSchema.safeParse(body);
		if (!parsed.success) {
			return NextResponse.json(
				{ error: "Invalid verification action." },
				{ status: 400 },
			);
		}

		const { action, rejectionReason, verificationNotes } = parsed.data;

		if (action === "REJECT" && !rejectionReason) {
			return NextResponse.json(
				{ error: "Please provide a rejection reason." },
				{ status: 400 },
			);
		}

		const updated = await prisma.$transaction(async (tx) => {
			let data: Record<string, unknown> = {
				verificationNotes: verificationNotes ?? existing.verificationNotes,
			};
			let notifTitle = "";
			let notifMessage = "";

			if (action === "APPROVE") {
				data = {
					...data,
					status: "APPROVED",
					isVerified: true,
					verifiedAt: new Date(),
					verifiedById: auth.user.id,
					rejectionReason: null,
				};
				notifTitle = "Request Approved & Published";
				notifMessage = `Great news! Your request "${existing.title}" has been verified and published.`;
			} else if (action === "REJECT") {
				data = {
					...data,
					status: "REJECTED",
					isVerified: false,
					rejectionReason,
				};
				notifTitle = "Request Needs Attention";
				notifMessage = `Your request "${existing.title}" was not approved. Reason: ${rejectionReason}`;
			} else if (action === "REQUEST_DOCUMENTS") {
				data = {
					...data,
					status: "PENDING",
					isVerified: false,
					rejectionReason:
						rejectionReason ||
						"Additional supporting documents are required for verification.",
				};
				notifTitle = "More Documents Requested";
				notifMessage = `Please upload additional verification documents for "${existing.title}".`;
			} else if (action === "COMPLETE") {
				data = {
					...data,
					status: "COMPLETED",
				};
				notifTitle = "Campaign Marked Completed";
				notifMessage = `Your campaign "${existing.title}" has been marked as completed.`;
			}

			const updatedReq = await tx.helpRequest.update({
				where: { id },
				data,
			});

			await tx.notification.create({
				data: {
					userId: existing.requesterId,
					type: "REQUEST",
					title: notifTitle,
					message: notifMessage,
					link: `/request/${id}`,
				},
			});

			return updatedReq;
		});

		await logAuditEvent({
			actorId: auth.user.id,
			action: `ADMIN_REQUEST_${action}`,
			entityType: "HelpRequest",
			entityId: id,
			details: { rejectionReason, verificationNotes },
			ipAddress: getClientIp(request),
		});

		return NextResponse.json({
			request: {
				...updated,
				goalAmount: Number(updated.goalAmount),
				raisedAmount: Number(updated.raisedAmount),
			},
		});
	} catch (err) {
		console.error("PATCH /api/admin/requests/[id] error:", err);
		return NextResponse.json(
			{ error: "Failed to update request status." },
			{ status: 500 },
		);
	}
}
