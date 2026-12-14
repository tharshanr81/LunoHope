import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
	const baseUrl =
		process.env.NEXT_PUBLIC_SITE_URL || "https://lunohope.com";

	return {
		rules: [
			{
				userAgent: "*",
				allow: ["/", "/browse", "/about", "/contact", "/faq", "/request/"],
				disallow: [
					"/admin",
					"/dashboard",
					"/donor-dashboard",
					"/my-donations",
					"/donation-receipt",
					"/saved-requests",
					"/notifications",
					"/profile",
					"/settings",
					"/api/",
				],
			},
		],
		sitemap: `${baseUrl}/sitemap.xml`,
	};
}
