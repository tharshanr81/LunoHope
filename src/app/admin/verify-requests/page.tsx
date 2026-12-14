import Image from "next/image";
import Link from "next/link";

import {
	BadgeCheck,
	CircleAlert,
	Clock3,
	FileText,
	MapPin,
	IndianRupee,
	Check,
	X,
	Eye,
} from "lucide-react";

export default function VerifyRequestsPage() {
	return (
		<main className="min-h-screen bg-[#F8FAFC] py-10 px-4">
			<div className="max-w-7xl mx-auto">
				{/* Header */}

				<div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-5">
					<div>
						<h1 className="text-4xl font-bold text-[#0F172A]">
							Verify Requests
						</h1>

						<p className="mt-2 text-gray-500">
							Review submitted requests before publishing them.
						</p>
					</div>

					<div className="flex gap-4">
						<div className="bg-orange-50 px-5 py-3 rounded-2xl">
							<p className="text-sm text-gray-500">Pending</p>

							<h3 className="text-2xl font-bold text-orange-600">18</h3>
						</div>

						<div className="bg-green-50 px-5 py-3 rounded-2xl">
							<p className="text-sm text-gray-500">Approved Today</p>

							<h3 className="text-2xl font-bold text-green-600">12</h3>
						</div>
					</div>
				</div>

				{/* Request Card */}

				<div className="mt-10 bg-white rounded-3xl border shadow-sm overflow-hidden">
					<div className="grid lg:grid-cols-[340px_1fr]">
						{/* Image */}

						<div className="relative h-[320px] lg:h-full">
							<Image
								src="/images/success1.jpg"
								alt="Patient"
								fill
								className="object-cover"
							/>
						</div>

						{/* Details */}

						<div className="p-8">
							<div className="flex items-center justify-between">
								<div>
									<div className="flex items-center gap-3">
										<h2 className="text-3xl font-bold text-[#0F172A]">
											Emergency Heart Surgery
										</h2>

										<span className="px-3 py-1 rounded-full bg-orange-100 text-orange-600 text-sm font-medium">
											Pending
										</span>
									</div>

									<div className="flex flex-wrap gap-6 mt-5 text-gray-500">
										<div className="flex items-center gap-2">
											<MapPin size={18} className="text-blue-600" />
											Chennai
										</div>

										<div className="flex items-center gap-2">
											<Clock3 size={18} className="text-orange-600" />
											Submitted 3 hours ago
										</div>
									</div>
								</div>
							</div>

							{/* Description */}

							<div className="mt-8">
								<h3 className="font-semibold text-[#0F172A]">
									Request Description
								</h3>

								<p className="mt-3 text-gray-600 leading-8">
									The patient requires immediate heart surgery. The family is
									unable to afford the hospital expenses and is seeking
									financial assistance from generous donors.
								</p>
							</div>

							{/* Info */}

							<div className="grid md:grid-cols-3 gap-5 mt-8">
								<div className="bg-gray-50 rounded-2xl p-5">
									<IndianRupee className="text-green-600" size={24} />

									<p className="mt-3 text-gray-500">Requested</p>

									<h3 className="text-2xl font-bold text-[#0F172A]">
										₹1,00,000
									</h3>
								</div>

								<div className="bg-gray-50 rounded-2xl p-5">
									<FileText className="text-blue-600" size={24} />

									<p className="mt-3 text-gray-500">Documents</p>

									<h3 className="text-2xl font-bold text-[#0F172A]">5 Files</h3>
								</div>

								<div className="bg-gray-50 rounded-2xl p-5">
									<BadgeCheck className="text-purple-600" size={24} />

									<p className="mt-3 text-gray-500">Verification</p>

									<h3 className="text-2xl font-bold text-orange-600">
										Pending
									</h3>
								</div>
							</div>

							{/* Documents */}

							<div className="mt-10">
								<h3 className="font-semibold text-[#0F172A]">
									Uploaded Documents
								</h3>

								<div className="grid md:grid-cols-2 gap-4 mt-5">
									<button className="border rounded-2xl p-5 flex items-center justify-between hover:bg-gray-50 transition">
										Hospital Report
										<Eye size={18} />
									</button>

									<button className="border rounded-2xl p-5 flex items-center justify-between hover:bg-gray-50 transition">
										Aadhaar Card
										<Eye size={18} />
									</button>

									<button className="border rounded-2xl p-5 flex items-center justify-between hover:bg-gray-50 transition">
										Medical Estimate
										<Eye size={18} />
									</button>

									<button className="border rounded-2xl p-5 flex items-center justify-between hover:bg-gray-50 transition">
										Patient Photo
										<Eye size={18} />
									</button>
								</div>
							</div>

							{/* Actions */}

							<div className="flex flex-wrap gap-4 mt-10">
								<button className="flex items-center gap-2 bg-green-600 hover:bg-green-700 text-white px-8 py-4 rounded-xl font-semibold transition">
									<Check size={20} />
									Approve Request
								</button>

								<button className="flex items-center gap-2 bg-red-600 hover:bg-red-700 text-white px-8 py-4 rounded-xl font-semibold transition">
									<X size={20} />
									Reject Request
								</button>

								<button className="flex items-center gap-2 border px-8 py-4 rounded-xl hover:bg-gray-50 transition">
									<CircleAlert size={20} />
									Request More Documents
								</button>
							</div>
						</div>
					</div>
				</div>
			</div>
		</main>
	);
}
