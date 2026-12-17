"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

export default function UpdatePage() {
	const router = useRouter();
	const [requestId, setRequestId] = useState("");
	const [updateType, setUpdateType] = useState("Treatment");
	const [description, setDescription] = useState("");
	const [attachmentUrl, setAttachmentUrl] = useState<string | null>(null);
	const [uploading, setUploading] = useState(false);
	const [submitting, setSubmitting] = useState(false);
	const [error, setError] = useState("");

	useEffect(() => {
		const params = new URLSearchParams(window.location.search);
		const id = params.get("requestId") || "";
		if (id) {
			Promise.resolve().then(() => setRequestId(id));
			return;
		}
		// Fallback: load user's first request
		fetch("/api/requests/mine")
			.then((res) => (res.ok ? res.json() : null))
			.then((data) => {
				if (data?.requests?.[0]?.id) {
					setRequestId(data.requests[0].id);
				}
			})
			.catch(() => {});
	}, []);

	async function handleFileUpload(e: React.ChangeEvent<HTMLInputElement>) {
		const file = e.target.files?.[0];
		if (!file) return;
		setError("");
		setUploading(true);
		try {
			const formData = new FormData();
			formData.append("file", file);
			formData.append("kind", "situation");
			const res = await fetch("/api/uploads", {
				method: "POST",
				body: formData,
			});
			const data = await res.json();
			if (!res.ok) {
				setError(data.error || "Failed to upload file.");
				return;
			}
			setAttachmentUrl(data.fileUrl);
		} catch {
			setError("Failed to upload file.");
		} finally {
			setUploading(false);
		}
	}

	async function handlePublish(e: React.FormEvent) {
		e.preventDefault();
		setError("");
		if (!requestId) {
			setError("No help request selected for this update.");
			return;
		}

		setSubmitting(true);
		try {
			const res = await fetch(`/api/requests/${requestId}/updates`, {
				method: "POST",
				headers: { "Content-Type": "application/json" },
				body: JSON.stringify({
					title: `${updateType} Update`,
					description,
					updateType,
					attachmentUrl,
				}),
			});
			const data = await res.json();
			if (!res.ok) {
				setError(data.error || "Failed to publish update.");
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

	return (
		<main className="min-h-screen text-gray-500 bg-[#F8FAFC] py-10 px-4">
			<form
				onSubmit={handlePublish}
				className="max-w-3xl mx-auto bg-white rounded-3xl p-8 shadow-sm border"
			>
				<h1 className="text-3xl font-bold text-[#0F172A]">Share an Update</h1>

				<p className="mt-2 text-gray-500">
					Let supporters know about the latest progress.
				</p>
				<label className="block my-3 font-medium text-[#0F172A]">
					Update Type
				</label>

				<div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-4">
					{["Treatment", "Admission", "Documents", "Other"].map((type) => (
						<button
							key={type}
							type="button"
							onClick={() => setUpdateType(type)}
							className={`border rounded-xl py-3 transition ${
								updateType === type
									? "border-blue-500 text-blue-600 bg-blue-50"
									: "hover:border-blue-500 hover:text-blue-500"
							}`}
						>
							{type}
						</button>
					))}
				</div>

				<label className="block my-3 font-medium text-[#0F172A]">
					What would you like to tell your supporters?
				</label>

				<textarea
					required
					minLength={5}
					placeholder="Describe the latest progress..."
					rows={6}
					value={description}
					onChange={(e) => setDescription(e.target.value)}
					className="w-full border rounded-2xl p-4"
				/>
				<div className="my-6 bg-blue-50 rounded-xl p-4">
					<p className="font-medium text-blue-700">Example Update</p>

					<p className="mt-2 text-gray-600">
						Patient has been admitted to the hospital and surgery is scheduled
						for next week.
					</p>
				</div>
				<div className="border-2 border-dashed border-gray-300 rounded-2xl p-6 text-center">
					<h3 className="text-lg mt-2 font-bold text-[#0F172A]">
						Add Photo or Document (Optional)
					</h3>
					<p className="text-sm text-gray-500 mb-3">
						Upload hospital photos, bills, receipts, certificates, or supporting
						documents.
					</p>
					<input
						type="file"
						accept="image/jpeg,image/png,image/webp"
						onChange={handleFileUpload}
						className="w-full mt-4 border rounded-2xl p-4"
					/>
					{attachmentUrl && (
						<p className="mt-2 text-sm text-green-700">✓ Attachment uploaded</p>
					)}
				</div>

				{error && (
					<p role="alert" className="mt-4 text-sm text-red-600">
						{error}
					</p>
				)}

				<button
					type="submit"
					disabled={submitting || uploading}
					className="mt-4 w-full bg-blue-600 hover:bg-blue-700 disabled:opacity-60 text-white py-4 rounded-xl font-semibold"
				>
					{submitting ? "Publishing..." : "Publish Update"}
				</button>
			</form>
		</main>
	);
}
