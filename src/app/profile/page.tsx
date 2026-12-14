import Image from "next/image";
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
export default function ProfilePage() {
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
									src="images/profile.webp"
									alt="Profile"
									width={130}
									height={130}
									className="rounded-full object-cover"
								/>

								<button className="absolute bottom-0 right-0 w-10 h-10 rounded-full bg-blue-600 flex items-center justify-center text-white">
									<Camera size={20} />
								</button>
							</div>

							<h2 className="mt-5 text-2xl font-bold text-[#0F172A]">
								Arjun Krishna
							</h2>

							<p className="text-gray-500 mt-2 tracking-wider">
								Gold Supporter
							</p>

							<div className="mt-5 flex items-center gap-2 bg-green-50 text-green-700 px-4 py-2 rounded-full">
								<ShieldCheck size={18} />
								Verified Account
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

								<button className="flex items-center gap-2 text-blue-600">
									<Pencil size={18} />
									Edit
								</button>
							</div>

							<div className="grid md:grid-cols-2 gap-6 mt-8">
								<div>
									<p className="text-sm text-gray-500">Full Name</p>

									<div className="mt-2 flex items-center gap-3">
										<UserRound size={20} />
										Arjun Krishna
									</div>
								</div>

								<div>
									<p className="text-sm text-gray-500">Email</p>

									<div className="mt-2 flex items-center gap-3">
										<Mail size={20} />
										arjun@gmail.com
									</div>
								</div>

								<div>
									<p className="text-sm text-gray-500">Phone</p>

									<div className="mt-2 flex items-center gap-3">
										<Phone size={20} />
										+91 9876543210
									</div>
								</div>

								<div>
									<p className="text-sm text-gray-500">Location</p>

									<div className="mt-2 flex items-center gap-3">
										<MapPin size={20} />
										Chennai
									</div>
								</div>
							</div>
						</div>

						{/* Settings */}

						<div className="bg-white rounded-3xl shadow-md overflow-hidden">
							<button className="w-full flex items-center justify-between px-8 py-6 border-t border-gray-100 hover:bg-gray-50">
								<div className="flex items-center gap-4">
									<Bell size={22} />
									Notification Settings
								</div>

								<ChevronRight size={20} />
							</button>

							<button className="w-full flex items-center justify-between px-8 py-6 border-t border-gray-100 hover:bg-gray-50">
								<div className="flex items-center gap-4">
									<Lock size={22} />
									Privacy & Security
								</div>

								<ChevronRight size={20} />
							</button>

							<button className="w-full flex items-center justify-between px-8 py-6 border-t border-gray-100 hover:bg-red-100 text-red-600">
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
