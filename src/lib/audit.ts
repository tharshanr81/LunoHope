import { prisma } from "@/lib/prisma";
import type { Prisma } from "@/generated/prisma/client";

type AuditLogInput = {
	actorId?: string | null;
	action: string;
	entityType: string;
	entityId?: string | null;
	details?: Prisma.InputJsonValue;
	ipAddress?: string | null;
};

export async function logAuditEvent(input: AuditLogInput): Promise<void> {
	try {
		await prisma.auditLog.create({
			data: {
				actorId: input.actorId ?? null,
				action: input.action,
				entityType: input.entityType,
				entityId: input.entityId ?? null,
				details: input.details ?? undefined,
				ipAddress: input.ipAddress ?? null,
			},
		});
	} catch (error) {
		// Audit logging should never crash the primary user flow
		console.error("Failed to write audit log:", error);
	}
}
