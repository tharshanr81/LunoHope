"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
	Search,
	TriangleAlert,
	ShieldAlert,
	UserRoundX,
	Eye,
	Check,
	X,
} from "lucide-react";

type AdminReport = {
	id: string;
	reason: string;
	reportType: string;
	status: string;
	riskLevel: "LOW" | "MEDIUM" | "HIGH";
	adminNotes: string | null;
	request: { id: string; title: string };
	reporter: { fullName: string };
};

export default function FraudReportsPage() {
	const [reports, setReports] = useState<AdminReport[]>([]);
	const [stats, setStats] = useState({
		openCount: 0,
		highRiskCount: 0,
		suspendedUsersCount: 0,
		resolvedCount: 0,
	});
	const [search, setSearch] = useState("");
	const [notes, setNotes] = useState("");
	const [selectedReportId, setSelectedReportId] = useState<string | null>(null);
	const [loading, setLoading] = useState(true);

	async function loadReports() {
		setLoading(true);
		try {
			const params = new URLSearchParams();
			if (search.trim()) params.set("q", search.trim());
			const res = await fetch(`/api/admin/reports?${params.toString()}`);
			if (res.ok) {
				const data = await res.json();
				setReports(data.reports || []);
				setStats(data.stats || stats);
				if (data.reports?.[0] && !selectedReportId) {
					setSelectedReportId(data.reports[0].id);
					setNotes(data.reports[0].adminNotes || "");
				}
			}
		} finally {
			setLoading(false);
		}
	}

	useEffect(() => {
		const timer = setTimeout(loadReports, 200);
		return () => clearTimeout(timer);
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, [search]);

	async function handleAction(
		id: string,
		action: "RESOLVE" | "REJECT_CAMPAIGN" | "SAVE_NOTES",
	) {
		const res = await fetch(`/api/admin/reports/${id}`, {
			method: "PATCH",
			headers: { "Content-Type": "application/json" },
			body: JSON.stringify({ action, adminNotes: notes }),
		});
		if (res.ok) {
			loadReports();
		}
	}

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
				</div>

				{/* Statistics */}
				<div className="grid md:grid-cols-4 gap-6 mt-10">
					<div className="bg-white rounded-3xl border p-6 shadow-sm">
						<TriangleAlert size={30} className="text-red-600" />
						<p className="mt-4 text-gray-500">Open Reports</p>
						<h2 className="mt-2 text-4xl font-bold text-[#0F172A]">
							{stats.openCount}
						</h2>
					</div>

					<div className="bg-white rounded-3xl border p-6 shadow-sm">
						<ShieldAlert size={30} className="text-orange-600" />
						<p className="mt-4 text-gray-500">High Risk</p>
						<h2 className="mt-2 text-4xl font-bold text-[#0F172A]">
							{stats.highRiskCount}
						</h2>
					</div>

					<div className="bg-white rounded-3xl border p-6 shadow-sm">
						<UserRoundX size={30} className="text-purple-600" />
						<p className="mt-4 text-gray-500">Suspended Users</p>
						<h2 className="mt-2 text-4xl font-bold text-[#0F172A]">
							{stats.suspendedUsersCount}
						</h2>
					</div>

					<div className="bg-white rounded-3xl border p-6 shadow-sm">
						<Check size={30} className="text-green-600" />
						<p className="mt-4 text-gray-500">Resolved</p>
						<h2 className="mt-2 text-4xl font-bold text-[#0F172A]">
							{stats.resolvedCount}
						</h2>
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
							value={search}
							onChange={(e) => setSearch(e.target.value)}
							className="w-full pl-11 pr-4 py-3 rounded-xl border bg-white outline-none focus:ring-2 focus:ring-blue-500"
						/>
					</div>
				</div>

				{/* Reports */}
				<div className="space-y-6 mt-10">
					{loading ? (
						<div className="bg-white border rounded-3xl p-8 text-center text-gray-500">
							Loading reports...
						</div>
					) : reports.length === 0 ? (
						<div className="bg-white border rounded-3xl p-8 text-center text-gray-500">
							No fraud reports found.
						</div>
					) : (
						reports.map((report) => (
							<div
								key={report.id}
								className="bg-white border rounded-3xl shadow-sm p-7"
							>
								<div className="flex flex-col lg:flex-row lg:justify-between gap-6">
									<div className="flex-1">
										<div className="flex items-center gap-3">
											<span
												className={`px-3 py-1 rounded-full text-sm font-medium ${
													report.riskLevel === "HIGH"
														? "bg-red-100 text-red-600"
														: "bg-orange-100 text-orange-600"
												}`}
											>
												{report.riskLevel} Risk
											</span>

											<span className="text-gray-500">
												{report.status} • #{report.id.slice(-6).toUpperCase()}
											</span>
										</div>

										<h2 className="mt-5 text-2xl font-bold text-[#0F172A]">
											{report.request.title}
										</h2>

										<p className="mt-3 text-gray-600 leading-8">
											{report.reason}
										</p>

										<div className="flex flex-wrap gap-4 mt-6">
											<div className="bg-gray-50 rounded-xl px-4 py-3">
												<p className="text-sm text-gray-500">Reported By</p>
												<h3 className="font-semibold">
													{report.reporter.fullName}
												</h3>
											</div>

											<div className="bg-gray-50 rounded-xl px-4 py-3">
												<p className="text-sm text-gray-500">Report Type</p>
												<h3 className="font-semibold">{report.reportType}</h3>
											</div>
										</div>
									</div>

									<div className="flex flex-col gap-3 lg:w-56">
										<Link
											href={`/admin/request-details?id=${report.request.id}`}
											className="flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-xl transition"
										>
											<Eye size={18} />
											Review
										</Link>

										{report.status !== "RESOLVED" && (
											<>
												<button
													type="button"
													onClick={() => handleAction(report.id, "RESOLVE")}
													className="flex items-center justify-center gap-2 bg-green-600 hover:bg-green-700 text-white py-3 rounded-xl transition"
												>
													<Check size={18} />
													Resolve
												</button>

												<button
													type="button"
													onClick={() =>
														handleAction(report.id, "REJECT_CAMPAIGN")
													}
													className="flex items-center justify-center gap-2 bg-red-600 hover:bg-red-700 text-white py-3 rounded-xl transition"
												>
													<X size={18} />
													Reject Campaign
												</button>
											</>
										)}
									</div>
								</div>
							</div>
						))
					)}
				</div>

				{/* Investigation Notes */}
				{selectedReportId && (
					<section className="mt-12">
						<div className="bg-white rounded-3xl border shadow-sm p-8">
							<h2 className="text-2xl font-bold text-[#0F172A]">
								Investigation Notes
							</h2>

							<textarea
								rows={8}
								placeholder="Write investigation notes..."
								value={notes}
								onChange={(e) => setNotes(e.target.value)}
								className="w-full mt-6 border rounded-2xl p-5 outline-none focus:ring-2 focus:ring-blue-500"
							/>

							<button
								type="button"
								onClick={() => handleAction(selectedReportId, "SAVE_NOTES")}
								className="mt-6 bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-xl font-medium"
							>
								Save Notes
							</button>
						</div>
					</section>
				)}
			</div>
		</main>
	);
}
