import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireApiUser } from "@/lib/auth";
import type { Prisma, UserRole } from "@/generated/prisma/client";

export async function GET(request: NextRequest) {
	const auth = await requireApiUser(["ADMIN"]);
	if (auth.errorResponse) return auth.errorResponse;

	try {
		const { searchParams } = new URL(request.url);
		const q = (searchParams.get("q") ?? "").trim();
		const roleParam = (searchParams.get("role") ?? "").trim().toUpperCase();
		const page = Math.max(1, Number(searchParams.get("page") ?? "1") || 1);
		const limit = Math.min(50, Math.max(1, Number(searchParams.get("limit") ?? "20") || 20));

		const where: Prisma.UserWhereInput = {};
		if (roleParam === "DONOR" || roleParam === "REQUESTER" || roleParam === "ADMIN") {
			where.role = roleParam as UserRole;
		}
		if (q) {
			where.OR = [
				{ fullName: { contains: q, mode: "insensitive" } },
				{ email: { contains: q, mode: "insensitive" } },
			];
		}

		const [users, total, donorsCount, requestersCount, verifiedCount] =
			await Promise.all([
				prisma.user.findMany({
					where,
					orderBy: { createdAt: "desc" },
					skip: (page - 1) * limit,
					take: limit,
					select: {
						id: true,
						fullName: true,
						email: true,
						phone: true,
						location: true,
						role: true,
						emailVerified: true,
						isSuspended: true,
						profileImage: true,
						createdAt: true,
					},
				}),
				prisma.user.count(),
				prisma.user.count({ where: { role: "DONOR" } }),
				prisma.user.count({ where: { role: "REQUESTER" } }),
				prisma.user.count({ where: { emailVerified: true } }),
			]);

		return NextResponse.json({
			stats: {
				totalUsers: total,
				donorsCount,
				requestersCount,
				verifiedCount,
			},
			users,
			pagination: {
				page,
				limit,
				total,
				totalPages: Math.ceil(total / limit),
			},
		});
	} catch (err) {
		console.error("GET /api/admin/users error:", err);
		return NextResponse.json(
			{ error: "Failed to load users." },
			{ status: 500 },
		);
	}
}
