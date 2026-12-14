import Image from "next/image";
import Link from "next/link";

import {
  Heart,
  ArrowRight,
  HeartHandshake,
  Clock3,
  IndianRupee,
  Trash2,
} from "lucide-react";

export default function SavedRequestsPage() {
  return (
    <main className="min-h-screen bg-[#F8FAFC] py-10 px-4">

      <div className="max-w-7xl mx-auto">

        {/* Header */}

        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">

          <div>

            <h1 className="text-4xl font-bold text-[#0F172A]">
              Saved Requests
            </h1>

            <p className="mt-2 text-gray-500">
              Requests you've saved to support later.
            </p>

          </div>

          <div className="bg-red-50 text-red-600 rounded-2xl px-5 py-3 flex items-center gap-2">

            <Heart
              size={20}
              fill="currentColor"
            />

            <span className="font-semibold">
              2 Saved Requests
            </span>

          </div>

        </div>

        {/* Cards */}

        <div className="grid lg:grid-cols-2 gap-8 mt-10">

          {/* Card 1 */}

          <div className="bg-white rounded-3xl border shadow-sm overflow-hidden hover:-translate-y-1 hover:shadow-xl transition-all duration-300">

            <div className="relative h-60">

              <Image
                src="/patient.jpg"
                alt="Emergency Heart Surgery"
                fill
                className="object-cover"
              />

              <span className="absolute top-5 left-5 bg-red-600 text-white px-4 py-2 rounded-full text-sm font-medium">

                Medical

              </span>

              <button className="absolute top-5 right-5 w-11 h-11 rounded-full bg-white flex items-center justify-center shadow">

                <Heart
                  size={20}
                  className="text-red-500"
                  fill="currentColor"
                />

              </button>

            </div>

            <div className="p-6">

              <h2 className="text-2xl font-bold text-[#0F172A]">
                Emergency Heart Surgery
              </h2>

              <p className="mt-3 text-gray-500 leading-7">
                Help Arun undergo life-saving heart surgery.
              </p>

              <div className="mt-6">

                <div className="flex justify-between mb-2">

                  <span className="font-semibold text-[#0F172A]">
                    ₹45,000 Raised
                  </span>

                  <span className="text-gray-500">
                    Goal ₹1,00,000
                  </span>

                </div>

                <div className="h-3 bg-gray-200 rounded-full overflow-hidden">

                  <div className="h-full w-[45%] bg-green-500 rounded-full"></div>

                </div>

              </div>

              <div className="grid grid-cols-2 gap-4 mt-6">

                <div className="flex items-center gap-2 text-gray-600">

                  <HeartHandshake
                    size={18}
                    className="text-blue-600"
                  />

                  28 Supporters

                </div>

                <div className="flex items-center gap-2 text-gray-600">

                  <Clock3
                    size={18}
                    className="text-orange-500"
                  />

                  2 Days Left

                </div>

              </div>

              <div className="flex gap-4 mt-8">

                <Link
                  href="/donate"
                  className="flex-1"
                >

                  <button className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-xl font-semibold transition">

                    Donate Now

                  </button>

                </Link>

                <button className="w-14 h-14 rounded-xl border hover:bg-red-100 hover:border-red-300 transition">

                  <Trash2
                    size={22}
                    className="mx-auto text-red-500"
                  />

                </button>

              </div>

            </div>

          </div>

          {/* Card 2 */}

          <div className="bg-white rounded-3xl border shadow-sm overflow-hidden hover:-translate-y-1 hover:shadow-xl transition-all duration-300">

            <div className="relative h-60">

              <Image
                src="/education.jpg"
                alt="Education Support"
                fill
                className="object-cover"
              />

              <span className="absolute top-5 left-5 bg-blue-600 text-white px-4 py-2 rounded-full text-sm font-medium">

                Education

              </span>

              <button className="absolute top-5 right-5 w-11 h-11 rounded-full bg-white flex items-center justify-center shadow">

                <Heart
                  size={20}
                  className="text-red-500"
                  fill="currentColor"
                />

              </button>

            </div>

            <div className="p-6">

              <h2 className="text-2xl font-bold text-[#0F172A]">
                College Fee Support
              </h2>

              <p className="mt-3 text-gray-500 leading-7">
                Help Meena continue her engineering education.
              </p>

              <div className="mt-6">

                <div className="flex justify-between mb-2">

                  <span className="font-semibold text-[#0F172A]">
                    ₹72,000 Raised
                  </span>

                  <span className="text-gray-500">
                    Goal ₹1,20,000
                  </span>

                </div>

                <div className="h-3 bg-gray-200 rounded-full overflow-hidden">

                  <div className="h-full w-[60%] bg-green-500 rounded-full"></div>

                </div>

              </div>

              <div className="grid grid-cols-2 gap-4 mt-6">

                <div className="flex items-center gap-2 text-gray-600">

                  <IndianRupee
                    size={18}
                    className="text-green-600"
                  />

                  40 Donors

                </div>

                <div className="flex items-center gap-2 text-gray-600">

                  <Clock3
                    size={18}
                    className="text-orange-500"
                  />

                  5 Days Left

                </div>

              </div>

              <div className="flex gap-4 mt-8">

                <Link
                  href="/donate"
                  className="flex-1"
                >

                  <button className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-xl font-semibold transition">

                    Donate Now

                  </button>

                </Link>

                <button className="w-14 h-14 rounded-xl border hover:bg-red-100 hover:border-red-300 transition">

                  <Trash2
                    size={22}
                    className="mx-auto text-red-500"
                  />

                </button>

              </div>

            </div>

          </div>

        </div>

      </div>

    </main>
  );
}