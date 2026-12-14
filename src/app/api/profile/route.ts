import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireApiUser, stripSensitiveUserFields } from "@/lib/auth";
import { updateProfileSchema } from "@/lib/validation";
import { logAuditEvent } from "@/lib/audit";
import { getClientIp } from "@/lib/rate-limit";

export async function GET() {
	const auth = await requireApiUser();
	if (auth.errorResponse) return auth.errorResponse;

	const donationsCount = await prisma.donation.count({
		where: { donorId: auth.user.id, status: "SUCCESS" },
	});

	return NextResponse.json({
		user: auth.user,
		donationsCount,
	});
}

export async function PATCH(request: NextRequest) {
	const auth = await requireApiUser();
	if (auth.errorResponse) return auth.errorResponse;

	try {
		const body = await request.json();
		const parsed = updateProfileSchema.safeParse(body);
		if (!parsed.success) {
			return NextResponse.json(
				{
					error: "Invalid profile data.",
					details: parsed.error.flatten().fieldErrors,
				},
				{ status: 400 },
			);
		}

		const data = parsed.data;
		const updated = await prisma.user.update({
			where: { id: auth.user.id },
			data: {
				...(data.fullName !== undefined && { fullName: data.fullName }),
				...(data.phone !== undefined && { phone: data.phone }),
				...(data.location !== undefined && { location: data.location }),
				...(data.gender !== undefined && { gender: data.gender }),
				...(data.profileImage !== undefined && {
					profileImage: data.profileImage,
				}),
				...(data.notificationPreferences !== undefined && {
					notificationPreferences: data.notificationPreferences,
				}),
			},
		});

		await logAuditEvent({
			actorId: auth.user.id,
			action: "PROFILE_UPDATED",
			entityType: "User",
			entityId: auth.user.id,
			ipAddress: getClientIp(request),
		});

		return NextResponse.json({ user: stripSensitiveUserFields(updated) });
	} catch (err) {
		console.error("PATCH /api/profile error:", err);
		return NextResponse.json(
			{ error: "Failed to update profile." },
			{ status: 500 },
		);
	}
}
