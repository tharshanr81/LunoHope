import type { Metadata } from "next";
import Navbar from "@/components/layout/Navbar";

export const metadata: Metadata = {
	title: "Frequently Asked Questions",
	description: "Common questions about donating and requesting help on LunoHope.",
};

const FAQS = [
	{
		q: "How does LunoHope verify help requests?",
		a: "Every submitted request is reviewed by our verification team. Supporting documents such as medical estimates, fee receipts, or identity proofs are stored privately and checked before a request is published.",
	},
	{
		q: "Can I donate anonymously?",
		a: "Yes. On the donation page you can choose 'Donate anonymously' so your name is hidden from public supporter lists.",
	},
	{
		q: "How do I receive my donation receipt?",
		a: "Once your payment is verified, an official receipt is generated automatically and available in your Donor Dashboard and My Donations page.",
	},
	{
		q: "How does food donation coordination work?",
		a: "When creating a Food category request, requesters can enable surplus food coordination to specify meal quantities, pickup address, and collection windows.",
	},
];

export default function FaqPage() {
	return (
		<main className="min-h-screen bg-[#F8FAFC] text-[#0F172A]">
			<Navbar />
			<div className="pt-32 pb-20 px-4">
				<div className="max-w-4xl mx-auto">
					<h1 className="text-4xl font-bold text-center">
						Frequently Asked Questions
					</h1>
					<p className="mt-3 text-center text-gray-500">
						Everything you need to know about using LunoHope.
					</p>

					<div className="mt-12 space-y-5">
						{FAQS.map((item) => (
							<div
								key={item.q}
								className="bg-white rounded-3xl border shadow-sm p-7"
							>
								<h2 className="text-xl font-semibold">{item.q}</h2>
								<p className="mt-3 text-gray-600 leading-7">{item.a}</p>
							</div>
						))}
					</div>
				</div>
			</div>
		</main>
	);
}
