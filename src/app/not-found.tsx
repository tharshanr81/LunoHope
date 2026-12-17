import Link from "next/link";

export default function NotFound() {
	return (
		<main className="min-h-screen bg-[#F8FAFC] flex flex-col items-center justify-center px-4 text-center">
			<h1 className="text-6xl font-bold text-[#0F172A]">404</h1>
			<p className="mt-4 text-xl text-gray-600">
				The page you are looking for could not be found.
			</p>
			<div className="mt-8 flex gap-4">
				<Link
					href="/"
					className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-xl font-semibold transition"
				>
					Back to Home
				</Link>
				<Link
					href="/browse"
					className="bg-white border hover:bg-gray-50 text-[#0F172A] px-6 py-3 rounded-xl font-semibold transition"
				>
					Browse Requests
				</Link>
			</div>
		</main>
	);
}
