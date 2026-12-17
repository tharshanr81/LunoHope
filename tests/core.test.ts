import { describe, it } from "node:test";
import assert from "node:assert/strict";

import {
	computeHmacSha256,
	verifyHmacSignature,
	generateReceiptNumber,
} from "../src/lib/payments";
import {
	validateFileMagicBytes,
	sanitizeFileName,
} from "../src/lib/storage";
import { checkRateLimit } from "../src/lib/rate-limit";
import {
	formatINR,
	formatCompactINR,
	sanitizeText,
} from "../src/lib/format";
import {
	createHelpRequestSchema,
	createDonationOrderSchema,
	contactMessageSchema,
} from "../src/lib/validation";

describe("Security & Payment Verification", () => {
	it("verifies valid HMAC-SHA256 payment signature and rejects tampered ones", () => {
		const secret = "test_secret_key";
		const payload = "order_123|pay_456";
		const sig = computeHmacSha256(payload, secret);

		assert.equal(verifyHmacSignature(payload, sig, secret), true);
		assert.equal(verifyHmacSignature("order_123|pay_999", sig, secret), false);
		assert.equal(verifyHmacSignature(payload, "invalid_sig", secret), false);
	});

	it("generates unique LH-YYYY-XXXXXX receipt numbers", () => {
		const r1 = generateReceiptNumber();
		const r2 = generateReceiptNumber();
		assert.match(r1, /^LH-\d{4}-\d{6}$/);
		assert.notEqual(r1, r2);
	});

	it("validates file magic bytes and rejects spoofed content", () => {
		const pdfBuf = Buffer.from("%PDF-1.7 sample");
		const pngBuf = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a]);
		const exeBuf = Buffer.from("MZ\x90\x00fake-pdf");

		assert.equal(validateFileMagicBytes(pdfBuf, "application/pdf"), true);
		assert.equal(validateFileMagicBytes(pngBuf, "image/png"), true);
		assert.equal(validateFileMagicBytes(exeBuf, "application/pdf"), false);
		assert.equal(validateFileMagicBytes(exeBuf, "image/jpeg"), false);
	});

	it("sanitizes filenames against path traversal", () => {
		const clean = sanitizeFileName("../../etc/passwd?.pdf");
		assert.equal(clean.includes("/"), false);
		assert.equal(clean.includes(".."), true); // dots allowed, slashes stripped
	});

	it("enforces rate limiting after threshold", () => {
		const key = `test-rl-${Date.now()}`;
		assert.equal(checkRateLimit(key, 2, 10_000).allowed, true);
		assert.equal(checkRateLimit(key, 2, 10_000).allowed, true);
		const third = checkRateLimit(key, 2, 10_000);
		assert.equal(third.allowed, false);
		assert.ok(third.retryAfterSeconds >= 1);
	});
});

describe("Input Validation & Formatting", () => {
	it("strips HTML angle brackets in sanitized text", () => {
		assert.equal(sanitizeText("  <script>alert(1)</script>Hello  "), "scriptalert(1)/scriptHello");
	});

	it("validates help request creation payload", () => {
		const valid = createHelpRequestSchema.safeParse({
			title: "Emergency Heart Surgery",
			description: "Urgent medical support needed for a 2 year old child in Chennai.",
			category: "MEDICAL",
			goalAmount: 100000,
			location: "Chennai",
		});
		assert.equal(valid.success, true);

		const invalid = createHelpRequestSchema.safeParse({
			title: "Hi",
			description: "Too short",
			category: "INVALID",
			goalAmount: 10,
			location: "X",
		});
		assert.equal(invalid.success, false);
	});

	it("validates donation order payload", () => {
		const valid = createDonationOrderSchema.safeParse({
			requestId: "req_123",
			amount: 500,
			anonymous: true,
			paymentMethod: "UPI",
		});
		assert.equal(valid.success, true);

		const tooLow = createDonationOrderSchema.safeParse({
			requestId: "req_123",
			amount: 1,
		});
		assert.equal(tooLow.success, false);
	});

	it("validates contact message payload", () => {
		const res = contactMessageSchema.safeParse({
			name: "Arun",
			email: "ARUN@Example.com",
			subject: "Support Inquiry",
			message: "I need help verifying my donation receipt.",
		});
		assert.equal(res.success, true);
		if (res.success) {
			assert.equal(res.data.email, "arun@example.com");
		}
	});

	it("formats Indian Rupee amounts accurately", () => {
		assert.equal(formatINR(100000), "₹1,00,000");
		assert.equal(formatCompactINR(1850000), "₹18.5L");
	});
});
