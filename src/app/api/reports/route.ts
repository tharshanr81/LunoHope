import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireApiUser } from "@/lib/auth";
import { createReportSchema } from "@/lib/validation";
import {
	checkRateLimit,
	getClientIp,
	rateLimitResponse,
} from "@/lib/rate-limit";
import { logAuditEvent } from "@/lib/audit";

export async function POST(request: NextRequest) {
	const ip = getClientIp(request);
	const rl = checkRateLimit(`report:${ip}`, 5, 60_000);
	if (!rl.allowed) return rateLimitResponse(rl.retryAfterSeconds);

	const auth = await requireApiUser();
	if (auth.errorResponse) return auth.errorResponse;

	try {
		const body = await request.json();
		const parsed = createReportSchema.safeParse(body);
		if (!parsed.success) {
			return NextResponse.json(
				{
					error: "Invalid report details.",
					details: parsed.error.flatten().fieldErrors,
				},
				{ status: 400 },
			);
		}

		const { requestId, reason, reportType } = parsed.data;
		const existingOpen = await prisma.report.findFirst({
			where: {
				reporterId: auth.user.id,
				requestId,
				status: { in: ["OPEN", "UNDER_REVIEW"] },
			},
		});

		if (existingOpen) {
			return NextResponse.json(
				{ error: "You have already reported this campaign." },
				{ status: 409 },
			);
		}

		const report = await prisma.report.create({
			data: {
				reporterId: auth.user.id,
				requestId,
				reason,
				reportType,
			},
		});

		await logAuditEvent({
			actorId: auth.user.id,
			action: "CAMPAIGN_REPORTED",
			entityType: "Report",
			entityId: report.id,
			details: { requestId, reportType },
			ipAddress: ip,
		});

		return NextResponse.json({ report }, { status: 201 });
	} catch (err) {
		console.error("POST /api/reports error:", err);
		return NextResponse.json(
			{ error: "Failed to submit report." },
			{ status: 500 },
		);
	}
}
