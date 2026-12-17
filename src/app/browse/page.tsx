"use client";
import { useEffect, useState } from "react";
import RequestCard from "@/components/browse/RequestCard";
import Navbar from "@/components/layout/Navbar";
import FilterSidebar from "@/components/browse/FilterSidebar";
import { getDaysLeftLabel } from "@/lib/format";

type BrowseRequestItem = {
	id: string;
	title: string;
	location: string | null;
	raisedAmount: number;
	goalAmount: number;
	lastDate: string | null;
	coverImage: string | null;
	category: string;
	isFoodDonation: boolean;
};

const CATEGORY_MAP: Record<string, string> = {
	Medical: "MEDICAL",
	Food: "FOOD",
	Education: "EDUCATION",
	Emergency: "EMERGENCY",
};

export default function BrowsePage() {
	const [showFilters, setShowFilters] = useState(false);
	const [search, setSearch] = useState("");
	const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
	const [requests, setRequests] = useState<BrowseRequestItem[]>([]);
	const [loading, setLoading] = useState(true);
	const [error, setError] = useState("");

	useEffect(() => {
		const controller = new AbortController();
		const timer = setTimeout(async () => {
			setLoading(true);
			setError("");
			try {
				const params = new URLSearchParams();
				if (search.trim()) params.set("q", search.trim());

				const mappedCategories = selectedCategories
					.map((c) => CATEGORY_MAP[c])
					.filter(Boolean);
				if (mappedCategories.length > 0) {
					params.set("category", mappedCategories.join(","));
				}

				if (
					selectedCategories.includes("Critical") ||
					selectedCategories.includes("Today")
				) {
					params.set("sort", "urgent");
				}

				const res = await fetch(`/api/requests?${params.toString()}`, {
					signal: controller.signal,
				});
				if (!res.ok) {
					throw new Error("Failed to load requests");
				}
				const data = await res.json();
				setRequests(data.requests || []);
			} catch (err) {
				if ((err as Error).name !== "AbortError") {
					setError("Unable to load help requests right now.");
				}
			} finally {
				setLoading(false);
			}
		}, 200);

		return () => {
			clearTimeout(timer);
			controller.abort();
		};
	}, [search, selectedCategories]);

	return (
		<main className="min-h-screen bg-[#F8FAFC] text-[#0F172A]">
			{/* Navbar */}
			<Navbar />

			{/* Main Layout */}
			<div className="text-[#0F172A] flex flex-col lg:flex-row pt-24 pb-16 px-4 sm:px-6 lg:px-8 gap-6">
				{/* Desktop Sidebar */}
				<div className="hidden lg:block">
					<FilterSidebar
						selectedCategories={selectedCategories}
						setSelectedCategories={setSelectedCategories}
					/>
				</div>
				{/* Mobile Filter Button */}
				<button
					type="button"
					onClick={() => setShowFilters(true)}
					className="lg:hidden fixed bottom-6 right-6 z-40 bg-blue-600 text-white px-5 py-3 rounded-full shadow-xl"
				>
					Filters
				</button>

				{/* Requests Area */}
				<section className="flex-1">
					{/* Heading */}
					<div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-6">
						<h2 className="text-3xl font-bold">Urgent Help Requests</h2>

						<input
							type="text"
							placeholder="Search requests..."
							value={search}
							onChange={(e) => setSearch(e.target.value)}
							className="bg-white px-5 py-3 rounded-xl shadow-sm outline-none w-full md:w-[300px]"
						/>
					</div>

					{/* Cards */}
					<div className="space-y-6">
						{loading ? (
							<div className="bg-white rounded-3xl p-12 text-center shadow-sm">
								<p className="text-gray-500">Loading verified requests...</p>
							</div>
						) : error ? (
							<div className="bg-white rounded-3xl p-12 text-center shadow-sm">
								<p className="text-red-600">{error}</p>
							</div>
						) : requests.length > 0 ? (
							requests.map((request) => (
								<RequestCard
									key={request.id}
									id={request.id}
									title={request.title}
									location={request.location || "India"}
									raised={request.raisedAmount}
									goal={request.goalAmount}
									daysLeft={getDaysLeftLabel(request.lastDate)}
									image={request.coverImage || "/images/success1.jpg"}
									isFoodDonation={request.isFoodDonation}
								/>
							))
						) : (
							<div className="bg-white rounded-3xl p-12 text-center shadow-sm">
								<h2 className="text-2xl font-bold text-[#0F172A]">
									No Requests Found
								</h2>

								<p className="mt-4 text-gray-500">
									Try searching with another keyword or category.
								</p>
							</div>
						)}
					</div>
				</section>
			</div>
			{/* Mobile Filter Drawer */}
			{showFilters && (
				<div className="fixed inset-0 z-50 lg:hidden">
					{/* Overlay */}
					<div
						onClick={() => setShowFilters(false)}
						className="absolute inset-0 bg-black/40"
					/>

					{/* Drawer */}
					<div className="absolute bottom-0 left-0 w-full bg-white rounded-t-3xl p-6 max-h-[85vh] overflow-y-auto">
						{/* Top */}
						<div className="flex items-center justify-between mb-6">
							<h2 className="text-2xl font-bold">Filters</h2>

							<button
								type="button"
								onClick={() => setShowFilters(false)}
								className="text-gray-500 text-lg"
							>
								✕
							</button>
						</div>

						{/* Reuse Sidebar */}
						<div className="block lg:hidden">
							<FilterSidebar
								selectedCategories={selectedCategories}
								setSelectedCategories={setSelectedCategories}
							/>
						</div>
					</div>
				</div>
			)}
		</main>
	);
}
