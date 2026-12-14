"use client";

import { useState } from "react";
import Navbar from "@/components/layout/Navbar";

export default function ContactPage() {
	const [name, setName] = useState("");
	const [email, setEmail] = useState("");
	const [subject, setSubject] = useState("");
	const [message, setMessage] = useState("");
	const [submitting, setSubmitting] = useState(false);
	const [error, setError] = useState("");
	const [success, setSuccess] = useState("");

	async function handleSubmit(e: React.FormEvent) {
		e.preventDefault();
		setError("");
		setSuccess("");
		setSubmitting(true);
		try {
			const res = await fetch("/api/contact", {
				method: "POST",
				headers: { "Content-Type": "application/json" },
				body: JSON.stringify({ name, email, subject, message }),
			});
			const data = await res.json();
			if (!res.ok) {
				setError(data.error || "Unable to send your message.");
				return;
			}
			setSuccess("Thank you for reaching out. Our team will get back to you soon.");
			setName("");
			setEmail("");
			setSubject("");
			setMessage("");
		} catch {
			setError("Something went wrong. Please try again.");
		} finally {
			setSubmitting(false);
		}
	}

	return (
		<main className="min-h-screen bg-[#F8FAFC] text-[#0F172A]">
			<Navbar />
			<div className="pt-32 pb-20 px-4">
				<div className="max-w-2xl mx-auto bg-white rounded-3xl shadow-lg p-8">
					<h1 className="text-3xl font-bold">Contact Us</h1>
					<p className="mt-2 text-gray-500">
						Have a question about a campaign, donation, or verification? Send us
						a message.
					</p>

					<form onSubmit={handleSubmit} className="mt-8 space-y-5">
						<div>
							<label className="block text-sm font-medium mb-2">Full Name</label>
							<input
								type="text"
								required
								value={name}
								onChange={(e) => setName(e.target.value)}
								placeholder="Your name"
								className="w-full border border-gray-300 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
							/>
						</div>

						<div>
							<label className="block text-sm font-medium mb-2">Email</label>
							<input
								type="email"
								required
								value={email}
								onChange={(e) => setEmail(e.target.value)}
								placeholder="you@example.com"
								className="w-full border border-gray-300 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
							/>
						</div>

						<div>
							<label className="block text-sm font-medium mb-2">Subject</label>
							<input
								type="text"
								required
								value={subject}
								onChange={(e) => setSubject(e.target.value)}
								placeholder="How can we help?"
								className="w-full border border-gray-300 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
							/>
						</div>

						<div>
							<label className="block text-sm font-medium mb-2">Message</label>
							<textarea
								rows={5}
								required
								minLength={10}
								value={message}
								onChange={(e) => setMessage(e.target.value)}
								placeholder="Write your message..."
								className="w-full border border-gray-300 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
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
							disabled={submitting}
							className="w-full bg-blue-600 hover:bg-blue-700 disabled:opacity-60 text-white py-3.5 rounded-xl font-semibold transition"
						>
							{submitting ? "Sending..." : "Send Message"}
						</button>
					</form>
				</div>
			</div>
		</main>
	);
}
