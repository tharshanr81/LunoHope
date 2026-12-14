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
	return (
		<main className="min-h-screen bg-[#F8FAFC] py-10 px-4 text-gray-500">
			<div className="max-w-6xl mx-auto">
				<h1 className="text-4xl font-bold text-[#0F172A]">Settings</h1>

				<p className="mt-2 text-gray-500">
					Manage your account preferences and security.
				</p>

				<div className="mt-10 bg-white rounded-3xl shadow-sm overflow-hidden">
					<button className="w-full flex items-center justify-between px-8 py-6 hover:bg-gray-50 transition">
						<div className="flex items-center gap-4">
							<Bell className="text-blue-600" size={22} />

							<div className="text-left">
								<h3 className="font-semibold text-[#0F172A]">Notifications</h3>

								<p className="text-sm text-gray-500">
									Email, SMS and push notifications.
								</p>
							</div>
						</div>

						<ChevronRight />
					</button>

					<button className="w-full flex items-center justify-between px-8 py-6 border-t border-gray-200 hover:bg-gray-50 transition">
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
					</button>

					<button className="w-full flex items-center justify-between px-8 py-6 border-t border-gray-200 hover:bg-gray-50 transition">
						<div className="flex items-center gap-4">
							<ShieldCheck className="text-green-600" size={22} />

							<div className="text-left">
								<h3 className="font-semibold text-[#0F172A]">Privacy</h3>

								<p className="text-sm text-gray-500">
									Manage your personal information.
								</p>
							</div>
						</div>

						<ChevronRight />
					</button>

					<button className="w-full flex items-center justify-between px-8 py-6 border-t border-gray-200 hover:bg-gray-50 transition">
						<div className="flex items-center gap-4">
							<Moon className="text-indigo-600" size={22} />

							<div className="text-left">
								<h3 className="font-semibold text-[#0F172A]">Appearance</h3>

								<p className="text-sm text-gray-500">Light or Dark mode.</p>
							</div>
						</div>

						<ChevronRight />
					</button>

					<button className="w-full flex items-center justify-between px-8 py-6 border-t border-gray-200 hover:bg-gray-50 transition">
						<div className="flex items-center gap-4">
							<Globe className="text-cyan-600" size={22} />

							<div className="text-left">
								<h3 className="font-semibold text-[#0F172A]">Language</h3>

								<p className="text-sm text-gray-500">English (India)</p>
							</div>
						</div>

						<ChevronRight />
					</button>

					<button className="w-full flex items-center justify-between px-8 py-6 border-t border-gray-200 hover:bg-gray-50 transition">
						<div className="flex items-center gap-4">
							<Smartphone className="text-purple-600" size={22} />

							<div className="text-left">
								<h3 className="font-semibold text-[#0F172A]">
									Connected Devices
								</h3>

								<p className="text-sm text-gray-500">View logged-in devices.</p>
							</div>
						</div>

						<ChevronRight />
					</button>

					<button className="w-full flex items-center justify-between px-8 py-6 border-t border-gray-200 hover:bg-red-100 text-red-600 transition">
						<div className="flex items-center gap-4">
							<Trash2 className="text-red-600" size={22} />

							<div className="text-left">
								<h3 className="font-semibold text-red-600">Delete Account</h3>

								<p className="text-sm text-gray-500">
									Permanently remove your account.
								</p>
							</div>
						</div>

						<ChevronRight className="text-red-600" />
					</button>
				</div>
			</div>
		</main>
	);
}
