"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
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
} from "lucide-react";
import { formatDateIN, formatINR } from "@/lib/format";

type RequestDetail = {
	id: string;
	title: string;
	description: string;
	location: string | null;
	status: string;
	goalAmount: number;
	coverImage: string | null;
	situationImages: string[];
	createdAt: string;
	requester: {
		fullName: string;
		phone?: string | null;
		emailVerified: boolean;
	};
	documents: Array<{ id: string; title: string }>;
};

export default function AdminRequestDetailsPage() {
	const router = useRouter();
	const [req, setReq] = useState<RequestDetail | null>(null);
	const [notes, setNotes] = useState("");
	const [loading, setLoading] = useState(true);
	const [acting, setActing] = useState(false);

	useEffect(() => {
		const params = new URLSearchParams(window.location.search);
		const id = params.get("id");

		async function load() {
			setLoading(true);
			try {
				if (id) {
					const res = await fetch(`/api/requests/${id}`);
					if (res.ok) {
						const data = await res.json();
						setReq(data.request);
						return;
					}
				}
				const listRes = await fetch("/api/admin/requests");
				if (listRes.ok) {
					const listData = await listRes.json();
					if (listData.requests?.[0]) {
						setReq(listData.requests[0]);
					}
				}
			} finally {
				setLoading(false);
			}
		}

		load();
	}, []);

	async function handleViewDocument(docId: string) {
		const res = await fetch(`/api/documents/${docId}`);
		if (res.ok) {
			const data = await res.json();
			if (data.url) window.open(data.url, "_blank", "noopener,noreferrer");
		}
	}

	async function handleAction(
		action: "APPROVE" | "REJECT" | "REQUEST_DOCUMENTS",
	) {
		if (!req) return;
		let rejectionReason: string | undefined;
		if (action === "REJECT") {
			const reason = window.prompt("Enter rejection reason:");
			if (!reason) return;
			rejectionReason = reason;
		}
		setActing(true);
		try {
			const res = await fetch(`/api/admin/requests/${req.id}`, {
				method: "PATCH",
				headers: { "Content-Type": "application/json" },
				body: JSON.stringify({
					action,
					rejectionReason,
					verificationNotes: notes,
				}),
			});
			if (res.ok) {
				router.push("/admin/verify-requests");
			}
		} finally {
			setActing(false);
		}
	}

	if (loading) {
		return (
			<main className="min-h-screen bg-[#F8FAFC] py-10 px-4 text-center text-gray-500">
				Loading request details...
			</main>
		);
	}

	if (!req) {
		return (
			<main className="min-h-screen bg-[#F8FAFC] py-10 px-4 text-center">
				<p className="text-gray-500">No request found for review.</p>
				<Link href="/admin/verify-requests" className="text-blue-600 mt-4 inline-block">
					Back to Verify Requests
				</Link>
			</main>
		);
	}

	const images = [
		...(req.coverImage ? [req.coverImage] : []),
		...(req.situationImages || []),
	];

	return (
		<main className="min-h-screen bg-[#F8FAFC] py-10 px-4">
			<div className="max-w-7xl mx-auto">
				{/* Header */}
				<div className="flex items-center justify-between flex-wrap gap-4">
					<div>
						<Link
							href="/admin/verify-requests"
							className="flex items-center gap-2 text-blue-600 hover:text-blue-700"
						>
							<ArrowLeft size={18} />
							Back to Requests
						</Link>

						<h1 className="mt-4 text-4xl font-bold text-[#0F172A]">
							Request Review
						</h1>

						<p className="mt-2 text-gray-500">
							Review all submitted information before approving.
						</p>
					</div>

					<span className="px-5 py-3 rounded-2xl bg-orange-100 text-orange-700 font-semibold">
						{req.status}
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
								{images.length > 0 ? (
									images.map((src, idx) => (
										<div
											key={idx}
											className="relative h-64 rounded-2xl overflow-hidden bg-gray-100"
										>
											<img
												src={src}
												alt={`Request image ${idx + 1}`}
												className="w-full h-full object-cover"
											/>
										</div>
									))
								) : (
									<p className="text-gray-500 text-sm">No images uploaded.</p>
								)}
							</div>
						</div>

						{/* Story */}
						<div className="bg-white rounded-3xl border shadow-sm p-8">
							<h2 className="text-2xl font-bold text-[#0F172A]">
								{req.title}
							</h2>

							<p className="mt-5 leading-8 text-gray-600 whitespace-pre-line">
								{req.description}
							</p>
						</div>

						{/* Documents */}
						<div className="bg-white rounded-3xl border shadow-sm p-8">
							<h2 className="text-2xl font-bold text-[#0F172A]">
								Uploaded Documents
							</h2>

							<div className="space-y-4 mt-6">
								{req.documents.length > 0 ? (
									req.documents.map((doc) => (
										<div
											key={doc.id}
											className="flex items-center justify-between border rounded-2xl p-5 hover:bg-gray-50 transition"
										>
											<div className="flex items-center gap-4">
												<FileText size={22} className="text-blue-600" />
												<span className="font-medium">{doc.title}</span>
											</div>

											<button
												type="button"
												onClick={() => handleViewDocument(doc.id)}
												className="flex items-center gap-2 text-blue-600"
											>
												<Eye size={18} />
												View
											</button>
										</div>
									))
								) : (
									<p className="text-sm text-gray-500">
										No documents uploaded.
									</p>
								)}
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
									{req.requester.fullName}
								</div>

								<div className="flex items-center gap-3">
									<Phone className="text-green-600" />
									{req.requester.phone || "Not provided"}
								</div>

								<div className="flex items-center gap-3">
									<MapPin className="text-red-500" />
									{req.location || "India"}
								</div>

								<div className="flex items-center gap-3">
									<IndianRupee className="text-green-600" />
									Goal {formatINR(req.goalAmount)}
								</div>

								<div className="flex items-center gap-3">
									<CalendarDays className="text-orange-500" />
									Submitted {formatDateIN(req.createdAt)}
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
									Email Verified
									{req.requester.emailVerified ? (
										<BadgeCheck className="text-green-600" />
									) : (
										<CircleAlert className="text-orange-500" />
									)}
								</div>

								<div className="flex items-center justify-between">
									Supporting Documents
									{req.documents.length > 0 ? (
										<BadgeCheck className="text-green-600" />
									) : (
										<CircleAlert className="text-orange-500" />
									)}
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
								value={notes}
								onChange={(e) => setNotes(e.target.value)}
								className="w-full mt-5 border rounded-2xl p-4 outline-none focus:ring-2 focus:ring-blue-500"
							/>
						</div>

						{/* Actions */}
						<div className="bg-white rounded-3xl border shadow-sm p-7">
							<div className="grid gap-4">
								<button
									type="button"
									disabled={acting}
									onClick={() => handleAction("APPROVE")}
									className="flex items-center justify-center gap-2 bg-green-600 hover:bg-green-700 text-white py-4 rounded-2xl font-semibold transition"
								>
									<Check size={20} />
									Approve Request
								</button>

								<button
									type="button"
									disabled={acting}
									onClick={() => handleAction("REJECT")}
									className="flex items-center justify-center gap-2 bg-red-600 hover:bg-red-700 text-white py-4 rounded-2xl font-semibold transition"
								>
									<X size={20} />
									Reject Request
								</button>

								<button
									type="button"
									disabled={acting}
									onClick={() => handleAction("REQUEST_DOCUMENTS")}
									className="flex items-center justify-center gap-2 border hover:bg-gray-50 py-4 rounded-2xl font-semibold transition"
								>
									<MessageSquareMore size={20} />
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
