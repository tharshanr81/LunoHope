import { NextRequest, NextResponse } from "next/server";

type RateLimitEntry = {
	count: number;
	resetAt: number;
};

const store = new Map<string, RateLimitEntry>();

export function getClientIp(request: NextRequest): string {
	const forwarded = request.headers.get("x-forwarded-for");
	if (forwarded) {
		return forwarded.split(",")[0]?.trim() || "unknown";
	}
	return request.headers.get("x-real-ip") ?? "unknown";
}

export function checkRateLimit(
	key: string,
	limit: number,
	windowMs: number,
): { allowed: boolean; retryAfterSeconds: number } {
	const now = Date.now();
	const current = store.get(key);

	if (!current || current.resetAt <= now) {
		store.set(key, { count: 1, resetAt: now + windowMs });
		return { allowed: true, retryAfterSeconds: 0 };
	}

	if (current.count >= limit) {
		const retryAfterSeconds = Math.max(
			1,
			Math.ceil((current.resetAt - now) / 1000),
		);
		return { allowed: false, retryAfterSeconds };
	}

	current.count += 1;
	store.set(key, current);
	return { allowed: true, retryAfterSeconds: 0 };
}

export function rateLimitResponse(retryAfterSeconds: number): NextResponse {
	return NextResponse.json(
		{
			error: "Too many requests. Please try again shortly.",
		},
		{
			status: 429,
			headers: {
				"Retry-After": String(retryAfterSeconds),
			},
		},
	);
}
