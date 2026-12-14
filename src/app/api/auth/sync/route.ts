import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { getDashboardPathForRole, syncUserWithPrisma } from "@/lib/auth";
import { logAuditEvent } from "@/lib/audit";
import { getClientIp } from "@/lib/rate-limit";

export async function POST(request: NextRequest) {
	try {
		const supabase = await createClient();
		const {
			data: { user },
			error,
		} = await supabase.auth.getUser();

		if (error || !user) {
			return NextResponse.json(
				{ error: "Not authenticated." },
				{ status: 401 },
			);
		}

		const syncedUser = await syncUserWithPrisma(user);

		if (syncedUser.isSuspended) {
			await supabase.auth.signOut();
			return NextResponse.json(
				{ error: "Your account has been suspended. Please contact support." },
				{ status: 403 },
			);
		}

		await logAuditEvent({
			actorId: syncedUser.id,
			action: "USER_LOGIN_SYNC",
			entityType: "User",
			entityId: syncedUser.id,
			ipAddress: getClientIp(request),
		});

		return NextResponse.json({
			user: syncedUser,
			redirectTo: getDashboardPathForRole(syncedUser.role),
		});
	} catch (err) {
		console.error("Auth sync error:", err);
		return NextResponse.json(
			{ error: "Failed to synchronize user profile." },
			{ status: 500 },
		);
	}
}
