import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireApiUser } from "@/lib/auth";

export async function GET(
	_request: NextRequest,
	context: { params: Promise<{ id: string }> },
) {
	const auth = await requireApiUser();
	if (auth.errorResponse) return auth.errorResponse;

	const { id } = await context.params;
	const donation = await prisma.donation.findUnique({
		where: { id },
		include: {
			donor: {
				select: { fullName: true, email: true },
			},
			request: {
				select: {
					id: true,
					title: true,
					location: true,
					category: true,
					requesterId: true,
				},
			},
		},
	});

	if (!donation) {
		return NextResponse.json(
			{ error: "Donation receipt not found." },
			{ status: 404 },
		);
	}

	const isDonor = donation.donorId === auth.user.id;
	const isAdmin = auth.user.role === "ADMIN";
	if (!isDonor && !isAdmin) {
		return NextResponse.json(
			{ error: "You do not have permission to view this receipt." },
			{ status: 403 },
		);
	}

	return NextResponse.json({
		receipt: {
			id: donation.id,
			receiptNumber: donation.receiptNumber || `LH-${donation.id.slice(-8).toUpperCase()}`,
			amount: Number(donation.amount),
			status: donation.status,
			anonymous: donation.anonymous,
			donorName: donation.anonymous
				? "Anonymous Donor"
				: donation.donor?.fullName || donation.donorName || "Supporter",
			paymentMethod: donation.paymentMethod || "UPI",
			paymentId: donation.paymentId,
			donatedAt: donation.donatedAt,
			request: donation.request,
		},
	});
}
