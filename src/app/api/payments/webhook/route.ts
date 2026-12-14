import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { generateReceiptNumber, verifyHmacSignature } from "@/lib/payments";
import { logAuditEvent } from "@/lib/audit";
import { getClientIp } from "@/lib/rate-limit";

export async function POST(request: NextRequest) {
	const ip = getClientIp(request);
	const webhookSecret = process.env.RAZORPAY_WEBHOOK_SECRET;

	if (!webhookSecret) {
		return NextResponse.json(
			{ error: "Webhook secret is not configured." },
			{ status: 503 },
		);
	}

	try {
		const rawBody = await request.text();
		const signature = request.headers.get("x-razorpay-signature") ?? "";

		if (!signature || !verifyHmacSignature(rawBody, signature, webhookSecret)) {
			return NextResponse.json(
				{ error: "Invalid webhook signature." },
				{ status: 401 },
			);
		}

		const event = JSON.parse(rawBody) as {
			event?: string;
			payload?: {
				payment?: {
					entity?: {
						id?: string;
						order_id?: string;
						amount?: number;
					};
				};
				refund?: {
					entity?: {
						id?: string;
						payment_id?: string;
					};
				};
			};
		};

		const eventType = event.event;
		const paymentEntity = event.payload?.payment?.entity;

		if (eventType === "payment.captured" && paymentEntity?.order_id) {
			const orderId = paymentEntity.order_id;
			const paymentId = paymentEntity.id ?? "";

			await prisma.$transaction(async (tx) => {
				const donation = await tx.donation.findUnique({
					where: { gatewayOrderId: orderId },
					include: {
						request: { select: { id: true, title: true, requesterId: true } },
					},
				});

				if (!donation || donation.status === "SUCCESS") return;

				const receiptNumber =
					donation.receiptNumber || generateReceiptNumber();

				await tx.donation.update({
					where: { id: donation.id },
					data: {
						status: "SUCCESS",
						paymentId,
						gatewayPaymentId: paymentId,
						receiptNumber,
					},
				});

				await tx.helpRequest.update({
					where: { id: donation.requestId },
					data: {
						raisedAmount: { increment: donation.amount },
					},
				});
			});

			await logAuditEvent({
				action: "WEBHOOK_PAYMENT_CAPTURED",
				entityType: "Donation",
				entityId: orderId,
				ipAddress: ip,
			});
		} else if (eventType === "payment.failed" && paymentEntity?.order_id) {
			await prisma.donation.updateMany({
				where: {
					gatewayOrderId: paymentEntity.order_id,
					status: "PENDING",
				},
				data: { status: "FAILED" },
			});
		} else if (
			eventType === "refund.processed" &&
			event.payload?.refund?.entity?.payment_id
		) {
			const refund = event.payload.refund.entity;
			await prisma.$transaction(async (tx) => {
				const donation = await tx.donation.findFirst({
					where: { gatewayPaymentId: refund.payment_id, status: "SUCCESS" },
				});
				if (!donation) return;

				await tx.donation.update({
					where: { id: donation.id },
					data: {
						status: "REFUNDED",
						refundId: refund.id ?? null,
						refundedAt: new Date(),
					},
				});

				await tx.helpRequest.update({
					where: { id: donation.requestId },
					data: {
						raisedAmount: { decrement: donation.amount },
					},
				});
			});
		}

		return NextResponse.json({ received: true });
	} catch (err) {
		console.error("POST /api/payments/webhook error:", err);
		return NextResponse.json(
			{ error: "Webhook processing error." },
			{ status: 500 },
		);
	}
}
