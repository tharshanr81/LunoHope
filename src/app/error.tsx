"use client";

export default function GlobalError({
	reset,
}: {
	error: Error & { digest?: string };
	reset: () => void;
}) {
	return (
		<main className="min-h-screen bg-[#F8FAFC] flex flex-col items-center justify-center px-4 text-center">
			<h1 className="text-3xl font-bold text-[#0F172A]">
				Something went wrong
			</h1>
			<p className="mt-3 text-gray-500">
				An unexpected error occurred. Please try again.
			</p>
			<button
				type="button"
				onClick={() => reset()}
				className="mt-6 bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-xl font-semibold transition"
			>
				Try Again
			</button>
		</main>
	);
}
