"use client";

import { useEffect, useState } from "react";
import {
	CircleDollarSign,
	FileCheck,
	CheckCircle2,
	Clock3,
	BadgeCheck,
} from "lucide-react";
import { formatRelativeTime } from "@/lib/format";

type NotificationItem = {
	id: string;
	title: string;
	message: string;
	type: "DONATION" | "REQUEST" | "SYSTEM";
	isRead: boolean;
	createdAt: string;
};

export default function NotificationsPage() {
	const [notifications, setNotifications] = useState<NotificationItem[]>([]);
	const [loading, setLoading] = useState(true);

	async function loadNotifications() {
		setLoading(true);
		try {
			const res = await fetch("/api/notifications");
			if (res.ok) {
				const data = await res.json();
				setNotifications(data.notifications || []);
			}
		} finally {
			setLoading(false);
		}
	}

	useEffect(() => {
		let cancelled = false;
		fetch("/api/notifications")
			.then((res) => (res.ok ? res.json() : null))
			.then((data) => {
				if (!cancelled && data) {
					setNotifications(data.notifications || []);
				}
			})
			.finally(() => {
				if (!cancelled) setLoading(false);
			});
		return () => {
			cancelled = true;
		};
	}, []);

	async function handleMarkAllRead() {
		const res = await fetch("/api/notifications", {
			method: "PATCH",
			headers: { "Content-Type": "application/json" },
			body: JSON.stringify({}),
		});
		if (res.ok) {
			setNotifications((prev) => prev.map((n) => ({ ...n, isRead: true })));
		}
	}

	return (
		<main className="min-h-screen bg-[#F8FAFC] py-10 px-4 text-gray-600">
			<div className="max-w-6xl mx-auto">
				<div className="flex items-center justify-between flex-wrap gap-4">
					<div>
						<h1 className="text-4xl font-bold text-[#0F172A]">Notifications</h1>

						<p className="mt-2 text-gray-500">
							Stay updated with your donations and requests.
						</p>
					</div>

					<button
						type="button"
						onClick={handleMarkAllRead}
						className="border border-gray-300 rounded-xl px-5 py-3 hover:bg-gray-50 transition"
					>
						Mark all as read
					</button>
				</div>

				<div className="mt-10 space-y-5">
					{loading ? (
						<div className="bg-white border rounded-3xl p-8 text-center">
							Loading notifications...
						</div>
					) : notifications.length === 0 ? (
						<div className="bg-white border rounded-3xl p-8 text-center">
							You have no notifications yet.
						</div>
					) : (
						notifications.map((n) => (
							<div
								key={n.id}
								className={`border border-gray-300 rounded-3xl p-6 shadow-sm hover:shadow-md transition ${
									n.isRead ? "bg-gray-50" : "bg-white"
								}`}
							>
								<div className="flex gap-5">
									<div className="w-14 h-14 rounded-2xl bg-blue-50 flex items-center justify-center shrink-0">
										{n.isRead ? (
											<CheckCircle2 size={28} className="text-gray-400" />
										) : n.type === "DONATION" ? (
											<CircleDollarSign size={28} className="text-green-600" />
										) : n.type === "REQUEST" ? (
											<FileCheck size={28} className="text-blue-600" />
										) : (
											<BadgeCheck size={28} className="text-green-600" />
										)}
									</div>

									<div className="flex-1">
										<div className="flex justify-between gap-4">
											<h3
												className={`text-lg font-semibold ${
													n.isRead ? "text-gray-500" : "text-[#0F172A]"
												}`}
											>
												{n.title}
											</h3>

											<div className="flex items-center gap-2 text-gray-400 shrink-0">
												<Clock3 size={16} />
												<span className="text-sm">
													{formatRelativeTime(n.createdAt)}
												</span>
											</div>
										</div>

										<p className="mt-2 text-gray-500">{n.message}</p>
									</div>
								</div>
							</div>
						))
					)}
				</div>
			</div>
		</main>
	);
}
