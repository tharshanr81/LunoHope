"use client";

import { useState } from "react";
import Link from "next/link";
import {
	Bell,
	Lock,
	ShieldCheck,
	Moon,
	Globe,
	Smartphone,
	Trash2,
	ChevronRight,
} from "lucide-react";

export default function SettingsPage() {
	const [emailDonations, setEmailDonations] = useState(true);
	const [statusMsg, setStatusMsg] = useState("");

	async function handleToggleNotifications() {
		const nextVal = !emailDonations;
		setEmailDonations(nextVal);
		const res = await fetch("/api/profile", {
			method: "PATCH",
			headers: { "Content-Type": "application/json" },
			body: JSON.stringify({
				notificationPreferences: { emailDonations: nextVal },
			}),
		});
		if (res.ok) {
			setStatusMsg(
				`Email notifications ${nextVal ? "enabled" : "disabled"}.`,
			);
		}
	}

	return (
		<main className="min-h-screen bg-[#F8FAFC] py-10 px-4 text-gray-500">
			<div className="max-w-6xl mx-auto">
				<h1 className="text-4xl font-bold text-[#0F172A]">Settings</h1>

				<p className="mt-2 text-gray-500">
					Manage your account preferences and security.
				</p>

				{statusMsg && (
					<div className="mt-6 bg-blue-50 text-blue-700 rounded-2xl p-4 text-sm">
						{statusMsg}
					</div>
				)}

				<div className="mt-10 bg-white rounded-3xl shadow-sm overflow-hidden">
					<button
						type="button"
						onClick={handleToggleNotifications}
						className="w-full flex items-center justify-between px-8 py-6 hover:bg-gray-50 transition"
					>
						<div className="flex items-center gap-4">
							<Bell className="text-blue-600" size={22} />

							<div className="text-left">
								<h3 className="font-semibold text-[#0F172A]">Notifications</h3>

								<p className="text-sm text-gray-500">
									Email alerts are currently{" "}
									{emailDonations ? "enabled" : "disabled"} (click to toggle).
								</p>
							</div>
						</div>

						<ChevronRight />
					</button>

					<Link
						href="/reset-password"
						className="w-full flex items-center justify-between px-8 py-6 border-t border-gray-200 hover:bg-gray-50 transition"
					>
						<div className="flex items-center gap-4">
							<Lock className="text-red-500" size={22} />

							<div className="text-left">
								<h3 className="font-semibold text-[#0F172A]">
									Change Password
								</h3>

								<p className="text-sm text-gray-500">
									Update your account password.
								</p>
							</div>
						</div>

						<ChevronRight />
					</Link>

					<Link
						href="/privacy-policy"
						className="w-full flex items-center justify-between px-8 py-6 border-t border-gray-200 hover:bg-gray-50 transition"
					>
						<div className="flex items-center gap-4">
							<ShieldCheck className="text-green-600" size={22} />

							<div className="text-left">
								<h3 className="font-semibold text-[#0F172A]">Privacy</h3>

								<p className="text-sm text-gray-500">
									Review how LunoHope protects your personal information.
								</p>
							</div>
						</div>

						<ChevronRight />
					</Link>

					<div className="w-full flex items-center justify-between px-8 py-6 border-t border-gray-200">
						<div className="flex items-center gap-4">
							<Moon className="text-indigo-600" size={22} />

							<div className="text-left">
								<h3 className="font-semibold text-[#0F172A]">Appearance</h3>

								<p className="text-sm text-gray-500">Standard Light Theme</p>
							</div>
						</div>

						<ChevronRight />
					</div>

					<div className="w-full flex items-center justify-between px-8 py-6 border-t border-gray-200">
						<div className="flex items-center gap-4">
							<Globe className="text-cyan-600" size={22} />

							<div className="text-left">
								<h3 className="font-semibold text-[#0F172A]">Language</h3>

								<p className="text-sm text-gray-500">English (India)</p>
							</div>
						</div>

						<ChevronRight />
					</div>

					<Link
						href="/profile"
						className="w-full flex items-center justify-between px-8 py-6 border-t border-gray-200 hover:bg-gray-50 transition"
					>
						<div className="flex items-center gap-4">
							<Smartphone className="text-purple-600" size={22} />

							<div className="text-left">
								<h3 className="font-semibold text-[#0F172A]">
									Account Profile
								</h3>

								<p className="text-sm text-gray-500">
									View and edit your personal profile.
								</p>
							</div>
						</div>

						<ChevronRight />
					</Link>

					<Link
						href="/contact"
						className="w-full flex items-center justify-between px-8 py-6 border-t border-gray-200 hover:bg-red-100 text-red-600 transition"
					>
						<div className="flex items-center gap-4">
							<Trash2 className="text-red-600" size={22} />

							<div className="text-left">
								<h3 className="font-semibold text-red-600">
									Request Account Deletion
								</h3>

								<p className="text-sm text-gray-500">
									Contact support to close your account while preserving
									financial audit records.
								</p>
							</div>
						</div>

						<ChevronRight className="text-red-600" />
					</Link>
				</div>
			</div>
		</main>
	);
}
