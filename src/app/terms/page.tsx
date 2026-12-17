import type { Metadata } from "next";
import Navbar from "@/components/layout/Navbar";

export const metadata: Metadata = {
	title: "Terms & Conditions",
	description: "LunoHope Terms and Conditions draft.",
};

export default function TermsPage() {
	return (
		<main className="min-h-screen bg-[#F8FAFC] text-[#0F172A]">
			<Navbar />
			<div className="pt-32 pb-20 px-4">
				<div className="max-w-4xl mx-auto bg-white rounded-3xl border shadow-sm p-8 md:p-12 space-y-6">
					<div className="bg-orange-50 border border-orange-200 text-orange-800 rounded-2xl p-4 text-sm">
						<strong>Draft Notice:</strong> These terms are a working draft and
						require owner and legal review prior to public launch.
					</div>

					<h1 className="text-3xl md:text-4xl font-bold">
						Terms &amp; Conditions
					</h1>
					<p className="text-gray-600 leading-7">
						By accessing or using LunoHope, you agree to provide accurate
						information, refrain from fraudulent campaigns, and abide by
						applicable Indian laws.
					</p>

					<section className="space-y-2">
						<h2 className="text-xl font-bold">1. Help Requests</h2>
						<p className="text-gray-600 leading-7">
							All help requests are subject to manual verification. Submitting
							falsified documents or misleading claims will result in immediate
							rejection and account suspension.
						</p>
					</section>

					<section className="space-y-2">
						<h2 className="text-xl font-bold">2. Donations</h2>
						<p className="text-gray-600 leading-7">
							Donations are processed through verified payment gateways and
							recorded only upon server-side confirmation.
						</p>
					</section>
				</div>
			</div>
		</main>
	);
}
