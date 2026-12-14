import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireApiUser } from "@/lib/auth";

export async function GET() {
	const auth = await requireApiUser();
	if (auth.errorResponse) return auth.errorResponse;

	try {
		const requests = await prisma.helpRequest.findMany({
			where: { requesterId: auth.user.id },
			orderBy: { createdAt: "desc" },
			include: {
				updates: {
					orderBy: { createdAt: "desc" },
					take: 1,
				},
				_count: {
					select: {
						donations: { where: { status: "SUCCESS" } },
						documents: true,
					},
				},
			},
		});

		const recentDonations = await prisma.donation.findMany({
			where: {
				request: { requesterId: auth.user.id },
				status: "SUCCESS",
			},
			orderBy: { donatedAt: "desc" },
			take: 10,
			include: {
				donor: {
					select: { fullName: true },
				},
				request: {
					select: { id: true, title: true },
				},
			},
		});

		const activeRequests = requests.filter(
			(r) => r.status === "APPROVED" || r.status === "PENDING",
		).length;
		const totalRaised = requests.reduce(
			(acc, r) => acc + Number(r.raisedAmount),
			0,
		);
		const supportersCount = requests.reduce(
			(acc, r) => acc + r._count.donations,
			0,
		);

		return NextResponse.json({
			stats: {
				activeRequests,
				totalRaised,
				supportersCount,
			},
			requests: requests.map((r) => ({
				...r,
				goalAmount: Number(r.goalAmount),
				raisedAmount: Number(r.raisedAmount),
				supportersCount: r._count.donations,
				documentsCount: r._count.documents,
			})),
			recentDonations: recentDonations.map((d) => ({
				id: d.id,
				amount: Number(d.amount),
				anonymous: d.anonymous,
				donorDisplayName:
					d.anonymous || !d.showNamePublicly
						? "Anonymous Donor"
						: d.donor?.fullName || d.donorName || "Supporter",
				donatedAt: d.donatedAt,
				requestTitle: d.request.title,
				requestId: d.request.id,
			})),
		});
	} catch (err) {
		console.error("GET /api/requests/mine error:", err);
		return NextResponse.json(
			{ error: "Failed to load your requests." },
			{ status: 500 },
		);
	}
}
