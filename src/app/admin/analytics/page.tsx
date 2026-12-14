import {
	IndianRupee,
	Users,
	ClipboardList,
	HeartHandshake,
	TrendingUp,
	TrendingDown,
	CircleDollarSign,
	ChartNoAxesCombined,
	CalendarDays,
} from "lucide-react";

export default function AnalyticsPage() {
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

						<h2 className="mt-2 text-4xl font-bold text-[#0F172A]">₹18.5L</h2>

						<div className="mt-4 flex items-center gap-2 text-green-600">
							<TrendingUp size={18} />

							<span className="text-sm font-medium">+18% this month</span>
						</div>
					</div>

					<div className="bg-white rounded-3xl border p-6 shadow-sm hover:shadow-lg transition">
						<div className="w-14 h-14 rounded-2xl bg-blue-50 flex items-center justify-center">
							<Users className="text-blue-600" size={30} />
						</div>

						<p className="mt-5 text-gray-500">Active Users</p>

						<h2 className="mt-2 text-4xl font-bold text-[#0F172A]">2,154</h2>

						<div className="mt-4 flex items-center gap-2 text-green-600">
							<TrendingUp size={18} />

							<span className="text-sm font-medium">+12%</span>
						</div>
					</div>

					<div className="bg-white rounded-3xl border p-6 shadow-sm hover:shadow-lg transition">
						<div className="w-14 h-14 rounded-2xl bg-purple-50 flex items-center justify-center">
							<ClipboardList className="text-purple-600" size={30} />
						</div>

						<p className="mt-5 text-gray-500">Active Campaigns</p>

						<h2 className="mt-2 text-4xl font-bold text-[#0F172A]">248</h2>

						<div className="mt-4 flex items-center gap-2 text-red-500">
							<TrendingDown size={18} />

							<span className="text-sm font-medium">-3%</span>
						</div>
					</div>

					<div className="bg-white rounded-3xl border p-6 shadow-sm hover:shadow-lg transition">
						<div className="w-14 h-14 rounded-2xl bg-orange-50 flex items-center justify-center">
							<HeartHandshake className="text-orange-600" size={30} />
						</div>

						<p className="mt-5 text-gray-500">Lives Helped</p>

						<h2 className="mt-2 text-4xl font-bold text-[#0F172A]">4,826</h2>

						<div className="mt-4 flex items-center gap-2 text-green-600">
							<TrendingUp size={18} />

							<span className="text-sm font-medium">+24%</span>
						</div>
					</div>
				</div>

				{/* Charts */}

				<div className="grid lg:grid-cols-2 gap-8 mt-12">
					<div className="bg-white rounded-3xl border shadow-sm p-8">
						<div className="flex items-center justify-between">
							<h2 className="text-2xl font-bold text-[#0F172A]">
								Monthly Donations
							</h2>

							<ChartNoAxesCombined className="text-blue-600" size={28} />
						</div>

						<div className="h-[320px] mt-8 rounded-2xl border-2 border-dashed border-gray-300 flex items-center justify-center">
							<p className="text-gray-400">Chart.js / Recharts Graph</p>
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
							<div>
								<div className="flex justify-between">
									<span>Medical</span>

									<span>58%</span>
								</div>

								<div className="mt-2 h-3 bg-gray-200 rounded-full">
									<div className="h-full w-[58%] bg-red-500 rounded-full"></div>
								</div>
							</div>

							<div>
								<div className="flex justify-between">
									<span>Education</span>

									<span>22%</span>
								</div>

								<div className="mt-2 h-3 bg-gray-200 rounded-full">
									<div className="h-full w-[22%] bg-blue-500 rounded-full"></div>
								</div>
							</div>

							<div>
								<div className="flex justify-between">
									<span>Food</span>

									<span>13%</span>
								</div>

								<div className="mt-2 h-3 bg-gray-200 rounded-full">
									<div className="h-full w-[13%] bg-green-500 rounded-full"></div>
								</div>
							</div>

							<div>
								<div className="flex justify-between">
									<span>Emergency</span>

									<span>7%</span>
								</div>

								<div className="mt-2 h-3 bg-gray-200 rounded-full">
									<div className="h-full w-[7%] bg-orange-500 rounded-full"></div>
								</div>
							</div>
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

						{[
							{
								donor: "Arun Kumar",
								request: "Heart Surgery",
								amount: "₹500",
								date: "Today",
							},
							{
								donor: "Rahul",
								request: "Education Support",
								amount: "₹2,000",
								date: "Yesterday",
							},
							{
								donor: "Anonymous",
								request: "Food Support",
								amount: "₹800",
								date: "Yesterday",
							},
						].map((item) => (
							<div
								key={item.donor + item.request}
								className="grid grid-cols-4 px-8 py-6 border-b hover:bg-gray-50 transition"
							>
								<div>
									<h3 className="font-semibold text-[#0F172A]">{item.donor}</h3>
								</div>

								<div className="text-gray-600">{item.request}</div>

								<div className="font-semibold text-green-600">
									{item.amount}
								</div>

								<div className="flex items-center gap-2 text-gray-500">
									<CalendarDays size={18} />

									{item.date}
								</div>
							</div>
						))}
					</div>
				</section>
			</div>
		</main>
	);
}
