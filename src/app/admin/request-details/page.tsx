import Image from "next/image";

import {
	ArrowLeft,
	BadgeCheck,
	CalendarDays,
	CircleAlert,
	Eye,
	FileText,
	IndianRupee,
	MapPin,
	Phone,
	UserRound,
	Check,
	X,
	MessageSquareMore,
	Download,
} from "lucide-react";

export default function AdminRequestDetailsPage() {
	return (
		<main className="min-h-screen bg-[#F8FAFC] py-10 px-4">
			<div className="max-w-7xl mx-auto">
				{/* Header */}

				<div className="flex items-center justify-between">
					<div>
						<button className="flex items-center gap-2 text-blue-600 hover:text-blue-700">
							<ArrowLeft size={18} />
							Back to Requests
						</button>

						<h1 className="mt-4 text-4xl font-bold text-[#0F172A]">
							Request Review
						</h1>

						<p className="mt-2 text-gray-500">
							Review all submitted information before approving.
						</p>
					</div>

					<span className="px-5 py-3 rounded-2xl bg-orange-100 text-orange-700 font-semibold">
						Pending Verification
					</span>
				</div>

				<div className="grid lg:grid-cols-[2fr_1fr] gap-8 mt-10">
					{/* Left */}

					<div className="space-y-8">
						{/* Images */}

						<div className="bg-white rounded-3xl border shadow-sm p-8">
							<h2 className="text-2xl font-bold text-[#0F172A]">
								Uploaded Images
							</h2>

							<div className="grid md:grid-cols-2 gap-5 mt-6">
								<div className="relative h-64 rounded-2xl overflow-hidden">
									<Image
										src="/patient.jpg"
										alt="Patient"
										fill
										className="object-cover"
									/>
								</div>

								<div className="relative h-64 rounded-2xl overflow-hidden">
									<Image
										src="/hospital.jpg"
										alt="Hospital"
										fill
										className="object-cover"
									/>
								</div>
							</div>
						</div>

						{/* Story */}

						<div className="bg-white rounded-3xl border shadow-sm p-8">
							<h2 className="text-2xl font-bold text-[#0F172A]">
								Request Story
							</h2>

							<p className="mt-5 leading-8 text-gray-600">
								The patient requires immediate heart surgery due to a severe
								cardiac condition. The family has exhausted all savings and is
								requesting financial assistance to cover the hospital expenses.
							</p>
						</div>

						{/* Documents */}

						<div className="bg-white rounded-3xl border shadow-sm p-8">
							<h2 className="text-2xl font-bold text-[#0F172A]">
								Uploaded Documents
							</h2>

							<div className="space-y-4 mt-6">
								{[
									"Hospital Estimate.pdf",
									"Medical Report.pdf",
									"Aadhaar Card.pdf",
									"Doctor Letter.pdf",
									"Income Certificate.pdf",
								].map((doc) => (
									<div
										key={doc}
										className="flex items-center justify-between border rounded-2xl p-5 hover:bg-gray-50 transition"
									>
										<div className="flex items-center gap-4">
											<FileText size={22} className="text-blue-600" />

											<span className="font-medium">{doc}</span>
										</div>

										<button className="flex items-center gap-2 text-blue-600">
											<Eye size={18} />
											View
										</button>
									</div>
								))}
							</div>
						</div>
					</div>

					{/* Right */}

					<div className="space-y-6">
						{/* Applicant */}

						<div className="bg-white rounded-3xl border shadow-sm p-7">
							<h2 className="text-xl font-bold text-[#0F172A]">
								Applicant Details
							</h2>

							<div className="space-y-5 mt-6">
								<div className="flex items-center gap-3">
									<UserRound className="text-blue-600" />
									Arun Kumar
								</div>

								<div className="flex items-center gap-3">
									<Phone className="text-green-600" />
									+91 9876543210
								</div>

								<div className="flex items-center gap-3">
									<MapPin className="text-red-500" />
									Chennai
								</div>

								<div className="flex items-center gap-3">
									<IndianRupee className="text-green-600" />
									Goal ₹1,00,000
								</div>

								<div className="flex items-center gap-3">
									<CalendarDays className="text-orange-500" />
									Submitted 15 Jun 2026
								</div>
							</div>
						</div>

						{/* Checklist */}

						<div className="bg-white rounded-3xl border shadow-sm p-7">
							<h2 className="text-xl font-bold text-[#0F172A]">
								Verification Checklist
							</h2>

							<div className="space-y-4 mt-6">
								<div className="flex items-center justify-between">
									Identity Proof
									<BadgeCheck className="text-green-600" />
								</div>

								<div className="flex items-center justify-between">
									Medical Documents
									<BadgeCheck className="text-green-600" />
								</div>

								<div className="flex items-center justify-between">
									Hospital Estimate
									<BadgeCheck className="text-green-600" />
								</div>

								<div className="flex items-center justify-between">
									Duplicate Check
									<CircleAlert className="text-orange-500" />
								</div>
							</div>
						</div>

						{/* Notes */}

						<div className="bg-white rounded-3xl border shadow-sm p-7">
							<h2 className="text-xl font-bold text-[#0F172A]">
								Internal Notes
							</h2>

							<textarea
								rows={6}
								placeholder="Add notes..."
								className="w-full mt-5 border rounded-2xl p-4 outline-none focus:ring-2 focus:ring-blue-500"
							/>
						</div>

						{/* Actions */}

						<div className="bg-white rounded-3xl border shadow-sm p-7">
							<div className="grid gap-4">
								<button className="flex items-center justify-center gap-2 bg-green-600 hover:bg-green-700 text-white py-4 rounded-2xl font-semibold transition">
									<Check size={20} />
									Approve Request
								</button>

								<button className="flex items-center justify-center gap-2 bg-red-600 hover:bg-red-700 text-white py-4 rounded-2xl font-semibold transition">
									<X size={20} />
									Reject Request
								</button>

								<button className="flex items-center justify-center gap-2 border hover:bg-gray-50 py-4 rounded-2xl font-semibold transition">
									<MessageSquareMore size={20} />
									Request More Documents
								</button>

								<button className="flex items-center justify-center gap-2 border hover:bg-gray-50 py-4 rounded-2xl font-semibold transition">
									<Download size={20} />
									Download All Documents
								</button>
							</div>
						</div>
					</div>
				</div>
			</div>
		</main>
	);
}
