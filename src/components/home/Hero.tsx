import Link from "next/link";
import heroImage from "@/assets/images/hero_help.jpg";
import Button from "@/components/common/Button";

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-start pt-24 md:pt-32 text-center text-white overflow-hidden px-4">

      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage: `url(${heroImage.src})`,
        }}
      />

      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/50 to-black/30"></div>

      {/* Content */}
      <div className="relative z-10 px-6 max-w-4xl mx-auto space-y-2">

        {/* Heading */}
        <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold leading-[1.1]">
          Help Someone <br /> Change Their Life
        </h1>

        {/* Subtitle */}
        <p className="mt-8 text-base sm:text-lg md:text-xl text-gray-200 max-w-2xl mx-auto">
          Trusted platform for verified medical, food,
          education and emergency support.
        </p>

        {/* Buttons */}
        <div className="mt-10 flex flex-col sm:flex-row justify-center gap-10">

          <Link href="/browse">
            <Button variant="primary">Donate Now</Button>
          </Link>

          <Link href="/request-help">
            <Button variant="secondary">Request Help</Button>
          </Link>

        </div>

        {/* Trust Line */}
        <p className="mt-10 text-xs sm:text-sm text-gray-300 px-2">
         <span className="font-bold text-green-500">✓ </span> Verified Requests • <span className="font-bold text-green-500">✓ </span> Secure Support • <span className="font-bold text-green-500">✓ </span> Trusted Community
        </p>

      </div>
    </section>
  );
}