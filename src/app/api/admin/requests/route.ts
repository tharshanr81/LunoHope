import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireApiUser } from "@/lib/auth";
import type { Prisma, RequestStatus } from "@/generated/prisma/client";

export async function GET(request: NextRequest) {
	const auth = await requireApiUser(["ADMIN"]);
	if (auth.errorResponse) return auth.errorResponse;

	try {
		const { searchParams } = new URL(request.url);
		const statusParam = (searchParams.get("status") ?? "").trim().toUpperCase();
		const q = (searchParams.get("q") ?? "").trim();

		const where: Prisma.HelpRequestWhereInput = {};
		if (
			statusParam === "PENDING" ||
			statusParam === "APPROVED" ||
			statusParam === "REJECTED" ||
			statusParam === "COMPLETED"
		) {
			where.status = statusParam as RequestStatus;
		}
		if (q) {
			where.OR = [
				{ title: { contains: q, mode: "insensitive" } },
				{ location: { contains: q, mode: "insensitive" } },
				{ requester: { fullName: { contains: q, mode: "insensitive" } } },
			];
		}

		const startOfToday = new Date();
		startOfToday.setHours(0, 0, 0, 0);

		const [requests, pendingCount, approvedTodayCount] = await Promise.all([
			prisma.helpRequest.findMany({
				where,
				orderBy: { createdAt: "desc" },
				include: {
					requester: {
						select: {
							id: true,
							fullName: true,
							email: true,
							phone: true,
							emailVerified: true,
						},
					},
					documents: {
						select: {
							id: true,
							title: true,
							mimeType: true,
							fileSize: true,
							createdAt: true,
						},
					},
				},
			}),
			prisma.helpRequest.count({ where: { status: "PENDING" } }),
			prisma.helpRequest.count({
				where: {
					status: "APPROVED",
					verifiedAt: { gte: startOfToday },
				},
			}),
		]);

		return NextResponse.json({
			stats: {
				pendingCount,
				approvedTodayCount,
			},
			requests: requests.map((r) => ({
				...r,
				goalAmount: Number(r.goalAmount),
				raisedAmount: Number(r.raisedAmount),
			})),
		});
	} catch (err) {
		console.error("GET /api/admin/requests error:", err);
		return NextResponse.json(
			{ error: "Failed to load admin requests." },
			{ status: 500 },
		);
	}
}
