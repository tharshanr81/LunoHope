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

export default function DonationReceiptPage() {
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
								<h1 className="text-3xl font-bold">Donation Successful</h1>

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
									LH-2026-000245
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
									Arun Kumar
								</h3>
							</div>

							<div className="bg-gray-50 rounded-2xl p-5">
								<div className="flex items-center gap-3">
									<IndianRupee size={22} className="text-green-600" />

									<span className="text-gray-500">Amount</span>
								</div>

								<h3 className="mt-4 text-lg font-semibold text-green-600">
									₹500
								</h3>
							</div>

							<div className="bg-gray-50 rounded-2xl p-5">
								<div className="flex items-center gap-3">
									<CalendarDays size={22} className="text-orange-500" />

									<span className="text-gray-500">Date</span>
								</div>

								<h3 className="mt-4 text-lg font-semibold text-[#0F172A]">
									15 June 2026
								</h3>
							</div>

							<div className="bg-gray-50 rounded-2xl p-5">
								<div className="flex items-center gap-3">
									<CircleCheckBig size={22} className="text-green-600" />

									<span className="text-gray-500">Status</span>
								</div>

								<h3 className="mt-4 text-lg font-semibold text-green-600">
									Successful
								</h3>
							</div>
						</div>

						<div className="mt-8 bg-blue-50 rounded-2xl p-6">
							<p className="text-sm text-gray-500">Supported Request</p>

							<h2 className="mt-2 text-2xl font-bold text-[#0F172A]">
								Emergency Heart Surgery
							</h2>

							<p className="mt-3 text-gray-600">
								Your contribution will be transferred securely to the
								beneficiary after verification.
							</p>
						</div>

						<div className="grid md:grid-cols-3 gap-4 mt-10">
							<button className="flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white py-4 rounded-xl font-medium transition">
								<Download size={20} />
								Download
							</button>

							<button className="flex items-center justify-center gap-2 border hover:bg-gray-50 py-4 rounded-xl font-medium transition">
								<Printer size={20} />
								Print
							</button>

							<button className="flex items-center justify-center gap-2 border hover:bg-gray-50 py-4 rounded-xl font-medium transition">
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
