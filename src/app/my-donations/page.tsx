"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
	Search,
	CircleDollarSign,
	CalendarDays,
	BadgeCheck,
	ArrowUpRight,
	Download,
} from "lucide-react";
import { formatDateIN, formatINR } from "@/lib/format";

type DonationItem = {
	id: string;
	amount: number;
	status: string;
	donatedAt: string;
	request: {
		id: string;
		title: string;
		location: string | null;
		category: string;
		coverImage: string | null;
	};
};

export default function MyDonationsPage() {
	const [donations, setDonations] = useState<DonationItem[]>([]);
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
				const res = await fetch(`/api/donations?${params.toString()}`);
				if (res.ok) {
					const data = await res.json();
					setDonations(data.donations || []);
				}
			} finally {
				setLoading(false);
			}
		}, 200);
		return () => clearTimeout(timer);
	}, [search, statusFilter]);

	return (
		<main className="min-h-screen bg-[#F8FAFC] py-10 px-4 text-gray-600">
			<div className="max-w-7xl mx-auto">
				<div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
					<div>
						<h1 className="text-4xl font-bold text-[#0F172A]">My Donations</h1>

						<p className="mt-2 text-gray-500">
							View every contribution you&apos;ve made.
						</p>
					</div>

					<div className="flex gap-4">
						<div className="relative">
							<Search
								size={18}
								className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
							/>

							<input
								type="text"
								placeholder="Search..."
								value={search}
								onChange={(e) => setSearch(e.target.value)}
								className="pl-11 pr-4 py-3 border border-gray-300 rounded-xl bg-white w-72 outline-none focus:ring-2 focus:ring-blue-500"
							/>
						</div>

						<select
							value={statusFilter}
							onChange={(e) => setStatusFilter(e.target.value)}
							className="border border-gray-300 bg-white rounded-xl px-4 py-3"
						>
							<option value="">All Status</option>
							<option value="SUCCESS">Successful</option>
							<option value="PENDING">Pending</option>
							<option value="FAILED">Failed</option>
						</select>
					</div>
				</div>

				<div className="space-y-6 mt-10">
					{loading ? (
						<div className="bg-white border rounded-3xl p-10 text-center">
							Loading your donations...
						</div>
					) : donations.length === 0 ? (
						<div className="bg-white border rounded-3xl p-10 text-center">
							<p>No donations found.</p>
							<Link
								href="/browse"
								className="inline-block mt-4 bg-blue-600 text-white px-6 py-3 rounded-xl font-medium"
							>
								Explore Campaigns
							</Link>
						</div>
					) : (
						donations.map((d) => (
							<div
								key={d.id}
								className="bg-white border border-gray-300 rounded-3xl overflow-hidden shadow-sm hover:shadow-lg transition"
							>
								<div className="grid lg:grid-cols-[280px_1fr]">
									<div className="relative h-64 lg:h-full">
										<Image
											src={d.request.coverImage || "/images/success1.jpg"}
											alt={d.request.title}
											fill
											className="object-cover"
										/>
									</div>

									<div className="p-8">
										<div className="flex justify-between">
											<div>
												<h2 className="text-2xl font-bold text-[#0F172A]">
													{d.request.title}
												</h2>

												<p className="mt-2 text-gray-500">
													{d.request.location || "India"} • {d.request.category}
												</p>
											</div>

											<BadgeCheck size={28} className="text-green-600" />
										</div>

										<div className="grid md:grid-cols-3 gap-5 mt-8">
											<div className="bg-gray-50 rounded-2xl p-5">
												<CircleDollarSign
													className="text-green-600"
													size={24}
												/>
												<p className="mt-3 text-gray-500">Donated</p>
												<h3 className="text-2xl font-bold text-[#0F172A]">
													{formatINR(d.amount)}
												</h3>
											</div>

											<div className="bg-gray-50 rounded-2xl p-5">
												<CalendarDays className="text-blue-600" size={24} />
												<p className="mt-3 text-gray-500">Date</p>
												<h3 className="text-lg font-semibold">
													{formatDateIN(d.donatedAt)}
												</h3>
											</div>

											<div className="bg-gray-50 rounded-2xl p-5">
												<BadgeCheck className="text-green-600" size={24} />
												<p className="mt-3 text-gray-500">Status</p>
												<h3 className="text-lg font-semibold text-green-600">
													{d.status}
												</h3>
											</div>
										</div>

										<div className="flex flex-wrap gap-4 mt-8">
											<Link
												href={`/request/${d.request.id}`}
												className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-xl font-medium flex items-center gap-2"
											>
												View Request
												<ArrowUpRight size={18} />
											</Link>

											<Link
												href={`/donation-receipt?id=${d.id}`}
												className="border border-gray-300 hover:bg-gray-50 px-6 py-3 rounded-xl font-medium flex items-center gap-2"
											>
												<Download size={18} />
												Receipt
											</Link>
										</div>
									</div>
								</div>
							</div>
						))
					)}
				</div>
			</div>
		</main>
	);
}
