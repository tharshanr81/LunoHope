import { z } from "zod";
import { sanitizeText } from "@/lib/format";

const sanitizedString = (min: number, max: number) =>
	z
		.string()
		.transform((v) => sanitizeText(v))
		.pipe(z.string().min(min).max(max));

export const createHelpRequestSchema = z.object({
	title: sanitizedString(5, 160),
	description: sanitizedString(20, 5000),
	category: z.enum(["MEDICAL", "EDUCATION", "FOOD", "EMERGENCY"]),
	goalAmount: z.coerce.number().min(100).max(50000000),
	location: sanitizedString(2, 120),
	lastDate: z
		.string()
		.optional()
		.nullable()
		.refine(
			(val) => !val || !Number.isNaN(new Date(val).getTime()),
			"Invalid deadline date",
		),
	beneficiaryName: sanitizedString(2, 120).optional().nullable(),
	beneficiaryAge: z.coerce.number().int().min(0).max(120).optional().nullable(),
	coverImage: z.string().url().max(500).optional().nullable(),
	situationImages: z.array(z.string().url().max(500)).max(6).optional(),
	isFoodDonation: z.boolean().optional().default(false),
	foodQuantity: sanitizedString(1, 120).optional().nullable(),
	pickupAddress: sanitizedString(5, 300).optional().nullable(),
	pickupWindow: sanitizedString(2, 120).optional().nullable(),
	documents: z
		.array(
			z.object({
				title: sanitizedString(1, 160),
				fileUrl: z.string().max(500),
				storagePath: z.string().max(500).optional().nullable(),
				mimeType: z.string().max(120).optional().nullable(),
				fileSize: z.number().int().positive().max(10 * 1024 * 1024).optional().nullable(),
			}),
		)
		.max(10)
		.optional(),
});

export const updateHelpRequestSchema = createHelpRequestSchema.partial();

export const createRequestUpdateSchema = z.object({
	title: sanitizedString(2, 160),
	description: sanitizedString(5, 3000),
	updateType: sanitizedString(2, 60).optional().nullable(),
	attachmentUrl: z.string().max(500).optional().nullable(),
});

export const createDonationOrderSchema = z.object({
	requestId: z.string().min(1).max(64),
	amount: z.coerce.number().min(10).max(1000000),
	anonymous: z.boolean().optional().default(false),
	showNamePublicly: z.boolean().optional().default(true),
	paymentMethod: z.enum(["UPI", "CARD", "NETBANKING"]).optional().default("UPI"),
	donorName: sanitizedString(2, 120).optional().nullable(),
	donorEmail: z.string().email().max(160).optional().nullable(),
	donorPhone: sanitizedString(6, 20).optional().nullable(),
});

export const verifyPaymentSchema = z.object({
	donationId: z.string().min(1).max(64),
	gatewayOrderId: z.string().min(1).max(128),
	gatewayPaymentId: z.string().min(1).max(128),
	gatewaySignature: z.string().min(1).max(256),
});

export const createReportSchema = z.object({
	requestId: z.string().min(1).max(64),
	reason: sanitizedString(10, 1500),
	reportType: sanitizedString(2, 60).optional().default("OTHER"),
});

export const contactMessageSchema = z.object({
	name: sanitizedString(2, 120),
	email: z.string().trim().toLowerCase().email().max(160),
	subject: sanitizedString(3, 180),
	message: sanitizedString(10, 4000),
});

export const updateProfileSchema = z.object({
	fullName: sanitizedString(2, 120).optional(),
	phone: sanitizedString(6, 20).optional().nullable(),
	location: sanitizedString(2, 120).optional().nullable(),
	gender: z.enum(["MALE", "FEMALE", "OTHER"]).optional().nullable(),
	profileImage: z.string().max(500).optional().nullable(),
	notificationPreferences: z
		.object({
			emailDonations: z.boolean().optional(),
			emailUpdates: z.boolean().optional(),
			smsAlerts: z.boolean().optional(),
			marketing: z.boolean().optional(),
		})
		.optional(),
});

export const adminVerifyRequestSchema = z.object({
	action: z.enum(["APPROVE", "REJECT", "REQUEST_DOCUMENTS", "COMPLETE"]),
	rejectionReason: sanitizedString(3, 1000).optional().nullable(),
	verificationNotes: sanitizedString(1, 2000).optional().nullable(),
});
