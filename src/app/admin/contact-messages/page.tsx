import {
	Mail,
	Search,
	Filter,
	Eye,
	Reply,
	Trash2,
	Clock3,
	CircleCheckBig,
} from "lucide-react";

export default function ContactMessagesPage() {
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

					<button className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-xl font-medium">
						Mark All as Read
					</button>
				</div>

				{/* Statistics */}

				<div className="grid md:grid-cols-4 gap-6 mt-10">
					<div className="bg-white rounded-3xl border p-6 shadow-sm">
						<Mail className="text-blue-600" size={30} />

						<p className="mt-4 text-gray-500">Total Messages</p>

						<h2 className="mt-2 text-4xl font-bold text-[#0F172A]">245</h2>
					</div>

					<div className="bg-white rounded-3xl border p-6 shadow-sm">
						<Clock3 className="text-orange-600" size={30} />

						<p className="mt-4 text-gray-500">Unread</p>

						<h2 className="mt-2 text-4xl font-bold text-[#0F172A]">18</h2>
					</div>

					<div className="bg-white rounded-3xl border p-6 shadow-sm">
						<Reply className="text-green-600" size={30} />

						<p className="mt-4 text-gray-500">Replied</p>

						<h2 className="mt-2 text-4xl font-bold text-[#0F172A]">210</h2>
					</div>

					<div className="bg-white rounded-3xl border p-6 shadow-sm">
						<CircleCheckBig className="text-purple-600" size={30} />

						<p className="mt-4 text-gray-500">Closed</p>

						<h2 className="mt-2 text-4xl font-bold text-[#0F172A]">190</h2>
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
							className="w-full bg-white border rounded-xl pl-11 pr-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
						/>
					</div>

					<button className="flex items-center gap-2 bg-white border px-5 rounded-xl hover:bg-gray-50">
						<Filter size={18} />
						Filter
					</button>
				</div>

				{/* Table */}

				<div className="mt-8 bg-white rounded-3xl border shadow-sm overflow-hidden">
					<div className="grid grid-cols-6 px-8 py-5 bg-gray-50 font-semibold text-gray-600">
						<div>Name</div>

						<div>Email</div>

						<div>Subject</div>

						<div>Status</div>

						<div>Date</div>

						<div className="text-right">Action</div>
					</div>

					{[
						{
							name: "Arun Kumar",
							email: "arun@gmail.com",
							subject: "Payment Issue",
							status: "Unread",
							color: "orange",
							date: "Today",
						},
						{
							name: "Rahul",
							email: "rahul@gmail.com",
							subject: "Verification",
							status: "Replied",
							color: "green",
							date: "Yesterday",
						},
						{
							name: "Meena",
							email: "meena@gmail.com",
							subject: "Campaign Question",
							status: "Closed",
							color: "blue",
							date: "15 Jun",
						},
					].map((message) => (
						<div
							key={message.email}
							className="grid grid-cols-6 items-center px-8 py-6 border-t hover:bg-gray-50 transition"
						>
							<div className="font-semibold text-[#0F172A]">{message.name}</div>

							<div className="text-gray-500">{message.email}</div>

							<div>{message.subject}</div>

							<div>
								<span
									className={`px-3 py-1 rounded-full text-sm
                  ${
										message.color === "green"
											? "bg-green-100 text-green-700"
											: message.color === "orange"
												? "bg-orange-100 text-orange-700"
												: "bg-blue-100 text-blue-700"
									}`}
								>
									{message.status}
								</span>
							</div>

							<div className="text-gray-500">{message.date}</div>

							<div className="flex justify-end gap-3">
								<button className="w-10 h-10 rounded-xl border hover:bg-blue-50">
									<Eye size={18} className="mx-auto text-blue-600" />
								</button>

								<button className="w-10 h-10 rounded-xl border hover:bg-green-50">
									<Reply size={18} className="mx-auto text-green-600" />
								</button>

								<button className="w-10 h-10 rounded-xl border hover:bg-red-50">
									<Trash2 size={18} className="mx-auto text-red-600" />
								</button>
							</div>
						</div>
					))}
				</div>
			</div>
		</main>
	);
}
