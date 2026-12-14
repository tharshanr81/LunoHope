import {
	Search,
	Filter,
	CircleDollarSign,
	CalendarDays,
	BadgeCheck,
	ArrowUpRight,
	Download,
} from "lucide-react";
import Image from "next/image";
export default function MyDonationsPage() {
	return (
		<main className="min-h-screen bg-[#F8FAFC] py-10 px-4 text-gray-600">
			<div className="max-w-7xl mx-auto">
				<div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
					<div>
						<h1 className="text-4xl font-bold text-[#0F172A]">My Donations</h1>

						<p className="mt-2 text-gray-500">
							View every contribution you've made.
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
								className="pl-11 pr-4 py-3 border border-gray-300 rounded-xl bg-white w-72 outline-none focus:ring-2 focus:ring-blue-500"
							/>
						</div>

						<button className="flex items-center gap-2 border border-gray-300 rounded-xl px-5 hover:bg-gray-50">
							<Filter size={18} />
							Filter
						</button>
					</div>
				</div>

				<div className="space-y-6 mt-10">
					{/* Donation Card */}

					<div className="bg-white border border-gray-300 rounded-3xl overflow-hidden shadow-sm hover:shadow-lg transition">
						<div className="grid lg:grid-cols-[280px_1fr]">
							<div className="relative h-64 lg:h-full">
								<Image
									src="/images/success1.jpg"
									alt="Donation"
									fill
									className="object-cover"
								/>
							</div>

							<div className="p-8">
								<div className="flex justify-between">
									<div>
										<h2 className="text-2xl font-bold text-[#0F172A]">
											Emergency Heart Surgery
										</h2>

										<p className="mt-2 text-gray-500">Chennai • Medical</p>
									</div>

									<BadgeCheck size={28} className="text-green-600" />
								</div>

								<div className="grid md:grid-cols-3 gap-5 mt-8">
									<div className="bg-gray-50 rounded-2xl p-5">
										<CircleDollarSign className="text-green-600" size={24} />

										<p className="mt-3 text-gray-500">Donated</p>

										<h3 className="text-2xl font-bold text-[#0F172A]">₹500</h3>
									</div>

									<div className="bg-gray-50 rounded-2xl p-5">
										<CalendarDays className="text-blue-600" size={24} />

										<p className="mt-3 text-gray-500">Date</p>

										<h3 className="text-lg font-semibold">15 June 2026</h3>
									</div>

									<div className="bg-gray-50 rounded-2xl p-5">
										<BadgeCheck className="text-green-600" size={24} />

										<p className="mt-3 text-gray-500">Status</p>

										<h3 className="text-lg font-semibold text-green-600">
											Successful
										</h3>
									</div>
								</div>

								<div className="flex flex-wrap gap-4 mt-8">
									<button className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-xl font-medium flex items-center gap-2">
										View Request
										<ArrowUpRight size={18} />
									</button>

									<button className="border border-gray-300 hover:bg-gray-50 px-6 py-3 rounded-xl font-medium flex items-center gap-2">
										<Download size={18} />
										Receipt
									</button>
								</div>
							</div>
						</div>
					</div>
				</div>
			</div>
		</main>
	);
}
