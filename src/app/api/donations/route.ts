import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireApiUser } from "@/lib/auth";
import type { DonationStatus, Prisma } from "@/generated/prisma/client";

export async function GET(request: NextRequest) {
	const auth = await requireApiUser();
	if (auth.errorResponse) return auth.errorResponse;

	try {
		const { searchParams } = new URL(request.url);
		const q = (searchParams.get("q") ?? "").trim();
		const statusParam = (searchParams.get("status") ?? "").trim().toUpperCase();

		const where: Prisma.DonationWhereInput = {
			donorId: auth.user.id,
		};

		if (
			statusParam === "SUCCESS" ||
			statusParam === "PENDING" ||
			statusParam === "FAILED" ||
			statusParam === "REFUNDED"
		) {
			where.status = statusParam as DonationStatus;
		}

		if (q) {
			where.OR = [
				{ receiptNumber: { contains: q, mode: "insensitive" } },
				{ request: { title: { contains: q, mode: "insensitive" } } },
				{ request: { location: { contains: q, mode: "insensitive" } } },
			];
		}

		const donations = await prisma.donation.findMany({
			where,
			orderBy: { donatedAt: "desc" },
			include: {
				request: {
					select: {
						id: true,
						title: true,
						location: true,
						category: true,
						coverImage: true,
						goalAmount: true,
						raisedAmount: true,
						lastDate: true,
						status: true,
					},
				},
			},
		});

		const successful = donations.filter((d) => d.status === "SUCCESS");
		const totalDonated = successful.reduce(
			(acc, d) => acc + Number(d.amount),
			0,
		);
		const uniqueRequestIds = new Set(successful.map((d) => d.requestId));
		const activeSupports = new Set(
			successful
				.filter((d) => d.request.status === "APPROVED")
				.map((d) => d.requestId),
		).size;

		return NextResponse.json({
			stats: {
				totalDonated,
				donationsCount: successful.length,
				livesImpacted: uniqueRequestIds.size,
				activeSupports,
			},
			donations: donations.map((d) => ({
				id: d.id,
				amount: Number(d.amount),
				anonymous: d.anonymous,
				status: d.status,
				receiptNumber: d.receiptNumber,
				paymentMethod: d.paymentMethod,
				donatedAt: d.donatedAt,
				request: {
					...d.request,
					goalAmount: Number(d.request.goalAmount),
					raisedAmount: Number(d.request.raisedAmount),
				},
			})),
		});
	} catch (err) {
		console.error("GET /api/donations error:", err);
		return NextResponse.json(
			{ error: "Failed to load donations." },
			{ status: 500 },
		);
	}
}
