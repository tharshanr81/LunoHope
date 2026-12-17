"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
	UserRound,
	Mail,
	Phone,
	MapPin,
	ShieldCheck,
	Camera,
	Pencil,
	Bell,
	Lock,
	LogOut,
	ChevronRight,
} from "lucide-react";

type ProfileUser = {
	id: string;
	fullName: string;
	email: string;
	phone: string | null;
	location: string | null;
	profileImage: string | null;
	role: string;
	emailVerified: boolean;
};

export default function ProfilePage() {
	const router = useRouter();
	const [user, setUser] = useState<ProfileUser | null>(null);
	const [donationsCount, setDonationsCount] = useState(0);
	const [editing, setEditing] = useState(false);
	const [fullName, setFullName] = useState("");
	const [phone, setPhone] = useState("");
	const [location, setLocation] = useState("");
	const [saving, setSaving] = useState(false);
	const [message, setMessage] = useState("");

	useEffect(() => {
		fetch("/api/profile")
			.then((res) => (res.ok ? res.json() : null))
			.then((data) => {
				if (data?.user) {
					setUser(data.user);
					setFullName(data.user.fullName || "");
					setPhone(data.user.phone || "");
					setLocation(data.user.location || "");
					setDonationsCount(data.donationsCount || 0);
				}
			})
			.catch(() => {});
	}, []);

	async function handleSave(e: React.FormEvent) {
		e.preventDefault();
		setSaving(true);
		setMessage("");
		try {
			const res = await fetch("/api/profile", {
				method: "PATCH",
				headers: { "Content-Type": "application/json" },
				body: JSON.stringify({
					fullName: fullName.trim(),
					phone: phone.trim() || null,
					location: location.trim() || null,
				}),
			});
			const data = await res.json();
			if (res.ok && data.user) {
				setUser(data.user);
				setEditing(false);
				setMessage("Profile updated.");
			}
		} finally {
			setSaving(false);
		}
	}

	async function handleAvatarUpload(e: React.ChangeEvent<HTMLInputElement>) {
		const file = e.target.files?.[0];
		if (!file) return;
		const formData = new FormData();
		formData.append("file", file);
		formData.append("kind", "avatar");
		const upRes = await fetch("/api/uploads", { method: "POST", body: formData });
		if (upRes.ok) {
			const upData = await upRes.json();
			const patchRes = await fetch("/api/profile", {
				method: "PATCH",
				headers: { "Content-Type": "application/json" },
				body: JSON.stringify({ profileImage: upData.fileUrl }),
			});
			if (patchRes.ok) {
				const pData = await patchRes.json();
				setUser(pData.user);
			}
		}
	}

	async function handleLogout() {
		await fetch("/api/auth/logout", { method: "POST" });
		router.push("/");
		router.refresh();
	}

	return (
		<main className="min-h-screen bg-[#F8FAFC] text-gray-800 py-10 px-4">
			<div className="max-w-6xl mx-auto">
				<h1 className="text-4xl font-bold text-[#0F172A]">My Profile</h1>

				<p className="mt-2 text-gray-500">
					Manage your personal information and account settings.
				</p>

				<div className="grid lg:grid-cols-3 gap-8 mt-10">
					{/* Left Card */}
					<div className="bg-white rounded-3xl shadow-md p-8">
						<div className="flex flex-col items-center">
							<div className="relative">
								<img
									src={user?.profileImage || "/images/profile.webp"}
									alt="Profile"
									width={130}
									height={130}
									className="rounded-full object-cover w-[130px] h-[130px]"
								/>

								<label className="absolute bottom-0 right-0 w-10 h-10 rounded-full bg-blue-600 flex items-center justify-center text-white cursor-pointer">
									<Camera size={20} />
									<input
										type="file"
										accept="image/jpeg,image/png,image/webp"
										onChange={handleAvatarUpload}
										className="hidden"
									/>
								</label>
							</div>

							<h2 className="mt-5 text-2xl font-bold text-[#0F172A]">
								{user?.fullName || "Loading..."}
							</h2>

							<p className="text-gray-500 mt-2 tracking-wider">
								{user?.role || "MEMBER"} • {donationsCount} Donations
							</p>

							<div className="mt-5 flex items-center gap-2 bg-green-50 text-green-700 px-4 py-2 rounded-full">
								<ShieldCheck size={18} />
								{user?.emailVerified ? "Verified Account" : "Pending Verification"}
							</div>
						</div>
					</div>

					{/* Right */}
					<div className="lg:col-span-2 space-y-6">
						{/* Personal Info */}
						<div className="bg-white rounded-3xl shadow-md p-8">
							<div className="flex items-center justify-between">
								<h2 className="text-2xl font-semibold tracking-wide text-[#0F172A]">
									Personal Information
								</h2>

								<button
									type="button"
									onClick={() => setEditing(!editing)}
									className="flex items-center gap-2 text-blue-600"
								>
									<Pencil size={18} />
									{editing ? "Cancel" : "Edit"}
								</button>
							</div>

							{editing ? (
								<form onSubmit={handleSave} className="mt-6 space-y-4">
									<input
										type="text"
										required
										value={fullName}
										onChange={(e) => setFullName(e.target.value)}
										placeholder="Full Name"
										className="w-full border rounded-xl px-4 py-3"
									/>
									<input
										type="tel"
										value={phone}
										onChange={(e) => setPhone(e.target.value)}
										placeholder="Phone"
										className="w-full border rounded-xl px-4 py-3"
									/>
									<input
										type="text"
										value={location}
										onChange={(e) => setLocation(e.target.value)}
										placeholder="Location"
										className="w-full border rounded-xl px-4 py-3"
									/>
									<button
										type="submit"
										disabled={saving}
										className="bg-blue-600 text-white px-6 py-3 rounded-xl font-medium"
									>
										{saving ? "Saving..." : "Save Changes"}
									</button>
								</form>
							) : (
								<div className="grid md:grid-cols-2 gap-6 mt-8">
									<div>
										<p className="text-sm text-gray-500">Full Name</p>
										<div className="mt-2 flex items-center gap-3">
											<UserRound size={20} />
											{user?.fullName || "—"}
										</div>
									</div>

									<div>
										<p className="text-sm text-gray-500">Email</p>
										<div className="mt-2 flex items-center gap-3">
											<Mail size={20} />
											{user?.email || "—"}
										</div>
									</div>

									<div>
										<p className="text-sm text-gray-500">Phone</p>
										<div className="mt-2 flex items-center gap-3">
											<Phone size={20} />
											{user?.phone || "Not set"}
										</div>
									</div>

									<div>
										<p className="text-sm text-gray-500">Location</p>
										<div className="mt-2 flex items-center gap-3">
											<MapPin size={20} />
											{user?.location || "Not set"}
										</div>
									</div>
								</div>
							)}

							{message && (
								<p className="mt-4 text-sm text-green-700">{message}</p>
							)}
						</div>

						{/* Settings */}
						<div className="bg-white rounded-3xl shadow-md overflow-hidden">
							<Link
								href="/notifications"
								className="w-full flex items-center justify-between px-8 py-6 border-t border-gray-100 hover:bg-gray-50"
							>
								<div className="flex items-center gap-4">
									<Bell size={22} />
									Notification Settings
								</div>

								<ChevronRight size={20} />
							</Link>

							<Link
								href="/settings"
								className="w-full flex items-center justify-between px-8 py-6 border-t border-gray-100 hover:bg-gray-50"
							>
								<div className="flex items-center gap-4">
									<Lock size={22} />
									Privacy &amp; Security
								</div>

								<ChevronRight size={20} />
							</Link>

							<button
								type="button"
								onClick={handleLogout}
								className="w-full flex items-center justify-between px-8 py-6 border-t border-gray-100 hover:bg-red-100 text-red-600"
							>
								<div className="flex items-center gap-4">
									<LogOut size={22} />
									Logout
								</div>

								<ChevronRight size={20} />
							</button>
						</div>
					</div>
				</div>
			</div>
		</main>
	);
}
