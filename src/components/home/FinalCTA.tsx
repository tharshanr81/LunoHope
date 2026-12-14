import Link from "next/link";

import Container from "@/components/common/Container";
import Button from "@/components/common/Button";

export default function FinalCTA() {

  return (

    <section className="mt-24 py-24 bg-gradient-to-br from-[#2563EB] to-[#1E3A8A] relative overflow-hidden">

      {/* Background Glow */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(255,255,255,0.12),transparent_40%)]"></div>

      <Container>

        <div className="relative z-10 max-w-4xl mx-auto text-center">

          <h2 className="text-4xl md:text-5xl font-bold leading-tight text-white">

            Be the Light of Hope in Someone’s
            Difficult Time

          </h2>

          <p className="mt-8 text-lg md:text-xl text-blue-100 leading-8">

            Join a compassionate community helping people through medical emergencies,
            education support, food relief, and urgent needs.

          </p>

          <div className="mt-12 flex flex-col sm:flex-row justify-center gap-5">

            <Link href="/browse">

              <Button>
                Support a Request
              </Button>

            </Link>

            <Link href="/request-help">

              <Button
                variant="secondary"
                className="bg-white text-[#0F172A] hover:bg-gray-100"
              >
                Request Help
              </Button>

            </Link>

          </div>

        </div>

      </Container>

    </section>

  );
}