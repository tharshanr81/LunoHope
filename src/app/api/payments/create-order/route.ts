import crypto from "node:crypto";
import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getCurrentUser } from "@/lib/auth";
import { createDonationOrderSchema } from "@/lib/validation";
import {
	checkRateLimit,
	getClientIp,
	rateLimitResponse,
} from "@/lib/rate-limit";
import {
	computeHmacSha256,
	getPaymentSecret,
	isRazorpayConfigured,
} from "@/lib/payments";
import { logAuditEvent } from "@/lib/audit";

export async function POST(request: NextRequest) {
	const ip = getClientIp(request);
	const rl = checkRateLimit(`create-order:${ip}`, 15, 60_000);
	if (!rl.allowed) return rateLimitResponse(rl.retryAfterSeconds);

	try {
		const body = await request.json();
		const parsed = createDonationOrderSchema.safeParse(body);
		if (!parsed.success) {
			return NextResponse.json(
				{
					error: "Invalid donation details.",
					details: parsed.error.flatten().fieldErrors,
				},
				{ status: 400 },
			);
		}

		const data = parsed.data;
		const currentUser = await getCurrentUser();

		const helpRequest = await prisma.helpRequest.findUnique({
			where: { id: data.requestId },
			select: {
				id: true,
				title: true,
				status: true,
				isVerified: true,
			},
		});

		if (
			!helpRequest ||
			helpRequest.status !== "APPROVED" ||
			!helpRequest.isVerified
		) {
			return NextResponse.json(
				{ error: "This campaign is not currently accepting donations." },
				{ status: 400 },
			);
		}

		const amountPaise = Math.round(data.amount * 100);
		let gatewayOrderId = `order_test_${crypto.randomBytes(10).toString("hex")}`;
		let provider = "test_sandbox";
		let keyId: string | null = null;

		if (isRazorpayConfigured()) {
			const rzpKey = process.env.RAZORPAY_KEY_ID!;
			const rzpSecret = process.env.RAZORPAY_KEY_SECRET!;
			const authHeader = Buffer.from(`${rzpKey}:${rzpSecret}`).toString(
				"base64",
			);

			const rzpRes = await fetch("https://api.razorpay.com/v1/orders", {
				method: "POST",
				headers: {
					Authorization: `Basic ${authHeader}`,
					"Content-Type": "application/json",
				},
				body: JSON.stringify({
					amount: amountPaise,
					currency: "INR",
					receipt: `lh_${Date.now()}`,
					notes: {
						requestId: helpRequest.id,
						donorId: currentUser?.id ?? "guest",
					},
				}),
			});

			if (!rzpRes.ok) {
				console.error("Razorpay order creation failed:", await rzpRes.text());
				return NextResponse.json(
					{ error: "Failed to initialize payment gateway order." },
					{ status: 502 },
				);
			}

			const rzpOrder = (await rzpRes.json()) as { id: string };
			gatewayOrderId = rzpOrder.id;
			provider = "razorpay";
			keyId = rzpKey;
		}

		const donation = await prisma.donation.create({
			data: {
				amount: data.amount,
				anonymous: data.anonymous,
				showNamePublicly: data.anonymous ? false : data.showNamePublicly,
				paymentMethod: data.paymentMethod,
				paymentProvider: provider,
				gatewayOrderId,
				status: "PENDING",
				donorId: currentUser?.id ?? null,
				donorName: data.donorName ?? currentUser?.fullName ?? null,
				donorEmail: data.donorEmail ?? currentUser?.email ?? null,
				donorPhone: data.donorPhone ?? currentUser?.phone ?? null,
				requestId: helpRequest.id,
			},
		});

		await logAuditEvent({
			actorId: currentUser?.id ?? null,
			action: "PAYMENT_ORDER_CREATED",
			entityType: "Donation",
			entityId: donation.id,
			details: {
				amount: data.amount,
				provider,
				requestId: helpRequest.id,
			},
			ipAddress: ip,
		});

		// In test_sandbox mode (no live Razorpay keys), provide a test payment token
		// so the test-mode checkout can complete signature verification on the server.
		const testSandboxPayload =
			provider === "test_sandbox"
				? (() => {
						const testPaymentId = `pay_test_${crypto.randomBytes(8).toString("hex")}`;
						const testSignature = computeHmacSha256(
							`${gatewayOrderId}|${testPaymentId}`,
							getPaymentSecret(),
						);
						return {
							gatewayPaymentId: testPaymentId,
							gatewaySignature: testSignature,
						};
					})()
				: null;

		return NextResponse.json(
			{
				donationId: donation.id,
				gatewayOrderId,
				amountPaise,
				currency: "INR",
				provider,
				keyId,
				requestTitle: helpRequest.title,
				testSandboxPayload,
			},
			{ status: 201 },
		);
	} catch (err) {
		console.error("POST /api/payments/create-order error:", err);
		return NextResponse.json(
			{ error: "Failed to create payment order." },
			{ status: 500 },
		);
	}
}
