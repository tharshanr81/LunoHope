"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Eye, EyeOff } from "lucide-react";
import { createClient } from "@/lib/supabase/client";

export default function ResetPasswordPage() {
	const router = useRouter();
	const [password, setPassword] = useState("");
	const [confirmPassword, setConfirmPassword] = useState("");
	const [showPassword, setShowPassword] = useState(false);
	const [showConfirmPassword, setShowConfirmPassword] = useState(false);
	const [loading, setLoading] = useState(false);
	const [error, setError] = useState("");
	const [success, setSuccess] = useState("");

	async function handleReset(event: React.FormEvent<HTMLFormElement>) {
		event.preventDefault();
		setError("");
		setSuccess("");

		if (password.length < 8) {
			setError("Password must contain at least 8 characters.");
			return;
		}
		if (password !== confirmPassword) {
			setError("Passwords do not match.");
			return;
		}

		setLoading(true);
		try {
			const supabase = createClient();
			const { error: updateError } = await supabase.auth.updateUser({
				password,
			});

			if (updateError) {
				setError(updateError.message);
				return;
			}

			setSuccess("Password updated successfully! Redirecting to login...");
			setTimeout(() => {
				router.push("/login");
			}, 1500);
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
			<div className="w-full max-w-md bg-white rounded-3xl shadow-lg p-8 animate-slideLeft">
				<div className="flex justify-center mb-6">
					<img src="/logo-1.png" alt="LunoHope" className="h-16 w-auto" />
				</div>

				<h1 className="text-3xl font-bold text-center text-[#0F172A]">
					Reset Password
				</h1>

				<p className="text-center text-gray-500 mt-2">
					Choose a strong new password for your LunoHope account.
				</p>

				<form onSubmit={handleReset} className="mt-8 space-y-5">
					<div>
						<label
							htmlFor="new-password"
							className="block text-sm font-medium mb-2 text-[#0F172A]"
						>
							New Password
						</label>
						<div className="relative">
							<input
								id="new-password"
								type={showPassword ? "text" : "password"}
								autoComplete="new-password"
								placeholder="Enter new password"
								value={password}
								onChange={(e) => setPassword(e.target.value)}
								className={`${inputClass} pr-12`}
								minLength={8}
								required
							/>
							<button
								type="button"
								aria-label={showPassword ? "Hide password" : "Show password"}
								onClick={() => setShowPassword(!showPassword)}
								className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500"
							>
								{showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
							</button>
						</div>
					</div>

					<div>
						<label
							htmlFor="confirm-password"
							className="block text-sm font-medium mb-2 text-[#0F172A]"
						>
							Confirm New Password
						</label>
						<div className="relative">
							<input
								id="confirm-password"
								type={showConfirmPassword ? "text" : "password"}
								autoComplete="new-password"
								placeholder="Confirm new password"
								value={confirmPassword}
								onChange={(e) => setConfirmPassword(e.target.value)}
								className={`${inputClass} pr-12`}
								minLength={8}
								required
							/>
							<button
								type="button"
								aria-label={
									showConfirmPassword ? "Hide password" : "Show password"
								}
								onClick={() => setShowConfirmPassword(!showConfirmPassword)}
								className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500"
							>
								{showConfirmPassword ? <EyeOff size={20} /> : <Eye size={20} />}
							</button>
						</div>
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
						{loading ? "Updating Password..." : "Update Password"}
					</button>

					<p className="text-center text-gray-600">
						Back to{" "}
						<Link
							href="/login"
							className="text-blue-600 font-medium hover:underline"
						>
							Log In
						</Link>
					</p>
				</form>
			</div>
		</main>
	);
}
