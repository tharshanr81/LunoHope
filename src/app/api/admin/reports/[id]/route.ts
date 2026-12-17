import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireApiUser } from "@/lib/auth";
import { logAuditEvent } from "@/lib/audit";
import { getClientIp } from "@/lib/rate-limit";

export async function PATCH(
	request: NextRequest,
	context: { params: Promise<{ id: string }> },
) {
	const auth = await requireApiUser(["ADMIN"]);
	if (auth.errorResponse) return auth.errorResponse;

	const { id } = await context.params;
	const existing = await prisma.report.findUnique({ where: { id } });

	if (!existing) {
		return NextResponse.json({ error: "Report not found." }, { status: 404 });
	}

	try {
		const body = await request.json();
		const action = String(body?.action || "");
		const adminNotes =
			typeof body?.adminNotes === "string" ? body.adminNotes.trim() : undefined;

		if (action === "RESOLVE") {
			const updated = await prisma.report.update({
				where: { id },
				data: {
					status: "RESOLVED",
					resolvedAt: new Date(),
					...(adminNotes !== undefined && { adminNotes }),
				},
			});
			await logAuditEvent({
				actorId: auth.user.id,
				action: "ADMIN_REPORT_RESOLVED",
				entityType: "Report",
				entityId: id,
				ipAddress: getClientIp(request),
			});
			return NextResponse.json({ report: updated });
		}

		if (action === "REJECT_CAMPAIGN") {
			const updated = await prisma.$transaction(async (tx) => {
				const rep = await tx.report.update({
					where: { id },
					data: {
						status: "RESOLVED",
						resolvedAt: new Date(),
						...(adminNotes !== undefined && { adminNotes }),
					},
				});

				await tx.helpRequest.update({
					where: { id: existing.requestId },
					data: {
						status: "REJECTED",
						isVerified: false,
						rejectionReason:
							adminNotes || "Campaign rejected following fraud investigation.",
					},
				});

				return rep;
			});
			await logAuditEvent({
				actorId: auth.user.id,
				action: "ADMIN_REPORT_REJECTED_CAMPAIGN",
				entityType: "Report",
				entityId: id,
				details: { requestId: existing.requestId },
				ipAddress: getClientIp(request),
			});
			return NextResponse.json({ report: updated });
		}

		if (action === "SAVE_NOTES") {
			const updated = await prisma.report.update({
				where: { id },
				data: { adminNotes: adminNotes ?? "" },
			});
			return NextResponse.json({ report: updated });
		}

		return NextResponse.json({ error: "Invalid action." }, { status: 400 });
	} catch (err) {
		console.error("PATCH /api/admin/reports/[id] error:", err);
		return NextResponse.json(
			{ error: "Failed to update report." },
			{ status: 500 },
		);
	}
}
