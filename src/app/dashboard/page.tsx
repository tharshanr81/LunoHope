"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
	FileText,
	IndianRupee,
	Users,
	Plus,
	Heart,
} from "lucide-react";
import { formatINR, formatRelativeTime, getDaysLeftLabel } from "@/lib/format";

type DashboardRequest = {
	id: string;
	title: string;
	location: string | null;
	status: "PENDING" | "APPROVED" | "REJECTED" | "COMPLETED";
	goalAmount: number;
	raisedAmount: number;
	lastDate: string | null;
	rejectionReason: string | null;
	supportersCount: number;
	updates: Array<{
		id: string;
		title: string;
		description: string;
		createdAt: string;
	}>;
};

type RecentDonation = {
	id: string;
	amount: number;
	donorDisplayName: string;
	donatedAt: string;
	requestTitle: string;
};

export default function DashboardPage() {
	const [loading, setLoading] = useState(true);
	const [error, setError] = useState("");
	const [stats, setStats] = useState({
		activeRequests: 0,
		totalRaised: 0,
		supportersCount: 0,
	});
	const [requests, setRequests] = useState<DashboardRequest[]>([]);
	const [recentDonations, setRecentDonations] = useState<RecentDonation[]>([]);

	async function loadDashboard() {
		setLoading(true);
		setError("");
		try {
			const res = await fetch("/api/requests/mine");
			if (!res.ok) throw new Error("Failed to load dashboard");
			const data = await res.json();
			setStats(data.stats);
			setRequests(data.requests || []);
			setRecentDonations(data.recentDonations || []);
		} catch {
			setError("Unable to load your dashboard data.");
		} finally {
			setLoading(false);
		}
	}

	useEffect(() => {
		let cancelled = false;
		fetch("/api/requests/mine")
			.then((res) => {
				if (!res.ok) throw new Error("Failed to load dashboard");
				return res.json();
			})
			.then((data) => {
				if (cancelled) return;
				setStats(data.stats);
				setRequests(data.requests || []);
				setRecentDonations(data.recentDonations || []);
			})
			.catch(() => {
				if (!cancelled) setError("Unable to load your dashboard data.");
			})
			.finally(() => {
				if (!cancelled) setLoading(false);
			});
		return () => {
			cancelled = true;
		};
	}, []);

	async function handleMarkCompleted(id: string) {
		const res = await fetch(`/api/requests/${id}`, {
			method: "PATCH",
			headers: { "Content-Type": "application/json" },
			body: JSON.stringify({ markCompleted: true }),
		});
		if (res.ok) {
			loadDashboard();
		}
	}

	async function handleShare(id: string) {
		const url = `${window.location.origin}/request/${id}`;
		await navigator.clipboard.writeText(url);
	}

	return (
		<main className="min-h-screen text-gray-500 bg-[#F8FAFC] py-10 px-4">
			<div className="max-w-7xl mx-auto">
				<div className="flex flex-col md:flex-row md:items-center md:justify-between">
					<div>
						<h1 className="text-3xl font-bold text-[#0F172A]">
							Help Request Dashboard
						</h1>

						<p className="mt-2 text-gray-500">
							Track donations, manage requests, and share updates with
							supporters.
						</p>
					</div>

					<Link
						href="/request-help"
						className="mt-4 md:mt-0 flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-5 py-3 rounded-xl font-medium w-fit"
					>
						<Plus size={18} />
						Create Request
					</Link>
				</div>

				<div className="grid md:grid-cols-3 gap-6 mt-6">
					<div className="bg-white rounded-xl p-5 shadow-sm border">
						<div className="w-12 h-12 bg-blue-50 rounded-xl flex items-center justify-center">
							<FileText className="text-blue-600" size={24} />
						</div>

						<h3 className="mt-4 text-gray-500">Active Requests</h3>

						<p className="mt-1 text-2xl font-bold text-[#0F172A]">
							{stats.activeRequests}
						</p>
					</div>

					<div className="bg-white rounded-xl p-5 shadow-sm border">
						<div className="w-12 h-12 bg-blue-50 rounded-xl flex items-center justify-center">
							<IndianRupee className="text-blue-600" size={24} />
						</div>

						<h3 className="mt-4 text-gray-500">Amount Received</h3>

						<p className="mt-1 text-2xl font-bold text-[#0F172A]">
							{formatINR(stats.totalRaised)}
						</p>
					</div>

					<div className="bg-white rounded-xl p-5 shadow-sm border">
						<div className="w-12 h-12 bg-blue-50 rounded-xl flex items-center justify-center">
							<Users className="text-blue-600" size={24} />
						</div>
						<h3 className="mt-4 text-gray-500">People Supported</h3>

						<p className="mt-1 text-2xl font-bold text-[#0F172A]">
							{stats.supportersCount}
						</p>
					</div>
				</div>

				<section className="mt-12">
					<h2 className="text-2xl font-bold text-[#0F172A]">Your Requests</h2>

					{loading ? (
						<div className="bg-white mt-6 rounded-3xl border p-8 text-center">
							Loading your requests...
						</div>
					) : error ? (
						<div className="bg-white mt-6 rounded-3xl border p-8 text-center text-red-600">
							{error}
						</div>
					) : requests.length === 0 ? (
						<div className="bg-white mt-6 rounded-3xl border p-8 text-center">
							<p className="text-gray-500">
								You haven&apos;t created any help requests yet.
							</p>
							<Link
								href="/request-help"
								className="inline-block mt-4 bg-blue-600 text-white px-6 py-3 rounded-xl font-medium"
							>
								Create Your First Request
							</Link>
						</div>
					) : (
						requests.map((req) => {
							const progress =
								req.goalAmount > 0
									? Math.min(100, (req.raisedAmount / req.goalAmount) * 100)
									: 0;
							const remaining = Math.max(0, req.goalAmount - req.raisedAmount);
							const latestUpdate = req.updates[0];

							return (
								<div
									key={req.id}
									className="bg-white mt-10 rounded-3xl border shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300"
								>
									<div className="p-6">
										{/* Title */}
										<div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
											<div>
												<div className="flex items-center gap-3 flex-wrap">
													<h3 className="text-2xl font-bold text-[#0F172A]">
														{req.title}
													</h3>

													<span
														className={`px-3 py-1 text-sm rounded-full ${
															req.status === "APPROVED"
																? "bg-green-100 text-green-700"
																: req.status === "PENDING"
																	? "bg-orange-100 text-orange-700"
																	: req.status === "REJECTED"
																		? "bg-red-100 text-red-700"
																		: "bg-blue-100 text-blue-700"
														}`}
													>
														{req.status}
													</span>
												</div>

												<p className="mt-2 text-gray-500">
													{req.location || "India"}
												</p>
											</div>

											<div className="text-right">
												<p className="text-orange-500 font-semibold">
													{getDaysLeftLabel(req.lastDate)}
												</p>

												<p className="text-gray-500 text-sm">
													{req.supportersCount} Supporters
												</p>
											</div>
										</div>

										{req.status === "REJECTED" && req.rejectionReason && (
											<div className="mt-4 bg-red-50 border border-red-200 rounded-2xl p-4 text-sm text-red-700">
												<strong>Rejection Reason:</strong> {req.rejectionReason}
											</div>
										)}

										{/* Progress */}
										<div className="mt-8">
											<div className="flex justify-between mb-2">
												<span className="font-semibold text-[#0F172A]">
													{formatINR(req.raisedAmount)} Raised
												</span>

												<span className="text-gray-500">
													Goal {formatINR(req.goalAmount)}
												</span>
											</div>

											<div className="h-3 bg-gray-200 rounded-full overflow-hidden">
												<div
													className="h-full bg-green-500 rounded-full"
													style={{ width: `${progress}%` }}
												></div>
											</div>
										</div>

										{/* Stats */}
										<div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-8">
											<div className="bg-gray-50 rounded-2xl p-4">
												<p className="text-sm text-gray-500">Received</p>
												<h4 className="text-xl font-bold text-[#0F172A]">
													{formatINR(req.raisedAmount)}
												</h4>
											</div>

											<div className="bg-gray-50 rounded-2xl p-4">
												<p className="text-sm text-gray-500">Remaining</p>
												<h4 className="text-xl font-bold text-[#0F172A]">
													{formatINR(remaining)}
												</h4>
											</div>

											<div className="bg-gray-50 rounded-2xl p-4">
												<p className="text-sm text-gray-500">Supporters</p>
												<h4 className="text-xl font-bold text-[#0F172A]">
													{req.supportersCount}
												</h4>
											</div>

											<div className="bg-orange-50 rounded-2xl p-4">
												<p className="text-sm text-gray-500">Deadline</p>
												<h4 className="text-xl font-bold text-orange-500">
													{getDaysLeftLabel(req.lastDate)}
												</h4>
											</div>
										</div>

										{/* Buttons */}
										<div className="flex flex-wrap gap-4 mt-8">
											<Link
												href={`/request/${req.id}`}
												className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-xl font-medium"
											>
												View Request
											</Link>

											<Link
												href={`/dashboard/update?requestId=${req.id}`}
												className="border border-gray-300 hover:bg-gray-50 px-6 py-3 rounded-xl font-medium"
											>
												Add Update
											</Link>

											<button
												type="button"
												onClick={() => handleShare(req.id)}
												className="border border-gray-300 hover:bg-gray-50 px-6 py-3 rounded-xl font-medium"
											>
												Share Request
											</button>

											{req.status === "APPROVED" && (
												<button
													type="button"
													onClick={() => handleMarkCompleted(req.id)}
													className="border border-green-300 text-green-700 hover:bg-green-50 px-6 py-3 rounded-xl font-medium"
												>
													Mark Completed
												</button>
											)}
										</div>

										{latestUpdate && (
											<div className="mt-8 pt-6 border-t">
												<h4 className="font-semibold text-[#0F172A] mb-4">
													Latest Update
												</h4>

												<div className="bg-blue-50 rounded-2xl p-4">
													<p className="text-sm text-gray-500">
														{formatRelativeTime(latestUpdate.createdAt)}
													</p>
													<p className="mt-2 text-[#0F172A]">
														{latestUpdate.description}
													</p>
												</div>
											</div>
										)}
									</div>
								</div>
							);
						})
					)}
				</section>

				<section className="mt-12">
					<h2 className="text-2xl font-bold text-[#0F172A]">
						Recent Donations
					</h2>

					<div className="mt-6 bg-white border rounded-3xl p-8 shadow-sm">
						<div className="space-y-3">
							{recentDonations.length > 0 ? (
								recentDonations.map((d) => (
									<div
										key={d.id}
										className="flex items-center justify-between border-b last:border-b-0 pb-4 last:pb-0"
									>
										<div className="flex items-center gap-4">
											<div className="p-4 rounded-xl bg-gray-50">
												<Heart size={20} className="text-blue-600" />
											</div>

											<div>
												<h3 className="font-semibold text-[#0F172A]">
													{d.donorDisplayName}
												</h3>

												<p className="text-sm text-gray-500">
													{d.requestTitle} • {formatRelativeTime(d.donatedAt)}
												</p>
											</div>
										</div>

										<span className="font-semibold text-green-600">
											{formatINR(d.amount)}
										</span>
									</div>
								))
							) : (
								<p className="text-sm text-gray-500">
									No verified donations received yet.
								</p>
							)}
						</div>
					</div>
				</section>
			</div>
		</main>
	);
}
