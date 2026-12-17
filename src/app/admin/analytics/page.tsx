import {
	IndianRupee,
	Users,
	ClipboardList,
	HeartHandshake,
	CircleDollarSign,
	ChartNoAxesCombined,
	CalendarDays,
} from "lucide-react";
import { prisma } from "@/lib/prisma";
import { formatCompactINR, formatDateIN, formatINR } from "@/lib/format";

export const dynamic = "force-dynamic";

export default async function AnalyticsPage() {
	const [
		donationAgg,
		activeUsers,
		activeCampaigns,
		completedOrApproved,
		categoryGroups,
		recentTransactions,
	] = await Promise.all([
		prisma.donation.aggregate({
			where: { status: "SUCCESS" },
			_sum: { amount: true },
		}),
		prisma.user.count({ where: { isSuspended: false } }),
		prisma.helpRequest.count({ where: { status: "APPROVED" } }),
		prisma.helpRequest.count({
			where: { status: { in: ["APPROVED", "COMPLETED"] }, isVerified: true },
		}),
		prisma.helpRequest.groupBy({
			by: ["category"],
			_sum: { raisedAmount: true },
		}),
		prisma.donation.findMany({
			where: { status: "SUCCESS" },
			orderBy: { donatedAt: "desc" },
			take: 10,
			include: {
				donor: { select: { fullName: true } },
				request: { select: { title: true } },
			},
		}),
	]);

	const totalDonations = Number(donationAgg._sum.amount ?? 0);
	const categoryTotal = categoryGroups.reduce(
		(acc, g) => acc + Number(g._sum.raisedAmount ?? 0),
		0,
	);

	const categories = [
		{ key: "MEDICAL", label: "Medical", bar: "bg-red-500" },
		{ key: "EDUCATION", label: "Education", bar: "bg-blue-500" },
		{ key: "FOOD", label: "Food", bar: "bg-green-500" },
		{ key: "EMERGENCY", label: "Emergency", bar: "bg-orange-500" },
	].map((cat) => {
		const found = categoryGroups.find((g) => g.category === cat.key);
		const amount = Number(found?._sum.raisedAmount ?? 0);
		const pct =
			categoryTotal > 0 ? Math.round((amount / categoryTotal) * 100) : 0;
		return { ...cat, pct, amount };
	});

	return (
		<main className="min-h-screen bg-[#F8FAFC] py-10 px-4">
			<div className="max-w-7xl mx-auto">
				{/* Header */}
				<div>
					<h1 className="text-4xl font-bold text-[#0F172A]">
						Platform Analytics
					</h1>

					<p className="mt-2 text-gray-500">
						Monitor platform performance and donation insights.
					</p>
				</div>

				{/* Statistics */}
				<div className="grid lg:grid-cols-4 md:grid-cols-2 gap-6 mt-10">
					<div className="bg-white rounded-3xl border p-6 shadow-sm hover:shadow-lg transition">
						<div className="w-14 h-14 rounded-2xl bg-green-50 flex items-center justify-center">
							<IndianRupee className="text-green-600" size={30} />
						</div>

						<p className="mt-5 text-gray-500">Total Donations</p>

						<h2 className="mt-2 text-4xl font-bold text-[#0F172A]">
							{formatCompactINR(totalDonations)}
						</h2>
					</div>

					<div className="bg-white rounded-3xl border p-6 shadow-sm hover:shadow-lg transition">
						<div className="w-14 h-14 rounded-2xl bg-blue-50 flex items-center justify-center">
							<Users className="text-blue-600" size={30} />
						</div>

						<p className="mt-5 text-gray-500">Active Users</p>

						<h2 className="mt-2 text-4xl font-bold text-[#0F172A]">
							{activeUsers.toLocaleString("en-IN")}
						</h2>
					</div>

					<div className="bg-white rounded-3xl border p-6 shadow-sm hover:shadow-lg transition">
						<div className="w-14 h-14 rounded-2xl bg-purple-50 flex items-center justify-center">
							<ClipboardList className="text-purple-600" size={30} />
						</div>

						<p className="mt-5 text-gray-500">Active Campaigns</p>

						<h2 className="mt-2 text-4xl font-bold text-[#0F172A]">
							{activeCampaigns.toLocaleString("en-IN")}
						</h2>
					</div>

					<div className="bg-white rounded-3xl border p-6 shadow-sm hover:shadow-lg transition">
						<div className="w-14 h-14 rounded-2xl bg-orange-50 flex items-center justify-center">
							<HeartHandshake className="text-orange-600" size={30} />
						</div>

						<p className="mt-5 text-gray-500">Lives Helped</p>

						<h2 className="mt-2 text-4xl font-bold text-[#0F172A]">
							{completedOrApproved.toLocaleString("en-IN")}
						</h2>
					</div>
				</div>

				{/* Charts */}
				<div className="grid lg:grid-cols-2 gap-8 mt-12">
					<div className="bg-white rounded-3xl border shadow-sm p-8">
						<div className="flex items-center justify-between">
							<h2 className="text-2xl font-bold text-[#0F172A]">
								Category Totals
							</h2>

							<ChartNoAxesCombined className="text-blue-600" size={28} />
						</div>

						<div className="mt-8 space-y-4">
							{categories.map((cat) => (
								<div
									key={cat.key}
									className="flex items-center justify-between bg-gray-50 rounded-2xl px-5 py-4"
								>
									<span className="font-medium text-[#0F172A]">
										{cat.label}
									</span>
									<span className="font-semibold text-green-600">
										{formatINR(cat.amount)}
									</span>
								</div>
							))}
						</div>
					</div>

					<div className="bg-white rounded-3xl border shadow-sm p-8">
						<div className="flex items-center justify-between">
							<h2 className="text-2xl font-bold text-[#0F172A]">
								Donation Categories
							</h2>

							<CircleDollarSign className="text-green-600" size={28} />
						</div>

						<div className="space-y-6 mt-8">
							{categories.map((cat) => (
								<div key={cat.key}>
									<div className="flex justify-between">
										<span>{cat.label}</span>
										<span>{cat.pct}%</span>
									</div>

									<div className="mt-2 h-3 bg-gray-200 rounded-full">
										<div
											className={`h-full ${cat.bar} rounded-full`}
											style={{ width: `${cat.pct}%` }}
										></div>
									</div>
								</div>
							))}
						</div>
					</div>
				</div>

				{/* Recent Transactions */}
				<section className="mt-12">
					<div className="bg-white rounded-3xl border shadow-sm overflow-hidden">
						<div className="px-8 py-6 border-b">
							<h2 className="text-2xl font-bold text-[#0F172A]">
								Recent Transactions
							</h2>
						</div>

						{recentTransactions.length > 0 ? (
							recentTransactions.map((item) => (
								<div
									key={item.id}
									className="grid grid-cols-4 px-8 py-6 border-b hover:bg-gray-50 transition"
								>
									<div>
										<h3 className="font-semibold text-[#0F172A]">
											{item.anonymous
												? "Anonymous"
												: item.donor?.fullName || item.donorName || "Supporter"}
										</h3>
									</div>

									<div className="text-gray-600">{item.request.title}</div>

									<div className="font-semibold text-green-600">
										{formatINR(Number(item.amount))}
									</div>

									<div className="flex items-center gap-2 text-gray-500">
										<CalendarDays size={18} />
										{formatDateIN(item.donatedAt)}
									</div>
								</div>
							))
						) : (
							<div className="px-8 py-8 text-center text-gray-500">
								No transactions recorded yet.
							</div>
						)}
					</div>
				</section>
			</div>
		</main>
	);
}
