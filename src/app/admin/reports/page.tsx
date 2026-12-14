import {
	Search,
	Filter,
	TriangleAlert,
	ShieldAlert,
	UserRoundX,
	FileWarning,
	Eye,
	Check,
	X,
	MessageSquareWarning,
} from "lucide-react";

export default function FraudReportsPage() {
	return (
		<main className="min-h-screen bg-[#F8FAFC] py-10 px-4">
			<div className="max-w-7xl mx-auto">
				{/* Header */}

				<div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
					<div>
						<h1 className="text-4xl font-bold text-[#0F172A]">Fraud Reports</h1>

						<p className="mt-2 text-gray-500">
							Review suspicious campaigns, documents and user reports.
						</p>
					</div>

					<button className="border bg-white rounded-xl px-5 py-3 hover:bg-gray-50 transition">
						Export Reports
					</button>
				</div>

				{/* Statistics */}

				<div className="grid md:grid-cols-4 gap-6 mt-10">
					<div className="bg-white rounded-3xl border p-6 shadow-sm">
						<TriangleAlert size={30} className="text-red-600" />

						<p className="mt-4 text-gray-500">Open Reports</p>

						<h2 className="mt-2 text-4xl font-bold text-[#0F172A]">26</h2>
					</div>

					<div className="bg-white rounded-3xl border p-6 shadow-sm">
						<ShieldAlert size={30} className="text-orange-600" />

						<p className="mt-4 text-gray-500">High Risk</p>

						<h2 className="mt-2 text-4xl font-bold text-[#0F172A]">8</h2>
					</div>

					<div className="bg-white rounded-3xl border p-6 shadow-sm">
						<UserRoundX size={30} className="text-purple-600" />

						<p className="mt-4 text-gray-500">Suspended Users</p>

						<h2 className="mt-2 text-4xl font-bold text-[#0F172A]">14</h2>
					</div>

					<div className="bg-white rounded-3xl border p-6 shadow-sm">
						<Check size={30} className="text-green-600" />

						<p className="mt-4 text-gray-500">Resolved</p>

						<h2 className="mt-2 text-4xl font-bold text-[#0F172A]">91</h2>
					</div>
				</div>

				{/* Search */}

				<div className="flex gap-4 mt-10">
					<div className="relative flex-1">
						<Search
							size={18}
							className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
						/>

						<input
							placeholder="Search reports..."
							className="w-full pl-11 pr-4 py-3 rounded-xl border bg-white outline-none focus:ring-2 focus:ring-blue-500"
						/>
					</div>

					<button className="flex items-center gap-2 bg-white border rounded-xl px-5 hover:bg-gray-50">
						<Filter size={18} />
						Filter
					</button>
				</div>

				{/* Reports */}

				<div className="space-y-6 mt-10">
					{/* Report */}

					<div className="bg-white border rounded-3xl shadow-sm p-7">
						<div className="flex flex-col lg:flex-row lg:justify-between gap-6">
							<div className="flex-1">
								<div className="flex items-center gap-3">
									<span className="px-3 py-1 bg-red-100 text-red-600 rounded-full text-sm font-medium">
										High Risk
									</span>

									<span className="text-gray-500">Report #RP-1025</span>
								</div>

								<h2 className="mt-5 text-2xl font-bold text-[#0F172A]">
									Emergency Heart Surgery
								</h2>

								<p className="mt-3 text-gray-600 leading-8">
									Multiple users reported that the uploaded medical documents
									appear to be edited.
								</p>

								<div className="flex flex-wrap gap-4 mt-6">
									<div className="bg-gray-50 rounded-xl px-4 py-3">
										<p className="text-sm text-gray-500">Reported By</p>

										<h3 className="font-semibold">6 Community Members</h3>
									</div>

									<div className="bg-gray-50 rounded-xl px-4 py-3">
										<p className="text-sm text-gray-500">Report Type</p>

										<h3 className="font-semibold">Fake Documents</h3>
									</div>
								</div>
							</div>

							<div className="flex flex-col gap-3 lg:w-56">
								<button className="flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-xl transition">
									<Eye size={18} />
									Review
								</button>

								<button className="flex items-center justify-center gap-2 bg-green-600 hover:bg-green-700 text-white py-3 rounded-xl transition">
									<Check size={18} />
									Resolve
								</button>

								<button className="flex items-center justify-center gap-2 bg-red-600 hover:bg-red-700 text-white py-3 rounded-xl transition">
									<X size={18} />
									Reject Campaign
								</button>
							</div>
						</div>
					</div>

					{/* Report */}

					<div className="bg-white border rounded-3xl shadow-sm p-7">
						<div className="flex flex-col lg:flex-row lg:justify-between gap-6">
							<div className="flex-1">
								<div className="flex items-center gap-3">
									<span className="px-3 py-1 bg-orange-100 text-orange-600 rounded-full text-sm font-medium">
										Medium Risk
									</span>

									<span className="text-gray-500">Report #RP-1026</span>
								</div>

								<h2 className="mt-5 text-2xl font-bold text-[#0F172A]">
									College Fee Support
								</h2>

								<p className="mt-3 text-gray-600 leading-8">
									Community members requested additional verification documents.
								</p>

								<div className="flex flex-wrap gap-4 mt-6">
									<div className="bg-gray-50 rounded-xl px-4 py-3">
										<p className="text-sm text-gray-500">Report Type</p>

										<h3 className="font-semibold">Need Verification</h3>
									</div>
								</div>
							</div>

							<div className="flex flex-col gap-3 lg:w-56">
								<button className="flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-xl">
									<Eye size={18} />
									Review
								</button>

								<button className="flex items-center justify-center gap-2 border py-3 rounded-xl hover:bg-gray-50">
									<MessageSquareWarning size={18} />
									Ask Documents
								</button>
							</div>
						</div>
					</div>
				</div>

				{/* Investigation Notes */}

				<section className="mt-12">
					<div className="bg-white rounded-3xl border shadow-sm p-8">
						<h2 className="text-2xl font-bold text-[#0F172A]">
							Investigation Notes
						</h2>

						<textarea
							rows={8}
							placeholder="Write investigation notes..."
							className="w-full mt-6 border rounded-2xl p-5 outline-none focus:ring-2 focus:ring-blue-500"
						/>

						<button className="mt-6 bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-xl font-medium">
							Save Notes
						</button>
					</div>
				</section>
			</div>
		</main>
	);
}
