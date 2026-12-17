"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Smartphone, CreditCard, Landmark } from "lucide-react";
import { formatINR } from "@/lib/format";

type CampaignSummary = {
	id: string;
	title: string;
	raisedAmount: number;
	goalAmount: number;
};

export default function DonatePage() {
	const router = useRouter();
	const [campaign, setCampaign] = useState<CampaignSummary | null>(null);
	const [amount, setAmount] = useState<string>("500");
	const [donorName, setDonorName] = useState("");
	const [donorEmail, setDonorEmail] = useState("");
	const [donorPhone, setDonorPhone] = useState("");
	const [showNamePublicly, setShowNamePublicly] = useState(true);
	const [anonymous, setAnonymous] = useState(false);
	const [paymentMethod, setPaymentMethod] = useState<
		"UPI" | "CARD" | "NETBANKING"
	>("UPI");
	const [loading, setLoading] = useState(true);
	const [submitting, setSubmitting] = useState(false);
	const [error, setError] = useState("");

	useEffect(() => {
		const params = new URLSearchParams(window.location.search);
		const requestId = params.get("requestId");

		async function init() {
			setLoading(true);
			try {
				if (requestId) {
					const res = await fetch(`/api/requests/${requestId}`);
					if (res.ok) {
						const data = await res.json();
						setCampaign(data.request);
					}
				} else {
					const listRes = await fetch("/api/requests?limit=1");
					if (listRes.ok) {
						const listData = await listRes.json();
						if (listData.requests?.[0]) {
							setCampaign(listData.requests[0]);
						}
					}
				}

				const meRes = await fetch("/api/auth/me");
				if (meRes.ok) {
					const meData = await meRes.json();
					if (meData.user) {
						setDonorName(meData.user.fullName || "");
						setDonorEmail(meData.user.email || "");
						setDonorPhone(meData.user.phone || "");
					}
				}
			} finally {
				setLoading(false);
			}
		}

		init();
	}, []);

	async function handleDonate(e: React.FormEvent) {
		e.preventDefault();
		setError("");

		if (!campaign) {
			setError("Please select a verified campaign to donate to.");
			return;
		}

		const numericAmount = Number(amount);
		if (!Number.isFinite(numericAmount) || numericAmount < 10) {
			setError("Minimum donation amount is ₹10.");
			return;
		}

		setSubmitting(true);
		try {
			const orderRes = await fetch("/api/payments/create-order", {
				method: "POST",
				headers: { "Content-Type": "application/json" },
				body: JSON.stringify({
					requestId: campaign.id,
					amount: numericAmount,
					anonymous,
					showNamePublicly: anonymous ? false : showNamePublicly,
					paymentMethod,
					donorName: donorName.trim() || null,
					donorEmail: donorEmail.trim() || null,
					donorPhone: donorPhone.trim() || null,
				}),
			});

			const orderData = await orderRes.json();
			if (!orderRes.ok) {
				setError(orderData.error || "Unable to initiate payment.");
				return;
			}

			if (
				orderData.provider === "test_sandbox" &&
				orderData.testSandboxPayload
			) {
				const verifyRes = await fetch("/api/payments/verify", {
					method: "POST",
					headers: { "Content-Type": "application/json" },
					body: JSON.stringify({
						donationId: orderData.donationId,
						gatewayOrderId: orderData.gatewayOrderId,
						gatewayPaymentId: orderData.testSandboxPayload.gatewayPaymentId,
						gatewaySignature: orderData.testSandboxPayload.gatewaySignature,
					}),
				});

				const verifyData = await verifyRes.json();
				if (!verifyRes.ok) {
					setError(verifyData.error || "Payment verification failed.");
					return;
				}

				router.push(
					`/donate/success?donationId=${orderData.donationId}&requestId=${campaign.id}`,
				);
				return;
			}

			setError(
				"Razorpay checkout script is required for live/gateway orders. Please check configuration.",
			);
		} catch {
			setError("Something went wrong while processing your donation.");
		} finally {
			setSubmitting(false);
		}
	}

	const progress =
		campaign && campaign.goalAmount > 0
			? Math.min(100, (campaign.raisedAmount / campaign.goalAmount) * 100)
			: 0;

	return (
		<main className="min-h-screen bg-[#F8FAFC] py-16 px-4 text-gray-600">
			<form
				onSubmit={handleDonate}
				className="max-w-3xl mx-auto bg-white rounded-3xl shadow-lg p-8 md:p-10"
			>
				{/* Header */}
				<div>
					<h1 className="text-3xl md:text-4xl font-bold text-[#0F172A]">
						{loading
							? "Loading Campaign..."
							: campaign
								? `Donate to ${campaign.title}`
								: "Support a Verified Campaign"}
					</h1>

					<p className="mt-3 text-gray-500">
						Your contribution can help save a life. (Test Mode Enabled)
					</p>
				</div>

				{/* Progress */}
				{campaign && (
					<div className="mt-10">
						<div className="flex justify-between mb-3">
							<span className="font-semibold text-[#0F172A]">
								{formatINR(campaign.raisedAmount)} Raised
							</span>

							<span className="text-gray-500">
								Goal {formatINR(campaign.goalAmount)}
							</span>
						</div>

						<div className="h-4 bg-gray-200 rounded-full overflow-hidden">
							<div
								className="h-full bg-green-500 rounded-full"
								style={{ width: `${progress}%` }}
							></div>
						</div>
					</div>
				)}

				{/* Amount Selection */}
				<div className="mt-10">
					<h2 className="text-lg font-semibold text-[#0F172A]">
						Choose Amount
					</h2>

					<div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-4">
						{["100", "500", "1000", "5000"].map((preset) => (
							<button
								key={preset}
								type="button"
								onClick={() => setAmount(preset)}
								className={`border rounded-xl py-4 font-medium transition-all ${
									amount === preset
										? "border-blue-500 bg-blue-50 text-blue-600"
										: "hover:border-blue-500 hover:bg-blue-50"
								}`}
							>
								₹{preset}
							</button>
						))}
					</div>

					<input
						type="number"
						min={10}
						required
						placeholder="Enter custom amount"
						value={amount}
						onChange={(e) => setAmount(e.target.value)}
						className="w-full mt-4 border rounded-xl p-4 outline-none focus:border-blue-500"
					/>
				</div>

				{/* Donor Information */}
				<div className="mt-10">
					<h2 className="text-lg font-semibold text-[#0F172A]">
						Donor Information
					</h2>

					<div className="space-y-4 mt-4">
						<input
							type="text"
							placeholder="Full Name"
							value={donorName}
							onChange={(e) => setDonorName(e.target.value)}
							className="w-full border rounded-xl p-4 outline-none focus:border-blue-500"
						/>

						<input
							type="email"
							placeholder="Email Address"
							value={donorEmail}
							onChange={(e) => setDonorEmail(e.target.value)}
							className="w-full border rounded-xl p-4 outline-none focus:border-blue-500"
						/>

						<input
							type="tel"
							placeholder="Phone Number"
							value={donorPhone}
							onChange={(e) => setDonorPhone(e.target.value)}
							className="w-full border rounded-xl p-4 outline-none focus:border-blue-500"
						/>
					</div>
				</div>

				{/* Preferences */}
				<div className="mt-8 space-y-3">
					<label className="flex items-center gap-3">
						<input
							type="checkbox"
							checked={showNamePublicly && !anonymous}
							onChange={(e) => {
								setShowNamePublicly(e.target.checked);
								if (e.target.checked) setAnonymous(false);
							}}
						/>

						<span className="text-gray-700">Show my name publicly</span>
					</label>

					<label className="flex items-center gap-3">
						<input
							type="checkbox"
							checked={anonymous}
							onChange={(e) => {
								setAnonymous(e.target.checked);
								if (e.target.checked) setShowNamePublicly(false);
							}}
						/>

						<span className="text-gray-700">Donate anonymously</span>
					</label>
				</div>

				{/* Payment Methods */}
				<div className="mt-10">
					<h2 className="text-lg font-semibold text-[#0F172A]">
						Payment Method
					</h2>

					<div className="grid grid-cols-3 gap-4 mt-4">
						{(
							[
								{ id: "UPI", label: "UPI", icon: <Smartphone size={24} /> },
								{ id: "CARD", label: "Card", icon: <CreditCard size={24} /> },
								{
									id: "NETBANKING",
									label: "Net Banking",
									icon: <Landmark size={24} />,
								},
							] as const
						).map((m) => (
							<button
								key={m.id}
								type="button"
								onClick={() => setPaymentMethod(m.id)}
								className={`border rounded-xl p-4 flex flex-col items-center gap-2 transition ${
									paymentMethod === m.id
										? "border-blue-500 bg-blue-50 text-blue-600"
										: ""
								}`}
							>
								{m.icon}
								<span>{m.label}</span>
							</button>
						))}
					</div>
				</div>

				{error && (
					<p role="alert" className="mt-6 text-sm text-red-600">
						{error}
					</p>
				)}

				{/* Donate Button */}
				<button
					type="submit"
					disabled={submitting || !campaign}
					className="w-full mt-10 bg-blue-600 hover:bg-blue-700 disabled:opacity-60 text-white py-4 rounded-xl font-semibold transition-all duration-300"
				>
					{submitting ? "Processing Payment..." : "Donate Now"}
				</button>

				{/* Trust Message */}
				<div className="mt-6 bg-green-50 border border-green-200 rounded-xl p-4">
					<p className="text-green-700 text-sm">
						✓ Every donation is verified server-side and generates an official
						receipt.
					</p>
				</div>

				{/* Back */}
				<div className="mt-6 text-center">
					<Link href="/browse" className="text-blue-600 hover:underline">
						← Back to Requests
					</Link>
				</div>
			</form>
		</main>
	);
}
