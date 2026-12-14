"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
	Award,
	IndianRupee,
	HeartHandshake,
	HandHeart,
	TrendingUp,
	ArrowRight,
	Heart,
	Bell,
	CircleDollarSign,
	Clock3,
	BadgeCheck,
	Medal,
	History,
	ReceiptText,
	CalendarDays,
	ArrowUpRight,
} from "lucide-react";
import { formatDateIN, formatINR, formatRelativeTime } from "@/lib/format";

type DonorDonation = {
	id: string;
	amount: number;
	status: string;
	donatedAt: string;
	request: {
		id: string;
		title: string;
		location: string | null;
		coverImage: string | null;
		goalAmount: number;
		raisedAmount: number;
	};
};

type NotificationItem = {
	id: string;
	title: string;
	message: string;
	createdAt: string;
};

export default function DonorDashboardPage() {
	const [stats, setStats] = useState({
		totalDonated: 0,
		donationsCount: 0,
		livesImpacted: 0,
		activeSupports: 0,
	});
	const [donations, setDonations] = useState<DonorDonation[]>([]);
	const [notifications, setNotifications] = useState<NotificationItem[]>([]);
	const [loading, setLoading] = useState(true);

	useEffect(() => {
		async function load() {
			setLoading(true);
			try {
				const [donRes, notifRes] = await Promise.all([
					fetch("/api/donations"),
					fetch("/api/notifications"),
				]);
				if (donRes.ok) {
					const data = await donRes.json();
					setStats(data.stats || stats);
					setDonations(data.donations || []);
				}
				if (notifRes.ok) {
					const nData = await notifRes.json();
					setNotifications((nData.notifications || []).slice(0, 3));
				}
			} finally {
				setLoading(false);
			}
		}
		load();
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, []);

	const tier =
		stats.donationsCount >= 15
			? "Platinum Supporter"
			: stats.donationsCount >= 10
				? "Gold Supporter"
				: stats.donationsCount >= 3
					? "Silver Supporter"
					: "Community Supporter";
	const nextGoal = stats.donationsCount >= 15 ? 15 : stats.donationsCount >= 10 ? 15 : 10;
	const tierProgress = Math.min(100, Math.round((stats.donationsCount / nextGoal) * 100));

	return (
		<main className="min-h-screen bg-[#F8FAFC] py-10 px-4">
			<div className="max-w-[90%] mx-auto">
				{/* Header */}
				<div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
					<div>
						<p className="text-blue-600 font-medium">Welcome Back</p>

						<h1 className="mt-2 text-4xl font-bold text-[#0F172A]">
							Donor Dashboard
						</h1>

						<p className="mt-3 text-gray-500">
							Track your contributions and the lives you&apos;ve impacted.
						</p>
					</div>

					{/* Badge Card */}
					<div className="bg-white border rounded-3xl p-6 shadow-sm w-full lg:w-[380px]">
						<div className="flex items-center gap-4">
							<div className="w-14 h-14 rounded-2xl bg-yellow-100 flex items-center justify-center mx-auto">
								<Award size={30} className="text-yellow-600" />
							</div>

							<div>
								<h3 className="text-lg font-semibold text-[#0F172A]">{tier}</h3>

								<p className="text-gray-500">
									{stats.donationsCount} Donations Made
								</p>
							</div>
						</div>

						<div className="mt-6">
							<div className="flex items-center justify-between text-sm">
								<div className="flex items-center gap-2">
									<TrendingUp size={20} className="text-yellow-600" />
									<span className="text-[#0F172A]">Progress to Next Tier</span>
								</div>

								<span className="text-gray-500">
									{stats.donationsCount} / {nextGoal}
								</span>
							</div>

							<div className="mt-3 h-3 bg-gray-200 rounded-full overflow-hidden">
								<div
									className="h-full bg-yellow-500 rounded-full"
									style={{ width: `${tierProgress}%` }}
								></div>
							</div>

							<p className="mt-3 text-sm text-gray-500">
								{stats.donationsCount >= 15
									? "You have reached our highest supporter tier!"
									: `Only ${Math.max(0, nextGoal - stats.donationsCount)} more donations to unlock the next tier.`}
							</p>
						</div>
					</div>
				</div>

				{/* Stats */}
				<div className="grid md:grid-cols-3 gap-6 text-center mt-10">
					<div className="bg-white border rounded-3xl p-6 shadow-sm hover:-translate-y-1 hover:shadow-lg transition-all duration-300">
						<div className="w-14 h-14 rounded-2xl bg-green-50 flex items-center justify-center mx-auto">
							<IndianRupee size={30} className="text-green-600" />
						</div>
						<h3 className="mt-5 text-gray-500">Total Donated</h3>
						<p className="mt-2 text-4xl font-bold text-[#0F172A]">
							{formatINR(stats.totalDonated)}
						</p>
					</div>

					<div className="bg-white border rounded-3xl p-6 shadow-sm hover:-translate-y-1 hover:shadow-lg transition-all duration-300">
						<div className="w-14 h-14 rounded-2xl bg-blue-50 flex items-center justify-center mx-auto">
							<HeartHandshake size={30} className="text-blue-600" />
						</div>
						<h3 className="mt-5 text-gray-500">Lives Impacted</h3>
						<p className="mt-2 text-4xl font-bold text-[#0F172A]">
							{stats.livesImpacted}
						</p>
					</div>

					<div className="bg-white border rounded-3xl p-6 shadow-sm hover:-translate-y-1 hover:shadow-lg transition-all duration-300">
						<div className="w-14 h-14 rounded-2xl bg-purple-50 flex items-center justify-center mx-auto">
							<HandHeart size={30} className="text-purple-600" />
						</div>
						<h3 className="mt-5 text-gray-500">Active Supports</h3>
						<p className="mt-2 text-4xl font-bold text-[#0F172A]">
							{stats.activeSupports}
						</p>
					</div>
				</div>

				{/* Continue Supporting */}
				<section className="mt-14">
					<div className="flex items-center justify-between">
						<div>
							<h2 className="text-3xl font-bold text-[#0F172A]">
								Continue Supporting
							</h2>

							<p className="mt-2 text-gray-500">
								Requests you&apos;ve already supported.
							</p>
						</div>
					</div>

					<div className="grid lg:grid-cols-2 gap-6 mt-8 text-gray-500">
						{loading ? (
							<div className="bg-white border rounded-3xl p-8 text-center lg:col-span-2">
								Loading your supported campaigns...
							</div>
						) : donations.length === 0 ? (
							<div className="bg-white border rounded-3xl p-8 text-center lg:col-span-2">
								<p>You haven&apos;t made any donations yet.</p>
								<Link
									href="/browse"
									className="inline-block mt-4 bg-blue-600 text-white px-6 py-3 rounded-xl font-medium"
								>
									Browse Verified Requests
								</Link>
							</div>
						) : (
							donations.slice(0, 2).map((d) => {
								const pct =
									d.request.goalAmount > 0
										? Math.min(
												100,
												(d.request.raisedAmount / d.request.goalAmount) * 100,
											)
										: 0;
								return (
									<div
										key={d.id}
										className="bg-white border rounded-3xl overflow-hidden shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300"
									>
										<div className="relative h-56">
											<Image
												src={d.request.coverImage || "/images/success1.jpg"}
												alt={d.request.title}
												fill
												className="object-cover"
											/>
										</div>

										<div className="p-6">
											<div className="flex items-center justify-between">
												<h3 className="text-2xl font-bold text-[#0F172A]">
													{d.request.title}
												</h3>

												<div className="flex items-center gap-2 text-red-500">
													<Heart size={18} />
													<span className="font-medium">
														{formatINR(d.amount)}
													</span>
												</div>
											</div>

											<p className="mt-3 text-gray-500">
												{d.request.location || "India"}
											</p>

											<div className="mt-6">
												<div className="flex justify-between mb-2 text-sm">
													<span className="font-medium text-[#0F172A]">
														{formatINR(d.request.raisedAmount)} Raised
													</span>

													<span className="text-gray-500">
														Goal {formatINR(d.request.goalAmount)}
													</span>
												</div>

												<div className="h-3 bg-gray-200 rounded-full overflow-hidden">
													<div
														className="h-full bg-green-500 rounded-full"
														style={{ width: `${pct}%` }}
													></div>
												</div>
											</div>

											<div className="flex gap-4 mt-8">
												<Link
													href={`/donate?requestId=${d.request.id}`}
													className="flex-1 bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-xl font-medium transition text-center"
												>
													Donate Again
												</Link>

												<Link
													href={`/request/${d.request.id}`}
													className="flex items-center justify-center gap-2 flex-1 border hover:bg-gray-50 py-3 rounded-xl font-medium transition"
												>
													View Request
													<ArrowRight size={18} />
												</Link>
											</div>
										</div>
									</div>
								);
							})
						)}
					</div>
				</section>

				{/* Recent Activity */}
				<section className="mt-16 text-gray-500">
					<div className="flex items-center justify-between">
						<div>
							<h2 className="text-3xl font-bold text-[#0F172A]">
								Recent Activity
							</h2>

							<p className="mt-2 text-gray-500">
								Stay updated with your donations and supported requests.
							</p>
						</div>

						<Link
							href="/notifications"
							className="flex items-center gap-2 border rounded-xl px-5 py-3 hover:bg-gray-50 transition"
						>
							<Bell size={18} className="text-blue-600" />
							View All
						</Link>
					</div>

					<div className="mt-8 bg-white rounded-3xl border shadow-sm">
						{notifications.length > 0 ? (
							notifications.map((n, idx) => (
								<div
									key={n.id}
									className={`flex gap-5 p-6 ${idx < notifications.length - 1 ? "border-b" : ""}`}
								>
									<div className="w-12 h-12 rounded-2xl bg-green-50 flex items-center justify-center">
										<CircleDollarSign size={24} className="text-green-600" />
									</div>

									<div className="flex-1">
										<div className="flex justify-between items-start">
											<div>
												<h3 className="font-semibold text-[#0F172A]">
													{n.title}
												</h3>

												<p className="mt-1 text-gray-500">{n.message}</p>
											</div>

											<div className="flex items-center gap-1 text-gray-400">
												<Clock3 size={16} />
												<span className="text-sm">
													{formatRelativeTime(n.createdAt)}
												</span>
											</div>
										</div>
									</div>
								</div>
							))
						) : (
							<div className="p-6 text-center text-gray-500">
								No recent notifications yet.
							</div>
						)}
					</div>
				</section>

				{/* Achievements */}
				<section className="mt-16">
					<div>
						<h2 className="text-3xl font-bold text-[#0F172A]">Achievements</h2>

						<p className="mt-2 text-gray-500">
							Milestones you&apos;ve earned through your generosity.
						</p>
					</div>

					<div className="grid md:grid-cols-2 xl:grid-cols-4 gap-6 mt-8">
						<div className="bg-white border rounded-3xl p-6 shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300">
							<div className="w-14 h-14 rounded-2xl bg-blue-50 flex items-center justify-center">
								<BadgeCheck size={28} className="text-blue-600" />
							</div>
							<h3 className="mt-5 text-lg font-semibold text-[#0F172A]">
								First Donation
							</h3>
							<p className="mt-2 text-gray-500 text-sm">
								{stats.donationsCount >= 1
									? "Unlocked! Completed your first donation."
									: "Complete your first donation to unlock."}
							</p>
						</div>

						<div className="bg-white border rounded-3xl p-6 shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300">
							<div className="w-14 h-14 rounded-2xl bg-green-50 flex items-center justify-center">
								<HeartHandshake size={28} className="text-green-600" />
							</div>
							<h3 className="mt-5 text-lg font-semibold text-[#0F172A]">
								Multiple Lives Impacted
							</h3>
							<p className="mt-2 text-gray-500 text-sm">
								You have supported {stats.livesImpacted} verified campaign(s).
							</p>
						</div>

						<div className="bg-white border rounded-3xl p-6 shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300">
							<div className="w-14 h-14 rounded-2xl bg-yellow-50 flex items-center justify-center">
								<Award size={28} className="text-yellow-600" />
							</div>
							<h3 className="mt-5 text-lg font-semibold text-[#0F172A]">
								Gold Supporter
							</h3>
							<p className="mt-2 text-gray-500 text-sm">
								Earned by completing 10+ donations.
							</p>
						</div>

						<div className="bg-white border rounded-3xl p-6 shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300">
							<div className="w-14 h-14 rounded-2xl bg-purple-50 flex items-center justify-center">
								<Medal size={28} className="text-purple-600" />
							</div>
							<h3 className="mt-5 text-lg font-semibold text-[#0F172A]">
								Community Hero
							</h3>
							<p className="mt-2 text-gray-500 text-sm">
								Consistently helping families in need.
							</p>
						</div>
					</div>
				</section>

				{/* Donation History */}
				<section className="mt-16">
					<div className="flex items-center justify-between">
						<div>
							<h2 className="text-3xl font-bold text-[#0F172A]">
								Donation History
							</h2>

							<p className="mt-2 text-gray-500">
								View all your previous contributions.
							</p>
						</div>

						<Link
							href="/my-donations"
							className="flex items-center gap-2 border border-gray-300 text-blue-600 rounded-xl px-5 py-3 hover:bg-gray-50 transition"
						>
							<History size={18} className="text-blue-600" />
							View All
						</Link>
					</div>

					<div className="mt-8 bg-white border rounded-3xl shadow-sm overflow-hidden">
						<div className="grid grid-cols-12 bg-gray-50 px-6 py-4 text-sm font-semibold text-gray-600">
							<div className="col-span-4">Request</div>
							<div className="col-span-3">Date</div>
							<div className="col-span-2">Amount</div>
							<div className="col-span-3 text-right">Status</div>
						</div>

						{donations.length > 0 ? (
							donations.slice(0, 5).map((d) => (
								<div
									key={d.id}
									className="grid grid-cols-12 items-center px-6 py-5 border-t hover:bg-gray-50 transition"
								>
									<div className="col-span-4 flex items-center gap-3">
										<ReceiptText size={20} className="text-blue-600" />
										<span className="font-medium text-[#0F172A] truncate">
											{d.request.title}
										</span>
									</div>

									<div className="col-span-3 flex items-center gap-2 text-gray-500">
										<CalendarDays size={16} />
										{formatDateIN(d.donatedAt)}
									</div>

									<div className="col-span-2 font-semibold text-green-600">
										{formatINR(d.amount)}
									</div>

									<div className="col-span-3 flex justify-end">
										<Link
											href={`/donation-receipt?id=${d.id}`}
											className="flex items-center gap-2 text-blue-600 font-medium hover:text-blue-700"
										>
											View Receipt
											<ArrowUpRight size={16} />
										</Link>
									</div>
								</div>
							))
						) : (
							<div className="px-6 py-8 text-center text-gray-500">
								No donation history yet.
							</div>
						)}
					</div>
				</section>
			</div>
		</main>
	);
}
