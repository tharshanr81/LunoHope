import Link from "next/link";
import type { Metadata } from "next";
import {
	ArrowLeft,
	FileText,
	ShieldCheck,
	BadgeCheck,
	Phone,
	FileCheck,
	Clock,
	Utensils,
} from "lucide-react";
import SectionTitle from "@/components/common/SectionTitle";
import RequestActions from "@/components/request/RequestActions";
import { prisma } from "@/lib/prisma";
import { getCurrentUser } from "@/lib/auth";
import { formatDateIN, formatRelativeTime, getDaysLeftLabel } from "@/lib/format";

type RequestPageProps = {
	params: Promise<{
		id: string;
	}>;
};

export async function generateMetadata({
	params,
}: RequestPageProps): Promise<Metadata> {
	const { id } = await params;
	const req = await prisma.helpRequest
		.findUnique({
			where: { id },
			select: { title: true, description: true, coverImage: true, isVerified: true },
		})
		.catch(() => null);

	if (!req || !req.isVerified) {
		return { title: "Help Request | LunoHope" };
	}

	return {
		title: req.title,
		description: req.description.slice(0, 160),
		openGraph: {
			title: req.title,
			description: req.description.slice(0, 160),
			images: req.coverImage ? [req.coverImage] : undefined,
		},
	};
}

export default async function RequestPage({ params }: RequestPageProps) {
	const { id } = await params;
	const currentUser = await getCurrentUser();

	const request = await prisma.helpRequest.findUnique({
		where: { id },
		include: {
			requester: {
				select: { id: true, fullName: true, emailVerified: true },
			},
			updates: {
				orderBy: { createdAt: "desc" },
			},
			documents: {
				select: { id: true, title: true, createdAt: true },
			},
			_count: {
				select: {
					donations: { where: { status: "SUCCESS" } },
				},
			},
		},
	});

	const isOwner = Boolean(currentUser && request && currentUser.id === request.requesterId);
	const isAdmin = currentUser?.role === "ADMIN";
	const isPublic = Boolean(
		request &&
			(request.status === "APPROVED" || request.status === "COMPLETED") &&
			request.isVerified,
	);

	if (!request || (!isPublic && !isOwner && !isAdmin)) {
		return (
			<main className="min-h-screen bg-[#F8FAFC] flex flex-col items-center justify-center px-4 text-center">
				<h1 className="text-4xl font-bold text-[#0F172A]">Request Not Found</h1>
				<p className="mt-3 text-gray-500">
					This help request does not exist or is awaiting verification.
				</p>
				<Link
					href="/browse"
					className="mt-6 bg-blue-600 text-white px-6 py-3 rounded-xl font-semibold"
				>
					Browse Verified Requests
				</Link>
			</main>
		);
	}

	let initialSaved = false;
	if (currentUser) {
		const saved = await prisma.savedRequest.findUnique({
			where: {
				userId_requestId: { userId: currentUser.id, requestId: request.id },
			},
		});
		initialSaved = Boolean(saved);
	}

	const raised = Number(request.raisedAmount);
	const goal = Number(request.goalAmount);
	const progress = goal > 0 ? Math.min(100, (raised / goal) * 100) : 0;
	const coverUrl = request.coverImage || "/images/success1.jpg";

	return (
		<main className="text-black min-h-screen bg-[#F8FAFC] py-10 px-4 md:px-8">
			<Link
				href="/browse"
				className="inline-flex mb-6 items-center gap-2 text-gray-600 hover:text-blue-600 transition font-medium"
			>
				<ArrowLeft size={25} />
				Back
			</Link>
			<div className="max-w-6xl mx-auto bg-white rounded-3xl overflow-hidden shadow-sm">
				{/* Image */}
				<div
					className="h-[220px] md:h-[350px] bg-cover bg-center"
					style={{
						backgroundImage: `url(${coverUrl})`,
					}}
				/>

				{/* Content */}
				<div className="p-5 md:p-8">
					{isOwner && request.status === "REJECTED" && request.rejectionReason && (
						<div className="mb-6 bg-red-50 border border-red-200 text-red-700 rounded-2xl p-5">
							<p className="font-semibold">Verification Feedback</p>
							<p className="text-sm mt-1">{request.rejectionReason}</p>
						</div>
					)}

					{/* Top */}
					<div className="flex flex-col md:flex-row md:items-start md:justify-between gap-6">
						<div>
							<span
								className={`px-4 py-1 rounded-full text-sm font-semibold ${
									request.isVerified
										? "bg-green-100 text-green-700"
										: "bg-orange-100 text-orange-700"
								}`}
							>
								{request.status === "COMPLETED"
									? "Completed"
									: request.isVerified
										? "Verified Request"
										: request.status}
							</span>

							<h1 className="mt-5 text-2xl md:text-4xl font-bold text-[#0F172A]">
								{request.title}
							</h1>

							<p className="mt-3 text-gray-500">
								{request.location || "India"} • {request.category}
							</p>
						</div>

						<div className="bg-red-100 flex justify-center items-center gap-3 text-red-600 px-5 py-3 rounded-2xl font-semibold h-fit">
							<Clock className="text-red-400" size={24} />
							{getDaysLeftLabel(request.lastDate)}
						</div>
					</div>

					{/* Progress */}
					<div className="mt-10">
						<div className="flex justify-between mb-3">
							<p className="font-semibold text-lg">
								₹{raised.toLocaleString("en-IN")}
							</p>

							<p className="text-gray-500">
								₹{goal.toLocaleString("en-IN")}
							</p>
						</div>

						<div className="w-full h-4 bg-gray-200 rounded-full overflow-hidden">
							<div
								className="h-full bg-green-500 rounded-full"
								style={{ width: `${progress}%` }}
							></div>
						</div>
					</div>

					{request.isFoodDonation && (
						<div className="mt-8 bg-blue-50 border border-blue-100 rounded-2xl p-6">
							<div className="flex items-center gap-3 text-[#0F172A] font-semibold">
								<Utensils size={20} className="text-blue-600" />
								Food Donation &amp; Collection Coordination
							</div>
							<div className="mt-3 grid md:grid-cols-3 gap-4 text-sm text-gray-700">
								{request.foodQuantity && (
									<div>
										<span className="text-gray-500">Quantity / Meals: </span>
										<span className="font-medium">{request.foodQuantity}</span>
									</div>
								)}
								{request.pickupAddress && (
									<div>
										<span className="text-gray-500">Collection Point: </span>
										<span className="font-medium">{request.pickupAddress}</span>
									</div>
								)}
								{request.pickupWindow && (
									<div>
										<span className="text-gray-500">Pickup Window: </span>
										<span className="font-medium">{request.pickupWindow}</span>
									</div>
								)}
							</div>
						</div>
					)}

					{/* Trust Section */}
					<div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-6">
						<div className="bg-[#F8FAFC] rounded-2xl p-6">
							<p className="text-xs text-gray-500">Beneficiary</p>
							<h3 className="mt-2 text-lg font-bold text-[#0F172A]">
								{request.beneficiaryName || request.requester.fullName}
								{request.beneficiaryAge ? ` (${request.beneficiaryAge} yrs)` : ""}
							</h3>
						</div>

						<div className="bg-[#F8FAFC] rounded-2xl p-6">
							<p className="text-xs text-gray-500">Verified By</p>
							<h3 className="mt-2 text-lg font-bold text-[#0F172A]">
								{request.isVerified
									? "LunoHope Verification Team"
									: "Pending Review"}
							</h3>
						</div>

						<div className="bg-[#F8FAFC] rounded-2xl p-6">
							<p className="text-xs text-gray-500">Supporters</p>
							<h3 className="mt-2 text-lg font-bold text-[#0F172A]">
								{request._count.donations} People
							</h3>
						</div>

						<div className="bg-[#F8FAFC] rounded-2xl p-6">
							<p className="text-xs text-gray-500">Last Updated</p>
							<h3 className="mt-2 text-lg font-bold text-[#0F172A]">
								{formatRelativeTime(request.updatedAt)}
							</h3>
						</div>
					</div>

					{/* Story */}
					<div className="mt-12">
						<SectionTitle title="Story" />

						<p className="text-gray-600 leading-7 text-base whitespace-pre-line">
							{request.description}
						</p>

						<section className="mt-12">
							<h2 className="text-xl md:text-2xl font-bold text-[#0F172A]">
								Supporting Documents
							</h2>

							<p className="mt-2 text-gray-500">
								Verification documents are stored securely and reviewed by the LunoHope team.
							</p>

							<div className="mt-6 grid gap-4">
								{request.documents.length > 0 ? (
									request.documents.map((doc) => (
										<div
											key={doc.id}
											className="flex items-center justify-between border rounded-2xl p-5 hover:border-blue-300 transition-all"
										>
											<div className="flex items-center gap-4">
												<div className="p-3 bg-blue-50 rounded-xl">
													<FileText size={24} className="text-blue-600" />
												</div>

												<div>
													<h3 className="text-lg font-semibold text-[#0F172A]">
														{doc.title}
													</h3>

													<p className="text-sm text-gray-500">
														Submitted {formatDateIN(doc.createdAt)} • Verified privately
													</p>
												</div>
											</div>

											<span className="text-xs bg-green-100 text-green-700 px-3 py-1 rounded-full font-medium">
												On File
											</span>
										</div>
									))
								) : (
									<p className="text-sm text-gray-500">
										No public document summaries listed.
									</p>
								)}
							</div>
						</section>

						{request.situationImages.length > 0 && (
							<section className="mt-12">
								<h2 className="text-xl md:text-2xl font-bold text-[#0F172A]">
									Situation Photos
								</h2>

								<p className="mt-2 text-gray-500">
									Photos shared by the requester.
								</p>

								<div className="grid md:grid-cols-2 gap-4 mt-6">
									{request.situationImages.map((imgUrl, idx) => (
										<img
											key={idx}
											src={imgUrl}
											alt={`Situation ${idx + 1}`}
											className="w-full h-72 object-cover rounded-2xl"
										/>
									))}
								</div>
							</section>
						)}

						<section className="mt-10">
							<h2 className="text-lg md:text-xl font-bold text-[#0F172A]">
								Trust &amp; Verification
							</h2>

							<p className="mt-2 text-sm text-gray-500">
								Verification details to help donors make informed decisions.
							</p>
							<div className="grid md:grid-cols-2 gap-4 mt-6">
								<div className="border rounded-2xl p-5 flex items-center gap-4">
									<div className="bg-green-100 p-3 rounded-xl">
										<BadgeCheck className="text-green-600" size={24} />
									</div>

									<div>
										<h3 className="text-sm font-semibold text-[#0F172A]">
											Identity Verified
										</h3>

										<p className="text-xs text-gray-500">
											Requester identity reviewed by LunoHope.
										</p>
									</div>
								</div>

								<div className="border rounded-2xl p-5 flex items-center gap-4">
									<div className="bg-green-100 p-3 rounded-xl">
										<Phone className="text-green-600" size={24} />
									</div>

									<div>
										<h3 className="text-sm font-semibold text-[#0F172A]">
											Account Verified
										</h3>

										<p className="text-xs text-gray-500">
											{request.requester.emailVerified
												? "Email verified."
												: "Contact verified."}
										</p>
									</div>
								</div>

								<div className="border rounded-2xl p-5 flex items-center gap-4">
									<div className="bg-green-100 p-3 rounded-xl">
										<FileCheck className="text-green-600" size={24} />
									</div>

									<div>
										<h3 className="text-sm font-semibold text-[#0F172A]">
											Documents Verified
										</h3>

										<p className="text-xs text-gray-500">
											{request.documents.length} supporting file(s) reviewed.
										</p>
									</div>
								</div>

								<div className="border rounded-2xl p-5 flex items-center gap-4">
									<div className="bg-green-100 p-3 rounded-xl">
										<ShieldCheck className="text-green-600" size={24} />
									</div>

									<div>
										<h3 className="text-sm font-semibold text-[#0F172A]">
											Platform Verified
										</h3>

										<p className="text-xs text-gray-500">
											{request.isVerified
												? "Request approved by LunoHope."
												: "Awaiting final approval."}
										</p>
									</div>
								</div>
							</div>
							<div className="mt-6 bg-blue-50 border border-blue-100 rounded-2xl p-6">
								<div className="flex items-center justify-between">
									<div>
										<h3 className="text-sm font-semibold text-[#0F172A]">
											Donation Transparency
										</h3>

										<p className="text-sm text-gray-500 mt-1">
											Every verified contribution is tracked transparently with an
											official donation receipt.
										</p>
									</div>
								</div>
							</div>
						</section>
					</div>

					{/* Updates Timeline */}
					<div className="mt-14">
						<SectionTitle title="Recent Updates" />

						<div className="space-y-6">
							{request.updates.length > 0 ? (
								request.updates.map((update) => (
									<div key={update.id} className="flex gap-4">
										<div className="mt-2 w-4 h-4 rounded-full bg-blue-600 shrink-0"></div>

										<div className="bg-[#F8FAFC] rounded-2xl p-5 w-full">
											<p className="text-xs text-gray-500">
												{formatDateIN(update.createdAt)}
											</p>
											<p className="mt-1 font-semibold text-[#0F172A]">
												{update.title}
											</p>
											<p className="mt-2 text-gray-700 leading-7">
												{update.description}
											</p>
										</div>
									</div>
								))
							) : (
								<p className="text-gray-500 text-sm">
									No updates posted yet.
								</p>
							)}
						</div>
					</div>

					<RequestActions
						requestId={request.id}
						title={request.title}
						initialSaved={initialSaved}
						isCompleted={request.status === "COMPLETED"}
					/>
				</div>
			</div>
		</main>
	);
}
