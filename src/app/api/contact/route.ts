import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { contactMessageSchema } from "@/lib/validation";
import {
	checkRateLimit,
	getClientIp,
	rateLimitResponse,
} from "@/lib/rate-limit";

export async function POST(request: NextRequest) {
	const ip = getClientIp(request);
	const rl = checkRateLimit(`contact:${ip}`, 5, 60_000);
	if (!rl.allowed) return rateLimitResponse(rl.retryAfterSeconds);

	try {
		const body = await request.json();
		const parsed = contactMessageSchema.safeParse(body);
		if (!parsed.success) {
			return NextResponse.json(
				{
					error: "Please fill out all fields with valid information.",
					details: parsed.error.flatten().fieldErrors,
				},
				{ status: 400 },
			);
		}

		const created = await prisma.contactMessage.create({
			data: parsed.data,
		});

		return NextResponse.json(
			{
				success: true,
				id: created.id,
			},
			{ status: 201 },
		);
	} catch (err) {
		console.error("POST /api/contact error:", err);
		return NextResponse.json(
			{ error: "Failed to submit your message." },
			{ status: 500 },
		);
	}
}
