import crypto from "node:crypto";

export function isRazorpayConfigured(): boolean {
	return Boolean(
		process.env.RAZORPAY_KEY_ID && process.env.RAZORPAY_KEY_SECRET,
	);
}

export function getPaymentSecret(): string {
	return (
		process.env.RAZORPAY_KEY_SECRET ||
		process.env.PAYMENT_TEST_SECRET ||
		"lunohope-local-test-mode-secret"
	);
}

export function computeHmacSha256(payload: string, secret: string): string {
	return crypto.createHmac("sha256", secret).update(payload).digest("hex");
}

export function verifyHmacSignature(
	payload: string,
	providedSignature: string,
	secret: string,
): boolean {
	const expected = computeHmacSha256(payload, secret);
	const expectedBuf = Buffer.from(expected, "utf8");
	const providedBuf = Buffer.from(providedSignature, "utf8");
	if (expectedBuf.length !== providedBuf.length) {
		return false;
	}
	return crypto.timingSafeEqual(expectedBuf, providedBuf);
}

export function generateReceiptNumber(): string {
	const year = new Date().getFullYear();
	const rand = crypto.randomInt(100000, 999999);
	return `LH-${year}-${rand}`;
}
