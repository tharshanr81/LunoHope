"use client";

import { useState } from "react";
import Link from "next/link";
import { Heart, Flag, Share2, Check } from "lucide-react";

type RequestActionsProps = {
	requestId: string;
	title: string;
	initialSaved?: boolean;
	isCompleted?: boolean;
};

export default function RequestActions({
	requestId,
	title,
	initialSaved = false,
	isCompleted = false,
}: RequestActionsProps) {
	const [saved, setSaved] = useState(initialSaved);
	const [copied, setCopied] = useState(false);
	const [showReport, setShowReport] = useState(false);
	const [reportType, setReportType] = useState("Fake Documents");
	const [reason, setReason] = useState("");
	const [reportStatus, setReportStatus] = useState("");
	const [submittingReport, setSubmittingReport] = useState(false);

	async function handleShare() {
		const url = window.location.href;
		if (navigator.share) {
			try {
				await navigator.share({ title, url });
				return;
			} catch {
				// Fallback to clipboard
			}
		}
		await navigator.clipboard.writeText(url);
		setCopied(true);
		setTimeout(() => setCopied(false), 2000);
	}

	async function handleToggleSave() {
		const res = await fetch("/api/saved-requests", {
			method: "POST",
			headers: { "Content-Type": "application/json" },
			body: JSON.stringify({ requestId }),
		});
		if (res.status === 401) {
			window.location.href = `/login?next=/request/${requestId}`;
			return;
		}
		if (res.ok) {
			const data = await res.json();
			setSaved(Boolean(data.saved));
		}
	}

	async function handleReportSubmit(e: React.FormEvent) {
		e.preventDefault();
		setReportStatus("");
		setSubmittingReport(true);
		try {
			const res = await fetch("/api/reports", {
				method: "POST",
				headers: { "Content-Type": "application/json" },
				body: JSON.stringify({ requestId, reportType, reason }),
			});
			if (res.status === 401) {
				window.location.href = `/login?next=/request/${requestId}`;
				return;
			}
			const data = await res.json();
			if (!res.ok) {
				setReportStatus(data.error || "Unable to submit report.");
				return;
			}
			setReportStatus("Thank you. Our team will review this report.");
			setReason("");
			setTimeout(() => setShowReport(false), 1500);
		} finally {
			setSubmittingReport(false);
		}
	}

	return (
		<div className="mt-12">
			<div className="flex flex-col sm:flex-row flex-wrap gap-4">
				{!isCompleted && (
					<Link
						href={`/donate?requestId=${requestId}`}
						className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-2xl font-semibold text-lg transition text-center"
					>
						Donate Now
					</Link>
				)}

				<button
					type="button"
					onClick={handleShare}
					className="bg-gray-100 hover:bg-gray-200 px-6 py-3 rounded-2xl font-semibold text-lg transition flex items-center justify-center gap-2"
				>
					{copied ? <Check size={18} className="text-green-600" /> : <Share2 size={18} />}
					{copied ? "Link Copied" : "Share Request"}
				</button>

				<button
					type="button"
					onClick={handleToggleSave}
					className="border border-gray-300 hover:bg-gray-50 px-6 py-3 rounded-2xl font-semibold text-lg transition flex items-center justify-center gap-2"
				>
					<Heart
						size={18}
						className={saved ? "text-red-500" : "text-gray-600"}
						fill={saved ? "currentColor" : "none"}
					/>
					{saved ? "Saved" : "Save"}
				</button>

				<button
					type="button"
					onClick={() => setShowReport(!showReport)}
					className="border border-gray-300 hover:bg-red-50 text-gray-600 hover:text-red-600 px-6 py-3 rounded-2xl font-semibold text-lg transition flex items-center justify-center gap-2"
				>
					<Flag size={18} />
					Report
				</button>
			</div>

			{showReport && (
				<form
					onSubmit={handleReportSubmit}
					className="mt-6 bg-[#F8FAFC] border rounded-2xl p-6 space-y-4"
				>
					<h3 className="font-semibold text-[#0F172A]">Report Suspicious Campaign</h3>
					<select
						value={reportType}
						onChange={(e) => setReportType(e.target.value)}
						className="w-full border border-gray-300 rounded-xl px-4 py-3 bg-white"
					>
						<option value="Fake Documents">Fake Documents</option>
						<option value="Misleading Information">Misleading Information</option>
						<option value="Duplicate Campaign">Duplicate Campaign</option>
						<option value="Other">Other</option>
					</select>
					<textarea
						rows={3}
						required
						minLength={10}
						placeholder="Describe why you are reporting this campaign..."
						value={reason}
						onChange={(e) => setReason(e.target.value)}
						className="w-full border border-gray-300 rounded-xl px-4 py-3 bg-white"
					/>
					{reportStatus && (
						<p className="text-sm text-blue-600">{reportStatus}</p>
					)}
					<div className="flex gap-3">
						<button
							type="submit"
							disabled={submittingReport}
							className="bg-red-600 hover:bg-red-700 text-white px-5 py-2.5 rounded-xl font-medium"
						>
							{submittingReport ? "Submitting..." : "Submit Report"}
						</button>
						<button
							type="button"
							onClick={() => setShowReport(false)}
							className="border px-5 py-2.5 rounded-xl"
						>
							Cancel
						</button>
					</div>
				</form>
			)}
		</div>
	);
}
