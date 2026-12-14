"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";

export default function LoginPage() {
	const router = useRouter();

	const [email, setEmail] = useState("");
	const [password, setPassword] = useState("");
	const [loading, setLoading] = useState(false);
	const [error, setError] = useState("");

	async function handleLogin(event: React.FormEvent<HTMLFormElement>) {
		event.preventDefault();

		setError("");
		setLoading(true);

		try {
			const supabase = createClient();

			const { error: loginError } = await supabase.auth.signInWithPassword({
				email: email.trim().toLowerCase(),
				password,
			});

			if (loginError) {
				setError(
					loginError.message === "Invalid login credentials"
						? "Invalid email or password. Please try again."
						: loginError.message,
				);
				return;
			}

			const syncRes = await fetch("/api/auth/sync", { method: "POST" });
			const syncData = await syncRes.json().catch(() => ({}));

			if (!syncRes.ok) {
				setError(syncData.error || "Unable to load your account profile.");
				return;
			}

			const params = new URLSearchParams(window.location.search);
			const nextParam = params.get("next");
			const safeNext =
				nextParam && nextParam.startsWith("/") && !nextParam.startsWith("//")
					? nextParam
					: null;

			router.push(safeNext || syncData.redirectTo || "/dashboard");
			router.refresh();
		} catch {
			setError("Something went wrong. Please try again.");
		} finally {
			setLoading(false);
		}
	}

	const inputClass =
		"w-full border border-gray-300 rounded-xl px-4 py-3 text-[#0F172A] placeholder:text-gray-400 outline-none transition-all duration-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500";

	return (
		<main className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-blue-100 flex items-center justify-center px-4">
			<div className="w-full max-w-md bg-white rounded-3xl shadow-lg p-8 animate-slideLeft fadeUp">
				<div className="flex justify-center mb-6">
					<img
						src="/logo-1.png"
						alt="LunoHope"
						className="h-16 w-auto transition-transform duration-500 hover:rotate-6 hover:scale-110"
					/>
				</div>

				<h1 className="text-3xl font-bold text-center text-[#0F172A]">
					Welcome Back
				</h1>

				<p className="text-center text-gray-500 mt-2">
					Sign in to your LunoHope account
				</p>

				<form onSubmit={handleLogin} className="mt-8 space-y-5">
					<div>
						<label
							htmlFor="email"
							className="block text-sm font-medium mb-2 text-[#0F172A]"
						>
							Email
						</label>

						<input
							id="email"
							type="email"
							autoComplete="email"
							placeholder="Enter your email"
							value={email}
							onChange={(e) => setEmail(e.target.value)}
							className={inputClass}
							required
						/>
					</div>

					<div>
						<label
							htmlFor="password"
							className="block text-sm font-medium mb-2 text-[#0F172A]"
						>
							Password
						</label>

						<input
							id="password"
							type="password"
							autoComplete="current-password"
							placeholder="Enter your password"
							value={password}
							onChange={(e) => setPassword(e.target.value)}
							className={inputClass}
							required
						/>
					</div>

					<div className="flex justify-end">
						<Link
							href="/forgot-password"
							className="text-sm text-blue-600 hover:underline"
						>
							Forgot Password?
						</Link>
					</div>

					{error && (
						<p role="alert" className="text-sm text-red-600">
							{error}
						</p>
					)}

					<button
						type="submit"
						disabled={loading}
						className="w-full bg-blue-600 hover:bg-blue-700 disabled:opacity-60 disabled:cursor-not-allowed text-white py-3 rounded-xl font-semibold transition-all duration-300 hover:scale-[1.02] active:scale-95 shadow-lg hover:shadow-xl"
					>
						{loading ? "Signing In..." : "Log In"}
					</button>

					<p className="text-center text-gray-600">
						Don&apos;t have an account?{" "}
						<Link
							href="/signup"
							className="text-blue-600 font-medium hover:underline"
						>
							Sign Up
						</Link>
					</p>
				</form>
			</div>
		</main>
	);
}
