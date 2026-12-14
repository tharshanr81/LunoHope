import {
	Bell,
	CircleDollarSign,
	FileCheck,
	HeartHandshake,
	CheckCircle2,
	Clock3,
	BadgeCheck,
} from "lucide-react";
export default function NotificationsPage() {
	return (
		<main className="min-h-screen bg-[#F8FAFC] py-10 px-4 text-gray-600">
			<div className="max-w-6xl mx-auto">
				<div className="flex items-center justify-between">
					<div>
						<h1 className="text-4xl font-bold text-[#0F172A]">Notifications</h1>

						<p className="mt-2 text-gray-500">
							Stay updated with your donations and requests.
						</p>
					</div>

					<button className="border border-gray-300 rounded-xl px-5 py-3 hover:bg-gray-50 transition">
						Mark all as read
					</button>
				</div>

				<div className="mt-10 space-y-5">
					{/* Donation */}

					<div className="bg-white border border-gray-300 rounded-3xl p-6 shadow-sm hover:shadow-md transition">
						<div className="flex gap-5">
							<div className="w-14 h-14 rounded-2xl bg-green-50 flex items-center justify-center">
								<CircleDollarSign size={28} className="text-green-600" />
							</div>

							<div className="flex-1">
								<div className="flex justify-between">
									<h3 className="text-lg font-semibold text-[#0F172A]">
										Donation Successful
									</h3>

									<div className="flex items-center gap-2 text-gray-400">
										<Clock3 size={16} />

										<span className="text-sm">2 mins ago</span>
									</div>
								</div>

								<p className="mt-2 text-gray-500">
									Your donation of ₹500 has been successfully sent to Emergency
									Heart Surgery.
								</p>
							</div>
						</div>
					</div>

					{/* Update */}

					<div className="bg-white border border-gray-300 rounded-3xl p-6 shadow-sm hover:shadow-md transition">
						<div className="flex gap-5">
							<div className="w-14 h-14 rounded-2xl bg-blue-50 flex items-center justify-center">
								<FileCheck size={28} className="text-blue-600" />
							</div>

							<div className="flex-1">
								<div className="flex justify-between">
									<h3 className="text-lg font-semibold text-[#0F172A]">
										New Progress Update
									</h3>

									<div className="flex items-center gap-2 text-gray-400">
										<Clock3 size={16} />

										<span className="text-sm">1 hour ago</span>
									</div>
								</div>

								<p className="mt-2 text-gray-500">
									The beneficiary has shared a new hospital update.
								</p>
							</div>
						</div>
					</div>

					{/* Goal */}

					<div className="bg-white border border-gray-300 rounded-3xl p-6 shadow-sm hover:shadow-md transition">
						<div className="flex gap-5">
							<div className="w-14 h-14 rounded-2xl bg-purple-50 flex items-center justify-center">
								<HeartHandshake size={28} className="text-purple-600" />
							</div>

							<div className="flex-1">
								<div className="flex justify-between">
									<h3 className="text-lg font-semibold text-[#0F172A]">
										Goal Reached
									</h3>

									<div className="flex items-center gap-2 text-gray-400">
										<Clock3 size={16} />

										<span className="text-sm">Yesterday</span>
									</div>
								</div>

								<p className="mt-2 text-gray-500">
									One of the campaigns you supported has reached 100% funding.
								</p>
							</div>
						</div>
					</div>

					{/* Verification */}

					<div className="bg-white border border-gray-300 rounded-3xl p-6 shadow-sm hover:shadow-md transition">
						<div className="flex gap-5">
							<div className="w-14 h-14 rounded-2xl bg-green-50 flex items-center justify-center">
								<BadgeCheck size={28} className="text-green-600" />
							</div>

							<div className="flex-1">
								<div className="flex justify-between">
									<h3 className="text-lg font-semibold text-[#0F172A]">
										Request Verified
									</h3>

									<div className="flex items-center gap-2 text-gray-400">
										<Clock3 size={16} />

										<span className="text-sm">2 days ago</span>
									</div>
								</div>

								<p className="mt-2 text-gray-500">
									A request you are following has been verified by LunoHope.
								</p>
							</div>
						</div>
					</div>

					{/* Read */}

					<div className="bg-gray-50 border border-gray-300 rounded-3xl p-6">
						<div className="flex gap-5">
							<div className="w-14 h-14 rounded-2xl bg-white flex items-center justify-center">
								<CheckCircle2 size={28} className="text-gray-400" />
							</div>

							<div className="flex-1">
								<div className="flex justify-between">
									<h3 className="text-lg font-semibold text-gray-500">
										Thank You
									</h3>

									<span className="text-sm text-gray-400">Last Week</span>
								</div>

								<p className="mt-2 text-gray-500">
									Thank you for making a difference in someone's life.
								</p>
							</div>
						</div>
					</div>
				</div>
			</div>
		</main>
	);
}
