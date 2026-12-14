import { NextResponse } from "next/server";
import type { User as SupabaseUser } from "@supabase/supabase-js";
import { prisma } from "@/lib/prisma";
import { createClient } from "@/lib/supabase/server";
import type { User, UserRole } from "@/generated/prisma/client";

export type SafeUser = Omit<User, "password">;

const ALLOWED_SIGNUP_ROLES: ReadonlySet<UserRole> = new Set([
	"DONOR",
	"REQUESTER",
]);

export function sanitizeSignupRole(rawRole: unknown): UserRole {
	if (typeof rawRole === "string") {
		const upper = rawRole.trim().toUpperCase();
		if (upper === "DONOR") return "DONOR";
		if (upper === "REQUESTER") return "REQUESTER";
	}
	return "REQUESTER";
}

export function getDashboardPathForRole(role: UserRole): string {
	switch (role) {
		case "ADMIN":
			return "/admin";
		case "DONOR":
			return "/donor-dashboard";
		case "REQUESTER":
		default:
			return "/dashboard";
	}
}

export function stripSensitiveUserFields(user: User): SafeUser {
	// eslint-disable-next-line @typescript-eslint/no-unused-vars
	const { password: _password, ...safeUser } = user;
	return safeUser;
}

/**
 * Synchronizes an authenticated Supabase user with the Prisma User table.
 * Never allows privilege escalation to ADMIN via user_metadata.
 */
export async function syncUserWithPrisma(
	supabaseUser: SupabaseUser,
): Promise<SafeUser> {
	const email = (supabaseUser.email ?? "").trim().toLowerCase();
	if (!email) {
		throw new Error("Authenticated user is missing an email address.");
	}

	const metadata = (supabaseUser.user_metadata ?? {}) as Record<
		string,
		unknown
	>;
	const fullName =
		typeof metadata.full_name === "string" && metadata.full_name.trim()
			? metadata.full_name.trim()
			: email.split("@")[0] || "LunoHope User";
	const phone =
		typeof metadata.phone === "string" && metadata.phone.trim()
			? metadata.phone.trim()
			: null;
	const requestedRole = sanitizeSignupRole(metadata.role);
	const emailVerified = Boolean(supabaseUser.email_confirmed_at);

	const existingBySupabaseId = await prisma.user.findUnique({
		where: { supabaseId: supabaseUser.id },
	});

	if (existingBySupabaseId) {
		if (
			existingBySupabaseId.emailVerified !== emailVerified ||
			existingBySupabaseId.email !== email
		) {
			const updated = await prisma.user.update({
				where: { id: existingBySupabaseId.id },
				data: {
					email,
					emailVerified,
				},
			});
			return stripSensitiveUserFields(updated);
		}
		return stripSensitiveUserFields(existingBySupabaseId);
	}

	const existingByEmail = await prisma.user.findUnique({
		where: { email },
	});

	if (existingByEmail) {
		const updated = await prisma.user.update({
			where: { id: existingByEmail.id },
			data: {
				supabaseId: supabaseUser.id,
				emailVerified: existingByEmail.emailVerified || emailVerified,
			},
		});
		return stripSensitiveUserFields(updated);
	}

	const safeRole: UserRole = ALLOWED_SIGNUP_ROLES.has(requestedRole)
		? requestedRole
		: "REQUESTER";

	const created = await prisma.user.create({
		data: {
			supabaseId: supabaseUser.id,
			email,
			fullName,
			phone,
			role: safeRole,
			emailVerified,
		},
	});

	return stripSensitiveUserFields(created);
}

/**
 * Returns the currently authenticated and synced user, or null if unauthenticated.
 */
export async function getCurrentUser(): Promise<SafeUser | null> {
	const supabase = await createClient();
	const {
		data: { user },
		error,
	} = await supabase.auth.getUser();

	if (error || !user) {
		return null;
	}

	try {
		return await syncUserWithPrisma(user);
	} catch {
		return null;
	}
}

export type AuthGuardResult =
	| { user: SafeUser; errorResponse: null }
	| { user: null; errorResponse: NextResponse };

/**
 * Route Handler guard requiring an authenticated, non-suspended user.
 */
export async function requireApiUser(
	allowedRoles?: UserRole[],
): Promise<AuthGuardResult> {
	const user = await getCurrentUser();

	if (!user) {
		return {
			user: null,
			errorResponse: NextResponse.json(
				{ error: "Authentication required." },
				{ status: 401 },
			),
		};
	}

	if (user.isSuspended) {
		return {
			user: null,
			errorResponse: NextResponse.json(
				{ error: "Your account has been suspended. Please contact support." },
				{ status: 403 },
			),
		};
	}

	if (allowedRoles && !allowedRoles.includes(user.role)) {
		return {
			user: null,
			errorResponse: NextResponse.json(
				{ error: "You do not have permission to perform this action." },
				{ status: 403 },
			),
		};
	}

	return { user, errorResponse: null };
}
