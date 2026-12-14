import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireApiUser, stripSensitiveUserFields } from "@/lib/auth";
import { logAuditEvent } from "@/lib/audit";
import { getClientIp } from "@/lib/rate-limit";

export async function PATCH(
	request: NextRequest,
	context: { params: Promise<{ id: string }> },
) {
	const auth = await requireApiUser(["ADMIN"]);
	if (auth.errorResponse) return auth.errorResponse;

	const { id } = await context.params;
	if (id === auth.user.id) {
		return NextResponse.json(
			{ error: "You cannot suspend or demote your own admin account." },
			{ status: 400 },
		);
	}

	try {
		const body = await request.json();
		const data: Record<string, unknown> = {};

		if (typeof body.isSuspended === "boolean") {
			data.isSuspended = body.isSuspended;
		}
		if (typeof body.emailVerified === "boolean") {
			data.emailVerified = body.emailVerified;
		}
		if (
			body.role === "DONOR" ||
			body.role === "REQUESTER" ||
			body.role === "ADMIN"
		) {
			data.role = body.role;
		}

		const updated = await prisma.user.update({
			where: { id },
			data,
		});

		await logAuditEvent({
			actorId: auth.user.id,
			action: "ADMIN_USER_UPDATED",
			entityType: "User",
			entityId: id,
			details: data as Record<string, boolean | string>,
			ipAddress: getClientIp(request),
		});

		return NextResponse.json({ user: stripSensitiveUserFields(updated) });
	} catch (err) {
		console.error("PATCH /api/admin/users/[id] error:", err);
		return NextResponse.json(
			{ error: "Failed to update user." },
			{ status: 500 },
		);
	}
}
