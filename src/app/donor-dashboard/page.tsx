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
	FileCheck,
	MessageSquareMore,
	Clock3,
	BadgeCheck,
	Medal,
	History,
	ReceiptText,
	CalendarDays,
	ArrowUpRight,
} from "lucide-react";
import Image from "next/image";
export default function DonorDashboardPage() {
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
							Track your contributions and the lives you've impacted.
						</p>
					</div>

					{/* Badge Card */}
					<div className="bg-white border rounded-3xl p-6 shadow-sm w-full lg:w-[380px]">
						<div className="flex items-center gap-4">
							<div className="w-14 h-14 rounded-2xl bg-yellow-100 flex items-center justify-center mx-auto">
								<Award size={30} className="text-yellow-600" />
							</div>

							<div>
								<h3 className="text-lg font-semibold text-[#0F172A]">
									Gold Supporter
								</h3>

								<p className="text-gray-500">12 Donations Made</p>
							</div>
						</div>

						<div className="mt-6">
							<div className="flex items-center justify-between text-sm">
								<div className="flex items-center gap-2">
									<TrendingUp size={20} className="text-yellow-600" />

									<span className="text-[#0F172A]">Progress to Platinum</span>
								</div>

								<span className="text-gray-500">12 / 15</span>
							</div>

							<div className="mt-3 h-3 bg-gray-200 rounded-full overflow-hidden">
								<div className="h-full w-[80%] bg-yellow-500 rounded-full"></div>
							</div>

							<p className="mt-3 text-sm text-gray-500">
								Only 3 more donations to unlock Platinum Supporter.
							</p>
						</div>
					</div>
				</div>

				{/* Stats */}
				<div className="grid md:grid-cols-3 gap-6 text-center mt-10">
					{/* Total Donated */}
					<div className="bg-white border rounded-3xl p-6 shadow-sm hover:-translate-y-1 hover:shadow-lg transition-all duration-300">
						<div className="w-14 h-14 rounded-2xl bg-green-50 flex items-center justify-center mx-auto">
							<IndianRupee size={30} className="text-green-600" />
						</div>

						<h3 className="mt-5 text-gray-500">Total Donated</h3>

						<p className="mt-2 text-4xl font-bold text-[#0F172A]">₹12,500</p>
					</div>

					{/* Lives Impacted */}
					<div className="bg-white border rounded-3xl p-6 shadow-sm hover:-translate-y-1 hover:shadow-lg transition-all duration-300">
						<div className="w-14 h-14 rounded-2xl bg-blue-50 flex items-center justify-center mx-auto">
							<HeartHandshake size={30} className="text-blue-600" />
						</div>

						<h3 className="mt-5 text-gray-500">Lives Impacted</h3>

						<p className="mt-2 text-4xl font-bold text-[#0F172A]">28</p>
					</div>

					{/* Active Supports */}
					<div className="bg-white border rounded-3xl p-6 shadow-sm hover:-translate-y-1 hover:shadow-lg transition-all duration-300">
						<div className="w-14 h-14 rounded-2xl bg-purple-50 flex items-center justify-center mx-auto">
							<HandHeart size={30} className="text-purple-600" />
						</div>

						<h3 className="mt-5 text-gray-500">Active Supports</h3>

						<p className="mt-2 text-4xl font-bold text-[#0F172A]">3</p>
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
								Requests you've already supported.
							</p>
						</div>
					</div>

					<div className="grid lg:grid-cols-2 gap-6 mt-8 text-gray-500">
						{/* Card 1 */}
						<div className="bg-white border rounded-3xl overflow-hidden shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300">
							<div className="relative h-56">
								<Image
									src="/images/success1.jpg"
									alt="Emergency Heart Surgery"
									fill
									className="object-cover"
								/>
							</div>

							<div className="p-6">
								<div className="flex items-center justify-between">
									<h3 className="text-2xl font-bold text-[#0F172A]">
										Emergency Heart Surgery
									</h3>

									<div className="flex items-center gap-2 text-red-500">
										<Heart size={18} />

										<span className="font-medium">₹500</span>
									</div>
								</div>

								<p className="mt-3 text-gray-500">Chennai • 2 Days Left</p>

								<div className="mt-6">
									<div className="flex justify-between mb-2 text-sm">
										<span className="font-medium text-[#0F172A]">
											₹45,000 Raised
										</span>

										<span className="text-gray-500">Goal ₹1,00,000</span>
									</div>

									<div className="h-3 bg-gray-200 rounded-full overflow-hidden">
										<div className="h-full w-[45%] bg-green-500 rounded-full"></div>
									</div>
								</div>

								<div className="flex gap-4 mt-8">
									<button className="flex-1 bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-xl font-medium transition">
										Donate Again
									</button>

									<button className="flex items-center justify-center gap-2 flex-1 border hover:bg-gray-50 py-3 rounded-xl font-medium transition">
										View Request
										<ArrowRight size={18} />
									</button>
								</div>
							</div>
						</div>

						{/* Card 2 */}
						<div className="bg-white border rounded-3xl overflow-hidden shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300">
							<div className="relative h-56">
								<Image
									src="/images/success2.jpg"
									alt="Food Support"
									fill
									className="object-cover"
								/>
							</div>

							<div className="p-6">
								<div className="flex items-center justify-between">
									<h3 className="text-2xl font-bold text-[#0F172A]">
										Food Support
									</h3>

									<div className="flex items-center gap-2 text-red-500">
										<Heart size={18} />

										<span className="font-medium">₹1,000</span>
									</div>
								</div>

								<p className="mt-3 text-gray-500">Coimbatore • 5 Days Left</p>

								<div className="mt-6">
									<div className="flex justify-between mb-2 text-sm">
										<span className="font-medium text-[#0F172A]">
											₹72,000 Raised
										</span>

										<span className="text-gray-500">Goal ₹1,00,000</span>
									</div>

									<div className="h-3 bg-gray-200 rounded-full overflow-hidden">
										<div className="h-full w-[72%] bg-green-500 rounded-full"></div>
									</div>
								</div>

								<div className="flex gap-4 mt-8">
									<button className="flex-1 bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-xl font-medium transition">
										Donate Again
									</button>

									<button className="flex items-center justify-center gap-2 flex-1 border hover:bg-gray-50 py-3 rounded-xl font-medium transition">
										View Request
										<ArrowRight size={18} />
									</button>
								</div>
							</div>
						</div>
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

						<button className="flex items-center gap-2 border rounded-xl px-5 py-3 hover:bg-gray-50 transition">
							<Bell size={18} className="text-blue-600" />
							View All
						</button>
					</div>

					<div className="mt-8 bg-white rounded-3xl border shadow-sm">
						{/* Activity 1 */}
						<div className="flex gap-5 p-6 border-b">
							<div className="w-12 h-12 rounded-2xl bg-green-50 flex items-center justify-center">
								<CircleDollarSign size={24} className="text-green-600" />
							</div>

							<div className="flex-1">
								<div className="flex justify-between items-start">
									<div>
										<h3 className="font-semibold text-[#0F172A]">
											Donation Successful
										</h3>

										<p className="mt-1 text-gray-500">
											You donated ₹500 to Emergency Heart Surgery.
										</p>
									</div>

									<div className="flex items-center gap-1 text-gray-400">
										<Clock3 size={16} />

										<span className="text-sm">2 hours ago</span>
									</div>
								</div>
							</div>
						</div>

						{/* Activity 2 */}
						<div className="flex gap-5 p-6 border-b">
							<div className="w-12 h-12 rounded-2xl bg-blue-50 flex items-center justify-center">
								<FileCheck size={24} className="text-blue-600" />
							</div>

							<div className="flex-1">
								<div className="flex justify-between items-start">
									<div>
										<h3 className="font-semibold text-[#0F172A]">
											New Update Posted
										</h3>

										<p className="mt-1 text-gray-500">
											The beneficiary shared a medical progress update.
										</p>
									</div>

									<div className="flex items-center gap-1 text-gray-400">
										<Clock3 size={16} />

										<span className="text-sm">Yesterday</span>
									</div>
								</div>
							</div>
						</div>

						{/* Activity 3 */}
						<div className="flex gap-5 p-6">
							<div className="w-12 h-12 rounded-2xl bg-purple-50 flex items-center justify-center">
								<MessageSquareMore size={24} className="text-purple-600" />
							</div>

							<div className="flex-1">
								<div className="flex justify-between items-start">
									<div>
										<h3 className="font-semibold text-[#0F172A]">
											Thank You Message
										</h3>

										<p className="mt-1 text-gray-500">
											The beneficiary thanked all supporters for their
											generosity.
										</p>
									</div>

									<div className="flex items-center gap-1 text-gray-400">
										<Clock3 size={16} />

										<span className="text-sm">3 days ago</span>
									</div>
								</div>
							</div>
						</div>
					</div>
				</section>
				{/* Achievements */}
				<section className="mt-16">
					<div>
						<h2 className="text-3xl font-bold text-[#0F172A]">Achievements</h2>

						<p className="mt-2 text-gray-500">
							Milestones you've earned through your generosity.
						</p>
					</div>

					<div className="grid md:grid-cols-2 xl:grid-cols-4 gap-6 mt-8">
						{/* Achievement 1 */}
						<div className="bg-white border rounded-3xl p-6 shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300">
							<div className="w-14 h-14 rounded-2xl bg-blue-50 flex items-center justify-center">
								<BadgeCheck size={28} className="text-blue-600" />
							</div>

							<h3 className="mt-5 text-lg font-semibold text-[#0F172A]">
								First Donation
							</h3>

							<p className="mt-2 text-gray-500 text-sm">
								Completed your first successful donation.
							</p>
						</div>

						{/* Achievement 2 */}
						<div className="bg-white border rounded-3xl p-6 shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300">
							<div className="w-14 h-14 rounded-2xl bg-green-50 flex items-center justify-center">
								<HeartHandshake size={28} className="text-green-600" />
							</div>

							<h3 className="mt-5 text-lg font-semibold text-[#0F172A]">
								25 Lives Impacted
							</h3>

							<p className="mt-2 text-gray-500 text-sm">
								Your support has reached more than 25 people.
							</p>
						</div>

						{/* Achievement 3 */}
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

						{/* Achievement 4 */}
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

						<button className="flex items-center gap-2 border border-gray-300 text-blue-600 rounded-xl px-5 py-3 hover:bg-gray-50 transition">
							<History size={18} className="text-blue-600" />
							View All
						</button>
					</div>

					<div className="mt-8 bg-white border rounded-3xl shadow-sm overflow-hidden">
						{/* Header */}
						<div className="grid grid-cols-12 bg-gray-50 px-6 py-4 text-sm font-semibold text-gray-600">
							<div className="col-span-4">Request</div>

							<div className="col-span-3">Date</div>

							<div className="col-span-2">Amount</div>

							<div className="col-span-3 text-right">Status</div>
						</div>

						{/* Row 1 */}
						<div className="grid grid-cols-12 items-center px-6 py-5 border-t hover:bg-gray-50 transition">
							<div className="col-span-4 flex items-center gap-3">
								<ReceiptText size={20} className="text-blue-600" />

								<span className="font-medium text-[#0F172A]">
									Heart Surgery
								</span>
							</div>

							<div className="col-span-3 flex items-center gap-2 text-gray-500">
								<CalendarDays size={16} />
								12 Jun 2026
							</div>

							<div className="col-span-2 font-semibold text-green-600">
								₹500
							</div>

							<div className="col-span-3 flex justify-end">
								<span className="px-3 py-1 rounded-full bg-green-100 text-green-700 text-sm">
									Successful
								</span>
							</div>
						</div>

						{/* Row 2 */}
						<div className="grid grid-cols-12 items-center px-6 py-5 border-t hover:bg-gray-50 transition">
							<div className="col-span-4 flex items-center gap-3">
								<ReceiptText size={20} className="text-blue-600" />

								<span className="font-medium text-[#0F172A]">Food Support</span>
							</div>

							<div className="col-span-3 flex items-center gap-2 text-gray-500">
								<CalendarDays size={16} />
								08 Jun 2026
							</div>

							<div className="col-span-2 font-semibold text-green-600">
								₹1000
							</div>

							<div className="col-span-3 flex justify-end">
								<span className="px-3 py-1 rounded-full bg-green-100 text-green-700 text-sm">
									Successful
								</span>
							</div>
						</div>

						{/* Row 3 */}
						<div className="grid grid-cols-12 items-center px-6 py-5 border-t hover:bg-gray-50 transition">
							<div className="col-span-4 flex items-center gap-3">
								<ReceiptText size={20} className="text-blue-600" />

								<span className="font-medium text-[#0F172A]">
									Education Support
								</span>
							</div>

							<div className="col-span-3 flex items-center gap-2 text-gray-500">
								<CalendarDays size={16} />
								03 Jun 2026
							</div>

							<div className="col-span-2 font-semibold text-green-600">
								₹2000
							</div>

							<div className="col-span-3 flex justify-end">
								<button className="flex items-center gap-2 text-blue-600 font-medium hover:text-blue-700">
									View Receipt
									<ArrowUpRight size={16} />
								</button>
							</div>
						</div>
					</div>
				</section>
			</div>
		</main>
	);
}
