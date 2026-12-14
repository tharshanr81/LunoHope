import {
	Search,
	Filter,
	Download,
	Eye,
	CircleDollarSign,
	BadgeCheck,
	Clock3,
	XCircle,
	FileSpreadsheet,
} from "lucide-react";

export default function AdminDonationsPage() {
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
						<button className="flex items-center gap-2 bg-white border px-5 py-3 rounded-xl hover:bg-gray-50 transition">
							<FileSpreadsheet size={18} />
							Export CSV
						</button>

						<button className="flex items-center gap-2 bg-blue-600 text-white px-5 py-3 rounded-xl hover:bg-blue-700 transition">
							<Download size={18} />
							Export Report
						</button>
					</div>
				</div>

				{/* Statistics */}

				<div className="grid md:grid-cols-4 gap-6 mt-10">
					<div className="bg-white rounded-3xl border p-6 shadow-sm">
						<CircleDollarSign className="text-green-600" size={30} />

						<p className="mt-4 text-gray-500">Total Donations</p>

						<h2 className="mt-2 text-4xl font-bold text-[#0F172A]">₹18.5L</h2>
					</div>

					<div className="bg-white rounded-3xl border p-6 shadow-sm">
						<BadgeCheck className="text-blue-600" size={30} />

						<p className="mt-4 text-gray-500">Successful</p>

						<h2 className="mt-2 text-4xl font-bold text-[#0F172A]">2,458</h2>
					</div>

					<div className="bg-white rounded-3xl border p-6 shadow-sm">
						<Clock3 className="text-orange-600" size={30} />

						<p className="mt-4 text-gray-500">Pending</p>

						<h2 className="mt-2 text-4xl font-bold text-[#0F172A]">18</h2>
					</div>

					<div className="bg-white rounded-3xl border p-6 shadow-sm">
						<XCircle className="text-red-600" size={30} />

						<p className="mt-4 text-gray-500">Failed</p>

						<h2 className="mt-2 text-4xl font-bold text-[#0F172A]">7</h2>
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
							className="w-full pl-11 pr-4 py-3 bg-white border rounded-xl outline-none focus:ring-2 focus:ring-blue-500"
						/>
					</div>

					<button className="flex items-center gap-2 border bg-white px-5 rounded-xl hover:bg-gray-50">
						<Filter size={18} />
						Filter
					</button>
				</div>

				{/* Table */}

				<div className="mt-8 bg-white rounded-3xl border shadow-sm overflow-hidden">
					<div className="grid grid-cols-6 px-8 py-5 bg-gray-50 font-semibold text-gray-600">
						<div>Donor</div>

						<div>Campaign</div>

						<div>Amount</div>

						<div>Status</div>

						<div>Date</div>

						<div className="text-right">Action</div>
					</div>

					{[
						{
							donor: "Arun Kumar",
							campaign: "Heart Surgery",
							amount: "₹500",
							status: "Successful",
							color: "green",
							date: "Today",
						},
						{
							donor: "Rahul",
							campaign: "Education Support",
							amount: "₹2,000",
							status: "Pending",
							color: "orange",
							date: "Yesterday",
						},
						{
							donor: "Anonymous",
							campaign: "Food Support",
							amount: "₹1,200",
							status: "Successful",
							color: "green",
							date: "Yesterday",
						},
						{
							donor: "Karthik",
							campaign: "Medical Help",
							amount: "₹700",
							status: "Failed",
							color: "red",
							date: "15 Jun",
						},
					].map((donation) => (
						<div
							key={`${donation.donor}-${donation.amount}`}
							className="grid grid-cols-6 items-center px-8 py-6 border-t hover:bg-gray-50 transition"
						>
							<div className="font-semibold text-[#0F172A]">
								{donation.donor}
							</div>

							<div className="text-gray-600">{donation.campaign}</div>

							<div className="font-semibold text-green-600">
								{donation.amount}
							</div>

							<div>
								<span
									className={`px-3 py-1 rounded-full text-sm
                  ${
										donation.color === "green"
											? "bg-green-100 text-green-700"
											: donation.color === "orange"
												? "bg-orange-100 text-orange-700"
												: "bg-red-100 text-red-700"
									}`}
								>
									{donation.status}
								</span>
							</div>

							<div className="text-gray-500">{donation.date}</div>

							<div className="flex justify-end">
								<button className="w-10 h-10 rounded-xl border hover:bg-blue-50 transition">
									<Eye size={18} className="mx-auto text-blue-600" />
								</button>
							</div>
						</div>
					))}
				</div>
			</div>
		</main>
	);
}
