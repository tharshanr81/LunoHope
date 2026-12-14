import "dotenv/config";
import assert from "node:assert/strict";
import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "../src/generated/prisma/client.ts";
import {
	computeHmacSha256,
	generateReceiptNumber,
	getPaymentSecret,
	verifyHmacSignature,
} from "../src/lib/payments.ts";

const adapter = new PrismaPg({ connectionString: process.env.DATABASE_URL });
const prisma = new PrismaClient({ adapter });

async function runE2E() {
	const suffix = Date.now();
	let requesterId = "";
	let donorId = "";
	let adminId = "";
	let requestId = "";
	let donationId = "";

	try {
		// 1. Create Requester, Donor, Admin
		const [requester, donor, admin] = await Promise.all([
			prisma.user.create({
				data: {
					fullName: "E2E Requester",
					email: `e2e-req-${suffix}@lunohope.test`,
					role: "REQUESTER",
					emailVerified: true,
				},
			}),
			prisma.user.create({
				data: {
					fullName: "E2E Donor",
					email: `e2e-donor-${suffix}@lunohope.test`,
					role: "DONOR",
					emailVerified: true,
				},
			}),
			prisma.user.create({
				data: {
					fullName: "E2E Admin",
					email: `e2e-admin-${suffix}@lunohope.test`,
					role: "ADMIN",
					emailVerified: true,
				},
			}),
		]);

		requesterId = requester.id;
		donorId = donor.id;
		adminId = admin.id;

		// 2. Requester submits help request (PENDING, unverified)
		const req = await prisma.helpRequest.create({
			data: {
				title: `E2E Medical Support ${suffix}`,
				description: "End-to-end test campaign for medical assistance.",
				category: "MEDICAL",
				goalAmount: 50000,
				location: "Chennai",
				requesterId,
				status: "PENDING",
				isVerified: false,
			},
		});
		requestId = req.id;

		// Verify unapproved request is NOT returned by public query
		const publicBefore = await prisma.helpRequest.findFirst({
			where: { id: requestId, status: "APPROVED", isVerified: true },
		});
		assert.equal(publicBefore, null);

		// 3. Admin verifies & approves request
		await prisma.helpRequest.update({
			where: { id: requestId },
			data: {
				status: "APPROVED",
				isVerified: true,
				verifiedAt: new Date(),
				verifiedById: adminId,
			},
		});

		const publicAfter = await prisma.helpRequest.findFirst({
			where: { id: requestId, status: "APPROVED", isVerified: true },
		});
		assert.ok(publicAfter);

		// 4. Donor creates test payment order & verifies signature transactionally
		const orderId = `order_e2e_${suffix}`;
		const paymentId = `pay_e2e_${suffix}`;
		const signature = computeHmacSha256(
			`${orderId}|${paymentId}`,
			getPaymentSecret(),
		);

		assert.equal(
			verifyHmacSignature(`${orderId}|${paymentId}`, signature, getPaymentSecret()),
			true,
		);

		const donation = await prisma.donation.create({
			data: {
				amount: 2500,
				donorId,
				requestId,
				gatewayOrderId: orderId,
				status: "PENDING",
				paymentProvider: "test_sandbox",
			},
		});
		donationId = donation.id;

		const receiptNumber = generateReceiptNumber();
		await prisma.$transaction(async (tx) => {
			await tx.donation.update({
				where: { id: donationId },
				data: {
					status: "SUCCESS",
					paymentId,
					gatewayPaymentId: paymentId,
					gatewaySignature: signature,
					receiptNumber,
				},
			});
			await tx.helpRequest.update({
				where: { id: requestId },
				data: { raisedAmount: { increment: 2500 } },
			});
		});

		const updatedReq = await prisma.helpRequest.findUnique({
			where: { id: requestId },
		});
		assert.equal(Number(updatedReq?.raisedAmount), 2500);

		const verifiedDonation = await prisma.donation.findUnique({
			where: { id: donationId },
		});
		assert.equal(verifiedDonation?.status, "SUCCESS");
		assert.equal(verifiedDonation?.receiptNumber, receiptNumber);

		console.log("E2E workflow test PASSED:", {
			requestId,
			donationId,
			receiptNumber,
		});
	} finally {
		// Cleanup test records in reverse dependency order
		if (donationId) {
			await prisma.donation.deleteMany({ where: { id: donationId } });
		}
		if (requestId) {
			await prisma.helpRequest.deleteMany({ where: { id: requestId } });
		}
		await prisma.user.deleteMany({
			where: { id: { in: [requesterId, donorId, adminId].filter(Boolean) } },
		});
		await prisma.$disconnect();
	}
}

runE2E().catch((err) => {
	console.error("E2E workflow test FAILED:", err);
	process.exit(1);
});
