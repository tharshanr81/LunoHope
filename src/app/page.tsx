import RequestCard from "@/components/browse/RequestCard";
import FinalCTA from "@/components/home/FinalCTA";
import Testimonials from "@/components/home/Testimonials";
import WhyChoose from "@/components/home/WhyChoose";
import HowItWorks from "@/components/home/HowItWorks";
import SuccessStories from "@/components/home/SuccessStories";
import SectionTitle from "@/components/common/SectionTitle";
import Container from "@/components/common/Container";
import Navbar from "@/components/layout/Navbar";
import Hero from "@/components/home/Hero";
import Stats from "@/components/home/Stats";
import { prisma } from "@/lib/prisma";
import { getDaysLeftLabel } from "@/lib/format";

export const dynamic = "force-dynamic";

export default async function Home() {
	let nearDeadlineRequests: Array<{
		id: string;
		title: string;
		location: string | null;
		raisedAmount: number;
		goalAmount: number;
		lastDate: Date | null;
		coverImage: string | null;
		isFoodDonation: boolean;
	}> = [];
	let livesHelped = 0;
	let totalRaised = 0;
	let verifiedRate = 0;

	try {
		const [requests, totalRequestsCount, verifiedRequestsCount, donationAgg, livesCount] =
			await Promise.all([
				prisma.helpRequest.findMany({
					where: { status: "APPROVED", isVerified: true },
					orderBy: [{ lastDate: "asc" }, { createdAt: "desc" }],
					take: 2,
					select: {
						id: true,
						title: true,
						location: true,
						raisedAmount: true,
						goalAmount: true,
						lastDate: true,
						coverImage: true,
						isFoodDonation: true,
					},
				}),
				prisma.helpRequest.count(),
				prisma.helpRequest.count({ where: { isVerified: true } }),
				prisma.donation.aggregate({
					where: { status: "SUCCESS" },
					_sum: { amount: true },
				}),
				prisma.helpRequest.count({
					where: { status: { in: ["APPROVED", "COMPLETED"] }, isVerified: true },
				}),
			]);

		nearDeadlineRequests = requests.map((r) => ({
			...r,
			raisedAmount: Number(r.raisedAmount),
			goalAmount: Number(r.goalAmount),
		}));
		livesHelped = livesCount;
		totalRaised = Number(donationAgg._sum.amount ?? 0);
		verifiedRate =
			totalRequestsCount > 0
				? Math.round((verifiedRequestsCount / totalRequestsCount) * 100)
				: 100;
	} catch {
		// Keep safe zero-state if DB is temporarily unavailable
	}

	return (
		<main className="min-h-screen bg-[#F8FAFC] text-[#0F172A]">
			<Navbar />
			<Hero />

			{/* STATS */}
			<Stats
				livesHelped={livesHelped}
				totalRaised={totalRaised}
				verifiedRate={verifiedRate}
			/>
			{/* Near Deadline Requests */}
			<section className="py-5">
				<Container>
					<SectionTitle title="Near Deadline Requests" />

					<div className="mt-10 space-y-8">
						{nearDeadlineRequests.length > 0 ? (
							nearDeadlineRequests.map((request) => (
								<RequestCard
									key={request.id}
									id={request.id}
									title={request.title}
									location={request.location || "India"}
									raised={request.raisedAmount}
									goal={request.goalAmount}
									daysLeft={getDaysLeftLabel(request.lastDate)}
									image={request.coverImage || "/images/success1.jpg"}
									isFoodDonation={request.isFoodDonation}
								/>
							))
						) : (
							<div className="bg-white rounded-3xl p-10 text-center shadow-sm">
								<p className="text-gray-500">
									Verified help requests will appear here once approved.
								</p>
							</div>
						)}
					</div>
				</Container>
			</section>
			<SuccessStories />
			<HowItWorks />
			<WhyChoose />
			<Testimonials />
			<FinalCTA />
		</main>
	);
}
