import {
  FileText,
  ShieldCheck,
  HeartHandshake,
} from "lucide-react";

import Container from "@/components/common/Container";
import SectionTitle from "@/components/common/SectionTitle";
import Card from "@/components/common/Card";

const steps = [
  {
    icon: FileText,
    title: "Submit Request",
    description:
      "People can submit medical, food, education, or emergency support requests.",
  },

  {
    icon: ShieldCheck,
    title: "Verification Process",
    description:
      "Each request is reviewed and verified to build trust and transparency.",
  },

  {
    icon: HeartHandshake,
    title: "Community Support",
    description:
      "Verified requests receive donations and support from compassionate donors.",
  },
];

export default function HowItWorks() {
  return (

    <section className="py-20 bg-[#F8FAFC]">

      <Container>

        <SectionTitle
          title="How LunoHope Works"
          subtitle="A transparent and community-driven process designed to connect help with real needs."
          center
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-14">

          {steps.map((step, index) => {

            const Icon = step.icon;

            return (

              <Card
                key={index}
                className="p-8 text-center"
              >

                <div className="w-16 h-16 rounded-2xl bg-blue-100 flex items-center justify-center mx-auto">

                  <Icon
                    size={32}
                    className="text-blue-600"
                  />

                </div>

                <h3 className="mt-6 text-2xl font-bold">
                  {step.title}
                </h3>

                <p className="mt-4 text-gray-500 leading-8">
                  {step.description}
                </p>

              </Card>

            );
          })}

        </div>

      </Container>

    </section>
  );
}