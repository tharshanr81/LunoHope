import Link from "next/link";
import { CircleCheckBig, Share2, Heart } from "lucide-react";
export default function DonationSuccessPage() {
    return (
        <main className="min-h-screen bg-[#F8FAFC] flex items-center justify-center px-4">

            <div className="max-w-2xl w-full bg-white rounded-3xl shadow-lg p-10 text-center">

                <div className="flex justify-center">

                    <div className="bg-green-100 p-5 rounded-full">
                        <CircleCheckBig
                            size={60}
                            className="text-green-600"
                        />
                    </div>

                </div>

                <h1 className="mt-6 text-4xl font-bold text-[#0F172A]">
                    Thank You!
                </h1>

                <p className="mt-4 text-lg text-gray-600">
                    Your donation has been successfully received.
                </p>

                <div className="mt-8 bg-blue-50 rounded-2xl p-6">

                    <h2 className="font-semibold text-[#0F172A]">
                        Emergency Heart Surgery
                    </h2>

                    <p className="mt-2 text-gray-500">
                        Your support brings hope to a family in need.
                    </p>

                </div>

                <div className="grid md:grid-cols-2 gap-4 mt-8">

                    <button className="flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white py-4 rounded-xl font-semibold">

                        <Share2 size={20} />

                        Share Request

                    </button>

                    <button className="flex items-center text-gray-500 justify-center gap-2 border hover:bg-gray-50 py-4 rounded-xl font-semibold">

                        <Heart size={20} />

                        Donate Again

                    </button>

                </div>

                <Link
                    href="/"
                    className="inline-block mt-8 text-blue-600 hover:underline"
                >
                    Back to Home
                </Link>

            </div>

        </main>
    );
}