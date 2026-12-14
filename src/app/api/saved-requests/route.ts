import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireApiUser } from "@/lib/auth";

export async function GET() {
	const auth = await requireApiUser();
	if (auth.errorResponse) return auth.errorResponse;

	try {
		const saved = await prisma.savedRequest.findMany({
			where: { userId: auth.user.id },
			orderBy: { createdAt: "desc" },
			include: {
				request: {
					include: {
						_count: {
							select: {
								donations: { where: { status: "SUCCESS" } },
							},
						},
					},
				},
			},
		});

		return NextResponse.json({
			savedRequests: saved.map((s) => ({
				id: s.id,
				savedAt: s.createdAt,
				request: {
					...s.request,
					goalAmount: Number(s.request.goalAmount),
					raisedAmount: Number(s.request.raisedAmount),
					supportersCount: s.request._count.donations,
				},
			})),
		});
	} catch (err) {
		console.error("GET /api/saved-requests error:", err);
		return NextResponse.json(
			{ error: "Failed to load saved requests." },
			{ status: 500 },
		);
	}
}

export async function POST(request: NextRequest) {
	const auth = await requireApiUser();
	if (auth.errorResponse) return auth.errorResponse;

	try {
		const body = await request.json();
		const requestId = typeof body?.requestId === "string" ? body.requestId : "";

		if (!requestId) {
			return NextResponse.json(
				{ error: "requestId is required." },
				{ status: 400 },
			);
		}

		const existing = await prisma.savedRequest.findUnique({
			where: {
				userId_requestId: {
					userId: auth.user.id,
					requestId,
				},
			},
		});

		if (existing) {
			await prisma.savedRequest.delete({ where: { id: existing.id } });
			return NextResponse.json({ saved: false });
		}

		const helpRequest = await prisma.helpRequest.findUnique({
			where: { id: requestId },
			select: { id: true },
		});
		if (!helpRequest) {
			return NextResponse.json(
				{ error: "Help request not found." },
				{ status: 404 },
			);
		}

		await prisma.savedRequest.create({
			data: {
				userId: auth.user.id,
				requestId,
			},
		});

		return NextResponse.json({ saved: true }, { status: 201 });
	} catch (err) {
		console.error("POST /api/saved-requests error:", err);
		return NextResponse.json(
			{ error: "Failed to update saved requests." },
			{ status: 500 },
		);
	}
}
