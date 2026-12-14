import {
  ShieldCheck,
  BellRing,
  Wallet,
  Users,
  Siren,
  BadgeCheck,
} from "lucide-react";

import Container from "@/components/common/Container";
import SectionTitle from "@/components/common/SectionTitle";
import Card from "@/components/common/Card";

const features = [
  {
    icon: ShieldCheck,
    title: "Verified Requests",
    description:
      "Every request goes through a verification process to build trust and authenticity.",
  },

  {
    icon: BellRing,
    title: "Transparent Updates",
    description:
      "Requestors provide regular updates and donation progress for complete transparency.",
  },

  {
    icon: Wallet,
    title: "Secure Donations",
    description:
      "Safe and protected donation flow designed for donor confidence.",
  },

  {
    icon: Users,
    title: "Community Driven",
    description:
      "A compassionate platform powered by people helping people together.",
  },

  {
    icon: Siren,
    title: "Emergency Priority",
    description:
      "Urgent and critical requests are highlighted for faster community response.",
  },

  {
    icon: BadgeCheck,
    title: "Real Impact",
    description:
      "Support reaches real individuals, families, students, and communities in need.",
  },
];

export default function WhyChoose() {
  return (

    <section className="py-20 bg-white">

      <Container>

        <SectionTitle
          title="Why Choose LunoHope"
          subtitle="A trustworthy platform focused on transparency, urgency, and real community impact."
          center
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 mt-14">

          {features.map((feature, index) => {

            const Icon = feature.icon;

            return (

              <Card
                key={index}
                className="p-8 hover:-translate-y-1 transition-all duration-300"
              >

                <div className="w-14 h-14 rounded-2xl bg-blue-100 flex items-center justify-center">

                  <Icon
                    size={28}
                    className="text-blue-600"
                  />

                </div>

                <h3 className="mt-6 text-xl font-bold">
                  {feature.title}
                </h3>

                <p className="mt-4 text-gray-500 leading-8">
                  {feature.description}
                </p>

              </Card>

            );
          })}

        </div>

      </Container>

    </section>
  );
}