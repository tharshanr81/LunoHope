import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireApiUser } from "@/lib/auth";

export async function GET() {
	const auth = await requireApiUser();
	if (auth.errorResponse) return auth.errorResponse;

	try {
		const notifications = await prisma.notification.findMany({
			where: { userId: auth.user.id },
			orderBy: { createdAt: "desc" },
			take: 50,
		});

		const unreadCount = notifications.filter((n) => !n.isRead).length;
		return NextResponse.json({ notifications, unreadCount });
	} catch (err) {
		console.error("GET /api/notifications error:", err);
		return NextResponse.json(
			{ error: "Failed to load notifications." },
			{ status: 500 },
		);
	}
}

export async function PATCH(request: NextRequest) {
	const auth = await requireApiUser();
	if (auth.errorResponse) return auth.errorResponse;

	try {
		const body = await request.json().catch(() => ({}));
		const notificationId =
			typeof body?.id === "string" ? body.id : undefined;

		if (notificationId) {
			await prisma.notification.updateMany({
				where: { id: notificationId, userId: auth.user.id },
				data: { isRead: true },
			});
		} else {
			await prisma.notification.updateMany({
				where: { userId: auth.user.id, isRead: false },
				data: { isRead: true },
			});
		}

		return NextResponse.json({ success: true });
	} catch (err) {
		console.error("PATCH /api/notifications error:", err);
		return NextResponse.json(
			{ error: "Failed to update notifications." },
			{ status: 500 },
		);
	}
}
