"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
	Search,
	Download,
	Eye,
	CircleDollarSign,
	BadgeCheck,
	Clock3,
	XCircle,
	FileSpreadsheet,
} from "lucide-react";
import { formatCompactINR, formatDateIN, formatINR } from "@/lib/format";

type AdminDonation = {
	id: string;
	donorDisplay: string;
	campaignTitle: string;
	requestId: string;
	amount: number;
	status: "SUCCESS" | "PENDING" | "FAILED" | "REFUNDED";
	donatedAt: string;
};

export default function AdminDonationsPage() {
	const [donations, setDonations] = useState<AdminDonation[]>([]);
	const [stats, setStats] = useState({
		totalAmount: 0,
		successCount: 0,
		pendingCount: 0,
		failedCount: 0,
	});
	const [search, setSearch] = useState("");
	const [statusFilter, setStatusFilter] = useState("");
	const [loading, setLoading] = useState(true);

	useEffect(() => {
		const timer = setTimeout(async () => {
			setLoading(true);
			try {
				const params = new URLSearchParams();
				if (search.trim()) params.set("q", search.trim());
				if (statusFilter) params.set("status", statusFilter);
				const res = await fetch(`/api/admin/donations?${params.toString()}`);
				if (res.ok) {
					const data = await res.json();
					setDonations(data.donations || []);
					setStats(data.stats || stats);
				}
			} finally {
				setLoading(false);
			}
		}, 200);
		return () => clearTimeout(timer);
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, [search, statusFilter]);

	return (
		<main className="min-h-screen bg-[#F8FAFC] py-10 px-4">
			<div className="max-w-7xl mx-auto">
				{/* Header */}
				<div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
					<div>
						<h1 className="text-4xl font-bold text-[#0F172A]">
							Donation Management
						</h1>

						<p className="mt-2 text-gray-500">
							View and manage all donation transactions.
						</p>
					</div>

					<div className="flex gap-4">
						<a
							href="/api/admin/donations?format=csv"
							className="flex items-center gap-2 bg-white border px-5 py-3 rounded-xl hover:bg-gray-50 transition"
						>
							<FileSpreadsheet size={18} />
							Export CSV
						</a>

						<a
							href="/api/admin/donations?format=csv"
							className="flex items-center gap-2 bg-blue-600 text-white px-5 py-3 rounded-xl hover:bg-blue-700 transition"
						>
							<Download size={18} />
							Export Report
						</a>
					</div>
				</div>

				{/* Statistics */}
				<div className="grid md:grid-cols-4 gap-6 mt-10">
					<div className="bg-white rounded-3xl border p-6 shadow-sm">
						<CircleDollarSign className="text-green-600" size={30} />
						<p className="mt-4 text-gray-500">Total Donations</p>
						<h2 className="mt-2 text-4xl font-bold text-[#0F172A]">
							{formatCompactINR(stats.totalAmount)}
						</h2>
					</div>

					<div className="bg-white rounded-3xl border p-6 shadow-sm">
						<BadgeCheck className="text-blue-600" size={30} />
						<p className="mt-4 text-gray-500">Successful</p>
						<h2 className="mt-2 text-4xl font-bold text-[#0F172A]">
							{stats.successCount.toLocaleString("en-IN")}
						</h2>
					</div>

					<div className="bg-white rounded-3xl border p-6 shadow-sm">
						<Clock3 className="text-orange-600" size={30} />
						<p className="mt-4 text-gray-500">Pending</p>
						<h2 className="mt-2 text-4xl font-bold text-[#0F172A]">
							{stats.pendingCount.toLocaleString("en-IN")}
						</h2>
					</div>

					<div className="bg-white rounded-3xl border p-6 shadow-sm">
						<XCircle className="text-red-600" size={30} />
						<p className="mt-4 text-gray-500">Failed</p>
						<h2 className="mt-2 text-4xl font-bold text-[#0F172A]">
							{stats.failedCount.toLocaleString("en-IN")}
						</h2>
					</div>
				</div>

				{/* Search */}
				<div className="flex flex-col lg:flex-row gap-5 mt-10">
					<div className="relative flex-1">
						<Search
							size={18}
							className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
						/>

						<input
							type="text"
							placeholder="Search donor, request or transaction..."
							value={search}
							onChange={(e) => setSearch(e.target.value)}
							className="w-full pl-11 pr-4 py-3 bg-white border rounded-xl outline-none focus:ring-2 focus:ring-blue-500"
						/>
					</div>

					<select
						value={statusFilter}
						onChange={(e) => setStatusFilter(e.target.value)}
						className="border bg-white px-5 py-3 rounded-xl outline-none"
					>
						<option value="">All Statuses</option>
						<option value="SUCCESS">Successful</option>
						<option value="PENDING">Pending</option>
						<option value="FAILED">Failed</option>
						<option value="REFUNDED">Refunded</option>
					</select>
				</div>

				{/* Table */}
				<div className="mt-8 bg-white rounded-3xl border shadow-sm overflow-x-auto">
					<div className="min-w-[800px]">
						<div className="grid grid-cols-6 px-8 py-5 bg-gray-50 font-semibold text-gray-600">
							<div>Donor</div>
							<div>Campaign</div>
							<div>Amount</div>
							<div>Status</div>
							<div>Date</div>
							<div className="text-right">Action</div>
						</div>

						{loading ? (
							<div className="px-8 py-8 text-center text-gray-500">
								Loading donations...
							</div>
						) : donations.length === 0 ? (
							<div className="px-8 py-8 text-center text-gray-500">
								No donations found.
							</div>
						) : (
							donations.map((donation) => (
								<div
									key={donation.id}
									className="grid grid-cols-6 items-center px-8 py-6 border-t hover:bg-gray-50 transition"
								>
									<div className="font-semibold text-[#0F172A]">
										{donation.donorDisplay}
									</div>

									<div className="text-gray-600 truncate pr-3">
										{donation.campaignTitle}
									</div>

									<div className="font-semibold text-green-600">
										{formatINR(donation.amount)}
									</div>

									<div>
										<span
											className={`px-3 py-1 rounded-full text-sm ${
												donation.status === "SUCCESS"
													? "bg-green-100 text-green-700"
													: donation.status === "PENDING"
														? "bg-orange-100 text-orange-700"
														: "bg-red-100 text-red-700"
											}`}
										>
											{donation.status}
										</span>
									</div>

									<div className="text-gray-500">
										{formatDateIN(donation.donatedAt)}
									</div>

									<div className="flex justify-end">
										<Link
											href={`/donation-receipt?id=${donation.id}`}
											className="w-10 h-10 rounded-xl border hover:bg-blue-50 transition flex items-center justify-center"
										>
											<Eye size={18} className="text-blue-600" />
										</Link>
									</div>
								</div>
							))
						)}
					</div>
				</div>
			</div>
		</main>
	);
}
