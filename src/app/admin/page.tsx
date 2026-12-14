import Link from "next/link";
import {
	FileCheck,
	Users,
	IndianRupee,
	ShieldAlert,
	BarChart3,
	ClipboardList,
	Clock3,
	ArrowRight,
	Mail,
} from "lucide-react";
import { prisma } from "@/lib/prisma";
import { formatCompactINR } from "@/lib/format";

export const dynamic = "force-dynamic";

export default async function AdminDashboardPage() {
	const [totalRequests, pendingRequests, donationAgg, totalUsers] =
		await Promise.all([
			prisma.helpRequest.count(),
			prisma.helpRequest.count({ where: { status: "PENDING" } }),
			prisma.donation.aggregate({
				where: { status: "SUCCESS" },
				_sum: { amount: true },
			}),
			prisma.user.count(),
		]);

	const totalDonations = Number(donationAgg._sum.amount ?? 0);

	return (
		<main className="min-h-screen bg-[#F8FAFC] py-10 px-4">
			<div className="max-w-7xl mx-auto">
				{/* Header */}
				<div className="flex items-center justify-between">
					<div>
						<h1 className="text-4xl font-bold text-[#0F172A]">
							Admin Dashboard
						</h1>

						<p className="mt-2 text-gray-500">
							Monitor requests, users and donations across LunoHope.
						</p>
					</div>
				</div>

				{/* Statistics */}
				<div className="grid lg:grid-cols-4 gap-6 mt-10">
					<div className="bg-white rounded-3xl border p-6 shadow-sm">
						<div className="w-14 h-14 rounded-2xl bg-blue-50 flex items-center justify-center">
							<ClipboardList size={28} className="text-blue-600" />
						</div>

						<p className="mt-5 text-gray-500">Total Requests</p>

						<h2 className="mt-2 text-4xl font-bold text-[#0F172A]">
							{totalRequests.toLocaleString("en-IN")}
						</h2>
					</div>

					<div className="bg-white rounded-3xl border p-6 shadow-sm">
						<div className="w-14 h-14 rounded-2xl bg-orange-50 flex items-center justify-center">
							<Clock3 size={28} className="text-orange-600" />
						</div>

						<p className="mt-5 text-gray-500">Pending Verification</p>

						<h2 className="mt-2 text-4xl font-bold text-[#0F172A]">
							{pendingRequests.toLocaleString("en-IN")}
						</h2>
					</div>

					<div className="bg-white rounded-3xl border p-6 shadow-sm">
						<div className="w-14 h-14 rounded-2xl bg-green-50 flex items-center justify-center">
							<IndianRupee size={28} className="text-green-600" />
						</div>

						<p className="mt-5 text-gray-500">Total Donations</p>

						<h2 className="mt-2 text-4xl font-bold text-[#0F172A]">
							{formatCompactINR(totalDonations)}
						</h2>
					</div>

					<div className="bg-white rounded-3xl border p-6 shadow-sm">
						<div className="w-14 h-14 rounded-2xl bg-purple-50 flex items-center justify-center">
							<Users size={28} className="text-purple-600" />
						</div>

						<p className="mt-5 text-gray-500">Registered Users</p>

						<h2 className="mt-2 text-4xl font-bold text-[#0F172A]">
							{totalUsers.toLocaleString("en-IN")}
						</h2>
					</div>
				</div>

				{/* Quick Actions */}
				<section className="mt-14">
					<h2 className="text-3xl font-bold text-[#0F172A]">Quick Actions</h2>

					<div className="grid md:grid-cols-2 xl:grid-cols-3 gap-6 mt-8">
						<Link
							href="/admin/verify-requests"
							className="bg-white border rounded-3xl p-7 shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all"
						>
							<FileCheck className="text-blue-600" size={34} />

							<h3 className="mt-6 text-xl font-semibold text-[#0F172A]">
								Verify Requests
							</h3>

							<p className="mt-3 text-gray-500">
								Review documents and approve genuine requests.
							</p>

							<div className="mt-8 flex items-center gap-2 text-blue-600">
								Open
								<ArrowRight size={18} />
							</div>
						</Link>

						<Link
							href="/admin/users"
							className="bg-white border rounded-3xl p-7 shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all"
						>
							<Users className="text-purple-600" size={34} />

							<h3 className="mt-6 text-xl font-semibold text-[#0F172A]">
								Manage Users
							</h3>

							<p className="mt-3 text-gray-500">View donors and requesters.</p>

							<div className="mt-8 flex items-center gap-2 text-blue-600">
								Open
								<ArrowRight size={18} />
							</div>
						</Link>

						<Link
							href="/admin/reports"
							className="bg-white border rounded-3xl p-7 shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all"
						>
							<ShieldAlert className="text-red-600" size={34} />

							<h3 className="mt-6 text-xl font-semibold text-[#0F172A]">
								Fraud Reports
							</h3>

							<p className="mt-3 text-gray-500">
								Review reported campaigns and users.
							</p>

							<div className="mt-8 flex items-center gap-2 text-blue-600">
								Open
								<ArrowRight size={18} />
							</div>
						</Link>

						<Link
							href="/admin/analytics"
							className="bg-white border rounded-3xl p-7 shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all"
						>
							<BarChart3 className="text-green-600" size={34} />

							<h3 className="mt-6 text-xl font-semibold text-[#0F172A]">
								Analytics
							</h3>

							<p className="mt-3 text-gray-500">
								Platform growth and donation insights.
							</p>

							<div className="mt-8 flex items-center gap-2 text-blue-600">
								Open
								<ArrowRight size={18} />
							</div>
						</Link>

						<Link
							href="/admin/donations"
							className="bg-white border rounded-3xl p-7 shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all"
						>
							<IndianRupee className="text-green-600" size={34} />

							<h3 className="mt-6 text-xl font-semibold text-[#0F172A]">
								Donations
							</h3>

							<p className="mt-3 text-gray-500">
								Track all donation transactions.
							</p>

							<div className="mt-8 flex items-center gap-2 text-blue-600">
								Open
								<ArrowRight size={18} />
							</div>
						</Link>

						<Link
							href="/admin/contact-messages"
							className="bg-white border rounded-3xl p-7 shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all"
						>
							<Mail className="text-indigo-600" size={34} />

							<h3 className="mt-6 text-xl font-semibold text-[#0F172A]">
								Contact Messages
							</h3>

							<p className="mt-3 text-gray-500">
								Review and reply to support inquiries.
							</p>

							<div className="mt-8 flex items-center gap-2 text-blue-600">
								Open
								<ArrowRight size={18} />
							</div>
						</Link>
					</div>
				</section>
			</div>
		</main>
	);
}
