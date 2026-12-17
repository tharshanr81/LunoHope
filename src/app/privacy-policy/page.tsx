import type { Metadata } from "next";
import Navbar from "@/components/layout/Navbar";

export const metadata: Metadata = {
	title: "Privacy Policy",
	description: "LunoHope Privacy Policy draft.",
};

export default function PrivacyPolicyPage() {
	return (
		<main className="min-h-screen bg-[#F8FAFC] text-[#0F172A]">
			<Navbar />
			<div className="pt-32 pb-20 px-4">
				<div className="max-w-4xl mx-auto bg-white rounded-3xl border shadow-sm p-8 md:p-12 space-y-6">
					<div className="bg-orange-50 border border-orange-200 text-orange-800 rounded-2xl p-4 text-sm">
						<strong>Draft Notice:</strong> This policy template requires owner
						and legal counsel review before public launch.
					</div>

					<h1 className="text-3xl md:text-4xl font-bold">Privacy Policy</h1>
					<p className="text-gray-600 leading-7">
						LunoHope respects your privacy. We collect only the information
						needed to authenticate your account, verify help requests, process
						donations securely, and provide donation receipts.
					</p>

					<section className="space-y-2">
						<h2 className="text-xl font-bold">1. Information We Collect</h2>
						<p className="text-gray-600 leading-7">
							Account details (name, email, phone, location), verification
							documents uploaded by requesters (stored privately with restricted
							access), and donation transaction metadata.
						</p>
					</section>

					<section className="space-y-2">
						<h2 className="text-xl font-bold">2. Document Confidentiality</h2>
						<p className="text-gray-600 leading-7">
							Identity proofs, medical records, and sensitive supporting
							documents are stored in private storage and accessed only by
							authorized verification reviewers via short-lived signed URLs.
						</p>
					</section>

					<section className="space-y-2">
						<h2 className="text-xl font-bold">3. Contact</h2>
						<p className="text-gray-600 leading-7">
							For privacy requests or data inquiries, please reach out via our{" "}
							<a href="/contact" className="text-blue-600 hover:underline">
								Contact Page
							</a>
							.
						</p>
					</section>
				</div>
			</div>
		</main>
	);
}
