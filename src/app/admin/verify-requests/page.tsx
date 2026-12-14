"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
	BadgeCheck,
	CircleAlert,
	Clock3,
	FileText,
	MapPin,
	IndianRupee,
	Check,
	X,
	Eye,
} from "lucide-react";
import { formatINR, formatRelativeTime } from "@/lib/format";

type AdminRequestItem = {
	id: string;
	title: string;
	description: string;
	location: string | null;
	status: string;
	goalAmount: number;
	coverImage: string | null;
	createdAt: string;
	documents: Array<{ id: string; title: string }>;
};

export default function VerifyRequestsPage() {
	const [requests, setRequests] = useState<AdminRequestItem[]>([]);
	const [stats, setStats] = useState({ pendingCount: 0, approvedTodayCount: 0 });
	const [loading, setLoading] = useState(true);
	const [actionLoading, setActionLoading] = useState<string | null>(null);
	const [error, setError] = useState("");

	async function loadRequests() {
		setLoading(true);
		try {
			const res = await fetch("/api/admin/requests?status=PENDING");
			if (!res.ok) throw new Error("Failed to load");
			const data = await res.json();
			setRequests(data.requests || []);
			setStats(data.stats || { pendingCount: 0, approvedTodayCount: 0 });
		} catch {
			setError("Unable to load pending requests.");
		} finally {
			setLoading(false);
		}
	}

	useEffect(() => {
		let cancelled = false;
		fetch("/api/admin/requests?status=PENDING")
			.then((res) => {
				if (!res.ok) throw new Error("Failed to load");
				return res.json();
			})
			.then((data) => {
				if (cancelled) return;
				setRequests(data.requests || []);
				setStats(data.stats || { pendingCount: 0, approvedTodayCount: 0 });
			})
			.catch(() => {
				if (!cancelled) setError("Unable to load pending requests.");
			})
			.finally(() => {
				if (!cancelled) setLoading(false);
			});
		return () => {
			cancelled = true;
		};
	}, []);

	async function handleAction(
		id: string,
		action: "APPROVE" | "REJECT" | "REQUEST_DOCUMENTS",
	) {
		let rejectionReason: string | undefined;
		if (action === "REJECT") {
			const input = window.prompt("Enter rejection reason for the requester:");
			if (!input || input.trim().length < 3) return;
			rejectionReason = input.trim();
		} else if (action === "REQUEST_DOCUMENTS") {
			const input = window.prompt(
				"Specify which additional documents are needed:",
				"Please upload clearer medical/identity verification documents.",
			);
			if (!input) return;
			rejectionReason = input.trim();
		}

		setActionLoading(id);
		try {
			const res = await fetch(`/api/admin/requests/${id}`, {
				method: "PATCH",
				headers: { "Content-Type": "application/json" },
				body: JSON.stringify({ action, rejectionReason }),
			});
			if (res.ok) {
				await loadRequests();
			}
		} finally {
			setActionLoading(null);
		}
	}

	async function handleViewDocument(docId: string) {
		const res = await fetch(`/api/documents/${docId}`);
		if (res.ok) {
			const data = await res.json();
			if (data.url) {
				window.open(data.url, "_blank", "noopener,noreferrer");
			}
		}
	}

	return (
		<main className="min-h-screen bg-[#F8FAFC] py-10 px-4">
			<div className="max-w-7xl mx-auto">
				{/* Header */}
				<div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-5">
					<div>
						<h1 className="text-4xl font-bold text-[#0F172A]">
							Verify Requests
						</h1>

						<p className="mt-2 text-gray-500">
							Review submitted requests before publishing them.
						</p>
					</div>

					<div className="flex gap-4">
						<div className="bg-orange-50 px-5 py-3 rounded-2xl">
							<p className="text-sm text-gray-500">Pending</p>

							<h3 className="text-2xl font-bold text-orange-600">
								{stats.pendingCount}
							</h3>
						</div>

						<div className="bg-green-50 px-5 py-3 rounded-2xl">
							<p className="text-sm text-gray-500">Approved Today</p>

							<h3 className="text-2xl font-bold text-green-600">
								{stats.approvedTodayCount}
							</h3>
						</div>
					</div>
				</div>

				{loading ? (
					<div className="mt-10 bg-white rounded-3xl border p-10 text-center text-gray-500">
						Loading pending requests...
					</div>
				) : error ? (
					<div className="mt-10 bg-white rounded-3xl border p-10 text-center text-red-600">
						{error}
					</div>
				) : requests.length === 0 ? (
					<div className="mt-10 bg-white rounded-3xl border p-10 text-center text-gray-500">
						No pending requests to verify right now.
					</div>
				) : (
					requests.map((req) => (
						<div
							key={req.id}
							className="mt-10 bg-white rounded-3xl border shadow-sm overflow-hidden"
						>
							<div className="grid lg:grid-cols-[340px_1fr]">
								<div
									className="relative h-[320px] lg:h-full bg-cover bg-center"
									style={{
										backgroundImage: `url(${req.coverImage || "/images/success1.jpg"})`,
									}}
								/>

								<div className="p-8">
									<div className="flex items-center justify-between flex-wrap gap-3">
										<div>
											<div className="flex items-center gap-3 flex-wrap">
												<h2 className="text-3xl font-bold text-[#0F172A]">
													{req.title}
												</h2>

												<span className="px-3 py-1 rounded-full bg-orange-100 text-orange-600 text-sm font-medium">
													{req.status}
												</span>
											</div>

											<div className="flex flex-wrap gap-6 mt-5 text-gray-500">
												<div className="flex items-center gap-2">
													<MapPin size={18} className="text-blue-600" />
													{req.location || "India"}
												</div>

												<div className="flex items-center gap-2">
													<Clock3 size={18} className="text-orange-600" />
													Submitted {formatRelativeTime(req.createdAt)}
												</div>
											</div>
										</div>

										<Link
											href={`/admin/request-details?id=${req.id}`}
											className="text-blue-600 hover:underline text-sm font-medium"
										>
											Full Review →
										</Link>
									</div>

									{/* Description */}
									<div className="mt-8">
										<h3 className="font-semibold text-[#0F172A]">
											Request Description
										</h3>

										<p className="mt-3 text-gray-600 leading-8">
											{req.description}
										</p>
									</div>

									{/* Info */}
									<div className="grid md:grid-cols-3 gap-5 mt-8">
										<div className="bg-gray-50 rounded-2xl p-5">
											<IndianRupee className="text-green-600" size={24} />
											<p className="mt-3 text-gray-500">Requested</p>
											<h3 className="text-2xl font-bold text-[#0F172A]">
												{formatINR(req.goalAmount)}
											</h3>
										</div>

										<div className="bg-gray-50 rounded-2xl p-5">
											<FileText className="text-blue-600" size={24} />
											<p className="mt-3 text-gray-500">Documents</p>
											<h3 className="text-2xl font-bold text-[#0F172A]">
												{req.documents.length} Files
											</h3>
										</div>

										<div className="bg-gray-50 rounded-2xl p-5">
											<BadgeCheck className="text-purple-600" size={24} />
											<p className="mt-3 text-gray-500">Verification</p>
											<h3 className="text-2xl font-bold text-orange-600">
												{req.status}
											</h3>
										</div>
									</div>

									{/* Documents */}
									<div className="mt-10">
										<h3 className="font-semibold text-[#0F172A]">
											Uploaded Documents
										</h3>

										<div className="grid md:grid-cols-2 gap-4 mt-5">
											{req.documents.length > 0 ? (
												req.documents.map((doc) => (
													<button
														key={doc.id}
														type="button"
														onClick={() => handleViewDocument(doc.id)}
														className="border rounded-2xl p-5 flex items-center justify-between hover:bg-gray-50 transition"
													>
														<span className="truncate">{doc.title}</span>
														<Eye size={18} />
													</button>
												))
											) : (
												<p className="text-sm text-gray-500">
													No documents uploaded.
												</p>
											)}
										</div>
									</div>

									{/* Actions */}
									<div className="flex flex-wrap gap-4 mt-10">
										<button
											type="button"
											disabled={actionLoading === req.id}
											onClick={() => handleAction(req.id, "APPROVE")}
											className="flex items-center gap-2 bg-green-600 hover:bg-green-700 text-white px-8 py-4 rounded-xl font-semibold transition"
										>
											<Check size={20} />
											Approve Request
										</button>

										<button
											type="button"
											disabled={actionLoading === req.id}
											onClick={() => handleAction(req.id, "REJECT")}
											className="flex items-center gap-2 bg-red-600 hover:bg-red-700 text-white px-8 py-4 rounded-xl font-semibold transition"
										>
											<X size={20} />
											Reject Request
										</button>

										<button
											type="button"
											disabled={actionLoading === req.id}
											onClick={() =>
												handleAction(req.id, "REQUEST_DOCUMENTS")
											}
											className="flex items-center gap-2 border px-8 py-4 rounded-xl hover:bg-gray-50 transition"
										>
											<CircleAlert size={20} />
											Request More Documents
										</button>
									</div>
								</div>
							</div>
						</div>
					))
				)}
			</div>
		</main>
	);
}
