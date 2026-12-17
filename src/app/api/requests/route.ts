import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireApiUser } from "@/lib/auth";
import { createHelpRequestSchema } from "@/lib/validation";
import {
	checkRateLimit,
	getClientIp,
	rateLimitResponse,
} from "@/lib/rate-limit";
import { logAuditEvent } from "@/lib/audit";
import type { Prisma, RequestCategory } from "@/generated/prisma/client";

const VALID_CATEGORIES = new Set<RequestCategory>([
	"MEDICAL",
	"EDUCATION",
	"FOOD",
	"EMERGENCY",
]);

export async function GET(request: NextRequest) {
	try {
		const { searchParams } = new URL(request.url);
		const q = (searchParams.get("q") ?? "").trim();
		const categoryParam = (searchParams.get("category") ?? "").trim();
		const sort = searchParams.get("sort") ?? "newest";
		const page = Math.max(1, Number(searchParams.get("page") ?? "1") || 1);
		const limit = Math.min(
			50,
			Math.max(1, Number(searchParams.get("limit") ?? "12") || 12),
		);

		const where: Prisma.HelpRequestWhereInput = {
			status: { in: ["APPROVED", "COMPLETED"] },
			isVerified: true,
		};

		if (q) {
			where.OR = [
				{ title: { contains: q, mode: "insensitive" } },
				{ description: { contains: q, mode: "insensitive" } },
				{ location: { contains: q, mode: "insensitive" } },
			];
		}

		if (categoryParam) {
			const categories = categoryParam
				.split(",")
				.map((c) => c.trim().toUpperCase())
				.filter((c): c is RequestCategory =>
					VALID_CATEGORIES.has(c as RequestCategory),
				);
			if (categories.length > 0) {
				where.category = { in: categories };
			}
		}

		let orderBy: Prisma.HelpRequestOrderByWithRelationInput = {
			createdAt: "desc",
		};
		if (sort === "urgent") {
			orderBy = { lastDate: "asc" };
		} else if (sort === "most_funded") {
			orderBy = { raisedAmount: "desc" };
		}

		const [items, total] = await Promise.all([
			prisma.helpRequest.findMany({
				where,
				orderBy,
				skip: (page - 1) * limit,
				take: limit,
				select: {
					id: true,
					title: true,
					description: true,
					category: true,
					goalAmount: true,
					raisedAmount: true,
					lastDate: true,
					status: true,
					coverImage: true,
					location: true,
					isVerified: true,
					isFoodDonation: true,
					foodQuantity: true,
					pickupAddress: true,
					pickupWindow: true,
					createdAt: true,
					_count: {
						select: {
							donations: { where: { status: "SUCCESS" } },
						},
					},
				},
			}),
			prisma.helpRequest.count({ where }),
		]);

		return NextResponse.json({
			requests: items.map((item) => ({
				...item,
				goalAmount: Number(item.goalAmount),
				raisedAmount: Number(item.raisedAmount),
				supportersCount: item._count.donations,
			})),
			pagination: {
				page,
				limit,
				total,
				totalPages: Math.ceil(total / limit),
			},
		});
	} catch (err) {
		console.error("GET /api/requests error:", err);
		return NextResponse.json(
			{ error: "Failed to load help requests." },
			{ status: 500 },
		);
	}
}

export async function POST(request: NextRequest) {
	const ip = getClientIp(request);
	const rl = checkRateLimit(`create-request:${ip}`, 10, 60_000);
	if (!rl.allowed) return rateLimitResponse(rl.retryAfterSeconds);

	const auth = await requireApiUser(["REQUESTER", "DONOR", "ADMIN"]);
	if (auth.errorResponse) return auth.errorResponse;

	try {
		const body = await request.json();
		const parsed = createHelpRequestSchema.safeParse(body);

		if (!parsed.success) {
			return NextResponse.json(
				{
					error: "Invalid request data.",
					details: parsed.error.flatten().fieldErrors,
				},
				{ status: 400 },
			);
		}

		const data = parsed.data;
		const created = await prisma.$transaction(async (tx) => {
			const helpRequest = await tx.helpRequest.create({
				data: {
					title: data.title,
					description: data.description,
					category: data.category,
					goalAmount: data.goalAmount,
					location: data.location,
					lastDate: data.lastDate ? new Date(data.lastDate) : null,
					beneficiaryName: data.beneficiaryName ?? null,
					beneficiaryAge: data.beneficiaryAge ?? null,
					coverImage: data.coverImage ?? null,
					situationImages: data.situationImages ?? [],
					isFoodDonation: data.isFoodDonation ?? false,
					foodQuantity: data.foodQuantity ?? null,
					pickupAddress: data.pickupAddress ?? null,
					pickupWindow: data.pickupWindow ?? null,
					status: "PENDING",
					isVerified: false,
					requesterId: auth.user.id,
				},
			});

			if (data.documents && data.documents.length > 0) {
				await tx.document.createMany({
					data: data.documents.map((doc) => ({
						title: doc.title,
						fileUrl: doc.fileUrl,
						storagePath: doc.storagePath ?? null,
						mimeType: doc.mimeType ?? null,
						fileSize: doc.fileSize ?? null,
						isPublic: false,
						requestId: helpRequest.id,
					})),
				});
			}

			await tx.notification.create({
				data: {
					userId: auth.user.id,
					type: "REQUEST",
					title: "Help Request Submitted",
					message: `Your request "${helpRequest.title}" has been submitted for verification.`,
					link: "/dashboard",
				},
			});

			return helpRequest;
		});

		await logAuditEvent({
			actorId: auth.user.id,
			action: "HELP_REQUEST_CREATED",
			entityType: "HelpRequest",
			entityId: created.id,
			details: { category: created.category, goalAmount: Number(created.goalAmount) },
			ipAddress: ip,
		});

		return NextResponse.json(
			{
				request: {
					...created,
					goalAmount: Number(created.goalAmount),
					raisedAmount: Number(created.raisedAmount),
				},
			},
			{ status: 201 },
		);
	} catch (err) {
		console.error("POST /api/requests error:", err);
		return NextResponse.json(
			{ error: "Failed to create help request." },
			{ status: 500 },
		);
	}
}
