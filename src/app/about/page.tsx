import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/layout/Navbar";
import Container from "@/components/common/Container";
import { ShieldCheck, HeartHandshake, Eye } from "lucide-react";

export const metadata: Metadata = {
	title: "About Us",
	description:
		"Learn how LunoHope connects verified medical, education, food, and emergency needs with compassionate supporters.",
};

export default function AboutPage() {
	return (
		<main className="min-h-screen bg-[#F8FAFC] text-[#0F172A]">
			<Navbar />
			<section className="pt-32 pb-20 px-4">
				<Container>
					<div className="max-w-4xl mx-auto text-center">
						<h1 className="text-4xl md:text-5xl font-bold">
							About LunoHope
						</h1>
						<p className="mt-6 text-lg text-gray-600 leading-8">
							LunoHope is a transparent community crowdfunding platform built to
							connect verified individuals and families facing medical,
							educational, food, and emergency hardships with compassionate
							donors.
						</p>
					</div>

					<div className="grid md:grid-cols-3 gap-8 mt-16 max-w-6xl mx-auto">
						<div className="bg-white rounded-3xl border p-8 shadow-sm">
							<div className="w-14 h-14 rounded-2xl bg-blue-50 flex items-center justify-center">
								<ShieldCheck size={28} className="text-blue-600" />
							</div>
							<h2 className="mt-6 text-xl font-bold">Verified Requests</h2>
							<p className="mt-3 text-gray-600 leading-7">
								Every request is reviewed by our verification team with
								supporting documentation before it appears publicly.
							</p>
						</div>

						<div className="bg-white rounded-3xl border p-8 shadow-sm">
							<div className="w-14 h-14 rounded-2xl bg-green-50 flex items-center justify-center">
								<Eye size={28} className="text-green-600" />
							</div>
							<h2 className="mt-6 text-xl font-bold">Full Transparency</h2>
							<p className="mt-3 text-gray-600 leading-7">
								Donors receive official receipts, live campaign progress, and
								progress updates directly from requesters.
							</p>
						</div>

						<div className="bg-white rounded-3xl border p-8 shadow-sm">
							<div className="w-14 h-14 rounded-2xl bg-purple-50 flex items-center justify-center">
								<HeartHandshake size={28} className="text-purple-600" />
							</div>
							<h2 className="mt-6 text-xl font-bold">Community Impact</h2>
							<p className="mt-3 text-gray-600 leading-7">
								Whether through financial contributions or surplus food
								coordination, every act of support creates lasting hope.
							</p>
						</div>
					</div>

					<div className="mt-16 text-center flex flex-wrap justify-center gap-4">
						<Link
							href="/browse"
							className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-2xl font-semibold transition"
						>
							Browse Requests
						</Link>
						<Link
							href="/faq"
							className="bg-white border hover:bg-gray-50 px-8 py-3 rounded-2xl font-semibold transition"
						>
							Read FAQs
						</Link>
					</div>
				</Container>
			</section>
		</main>
	);
}
