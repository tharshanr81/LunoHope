import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireApiUser } from "@/lib/auth";

export async function GET() {
	const auth = await requireApiUser(["ADMIN"]);
	if (auth.errorResponse) return auth.errorResponse;

	try {
		const [
			totalRequests,
			pendingRequests,
			totalUsers,
			donationAgg,
			successfulDonationsCount,
			categoryGroups,
			recentDonations,
			auditLogs,
		] = await Promise.all([
			prisma.helpRequest.count(),
			prisma.helpRequest.count({ where: { status: "PENDING" } }),
			prisma.user.count(),
			prisma.donation.aggregate({
				where: { status: "SUCCESS" },
				_sum: { amount: true },
			}),
			prisma.donation.count({ where: { status: "SUCCESS" } }),
			prisma.helpRequest.groupBy({
				by: ["category"],
				_sum: { raisedAmount: true },
				_count: { id: true },
			}),
			prisma.donation.findMany({
				where: { status: "SUCCESS" },
				orderBy: { donatedAt: "desc" },
				take: 10,
				include: {
					donor: { select: { fullName: true } },
					request: { select: { title: true } },
				},
			}),
			prisma.auditLog.findMany({
				orderBy: { createdAt: "desc" },
				take: 15,
				include: {
					actor: { select: { fullName: true, email: true, role: true } },
				},
			}),
		]);

		const totalDonationAmount = Number(donationAgg._sum.amount ?? 0);
		const categoryTotal = categoryGroups.reduce(
			(acc, g) => acc + Number(g._sum.raisedAmount ?? 0),
			0,
		);

		return NextResponse.json({
			stats: {
				totalRequests,
				pendingRequests,
				totalDonationAmount,
				successfulDonationsCount,
				totalUsers,
			},
			categoryBreakdown: categoryGroups.map((g) => {
				const amount = Number(g._sum.raisedAmount ?? 0);
				return {
					category: g.category,
					count: g._count.id,
					amount,
					percentage:
						categoryTotal > 0 ? Math.round((amount / categoryTotal) * 100) : 0,
				};
			}),
			recentTransactions: recentDonations.map((d) => ({
				id: d.id,
				donor: d.anonymous
					? "Anonymous"
					: d.donor?.fullName || d.donorName || "Supporter",
				requestTitle: d.request.title,
				amount: Number(d.amount),
				donatedAt: d.donatedAt,
			})),
			auditLogs,
		});
	} catch (err) {
		console.error("GET /api/admin/overview error:", err);
		return NextResponse.json(
			{ error: "Failed to load admin overview." },
			{ status: 500 },
		);
	}
}
