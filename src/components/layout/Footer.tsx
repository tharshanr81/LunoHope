import Link from "next/link";
import { FaInstagram, FaLinkedin, FaXTwitter, FaPhone, FaEnvelope } from "react-icons/fa6";
import Container from "@/components/common/Container";

export default function Footer() {

  return (

    <footer className="bg-[#0F172A] text-white pt-20 pb-10">

      <Container>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">

          {/* Brand */}
          <div>

            <h2 className="text-3xl font-bold">
              LunoHope
            </h2>

            <p className="mt-5 text-gray-400 leading-8">

              A Light of Hope During Difficult Times.
              Connecting compassionate people with real needs through transparency and community support.

            </p>

          </div>

          {/* Quick Links */}
          <div>

            <h3 className="text-xl font-semibold">
              Quick Links
            </h3>

            <div className="mt-5 flex flex-col gap-4 text-gray-400">

              <Link href="/">
                Home
              </Link>

              <Link href="/browse">
                Browse Requests
              </Link>

              <Link href="/about">
                About
              </Link>

            </div>

          </div>

          {/* Support */}
          <div>

            <h3 className="text-xl font-semibold">
              Support
            </h3>

            <div className="mt-5 flex flex-col gap-4 text-gray-400">

              <Link href="/contact">
                Contact
              </Link>

              <Link href="/privacy-policy">
                Privacy Policy
              </Link>

              <Link href="/terms">
                Terms & Conditions
              </Link>

            </div>

          </div>

          {/* Contact */}
          <div>

            <h3 className="text-xl font-semibold">
              Community
            </h3>

            <div className="mt-5 flex items-center gap-4">

              <a
                href="#"
                className="w-11 h-11 rounded-full bg-white/10 flex items-center justify-center hover:bg-blue-600 transition"
              >

                <FaInstagram size={20} />

              </a>

              <a
                href="#"
                className="w-11 h-11 rounded-full bg-white/10 flex items-center justify-center hover:bg-blue-600 transition"
              >

                <FaLinkedin size={20} />

              </a>

              <a
                href="#"
                className="w-11 h-11 rounded-full bg-white/10 flex items-center justify-center hover:bg-blue-600 transition"
              >

                <FaXTwitter size={20} />

              </a>

            </div>

            <div className="mt-8 space-y-4 text-gray-400">

              <div className="flex items-center gap-3">

                <FaEnvelope size={18} />

                <span>
                  support@lunohope.com
                </span>

              </div>

              <div className="flex items-center gap-3">

                <FaPhone size={18} />

                <span>
                  +91 98765 43210
                </span>

              </div>

            </div>

          </div>

        </div>

        {/* Bottom */}
        <div className="border-t border-white/10 mt-16 pt-8 text-center text-gray-500">

          © 2026 LunoHope. All rights reserved.

        </div>

      </Container>

    </footer>
  );
}