import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { getDashboardPathForRole, syncUserWithPrisma } from "@/lib/auth";
import { logAuditEvent } from "@/lib/audit";
import { getClientIp } from "@/lib/rate-limit";

function getSafeNextPath(nextParam: string | null): string | null {
	if (!nextParam) return null;
	if (nextParam.startsWith("/") && !nextParam.startsWith("//")) {
		return nextParam;
	}
	return null;
}

export async function GET(request: NextRequest) {
	const { searchParams, origin } = new URL(request.url);
	const code = searchParams.get("code");
	const nextPath = getSafeNextPath(searchParams.get("next"));

	if (code) {
		const supabase = await createClient();
		const { data, error } = await supabase.auth.exchangeCodeForSession(code);

		if (!error && data.user) {
			try {
				const synced = await syncUserWithPrisma(data.user);
				await logAuditEvent({
					actorId: synced.id,
					action: "AUTH_CALLBACK_VERIFIED",
					entityType: "User",
					entityId: synced.id,
					ipAddress: getClientIp(request),
				});

				if (nextPath) {
					return NextResponse.redirect(`${origin}${nextPath}`);
				}
				return NextResponse.redirect(
					`${origin}${getDashboardPathForRole(synced.role)}`,
				);
			} catch (syncError) {
				console.error("Failed to sync user on auth callback:", syncError);
			}
		}
	}

	return NextResponse.redirect(`${origin}/login?error=auth_callback_failed`);
}
