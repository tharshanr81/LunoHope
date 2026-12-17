"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import {
	Search,
	ShieldCheck,
	UserRound,
	HandHeart,
	HeartHandshake,
	BadgeCheck,
	Ban,
	CheckCircle,
} from "lucide-react";
import { formatDateIN } from "@/lib/format";

type AdminUserItem = {
	id: string;
	fullName: string;
	email: string;
	role: "DONOR" | "REQUESTER" | "ADMIN";
	emailVerified: boolean;
	isSuspended: boolean;
	profileImage: string | null;
	createdAt: string;
};

export default function ManageUsersPage() {
	const [users, setUsers] = useState<AdminUserItem[]>([]);
	const [stats, setStats] = useState({
		totalUsers: 0,
		donorsCount: 0,
		requestersCount: 0,
		verifiedCount: 0,
	});
	const [search, setSearch] = useState("");
	const [roleFilter, setRoleFilter] = useState("");
	const [loading, setLoading] = useState(true);

	async function loadUsers() {
		setLoading(true);
		try {
			const params = new URLSearchParams();
			if (search.trim()) params.set("q", search.trim());
			if (roleFilter) params.set("role", roleFilter);
			const res = await fetch(`/api/admin/users?${params.toString()}`);
			if (res.ok) {
				const data = await res.json();
				setUsers(data.users || []);
				setStats(data.stats || stats);
			}
		} finally {
			setLoading(false);
		}
	}

	useEffect(() => {
		const timer = setTimeout(loadUsers, 200);
		return () => clearTimeout(timer);
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, [search, roleFilter]);

	async function handleToggleSuspend(user: AdminUserItem) {
		const res = await fetch(`/api/admin/users/${user.id}`, {
			method: "PATCH",
			headers: { "Content-Type": "application/json" },
			body: JSON.stringify({ isSuspended: !user.isSuspended }),
		});
		if (res.ok) {
			loadUsers();
		}
	}

	async function handleVerifyUser(user: AdminUserItem) {
		const res = await fetch(`/api/admin/users/${user.id}`, {
			method: "PATCH",
			headers: { "Content-Type": "application/json" },
			body: JSON.stringify({ emailVerified: !user.emailVerified }),
		});
		if (res.ok) {
			loadUsers();
		}
	}

	return (
		<main className="min-h-screen bg-[#F8FAFC] py-10 px-4">
			<div className="max-w-7xl mx-auto">
				{/* Header */}
				<div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
					<div>
						<h1 className="text-4xl font-bold text-[#0F172A]">Manage Users</h1>

						<p className="mt-2 text-gray-500">
							View, verify and manage all platform users.
						</p>
					</div>

					<div className="flex gap-4">
						<div className="relative">
							<Search
								size={18}
								className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
							/>

							<input
								placeholder="Search users..."
								value={search}
								onChange={(e) => setSearch(e.target.value)}
								className="pl-11 pr-4 py-3 bg-white border rounded-xl w-72 outline-none focus:ring-2 focus:ring-blue-500"
							/>
						</div>

						<select
							value={roleFilter}
							onChange={(e) => setRoleFilter(e.target.value)}
							className="border bg-white rounded-xl px-4 py-3 outline-none"
						>
							<option value="">All Roles</option>
							<option value="DONOR">Donors</option>
							<option value="REQUESTER">Requesters</option>
							<option value="ADMIN">Admins</option>
						</select>
					</div>
				</div>

				{/* Stats */}
				<div className="grid md:grid-cols-4 gap-6 mt-10">
					<div className="bg-white border rounded-3xl p-6 shadow-sm">
						<UserRound className="text-blue-600" size={30} />
						<p className="mt-4 text-gray-500">Total Users</p>
						<h2 className="text-4xl font-bold text-[#0F172A]">
							{stats.totalUsers.toLocaleString("en-IN")}
						</h2>
					</div>

					<div className="bg-white border rounded-3xl p-6 shadow-sm">
						<HandHeart className="text-green-600" size={30} />
						<p className="mt-4 text-gray-500">Donors</p>
						<h2 className="text-4xl font-bold text-[#0F172A]">
							{stats.donorsCount.toLocaleString("en-IN")}
						</h2>
					</div>

					<div className="bg-white border rounded-3xl p-6 shadow-sm">
						<HeartHandshake className="text-purple-600" size={30} />
						<p className="mt-4 text-gray-500">Requesters</p>
						<h2 className="text-4xl font-bold text-[#0F172A]">
							{stats.requestersCount.toLocaleString("en-IN")}
						</h2>
					</div>

					<div className="bg-white border rounded-3xl p-6 shadow-sm">
						<ShieldCheck className="text-orange-600" size={30} />
						<p className="mt-4 text-gray-500">Verified</p>
						<h2 className="text-4xl font-bold text-[#0F172A]">
							{stats.verifiedCount.toLocaleString("en-IN")}
						</h2>
					</div>
				</div>

				{/* Users Table */}
				<div className="mt-12 bg-white border rounded-3xl shadow-sm overflow-x-auto">
					<div className="min-w-[800px]">
						<div className="grid grid-cols-12 px-8 py-5 bg-gray-50 font-semibold text-gray-600">
							<div className="col-span-4">User</div>
							<div className="col-span-2">Role</div>
							<div className="col-span-2">Status</div>
							<div className="col-span-2">Joined</div>
							<div className="col-span-2 text-right">Actions</div>
						</div>

						{loading ? (
							<div className="px-8 py-8 text-center text-gray-500">
								Loading users...
							</div>
						) : users.length === 0 ? (
							<div className="px-8 py-8 text-center text-gray-500">
								No users found.
							</div>
						) : (
							users.map((user) => (
								<div
									key={user.id}
									className="grid grid-cols-12 items-center px-8 py-6 border-t hover:bg-gray-50 transition"
								>
									<div className="col-span-4 flex items-center gap-4">
										<Image
											src={user.profileImage || "/images/profile.webp"}
											alt={user.fullName}
											width={55}
											height={55}
											className="rounded-full object-cover"
										/>

										<div className="min-w-0">
											<h3 className="font-semibold text-[#0F172A] truncate">
												{user.fullName}
											</h3>

											<p className="text-gray-500 text-sm truncate">
												{user.email}
											</p>
										</div>
									</div>

									<div className="col-span-2">
										<span className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-sm">
											{user.role}
										</span>
									</div>

									<div className="col-span-2">
										{user.isSuspended ? (
											<span className="text-red-600 font-medium">Suspended</span>
										) : user.emailVerified ? (
											<span className="flex items-center gap-2 text-green-600 font-medium">
												<BadgeCheck size={18} />
												Verified
											</span>
										) : (
											<span className="text-orange-600 font-medium">
												Unverified
											</span>
										)}
									</div>

									<div className="col-span-2 text-gray-500">
										{formatDateIN(user.createdAt)}
									</div>

									<div className="col-span-2 flex justify-end gap-3">
										<button
											type="button"
											title="Toggle email verification"
											onClick={() => handleVerifyUser(user)}
											className="w-10 h-10 rounded-xl border hover:bg-green-50"
										>
											<CheckCircle
												size={18}
												className="mx-auto text-green-600"
											/>
										</button>

										<button
											type="button"
											title={user.isSuspended ? "Unsuspend user" : "Suspend user"}
											onClick={() => handleToggleSuspend(user)}
											className="w-10 h-10 rounded-xl border hover:bg-orange-50"
										>
											<Ban size={18} className="mx-auto text-orange-600" />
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
