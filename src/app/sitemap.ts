import type { MetadataRoute } from "next";
import { prisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
	const baseUrl =
		process.env.NEXT_PUBLIC_SITE_URL || "https://lunohope.com";

	const staticRoutes: MetadataRoute.Sitemap = [
		"",
		"/browse",
		"/about",
		"/contact",
		"/faq",
		"/privacy-policy",
		"/terms",
	].map((route) => ({
		url: `${baseUrl}${route}`,
		lastModified: new Date(),
		changeFrequency: "daily",
		priority: route === "" ? 1 : 0.8,
	}));

	try {
		const requests = await prisma.helpRequest.findMany({
			where: { status: { in: ["APPROVED", "COMPLETED"] }, isVerified: true },
			select: { id: true, updatedAt: true },
			take: 200,
		});

		const requestRoutes: MetadataRoute.Sitemap = requests.map((r) => ({
			url: `${baseUrl}/request/${r.id}`,
			lastModified: r.updatedAt,
			changeFrequency: "daily",
			priority: 0.7,
		}));

		return [...staticRoutes, ...requestRoutes];
	} catch {
		return staticRoutes;
	}
}
