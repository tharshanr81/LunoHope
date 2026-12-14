import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireApiUser } from "@/lib/auth";
import type { DonationStatus, Prisma } from "@/generated/prisma/client";

export async function GET(request: NextRequest) {
	const auth = await requireApiUser(["ADMIN"]);
	if (auth.errorResponse) return auth.errorResponse;

	try {
		const { searchParams } = new URL(request.url);
		const q = (searchParams.get("q") ?? "").trim();
		const statusParam = (searchParams.get("status") ?? "").trim().toUpperCase();
		const format = searchParams.get("format");

		const where: Prisma.DonationWhereInput = {};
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
				{ paymentId: { contains: q, mode: "insensitive" } },
				{ donor: { fullName: { contains: q, mode: "insensitive" } } },
				{ request: { title: { contains: q, mode: "insensitive" } } },
			];
		}

		const [donations, successAgg, successCount, pendingCount, failedCount] =
			await Promise.all([
				prisma.donation.findMany({
					where,
					orderBy: { donatedAt: "desc" },
					take: format === "csv" ? 1000 : 100,
					include: {
						donor: { select: { fullName: true, email: true } },
						request: { select: { id: true, title: true } },
					},
				}),
				prisma.donation.aggregate({
					where: { status: "SUCCESS" },
					_sum: { amount: true },
				}),
				prisma.donation.count({ where: { status: "SUCCESS" } }),
				prisma.donation.count({ where: { status: "PENDING" } }),
				prisma.donation.count({ where: { status: "FAILED" } }),
			]);

		if (format === "csv") {
			const header =
				"Receipt,Donor,Campaign,Amount(INR),Status,Method,Date\n";
			const rows = donations
				.map((d) => {
					const donorName = d.anonymous
						? "Anonymous"
						: (d.donor?.fullName || d.donorName || "Supporter").replace(
								/"/g,
								'""',
							);
					const campaign = d.request.title.replace(/"/g, '""');
					return `"${d.receiptNumber || d.id}","${donorName}","${campaign}",${Number(d.amount)},${d.status},"${d.paymentMethod || "UPI"}","${d.donatedAt.toISOString()}"`;
				})
				.join("\n");

			return new NextResponse(header + rows, {
				status: 200,
				headers: {
					"Content-Type": "text/csv; charset=utf-8",
					"Content-Disposition": 'attachment; filename="lunohope-donations.csv"',
				},
			});
		}

		return NextResponse.json({
			stats: {
				totalAmount: Number(successAgg._sum.amount ?? 0),
				successCount,
				pendingCount,
				failedCount,
			},
			donations: donations.map((d) => ({
				id: d.id,
				receiptNumber: d.receiptNumber,
				donorDisplay: d.anonymous
					? "Anonymous"
					: d.donor?.fullName || d.donorName || "Supporter",
				campaignTitle: d.request.title,
				requestId: d.request.id,
				amount: Number(d.amount),
				status: d.status,
				paymentMethod: d.paymentMethod,
				donatedAt: d.donatedAt,
			})),
		});
	} catch (err) {
		console.error("GET /api/admin/donations error:", err);
		return NextResponse.json(
			{ error: "Failed to load donations." },
			{ status: 500 },
		);
	}
}
