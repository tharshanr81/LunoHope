"use client";

import { useState } from "react";
import Link from "next/link";
import { createClient } from "@/lib/supabase/client";

export default function ForgotPasswordPage() {
	const [email, setEmail] = useState("");
	const [loading, setLoading] = useState(false);
	const [error, setError] = useState("");
	const [success, setSuccess] = useState("");

	async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
		event.preventDefault();
		setError("");
		setSuccess("");

		if (!email.trim()) {
			setError("Please enter your email address.");
			return;
		}

		setLoading(true);
		try {
			const supabase = createClient();
			const { error: resetError } = await supabase.auth.resetPasswordForEmail(
				email.trim().toLowerCase(),
				{
					redirectTo: `${window.location.origin}/auth/callback?next=/reset-password`,
				},
			);

			if (resetError) {
				setError(resetError.message);
				return;
			}

			setSuccess(
				"If an account exists with this email, a password reset link has been sent.",
			);
		} catch {
			setError("Something went wrong. Please try again.");
		} finally {
			setLoading(false);
		}
	}

	return (
		<main className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-blue-100 flex items-center justify-center px-4">
			<div className="w-full max-w-md bg-white rounded-3xl shadow-lg p-8 animate-slideLeft">
				<div className="flex justify-center mb-6">
					<img src="/logo-1.png" alt="LunoHope" className="h-16 w-auto" />
				</div>

				<h1 className="text-3xl font-bold text-center text-[#0F172A]">
					Forgot Password?
				</h1>

				<p className="text-center text-gray-500 mt-2">
					Enter your email and we&apos;ll send you a password reset link.
				</p>

				<form onSubmit={handleSubmit} className="mt-8 space-y-5">
					<div>
						<label
							htmlFor="reset-email"
							className="block text-sm font-medium mb-2 text-[#0F172A]"
						>
							Email Address
						</label>

						<input
							id="reset-email"
							type="email"
							autoComplete="email"
							placeholder="Enter your email"
							value={email}
							onChange={(e) => setEmail(e.target.value)}
							required
							className="w-full border border-gray-300 rounded-xl px-4 py-3 text-[#0F172A] placeholder:text-gray-400 outline-none focus:ring-2 focus:ring-blue-500"
						/>
					</div>

					{error && (
						<p role="alert" className="text-sm text-red-600">
							{error}
						</p>
					)}

					{success && (
						<p role="status" className="text-sm text-green-700">
							{success}
						</p>
					)}

					<button
						type="submit"
						disabled={loading}
						className="w-full bg-blue-600 hover:bg-blue-700 disabled:opacity-60 disabled:cursor-not-allowed text-white py-3 rounded-xl font-semibold transition-all duration-300 hover:scale-[1.02]"
					>
						{loading ? "Sending..." : "Send Reset Link"}
					</button>

					<p className="text-center text-gray-600">
						Remember your password?{" "}
						<Link
							href="/login"
							className="text-blue-600 font-medium hover:underline"
						>
							Back to Login
						</Link>
					</p>
				</form>
			</div>
		</main>
	);
}
