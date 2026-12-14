import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireApiUser } from "@/lib/auth";
import type { Prisma, ReportStatus } from "@/generated/prisma/client";

export async function GET(request: NextRequest) {
	const auth = await requireApiUser(["ADMIN"]);
	if (auth.errorResponse) return auth.errorResponse;

	try {
		const { searchParams } = new URL(request.url);
		const q = (searchParams.get("q") ?? "").trim();
		const statusParam = (searchParams.get("status") ?? "").trim().toUpperCase();

		const where: Prisma.ReportWhereInput = {};
		if (
			statusParam === "OPEN" ||
			statusParam === "UNDER_REVIEW" ||
			statusParam === "RESOLVED" ||
			statusParam === "DISMISSED"
		) {
			where.status = statusParam as ReportStatus;
		}
		if (q) {
			where.OR = [
				{ reason: { contains: q, mode: "insensitive" } },
				{ request: { title: { contains: q, mode: "insensitive" } } },
			];
		}

		const [reports, openCount, highRiskCount, suspendedUsersCount, resolvedCount] =
			await Promise.all([
				prisma.report.findMany({
					where,
					orderBy: { createdAt: "desc" },
					include: {
						reporter: { select: { fullName: true, email: true } },
						request: {
							select: { id: true, title: true, status: true, location: true },
						},
					},
				}),
				prisma.report.count({ where: { status: "OPEN" } }),
				prisma.report.count({
					where: { status: { in: ["OPEN", "UNDER_REVIEW"] }, riskLevel: "HIGH" },
				}),
				prisma.user.count({ where: { isSuspended: true } }),
				prisma.report.count({ where: { status: "RESOLVED" } }),
			]);

		return NextResponse.json({
			stats: {
				openCount,
				highRiskCount,
				suspendedUsersCount,
				resolvedCount,
			},
			reports,
		});
	} catch (err) {
		console.error("GET /api/admin/reports error:", err);
		return NextResponse.json(
			{ error: "Failed to load fraud reports." },
			{ status: 500 },
		);
	}
}
