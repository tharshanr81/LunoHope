"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
	CircleCheckBig,
	Download,
	Printer,
	Share2,
	CalendarDays,
	ReceiptText,
	IndianRupee,
	UserRound,
} from "lucide-react";
import { formatDateIN, formatINR } from "@/lib/format";

type ReceiptData = {
	id: string;
	receiptNumber: string;
	amount: number;
	status: string;
	donorName: string;
	paymentMethod: string;
	donatedAt: string;
	request: {
		id: string;
		title: string;
	};
};

export default function DonationReceiptPage() {
	const [receipt, setReceipt] = useState<ReceiptData | null>(null);
	const [loading, setLoading] = useState(true);
	const [error, setError] = useState("");

	useEffect(() => {
		const params = new URLSearchParams(window.location.search);
		const id = params.get("id");
		if (!id) {
			Promise.resolve().then(() => {
				setError("No receipt ID specified.");
				setLoading(false);
			});
			return;
		}

		fetch(`/api/donations/${id}`)
			.then(async (res) => {
				if (!res.ok) {
					const data = await res.json().catch(() => ({}));
					throw new Error(data.error || "Unable to load receipt");
				}
				return res.json();
			})
			.then((data) => setReceipt(data.receipt))
			.catch((err: Error) => setError(err.message))
			.finally(() => setLoading(false));
	}, []);

	function handleDownload() {
		if (!receipt) return;
		const text = [
			"LunoHope Official Donation Receipt",
			`Receipt Number: ${receipt.receiptNumber}`,
			`Donor: ${receipt.donorName}`,
			`Campaign: ${receipt.request.title}`,
			`Amount: ${formatINR(receipt.amount)}`,
			`Status: ${receipt.status}`,
			`Date: ${formatDateIN(receipt.donatedAt)}`,
		].join("\n");
		const blob = new Blob([text], { type: "text/plain;charset=utf-8" });
		const url = URL.createObjectURL(blob);
		const a = document.createElement("a");
		a.href = url;
		a.download = `${receipt.receiptNumber}.txt`;
		a.click();
		URL.revokeObjectURL(url);
	}

	async function handleShare() {
		if (!receipt) return;
		await navigator.clipboard.writeText(window.location.href);
	}

	if (loading) {
		return (
			<main className="min-h-screen bg-[#F8FAFC] py-10 px-4 text-center text-gray-500">
				Loading receipt...
			</main>
		);
	}

	if (error || !receipt) {
		return (
			<main className="min-h-screen bg-[#F8FAFC] py-10 px-4 text-center">
				<p className="text-red-600">{error || "Receipt not found."}</p>
				<Link
					href="/my-donations"
					className="inline-block mt-4 text-blue-600 hover:underline"
				>
					Go to My Donations
				</Link>
			</main>
		);
	}

	return (
		<main className="min-h-screen bg-[#F8FAFC] py-10 px-4">
			<div className="max-w-3xl mx-auto">
				<div className="bg-white rounded-3xl border shadow-sm overflow-hidden">
					{/* Header */}
					<div className="bg-gradient-to-r from-blue-600 to-blue-700 text-white p-8">
						<div className="flex items-center gap-4">
							<div className="w-16 h-16 rounded-full bg-white/20 flex items-center justify-center">
								<CircleCheckBig size={34} />
							</div>

							<div>
								<h1 className="text-3xl font-bold">Donation Receipt</h1>

								<p className="mt-2 text-blue-100">
									Thank you for supporting someone in need.
								</p>
							</div>
						</div>
					</div>

					{/* Receipt */}
					<div className="p-8">
						<div className="flex items-center justify-between border-b pb-6">
							<div>
								<p className="text-sm text-gray-500">Receipt Number</p>

								<h2 className="text-xl font-bold text-[#0F172A]">
									{receipt.receiptNumber}
								</h2>
							</div>

							<ReceiptText size={38} className="text-blue-600" />
						</div>

						<div className="grid md:grid-cols-2 gap-6 mt-8">
							<div className="bg-gray-50 rounded-2xl p-5">
								<div className="flex items-center gap-3">
									<UserRound size={22} className="text-blue-600" />
									<span className="text-gray-500">Donor</span>
								</div>

								<h3 className="mt-4 text-lg font-semibold text-[#0F172A]">
									{receipt.donorName}
								</h3>
							</div>

							<div className="bg-gray-50 rounded-2xl p-5">
								<div className="flex items-center gap-3">
									<IndianRupee size={22} className="text-green-600" />
									<span className="text-gray-500">Amount</span>
								</div>

								<h3 className="mt-4 text-lg font-semibold text-green-600">
									{formatINR(receipt.amount)}
								</h3>
							</div>

							<div className="bg-gray-50 rounded-2xl p-5">
								<div className="flex items-center gap-3">
									<CalendarDays size={22} className="text-orange-500" />
									<span className="text-gray-500">Date</span>
								</div>

								<h3 className="mt-4 text-lg font-semibold text-[#0F172A]">
									{formatDateIN(receipt.donatedAt)}
								</h3>
							</div>

							<div className="bg-gray-50 rounded-2xl p-5">
								<div className="flex items-center gap-3">
									<CircleCheckBig size={22} className="text-green-600" />
									<span className="text-gray-500">Status</span>
								</div>

								<h3 className="mt-4 text-lg font-semibold text-green-600">
									{receipt.status}
								</h3>
							</div>
						</div>

						<div className="mt-8 bg-blue-50 rounded-2xl p-6">
							<p className="text-sm text-gray-500">Supported Request</p>

							<h2 className="mt-2 text-2xl font-bold text-[#0F172A]">
								{receipt.request.title}
							</h2>

							<p className="mt-3 text-gray-600">
								Your contribution is recorded for verified beneficiary support.
							</p>
						</div>

						<div className="grid md:grid-cols-3 gap-4 mt-10">
							<button
								type="button"
								onClick={handleDownload}
								className="flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white py-4 rounded-xl font-medium transition"
							>
								<Download size={20} />
								Download
							</button>

							<button
								type="button"
								onClick={() => window.print()}
								className="flex items-center justify-center gap-2 border hover:bg-gray-50 py-4 rounded-xl font-medium transition"
							>
								<Printer size={20} />
								Print
							</button>

							<button
								type="button"
								onClick={handleShare}
								className="flex items-center justify-center gap-2 border hover:bg-gray-50 py-4 rounded-xl font-medium transition"
							>
								<Share2 size={20} />
								Share
							</button>
						</div>
					</div>
				</div>
			</div>
		</main>
	);
}
