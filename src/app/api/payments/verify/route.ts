import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { verifyPaymentSchema } from "@/lib/validation";
import {
	generateReceiptNumber,
	getPaymentSecret,
	verifyHmacSignature,
} from "@/lib/payments";
import { logAuditEvent } from "@/lib/audit";
import { getClientIp } from "@/lib/rate-limit";

export async function POST(request: NextRequest) {
	const ip = getClientIp(request);
	try {
		const body = await request.json();
		const parsed = verifyPaymentSchema.safeParse(body);
		if (!parsed.success) {
			return NextResponse.json(
				{ error: "Invalid payment verification payload." },
				{ status: 400 },
			);
		}

		const { donationId, gatewayOrderId, gatewayPaymentId, gatewaySignature } =
			parsed.data;

		const isValidSignature = verifyHmacSignature(
			`${gatewayOrderId}|${gatewayPaymentId}`,
			gatewaySignature,
			getPaymentSecret(),
		);

		if (!isValidSignature) {
			await prisma.donation.updateMany({
				where: { id: donationId, status: "PENDING" },
				data: { status: "FAILED" },
			});
			return NextResponse.json(
				{ error: "Payment signature verification failed." },
				{ status: 400 },
			);
		}

		const result = await prisma.$transaction(async (tx) => {
			const donation = await tx.donation.findUnique({
				where: { id: donationId },
				include: {
					request: {
						select: {
							id: true,
							title: true,
							requesterId: true,
							goalAmount: true,
							raisedAmount: true,
						},
					},
				},
			});

			if (!donation || donation.gatewayOrderId !== gatewayOrderId) {
				return { notFound: true as const };
			}

			// Idempotency: already verified
			if (donation.status === "SUCCESS") {
				return {
					alreadyVerified: true as const,
					donation,
				};
			}

			const receiptNumber =
				donation.receiptNumber || generateReceiptNumber();

			const updatedDonation = await tx.donation.update({
				where: { id: donation.id },
				data: {
					status: "SUCCESS",
					paymentId: gatewayPaymentId,
					gatewayPaymentId,
					gatewaySignature,
					receiptNumber,
				},
			});

			const updatedRequest = await tx.helpRequest.update({
				where: { id: donation.requestId },
				data: {
					raisedAmount: {
						increment: donation.amount,
					},
				},
			});

			if (
				Number(updatedRequest.raisedAmount) >=
				Number(updatedRequest.goalAmount)
			) {
				await tx.helpRequest.update({
					where: { id: donation.requestId },
					data: { status: "COMPLETED" },
				});
			}

			// Notify requester
			await tx.notification.create({
				data: {
					userId: donation.request.requesterId,
					type: "DONATION",
					title: "New Donation Received",
					message: `Your campaign "${donation.request.title}" received ₹${Number(donation.amount).toLocaleString("en-IN")}.`,
					link: "/dashboard",
				},
			});

			// Notify donor if logged in
			if (donation.donorId) {
				await tx.notification.create({
					data: {
						userId: donation.donorId,
						type: "DONATION",
						title: "Donation Successful",
						message: `Your donation of ₹${Number(donation.amount).toLocaleString("en-IN")} to "${donation.request.title}" was confirmed. Receipt: ${receiptNumber}.`,
						link: `/donation-receipt?id=${donation.id}`,
					},
				});
			}

			return {
				alreadyVerified: false as const,
				donation: updatedDonation,
			};
		});

		if ("notFound" in result) {
			return NextResponse.json(
				{ error: "Donation order not found." },
				{ status: 404 },
			);
		}

		if (!result.alreadyVerified) {
			await logAuditEvent({
				actorId: result.donation.donorId,
				action: "PAYMENT_VERIFIED",
				entityType: "Donation",
				entityId: result.donation.id,
				details: {
					receiptNumber: result.donation.receiptNumber,
					amount: Number(result.donation.amount),
				},
				ipAddress: ip,
			});
		}

		return NextResponse.json({
			verified: true,
			donationId: result.donation.id,
			receiptNumber: result.donation.receiptNumber,
			status: result.donation.status,
		});
	} catch (err) {
		console.error("POST /api/payments/verify error:", err);
		return NextResponse.json(
			{ error: "Failed to verify payment." },
			{ status: 500 },
		);
	}
}
