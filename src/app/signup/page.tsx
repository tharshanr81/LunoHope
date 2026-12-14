"use client";

import { useState } from "react";
import Link from "next/link";
import { Eye, EyeOff } from "lucide-react";
import { createClient } from "@/lib/supabase/client";

export default function SignupPage() {
	const [role, setRole] = useState("");
	const [fullName, setFullName] = useState("");
	const [email, setEmail] = useState("");
	const [phone, setPhone] = useState("");
	const [password, setPassword] = useState("");
	const [confirmPassword, setConfirmPassword] = useState("");

	const [showPassword, setShowPassword] = useState(false);
	const [showConfirmPassword, setShowConfirmPassword] = useState(false);
	const [loading, setLoading] = useState(false);
	const [error, setError] = useState("");
	const [success, setSuccess] = useState("");

	async function handleSignup(event: React.FormEvent<HTMLFormElement>) {
		event.preventDefault();

		setError("");
		setSuccess("");

		if (!role) {
			setError("Please select an account type.");
			return;
		}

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

			const { data, error: signupError } = await supabase.auth.signUp({
				email: email.trim().toLowerCase(),
				password,
				options: {
					emailRedirectTo: `${window.location.origin}/auth/callback`,
					data: {
						full_name: fullName.trim(),
						phone: phone.trim(),
						role: role === "donor" ? "DONOR" : "REQUESTER",
					},
				},
			});

			if (signupError) {
				setError(signupError.message);
				return;
			}

			if (data.user) {
				if (data.session) {
					await fetch("/api/auth/sync", { method: "POST" });
				}
				setSuccess(
					data.session
						? "Your account has been created successfully. You can now log in."
						: "Account created! Please check your email for a confirmation link before logging in.",
				);
			} else {
				setError("Unable to create your account. Please try again.");
			}
		} catch {
			setError("Something went wrong. Please try again.");
		} finally {
			setLoading(false);
		}
	}

	const inputClass =
		"w-full border border-gray-300 rounded-xl px-4 py-3 text-[#0F172A] placeholder:text-gray-400 outline-none transition-all duration-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500";

	return (
		<main className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-blue-100 flex items-center justify-center px-4 py-10">
			<div className="w-full max-w-lg bg-white rounded-3xl shadow-lg p-8 animate-slideRight">
				<div className="flex justify-center mb-6">
					<img
						src="/logo-1.png"
						alt="LunoHope"
						className="h-16 w-auto transition-transform duration-500 hover:rotate-6 hover:scale-110"
					/>
				</div>

				<h1 className="text-3xl font-bold text-center text-[#0F172A]">
					Create Account
				</h1>

				<p className="text-center text-gray-500 mt-2">
					Join the LunoHope community today
				</p>

				<form onSubmit={handleSignup} className="mt-8 space-y-5">
					<div>
						<label className="block text-sm font-medium mb-2 text-[#0F172A]">
							Full Name
						</label>
						<input
							type="text"
							autoComplete="name"
							placeholder="Enter your full name"
							value={fullName}
							onChange={(e) => setFullName(e.target.value)}
							className={inputClass}
							required
						/>
					</div>

					<div>
						<label className="block text-sm font-medium mb-2 text-[#0F172A]">
							Email
						</label>
						<input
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
						<label className="block text-sm font-medium mb-2 text-[#0F172A]">
							Phone Number
						</label>
						<input
							type="tel"
							autoComplete="tel"
							placeholder="Enter your phone number"
							value={phone}
							onChange={(e) => setPhone(e.target.value)}
							className={inputClass}
							required
						/>
					</div>

					<div>
						<label className="block text-sm font-medium mb-3 text-[#0F172A]">
							Account Type
						</label>

						<div className="grid grid-cols-2 gap-3">
							{(["donor", "requester"] as const).map(
								(accountRole) => (
									<button
										key={accountRole}
										type="button"
										aria-pressed={role === accountRole}
										onClick={() => setRole(accountRole)}
										className={`rounded-xl border p-3 text-center capitalize transition-all ${
											role === accountRole
												? "border-blue-600 bg-blue-50 text-blue-600"
												: "border-gray-300 text-gray-500 hover:border-blue-400"
										}`}
									>
										{accountRole}
									</button>
								),
							)}
						</div>
					</div>

					<div>
						<label className="block text-sm font-medium mb-2 text-[#0F172A]">
							Password
						</label>

						<div className="relative">
							<input
								type={showPassword ? "text" : "password"}
								autoComplete="new-password"
								placeholder="Create a password"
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
						<label className="block text-sm font-medium mb-2 text-[#0F172A]">
							Confirm Password
						</label>

						<div className="relative">
							<input
								type={showConfirmPassword ? "text" : "password"}
								autoComplete="new-password"
								placeholder="Confirm your password"
								value={confirmPassword}
								onChange={(e) => setConfirmPassword(e.target.value)}
								className={`${inputClass} pr-12`}
								required
							/>

							<button
								type="button"
								aria-label={
									showConfirmPassword
										? "Hide confirm password"
										: "Show confirm password"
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
						className="w-full bg-blue-600 hover:bg-blue-700 disabled:opacity-60 disabled:cursor-not-allowed text-white py-3 rounded-xl font-semibold transition-all duration-300 hover:scale-[1.02] active:scale-95"
					>
						{loading ? "Creating Account..." : "Create Account"}
					</button>

					<p className="text-center text-gray-600">
						Already have an account?{" "}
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
