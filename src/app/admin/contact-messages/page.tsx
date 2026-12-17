"use client";

import { useEffect, useState } from "react";
import {
	Mail,
	Search,
	Reply,
	Trash2,
	Clock3,
	CircleCheckBig,
} from "lucide-react";
import { formatDateIN } from "@/lib/format";

type ContactMsg = {
	id: string;
	name: string;
	email: string;
	subject: string;
	message: string;
	status: "UNREAD" | "REPLIED" | "CLOSED";
	createdAt: string;
};

export default function ContactMessagesPage() {
	const [messages, setMessages] = useState<ContactMsg[]>([]);
	const [stats, setStats] = useState({
		totalCount: 0,
		unreadCount: 0,
		repliedCount: 0,
		closedCount: 0,
	});
	const [search, setSearch] = useState("");
	const [loading, setLoading] = useState(true);

	async function loadMessages() {
		setLoading(true);
		try {
			const params = new URLSearchParams();
			if (search.trim()) params.set("q", search.trim());
			const res = await fetch(
				`/api/admin/contact-messages?${params.toString()}`,
			);
			if (res.ok) {
				const data = await res.json();
				setMessages(data.messages || []);
				setStats(data.stats || stats);
			}
		} finally {
			setLoading(false);
		}
	}

	useEffect(() => {
		const timer = setTimeout(loadMessages, 200);
		return () => clearTimeout(timer);
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, [search]);

	async function handleMarkAllRead() {
		const res = await fetch("/api/admin/contact-messages", {
			method: "PATCH",
			headers: { "Content-Type": "application/json" },
			body: JSON.stringify({ markAllRead: true }),
		});
		if (res.ok) loadMessages();
	}

	async function handleReply(msg: ContactMsg) {
		const reply = window.prompt(`Reply to ${msg.name} (${msg.email}):`);
		if (!reply) return;
		const res = await fetch("/api/admin/contact-messages", {
			method: "PATCH",
			headers: { "Content-Type": "application/json" },
			body: JSON.stringify({ id: msg.id, adminReply: reply }),
		});
		if (res.ok) loadMessages();
	}

	async function handleDelete(id: string) {
		const res = await fetch(`/api/admin/contact-messages?id=${id}`, {
			method: "DELETE",
		});
		if (res.ok) loadMessages();
	}

	return (
		<main className="min-h-screen bg-[#F8FAFC] py-10 px-4">
			<div className="max-w-7xl mx-auto">
				{/* Header */}
				<div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
					<div>
						<h1 className="text-4xl font-bold text-[#0F172A]">
							Contact Messages
						</h1>

						<p className="mt-2 text-gray-500">
							Manage messages submitted through the contact page.
						</p>
					</div>

					<button
						type="button"
						onClick={handleMarkAllRead}
						className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-xl font-medium"
					>
						Mark All as Read
					</button>
				</div>

				{/* Statistics */}
				<div className="grid md:grid-cols-4 gap-6 mt-10">
					<div className="bg-white rounded-3xl border p-6 shadow-sm">
						<Mail className="text-blue-600" size={30} />
						<p className="mt-4 text-gray-500">Total Messages</p>
						<h2 className="mt-2 text-4xl font-bold text-[#0F172A]">
							{stats.totalCount}
						</h2>
					</div>

					<div className="bg-white rounded-3xl border p-6 shadow-sm">
						<Clock3 className="text-orange-600" size={30} />
						<p className="mt-4 text-gray-500">Unread</p>
						<h2 className="mt-2 text-4xl font-bold text-[#0F172A]">
							{stats.unreadCount}
						</h2>
					</div>

					<div className="bg-white rounded-3xl border p-6 shadow-sm">
						<Reply className="text-green-600" size={30} />
						<p className="mt-4 text-gray-500">Replied</p>
						<h2 className="mt-2 text-4xl font-bold text-[#0F172A]">
							{stats.repliedCount}
						</h2>
					</div>

					<div className="bg-white rounded-3xl border p-6 shadow-sm">
						<CircleCheckBig className="text-purple-600" size={30} />
						<p className="mt-4 text-gray-500">Closed</p>
						<h2 className="mt-2 text-4xl font-bold text-[#0F172A]">
							{stats.closedCount}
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
							placeholder="Search messages..."
							value={search}
							onChange={(e) => setSearch(e.target.value)}
							className="w-full bg-white border rounded-xl pl-11 pr-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
						/>
					</div>
				</div>

				{/* Table */}
				<div className="mt-8 bg-white rounded-3xl border shadow-sm overflow-x-auto">
					<div className="min-w-[800px]">
						<div className="grid grid-cols-6 px-8 py-5 bg-gray-50 font-semibold text-gray-600">
							<div>Name</div>
							<div>Email</div>
							<div>Subject</div>
							<div>Status</div>
							<div>Date</div>
							<div className="text-right">Action</div>
						</div>

						{loading ? (
							<div className="px-8 py-8 text-center text-gray-500">
								Loading messages...
							</div>
						) : messages.length === 0 ? (
							<div className="px-8 py-8 text-center text-gray-500">
								No contact messages yet.
							</div>
						) : (
							messages.map((message) => (
								<div
									key={message.id}
									className="grid grid-cols-6 items-center px-8 py-6 border-t hover:bg-gray-50 transition"
								>
									<div className="font-semibold text-[#0F172A]">
										{message.name}
									</div>

									<div className="text-gray-500 truncate pr-3">
										{message.email}
									</div>

									<div className="truncate pr-3" title={message.message}>
										{message.subject}
									</div>

									<div>
										<span
											className={`px-3 py-1 rounded-full text-sm ${
												message.status === "REPLIED"
													? "bg-green-100 text-green-700"
													: message.status === "UNREAD"
														? "bg-orange-100 text-orange-700"
														: "bg-blue-100 text-blue-700"
											}`}
										>
											{message.status}
										</span>
									</div>

									<div className="text-gray-500">
										{formatDateIN(message.createdAt)}
									</div>

									<div className="flex justify-end gap-3">
										<button
											type="button"
											onClick={() => handleReply(message)}
											className="w-10 h-10 rounded-xl border hover:bg-green-50"
										>
											<Reply size={18} className="mx-auto text-green-600" />
										</button>

										<button
											type="button"
											onClick={() => handleDelete(message.id)}
											className="w-10 h-10 rounded-xl border hover:bg-red-50"
										>
											<Trash2 size={18} className="mx-auto text-red-600" />
										</button>
									</div>
								</div>
							))
						)}
					</div>
				</div>
			</div>
		</main>
	);
}
