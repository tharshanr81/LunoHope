import Link from "next/link";
import {
    Smartphone,
    CreditCard,
    Landmark,
} from "lucide-react";

export default function DonatePage() {
    return (
        <main className="min-h-screen bg-[#F8FAFC] py-16 px-4 text-gray-600">
            <div className="max-w-3xl mx-auto bg-white rounded-3xl shadow-lg p-8 md:p-10">

                {/* Header */}
                <div>
                    <h1 className="text-3xl md:text-4xl font-bold text-[#0F172A]">
                        Donate to Emergency Heart Surgery
                    </h1>

                    <p className="mt-3 text-gray-500">
                        Your contribution can help save a life.
                    </p>
                </div>

                {/* Progress */}
                <div className="mt-10">
                    <div className="flex justify-between mb-3">
                        <span className="font-semibold text-[#0F172A]">
                            ₹45,000 Raised
                        </span>

                        <span className="text-gray-500">
                            Goal ₹1,00,000
                        </span>
                    </div>

                    <div className="h-4 bg-gray-200 rounded-full overflow-hidden">
                        <div className="h-full w-[45%] bg-green-500 rounded-full"></div>
                    </div>
                </div>

                {/* Amount Selection */}
                <div className="mt-10">
                    <h2 className="text-lg font-semibold text-[#0F172A]">
                        Choose Amount
                    </h2>

                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-4">
                        <button className="border rounded-xl py-4 font-medium hover:border-blue-500 hover:bg-blue-50 transition-all">
                            ₹100
                        </button>

                        <button className="border rounded-xl py-4 font-medium hover:border-blue-500 hover:bg-blue-50 transition-all">
                            ₹500
                        </button>

                        <button className="border rounded-xl py-4 font-medium hover:border-blue-500 hover:bg-blue-50 transition-all">
                            ₹1000
                        </button>

                        <button className="border rounded-xl py-4 font-medium hover:border-blue-500 hover:bg-blue-50 transition-all">
                            ₹5000
                        </button>
                    </div>

                    <input
                        type="number"
                        placeholder="Enter custom amount"
                        className="w-full mt-4 border rounded-xl p-4 outline-none focus:border-blue-500"
                    />
                </div>

                {/* Donor Information */}
                <div className="mt-10">
                    <h2 className="text-lg font-semibold text-[#0F172A]">
                        Donor Information
                    </h2>

                    <div className="space-y-4 mt-4">
                        <input
                            type="text"
                            placeholder="Full Name"
                            className="w-full border rounded-xl p-4 outline-none focus:border-blue-500"
                        />

                        <input
                            type="email"
                            placeholder="Email Address"
                            className="w-full border rounded-xl p-4 outline-none focus:border-blue-500"
                        />

                        <input
                            type="tel"
                            placeholder="Phone Number"
                            className="w-full border rounded-xl p-4 outline-none focus:border-blue-500"
                        />
                    </div>
                </div>

                {/* Preferences */}
                <div className="mt-8 space-y-3">
                    <label className="flex items-center gap-3">
                        <input type="checkbox" />

                        <span className="text-gray-700">
                            Show my name publicly
                        </span>
                    </label>

                    <label className="flex items-center gap-3">
                        <input type="checkbox" />

                        <span className="text-gray-700">
                            Donate anonymously
                        </span>
                    </label>
                </div>

                {/* Payment Methods */}
                <div className="mt-10">
                    <h2 className="text-lg font-semibold text-[#0F172A]">
                        Payment Method
                    </h2>

                    <div className="grid grid-cols-3 gap-4 mt-4">
                        <button className="border rounded-xl p-4 flex flex-col items-center gap-2">
                            <Smartphone size={24} />
                            <span>UPI</span>
                        </button>

                        <button className="border rounded-xl p-4 flex flex-col items-center gap-2">
                            <CreditCard size={24} />
                            <span>Card</span>
                        </button>

                        <button className="border rounded-xl p-4 flex flex-col items-center gap-2">
                            <Landmark size={24} />
                            <span>Net Banking</span>
                        </button>
                    </div>
                </div>

                {/* Donate Button */}
                <button className="w-full mt-10 bg-blue-600 hover:bg-blue-700 text-white py-4 rounded-xl font-semibold transition-all duration-300">
                    Donate Now
                </button>

                {/* Trust Message */}
                <div className="mt-6 bg-green-50 border border-green-200 rounded-xl p-4">
                    <p className="text-green-700 text-sm">
                        ✓ 100% of your donation goes directly to the beneficiary.
                    </p>
                </div>

                {/* Back */}
                <div className="mt-6 text-center">
                    <Link
                        href="/browse"
                        className="text-blue-600 hover:underline"
                    >
                        ← Back to Requests
                    </Link>
                </div>

            </div>
        </main>
    );
}