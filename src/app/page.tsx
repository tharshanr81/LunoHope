import RequestCard from "@/components/browse/RequestCard";
import FinalCTA from "@/components/home/FinalCTA";
import Testimonials from "@/components/home/Testimonials";
import WhyChoose from "@/components/home/WhyChoose";
import HowItWorks from "@/components/home/HowItWorks";
import SuccessStories from "@/components/home/SuccessStories";
import { requests } from "@/data/requests";
import SectionTitle from "@/components/common/SectionTitle";
import Container from "@/components/common/Container";
import Navbar from "@/components/layout/Navbar";
import Hero from "@/components/home/Hero";
import Stats from "@/components/home/Stats";
export default function Home() {
	return (
		<main className="min-h-screen bg-[#F8FAFC] text-[#0F172A]">
			<Navbar />
			<Hero />

			{/* STATS */}
			<Stats />
			{/* Near Deadline Requests */}
			<section className="py-5">
				<Container>
					<SectionTitle title="Near Deadline Requests" />

					<div className="mt-10 space-y-8">
						{requests.slice(0, 2).map((request) => (
							<RequestCard
								key={request.id}
								id={request.id}
								title={request.title}
								location={request.location}
								raised={request.raised}
								goal={request.goal}
								daysLeft={request.daysLeft}
								image={request.image}
							/>
						))}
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
