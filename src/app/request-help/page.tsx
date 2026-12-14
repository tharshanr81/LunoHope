"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import {
	HeartPulse,
	GraduationCap,
	Utensils,
	TriangleAlert,
} from "lucide-react";

type CategoryOption = "MEDICAL" | "EDUCATION" | "FOOD" | "EMERGENCY";

export default function RequestHelpPage() {
	const router = useRouter();
	const [category, setCategory] = useState<CategoryOption>("MEDICAL");
	const [title, setTitle] = useState("");
	const [goalAmount, setGoalAmount] = useState("");
	const [location, setLocation] = useState("");
	const [lastDate, setLastDate] = useState("");
	const [description, setDescription] = useState("");
	const [beneficiaryName, setBeneficiaryName] = useState("");
	const [beneficiaryAge, setBeneficiaryAge] = useState("");
	const [isFoodDonation, setIsFoodDonation] = useState(false);
	const [foodQuantity, setFoodQuantity] = useState("");
	const [pickupAddress, setPickupAddress] = useState("");
	const [pickupWindow, setPickupWindow] = useState("");

	const [coverImageUrl, setCoverImageUrl] = useState<string | null>(null);
	const [coverPreview, setCoverPreview] = useState<string | null>(null);
	const [uploadedDocs, setUploadedDocs] = useState<
		Array<{
			title: string;
			fileUrl: string;
			storagePath?: string;
			mimeType?: string;
			fileSize?: number;
		}>
	>([]);
	const [confirmed, setConfirmed] = useState(false);
	const [uploading, setUploading] = useState(false);
	const [submitting, setSubmitting] = useState(false);
	const [error, setError] = useState("");

	async function handleCoverUpload(e: React.ChangeEvent<HTMLInputElement>) {
		const file = e.target.files?.[0];
		if (!file) return;
		setError("");
		setCoverPreview(URL.createObjectURL(file));
		setUploading(true);
		try {
			const formData = new FormData();
			formData.append("file", file);
			formData.append("kind", "cover");
			const res = await fetch("/api/uploads", {
				method: "POST",
				body: formData,
			});
			const data = await res.json();
			if (!res.ok) {
				setError(data.error || "Failed to upload cover photo.");
				return;
			}
			setCoverImageUrl(data.fileUrl);
		} catch {
			setError("Failed to upload cover photo.");
		} finally {
			setUploading(false);
		}
	}

	async function handleDocsUpload(e: React.ChangeEvent<HTMLInputElement>) {
		const files = e.target.files;
		if (!files || files.length === 0) return;
		setError("");
		setUploading(true);
		try {
			const results: typeof uploadedDocs = [];
			for (const file of Array.from(files)) {
				const formData = new FormData();
				formData.append("file", file);
				formData.append("kind", "document");
				const res = await fetch("/api/uploads", {
					method: "POST",
					body: formData,
				});
				const data = await res.json();
				if (!res.ok) {
					setError(data.error || `Failed to upload ${file.name}.`);
					return;
				}
				results.push({
					title: file.name,
					fileUrl: data.fileUrl,
					storagePath: data.storagePath,
					mimeType: data.mimeType,
					fileSize: data.fileSize,
				});
			}
			setUploadedDocs((prev) => [...prev, ...results]);
		} catch {
			setError("Failed to upload proof documents.");
		} finally {
			setUploading(false);
		}
	}

	async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
		e.preventDefault();
		setError("");

		if (!confirmed) {
			setError("Please confirm that the information provided is true.");
			return;
		}

		setSubmitting(true);
		try {
			const res = await fetch("/api/requests", {
				method: "POST",
				headers: { "Content-Type": "application/json" },
				body: JSON.stringify({
					title,
					description,
					category,
					goalAmount: Number(goalAmount || 100),
					location,
					lastDate: lastDate || null,
					beneficiaryName: beneficiaryName || null,
					beneficiaryAge: beneficiaryAge ? Number(beneficiaryAge) : null,
					coverImage: coverImageUrl,
					isFoodDonation: category === "FOOD" ? isFoodDonation : false,
					foodQuantity:
						category === "FOOD" && isFoodDonation ? foodQuantity : null,
					pickupAddress:
						category === "FOOD" && isFoodDonation ? pickupAddress : null,
					pickupWindow:
						category === "FOOD" && isFoodDonation ? pickupWindow : null,
					documents: uploadedDocs,
				}),
			});

			if (res.status === 401) {
				router.push("/login?next=/request-help");
				return;
			}

			const data = await res.json();
			if (!res.ok) {
				setError(data.error || "Please check your form details and try again.");
				return;
			}

			router.push("/dashboard");
			router.refresh();
		} catch {
			setError("Something went wrong. Please try again.");
		} finally {
			setSubmitting(false);
		}
	}

	const categories: Array<{
		id: CategoryOption;
		label: string;
		icon: React.ReactNode;
	}> = [
		{ id: "MEDICAL", label: "Medical", icon: <HeartPulse size={24} /> },
		{ id: "EDUCATION", label: "Education", icon: <GraduationCap size={24} /> },
		{ id: "FOOD", label: "Food", icon: <Utensils size={24} /> },
		{ id: "EMERGENCY", label: "Emergency", icon: <TriangleAlert size={24} /> },
	];

	return (
		<main className="min-h-screen bg-[#F8FAFC] py-12 px-4">
			<div className="max-w-3xl mx-auto bg-white rounded-3xl shadow-lg p-8">
				<h1 className="text-3xl font-bold text-[#0F172A]">Request Help</h1>

				<p className="text-gray-500 mt-2">
					Fill out the details below and our community can support you.
				</p>

				<form onSubmit={handleSubmit} className="mt-8 text-gray-600">
					<label className="block text-sm text-gray-600 font-medium mb-3">
						Help Category
					</label>

					<div className="grid grid-cols-2 md:grid-cols-4 gap-3">
						{categories.map((cat) => (
							<button
								key={cat.id}
								type="button"
								onClick={() => setCategory(cat.id)}
								className={`border rounded-2xl p-5 flex items-center justify-center gap-3 transition-all duration-300 ${
									category === cat.id
										? "border-blue-500 bg-blue-50 text-blue-600"
										: "text-gray-500 hover:border-blue-500 hover:bg-blue-50 hover:text-blue-600"
								}`}
							>
								{cat.icon}
								<span className="font-medium">{cat.label}</span>
							</button>
						))}
					</div>

					{category === "FOOD" && (
						<div className="mt-6 bg-blue-50 border border-blue-100 rounded-2xl p-5 space-y-4">
							<label className="flex items-center gap-3 text-sm font-medium text-[#0F172A]">
								<input
									type="checkbox"
									checked={isFoodDonation}
									onChange={(e) => setIsFoodDonation(e.target.checked)}
								/>
								This is a surplus food donation / meal collection coordination request
							</label>
							{isFoodDonation && (
								<div className="grid md:grid-cols-3 gap-4">
									<input
										type="text"
										placeholder="Quantity (e.g. 100 meals)"
										value={foodQuantity}
										onChange={(e) => setFoodQuantity(e.target.value)}
										className="w-full border border-gray-300 bg-white rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
									/>
									<input
										type="text"
										placeholder="Collection / Drop-off Address"
										value={pickupAddress}
										onChange={(e) => setPickupAddress(e.target.value)}
										className="w-full border border-gray-300 bg-white rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
									/>
									<input
										type="text"
										placeholder="Pickup Window (e.g. 5 PM - 8 PM)"
										value={pickupWindow}
										onChange={(e) => setPickupWindow(e.target.value)}
										className="w-full border border-gray-300 bg-white rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
									/>
								</div>
							)}
						</div>
					)}

					<div className="mt-8">
						<label className="block text-sm font-medium mb-2">
							Request Title
						</label>

						<input
							type="text"
							required
							minLength={5}
							placeholder="e.g. Heart Surgery for 2 Year Old Child"
							value={title}
							onChange={(e) => setTitle(e.target.value)}
							className="w-full border border-gray-300 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
						/>
					</div>

					<div className="grid md:grid-cols-2 gap-6 mt-6">
						<div>
							<label className="block text-sm font-medium mb-2">
								Amount Needed (₹)
							</label>

							<input
								type="number"
								required
								min={100}
								placeholder="100000"
								value={goalAmount}
								onChange={(e) => setGoalAmount(e.target.value)}
								className="w-full border border-gray-300 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
							/>
						</div>

						<div>
							<label className="block text-sm font-medium mb-2">Location</label>

							<input
								type="text"
								required
								placeholder="Chennai"
								value={location}
								onChange={(e) => setLocation(e.target.value)}
								className="w-full border border-gray-300 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
							/>
						</div>
						<div className="mt-6">
							<label className="block text-sm font-medium mb-2">
								Need Before Date
							</label>

							<input
								type="date"
								value={lastDate}
								onChange={(e) => setLastDate(e.target.value)}
								className="w-full border border-gray-300 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
							/>
						</div>
						<div className="mt-6">
							<label className="block text-sm font-medium mb-2">
								Tell Your Story
							</label>

							<textarea
								rows={6}
								required
								minLength={20}
								placeholder="Explain your situation, why you need help, how the funds will be used, and any important details..."
								value={description}
								onChange={(e) => setDescription(e.target.value)}
								className="w-full border border-gray-300 rounded-xl px-4 py-3 outline-none resize-none focus:ring-2 focus:ring-blue-500"
							/>
						</div>
						<div className="mt-6">
							<label className="block text-sm font-medium mb-2">
								Name of the Person Needing Help
							</label>

							<input
								type="text"
								placeholder="Full Name"
								value={beneficiaryName}
								onChange={(e) => setBeneficiaryName(e.target.value)}
								className="w-full border border-gray-300 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
							/>
						</div>

						<div className="mt-6">
							<label className="block text-sm font-medium mb-2">
								Age of the Person Needing Help
							</label>

							<input
								type="number"
								min={0}
								max={120}
								placeholder="Age"
								value={beneficiaryAge}
								onChange={(e) => setBeneficiaryAge(e.target.value)}
								className="w-full border border-gray-300 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
							/>
						</div>
						<div className="mt-6">
							<label className="block text-sm font-medium mb-2">
								Situation Photo <span className="text-red-500">*</span>
							</label>

							<input
								type="file"
								accept="image/jpeg,image/png,image/webp"
								onChange={handleCoverUpload}
								className="w-full border border-dashed border-gray-300 rounded-xl p-4"
							/>

							<p className="text-sm text-gray-500 mt-2">
								Upload a clear photo showing the person or situation that needs
								support.
							</p>
						</div>
						<div className="mt-4 border rounded-xl h-56 flex items-center justify-center text-gray-400 overflow-hidden">
							{coverPreview ? (
								<img
									src={coverPreview}
									alt="Preview"
									className="w-full h-full object-cover"
								/>
							) : (
								"Photo Preview"
							)}
						</div>
						<div className="mt-6 md:col-span-2">
							<label className="block text-sm font-medium mb-2">
								Proof Documents (Stored Privately)
							</label>

							<input
								type="file"
								multiple
								accept="application/pdf,image/jpeg,image/png,image/webp"
								onChange={handleDocsUpload}
								className="w-full border border-dashed border-gray-300 rounded-xl p-4"
							/>

							<p className="text-sm text-gray-500 mt-2">
								Upload documents that help verify your request. Examples:
								medical bills, fee receipts, identity proof, NGO certificates.
							</p>

							{uploadedDocs.length > 0 && (
								<ul className="mt-3 space-y-1 text-sm text-green-700">
									{uploadedDocs.map((doc, i) => (
										<li key={i}>✓ {doc.title}</li>
									))}
								</ul>
							)}
						</div>
					</div>
					<div className="mt-8 p-6 border rounded-2xl bg-blue-50">
						<h3 className="font-semibold text-lg text-[#0F172A]">
							Review Your Request
						</h3>

						<p className="mt-2 text-gray-600">
							Please check your details before submitting.
						</p>

						<div className="mt-4 space-y-2 text-sm">
							<div>
								<span className="font-medium">Category:</span> {category}
							</div>

							<div>
								<span className="font-medium">Amount Needed:</span> ₹
								{Number(goalAmount || 0).toLocaleString("en-IN")}
							</div>

							<div>
								<span className="font-medium">Location:</span>{" "}
								{location || "Not specified"}
							</div>

							<div>
								<span className="font-medium">Need Before:</span>{" "}
								{lastDate || "Flexible"}
							</div>
						</div>
					</div>
					<div className="mt-8 flex items-start gap-3">
						<input
							type="checkbox"
							checked={confirmed}
							onChange={(e) => setConfirmed(e.target.checked)}
							className="mt-1"
						/>

						<p className="text-sm text-gray-600">
							I confirm that the information provided is true and I understand
							that false requests may be removed.
						</p>
					</div>

					{error && (
						<p role="alert" className="mt-4 text-sm text-red-600">
							{error}
						</p>
					)}

					<button
						type="submit"
						disabled={submitting || uploading}
						className="w-full mt-8 bg-blue-600 hover:bg-blue-700 disabled:opacity-60 text-white py-4 rounded-xl font-semibold transition-all duration-300"
					>
						{uploading
							? "Uploading files..."
							: submitting
								? "Submitting Request..."
								: "Submit Request"}
					</button>
				</form>
			</div>
		</main>
	);
}
