import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getCurrentUser, requireApiUser } from "@/lib/auth";
import { updateHelpRequestSchema } from "@/lib/validation";
import { logAuditEvent } from "@/lib/audit";
import { getClientIp } from "@/lib/rate-limit";

export async function GET(
	_request: NextRequest,
	context: { params: Promise<{ id: string }> },
) {
	try {
		const { id } = await context.params;
		const currentUser = await getCurrentUser();

		const helpRequest = await prisma.helpRequest.findUnique({
			where: { id },
			include: {
				requester: {
					select: {
						id: true,
						fullName: true,
						emailVerified: true,
						phone: true,
					},
				},
				updates: {
					orderBy: { createdAt: "desc" },
				},
				documents: {
					select: {
						id: true,
						title: true,
						createdAt: true,
						mimeType: true,
						isPublic: true,
					},
				},
				_count: {
					select: {
						donations: { where: { status: "SUCCESS" } },
					},
				},
			},
		});

		if (!helpRequest) {
			return NextResponse.json(
				{ error: "Help request not found." },
				{ status: 404 },
			);
		}

		const isOwner = currentUser?.id === helpRequest.requesterId;
		const isAdmin = currentUser?.role === "ADMIN";
		const isPublic =
			(helpRequest.status === "APPROVED" ||
				helpRequest.status === "COMPLETED") &&
			helpRequest.isVerified;

		if (!isPublic && !isOwner && !isAdmin) {
			return NextResponse.json(
				{ error: "Help request not found." },
				{ status: 404 },
			);
		}

		// Never expose private requester phone or private document URLs to public callers
		return NextResponse.json({
			request: {
				id: helpRequest.id,
				title: helpRequest.title,
				description: helpRequest.description,
				category: helpRequest.category,
				goalAmount: Number(helpRequest.goalAmount),
				raisedAmount: Number(helpRequest.raisedAmount),
				lastDate: helpRequest.lastDate,
				status: helpRequest.status,
				coverImage: helpRequest.coverImage,
				situationImages: helpRequest.situationImages,
				location: helpRequest.location,
				isVerified: helpRequest.isVerified,
				beneficiaryName: helpRequest.beneficiaryName,
				beneficiaryAge: helpRequest.beneficiaryAge,
				rejectionReason: isOwner || isAdmin ? helpRequest.rejectionReason : null,
				isFoodDonation: helpRequest.isFoodDonation,
				foodQuantity: helpRequest.foodQuantity,
				pickupAddress: helpRequest.pickupAddress,
				pickupWindow: helpRequest.pickupWindow,
				createdAt: helpRequest.createdAt,
				updatedAt: helpRequest.updatedAt,
				supportersCount: helpRequest._count.donations,
				requester: {
					id: helpRequest.requester.id,
					fullName: helpRequest.requester.fullName,
					emailVerified: helpRequest.requester.emailVerified,
					phone: isAdmin ? helpRequest.requester.phone : undefined,
				},
				updates: helpRequest.updates,
				// Public sees document titles & count only; owner/admin can request signed URLs via /api/documents/[id]
				documents: helpRequest.documents,
			},
		});
	} catch (err) {
		console.error("GET /api/requests/[id] error:", err);
		return NextResponse.json(
			{ error: "Failed to load help request." },
			{ status: 500 },
		);
	}
}

export async function PATCH(
	request: NextRequest,
	context: { params: Promise<{ id: string }> },
) {
	const auth = await requireApiUser();
	if (auth.errorResponse) return auth.errorResponse;

	const { id } = await context.params;
	const existing = await prisma.helpRequest.findUnique({ where: { id } });

	if (!existing) {
		return NextResponse.json(
			{ error: "Help request not found." },
			{ status: 404 },
		);
	}

	const isOwner = existing.requesterId === auth.user.id;
	const isAdmin = auth.user.role === "ADMIN";
	if (!isOwner && !isAdmin) {
		return NextResponse.json(
			{ error: "You do not have permission to edit this request." },
			{ status: 403 },
		);
	}

	try {
		const body = await request.json();

		if (body.markCompleted === true) {
			if (existing.status !== "APPROVED") {
				return NextResponse.json(
					{ error: "Only approved requests can be marked as completed." },
					{ status: 400 },
				);
			}
			const completed = await prisma.helpRequest.update({
				where: { id },
				data: { status: "COMPLETED" },
			});
			await logAuditEvent({
				actorId: auth.user.id,
				action: "HELP_REQUEST_COMPLETED",
				entityType: "HelpRequest",
				entityId: id,
				ipAddress: getClientIp(request),
			});
			return NextResponse.json({
				request: {
					...completed,
					goalAmount: Number(completed.goalAmount),
					raisedAmount: Number(completed.raisedAmount),
				},
			});
		}

		if (existing.status !== "PENDING" && existing.status !== "REJECTED") {
			return NextResponse.json(
				{
					error:
						"Approved or completed requests cannot be edited directly. Please post an update instead.",
				},
				{ status: 400 },
			);
		}

		const parsed = updateHelpRequestSchema.safeParse(body);
		if (!parsed.success) {
			return NextResponse.json(
				{
					error: "Invalid update payload.",
					details: parsed.error.flatten().fieldErrors,
				},
				{ status: 400 },
			);
		}

		const data = parsed.data;
		const updated = await prisma.helpRequest.update({
			where: { id },
			data: {
				...(data.title !== undefined && { title: data.title }),
				...(data.description !== undefined && { description: data.description }),
				...(data.category !== undefined && { category: data.category }),
				...(data.goalAmount !== undefined && { goalAmount: data.goalAmount }),
				...(data.location !== undefined && { location: data.location }),
				...(data.lastDate !== undefined && {
					lastDate: data.lastDate ? new Date(data.lastDate) : null,
				}),
				...(data.beneficiaryName !== undefined && {
					beneficiaryName: data.beneficiaryName,
				}),
				...(data.beneficiaryAge !== undefined && {
					beneficiaryAge: data.beneficiaryAge,
				}),
				...(data.coverImage !== undefined && { coverImage: data.coverImage }),
				...(data.situationImages !== undefined && {
					situationImages: data.situationImages,
				}),
				...(data.isFoodDonation !== undefined && {
					isFoodDonation: data.isFoodDonation,
				}),
				...(data.foodQuantity !== undefined && {
					foodQuantity: data.foodQuantity,
				}),
				...(data.pickupAddress !== undefined && {
					pickupAddress: data.pickupAddress,
				}),
				...(data.pickupWindow !== undefined && {
					pickupWindow: data.pickupWindow,
				}),
				// Re-submit rejected requests for verification
				...(existing.status === "REJECTED" && {
					status: "PENDING",
					rejectionReason: null,
					isVerified: false,
				}),
			},
		});

		await logAuditEvent({
			actorId: auth.user.id,
			action: "HELP_REQUEST_UPDATED",
			entityType: "HelpRequest",
			entityId: id,
			ipAddress: getClientIp(request),
		});

		return NextResponse.json({
			request: {
				...updated,
				goalAmount: Number(updated.goalAmount),
				raisedAmount: Number(updated.raisedAmount),
			},
		});
	} catch (err) {
		console.error("PATCH /api/requests/[id] error:", err);
		return NextResponse.json(
			{ error: "Failed to update help request." },
			{ status: 500 },
		);
	}
}
