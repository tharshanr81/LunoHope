"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
	Heart,
	HeartHandshake,
	Clock3,
	Trash2,
} from "lucide-react";
import { formatINR, getDaysLeftLabel } from "@/lib/format";

type SavedItem = {
	id: string;
	request: {
		id: string;
		title: string;
		description: string;
		category: string;
		coverImage: string | null;
		goalAmount: number;
		raisedAmount: number;
		lastDate: string | null;
		supportersCount: number;
	};
};

export default function SavedRequestsPage() {
	const [items, setItems] = useState<SavedItem[]>([]);
	const [loading, setLoading] = useState(true);

	async function loadSaved() {
		setLoading(true);
		try {
			const res = await fetch("/api/saved-requests");
			if (res.ok) {
				const data = await res.json();
				setItems(data.savedRequests || []);
			}
		} finally {
			setLoading(false);
		}
	}

	useEffect(() => {
		let cancelled = false;
		fetch("/api/saved-requests")
			.then((res) => (res.ok ? res.json() : null))
			.then((data) => {
				if (!cancelled && data) {
					setItems(data.savedRequests || []);
				}
			})
			.finally(() => {
				if (!cancelled) setLoading(false);
			});
		return () => {
			cancelled = true;
		};
	}, []);

	async function handleRemove(requestId: string) {
		const res = await fetch("/api/saved-requests", {
			method: "POST",
			headers: { "Content-Type": "application/json" },
			body: JSON.stringify({ requestId }),
		});
		if (res.ok) {
			setItems((prev) => prev.filter((item) => item.request.id !== requestId));
		}
	}

	return (
		<main className="min-h-screen bg-[#F8FAFC] py-10 px-4">
			<div className="max-w-7xl mx-auto">
				{/* Header */}
				<div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
					<div>
						<h1 className="text-4xl font-bold text-[#0F172A]">
							Saved Requests
						</h1>

						<p className="mt-2 text-gray-500">
							Requests you&apos;ve saved to support later.
						</p>
					</div>

					<div className="bg-red-50 text-red-600 rounded-2xl px-5 py-3 flex items-center gap-2">
						<Heart size={20} fill="currentColor" />
						<span className="font-semibold">{items.length} Saved Requests</span>
					</div>
				</div>

				{/* Cards */}
				<div className="grid lg:grid-cols-2 gap-8 mt-10">
					{loading ? (
						<div className="bg-white rounded-3xl border p-8 text-center lg:col-span-2 text-gray-500">
							Loading saved requests...
						</div>
					) : items.length === 0 ? (
						<div className="bg-white rounded-3xl border p-8 text-center lg:col-span-2 text-gray-500">
							<p>You have no saved requests yet.</p>
							<Link
								href="/browse"
								className="inline-block mt-4 bg-blue-600 text-white px-6 py-3 rounded-xl font-medium"
							>
								Browse Requests
							</Link>
						</div>
					) : (
						items.map(({ id, request }) => {
							const pct =
								request.goalAmount > 0
									? Math.min(
											100,
											(request.raisedAmount / request.goalAmount) * 100,
										)
									: 0;

							return (
								<div
									key={id}
									className="bg-white rounded-3xl border shadow-sm overflow-hidden hover:-translate-y-1 hover:shadow-xl transition-all duration-300"
								>
									<div className="relative h-60">
										<Image
											src={request.coverImage || "/images/success1.jpg"}
											alt={request.title}
											fill
											className="object-cover"
										/>

										<span className="absolute top-5 left-5 bg-blue-600 text-white px-4 py-2 rounded-full text-sm font-medium">
											{request.category}
										</span>

										<button
											type="button"
											aria-label="Unsave request"
											onClick={() => handleRemove(request.id)}
											className="absolute top-5 right-5 w-11 h-11 rounded-full bg-white flex items-center justify-center shadow"
										>
											<Heart
												size={20}
												className="text-red-500"
												fill="currentColor"
											/>
										</button>
									</div>

									<div className="p-6">
										<h2 className="text-2xl font-bold text-[#0F172A]">
											{request.title}
										</h2>

										<p className="mt-3 text-gray-500 leading-7 line-clamp-2">
											{request.description}
										</p>

										<div className="mt-6">
											<div className="flex justify-between mb-2">
												<span className="font-semibold text-[#0F172A]">
													{formatINR(request.raisedAmount)} Raised
												</span>

												<span className="text-gray-500">
													Goal {formatINR(request.goalAmount)}
												</span>
											</div>

											<div className="h-3 bg-gray-200 rounded-full overflow-hidden">
												<div
													className="h-full bg-green-500 rounded-full"
													style={{ width: `${pct}%` }}
												></div>
											</div>
										</div>

										<div className="grid grid-cols-2 gap-4 mt-6">
											<div className="flex items-center gap-2 text-gray-600">
												<HeartHandshake size={18} className="text-blue-600" />
												{request.supportersCount} Supporters
											</div>

											<div className="flex items-center gap-2 text-gray-600">
												<Clock3 size={18} className="text-orange-500" />
												{getDaysLeftLabel(request.lastDate)}
											</div>
										</div>

										<div className="flex gap-4 mt-8">
											<Link
												href={`/donate?requestId=${request.id}`}
												className="flex-1 bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-xl font-semibold transition text-center"
											>
												Donate Now
											</Link>

											<button
												type="button"
												aria-label="Remove saved request"
												onClick={() => handleRemove(request.id)}
												className="w-14 h-14 rounded-xl border hover:bg-red-100 hover:border-red-300 transition"
											>
												<Trash2 size={22} className="mx-auto text-red-500" />
											</button>
										</div>
									</div>
								</div>
							);
						})
					)}
				</div>
			</div>
		</main>
	);
}
