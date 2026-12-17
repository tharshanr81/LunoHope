import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireApiUser } from "@/lib/auth";
import type { ContactMessageStatus, Prisma } from "@/generated/prisma/client";

export async function GET(request: NextRequest) {
	const auth = await requireApiUser(["ADMIN"]);
	if (auth.errorResponse) return auth.errorResponse;

	try {
		const { searchParams } = new URL(request.url);
		const q = (searchParams.get("q") ?? "").trim();
		const statusParam = (searchParams.get("status") ?? "").trim().toUpperCase();

		const where: Prisma.ContactMessageWhereInput = {};
		if (
			statusParam === "UNREAD" ||
			statusParam === "REPLIED" ||
			statusParam === "CLOSED"
		) {
			where.status = statusParam as ContactMessageStatus;
		}
		if (q) {
			where.OR = [
				{ name: { contains: q, mode: "insensitive" } },
				{ email: { contains: q, mode: "insensitive" } },
				{ subject: { contains: q, mode: "insensitive" } },
			];
		}

		const [messages, totalCount, unreadCount, repliedCount, closedCount] =
			await Promise.all([
				prisma.contactMessage.findMany({
					where,
					orderBy: { createdAt: "desc" },
				}),
				prisma.contactMessage.count(),
				prisma.contactMessage.count({ where: { status: "UNREAD" } }),
				prisma.contactMessage.count({ where: { status: "REPLIED" } }),
				prisma.contactMessage.count({ where: { status: "CLOSED" } }),
			]);

		return NextResponse.json({
			stats: { totalCount, unreadCount, repliedCount, closedCount },
			messages,
		});
	} catch (err) {
		console.error("GET /api/admin/contact-messages error:", err);
		return NextResponse.json(
			{ error: "Failed to load contact messages." },
			{ status: 500 },
		);
	}
}

export async function PATCH(request: NextRequest) {
	const auth = await requireApiUser(["ADMIN"]);
	if (auth.errorResponse) return auth.errorResponse;

	try {
		const body = await request.json();
		const id = typeof body?.id === "string" ? body.id : undefined;
		const status = typeof body?.status === "string" ? body.status : undefined;
		const adminReply =
			typeof body?.adminReply === "string" ? body.adminReply.trim() : undefined;

		if (body?.markAllRead) {
			await prisma.contactMessage.updateMany({
				where: { status: "UNREAD" },
				data: { status: "CLOSED" },
			});
			return NextResponse.json({ success: true });
		}

		if (!id) {
			return NextResponse.json({ error: "id is required." }, { status: 400 });
		}

		const updated = await prisma.contactMessage.update({
			where: { id },
			data: {
				...(status === "UNREAD" || status === "REPLIED" || status === "CLOSED"
					? { status: status as ContactMessageStatus }
					: {}),
				...(adminReply !== undefined && {
					adminReply,
					repliedAt: new Date(),
					status: "REPLIED",
				}),
			},
		});

		return NextResponse.json({ message: updated });
	} catch (err) {
		console.error("PATCH /api/admin/contact-messages error:", err);
		return NextResponse.json(
			{ error: "Failed to update contact message." },
			{ status: 500 },
		);
	}
}

export async function DELETE(request: NextRequest) {
	const auth = await requireApiUser(["ADMIN"]);
	if (auth.errorResponse) return auth.errorResponse;

	const { searchParams } = new URL(request.url);
	const id = searchParams.get("id");
	if (!id) {
		return NextResponse.json({ error: "id is required." }, { status: 400 });
	}

	await prisma.contactMessage.delete({ where: { id } });
	return NextResponse.json({ success: true });
}
