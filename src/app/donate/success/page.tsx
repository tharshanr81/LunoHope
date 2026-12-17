"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { CircleCheckBig, Share2, Heart, ReceiptText } from "lucide-react";

export default function DonationSuccessPage() {
	const [donationId, setDonationId] = useState<string | null>(null);
	const [requestId, setRequestId] = useState<string | null>(null);
	const [copied, setCopied] = useState(false);

	useEffect(() => {
		const params = new URLSearchParams(window.location.search);
		Promise.resolve().then(() => {
			setDonationId(params.get("donationId"));
			setRequestId(params.get("requestId"));
		});
	}, []);

	async function handleShare() {
		const shareUrl = requestId
			? `${window.location.origin}/request/${requestId}`
			: window.location.origin;
		await navigator.clipboard.writeText(shareUrl);
		setCopied(true);
		setTimeout(() => setCopied(false), 2000);
	}

	return (
		<main className="min-h-screen bg-[#F8FAFC] flex items-center justify-center px-4">
			<div className="max-w-2xl w-full bg-white rounded-3xl shadow-lg p-10 text-center">
				<div className="flex justify-center">
					<div className="bg-green-100 p-5 rounded-full">
						<CircleCheckBig size={60} className="text-green-600" />
					</div>
				</div>

				<h1 className="mt-6 text-4xl font-bold text-[#0F172A]">Thank You!</h1>

				<p className="mt-4 text-lg text-gray-600">
					Your donation has been verified and successfully received.
				</p>

				<div className="mt-8 bg-blue-50 rounded-2xl p-6">
					<h2 className="font-semibold text-[#0F172A]">
						Thank you for supporting someone in need
					</h2>

					<p className="mt-2 text-gray-500">
						Your support brings hope to a family in need.
					</p>
				</div>

				<div className="grid md:grid-cols-2 gap-4 mt-8">
					<button
						type="button"
						onClick={handleShare}
						className="flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white py-4 rounded-xl font-semibold"
					>
						<Share2 size={20} />
						{copied ? "Link Copied!" : "Share Request"}
					</button>

					{donationId ? (
						<Link
							href={`/donation-receipt?id=${donationId}`}
							className="flex items-center text-gray-700 justify-center gap-2 border hover:bg-gray-50 py-4 rounded-xl font-semibold"
						>
							<ReceiptText size={20} />
							View Receipt
						</Link>
					) : (
						<Link
							href="/browse"
							className="flex items-center text-gray-500 justify-center gap-2 border hover:bg-gray-50 py-4 rounded-xl font-semibold"
						>
							<Heart size={20} />
							Donate Again
						</Link>
					)}
				</div>

				<Link
					href="/"
					className="inline-block mt-8 text-blue-600 hover:underline"
				>
					Back to Home
				</Link>
			</div>
		</main>
	);
}
