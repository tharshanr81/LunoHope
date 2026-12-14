import {
    FileText,
    IndianRupee,
    Users,
    Plus,
    Heart,
} from "lucide-react";
export default function DashboardPage() {
    return (
        <main className="min-h-screen text-gray-500 bg-[#F8FAFC] py-10 px-4">

            <div className="max-w-7xl mx-auto">

                <div className="flex flex-col md:flex-row md:items-center md:justify-between">

                    <div>

                        <h1 className="text-3xl font-bold text-[#0F172A]">
                            Help Request Dashboard
                        </h1>

                        <p className="mt-2 text-gray-500">
                            Track donations, manage requests, and share updates with supporters.
                        </p>
                    </div>

                    <button className="mt-4 md:mt-0 flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-5 py-3 rounded-xl font-medium">

                        <Plus size={18} />

                        Create Request

                    </button>



                </div>
                <div className="grid md:grid-cols-3 gap-6 mt-6 ">

                    <div className="bg-white rounded-xl p-5 shadow-sm border ">

                        <div className="w-12 h-12 bg-blue-50 rounded-xl flex items-center justify-center">
                            <FileText className="text-blue-600" size={24} />
                        </div>

                        <h3 className="mt-4 text-gray-500">
                            Active Requests
                        </h3>

                        <p className="mt-1 text-2xl font-bold text-[#0F172A]">
                            2
                        </p>

                    </div>

                    <div className="bg-white rounded-xl p-5 shadow-sm border">

                        <div className="w-12 h-12 bg-blue-50 rounded-xl flex items-center justify-center">
                            <IndianRupee className="text-blue-600" size={24} />
                        </div>

                        <h3 className="mt-4 text-gray-500">
                            Amount Received
                        </h3>

                        <p className="mt-1 text-2xl font-bold text-[#0F172A]">
                            ₹45,000
                        </p>

                    </div>

                    <div className="bg-white rounded-xl p-5 shadow-sm border">

                        <div className="w-12 h-12 bg-blue-50 rounded-xl flex items-center justify-center">
                            <Users className="text-blue-600" size={24} />
                        </div>
                        <h3 className="mt-4 text-gray-500">
                            People Supported
                        </h3>

                        <p className="mt-1 text-2xl font-bold text-[#0F172A]">
                            28
                        </p>

                    </div>

                </div>
                <section className="mt-12 ">

                    <h2 className="text-2xl font-bold text-[#0F172A]">
                        Active Requests
                    </h2>
                    <div className="bg-white mt-10 rounded-3xl border shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300 ">

                        <div className="p-6">

                            {/* Title */}
                            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">

                                <div>

                                    <div className="flex items-center gap-3">

                                        <h3 className="text-2xl font-bold text-[#0F172A]">
                                            Emergency Heart Surgery
                                        </h3>

                                        <span className="px-3 py-1 text-sm bg-green-100 text-green-700 rounded-full">
                                            Active
                                        </span>

                                    </div>

                                    <p className="mt-2 text-gray-500">
                                        Chennai • Verified Request
                                    </p>

                                </div>

                                <div className="text-right">

                                    <p className="text-orange-500 font-semibold">
                                        2 Days Left
                                    </p>

                                    <p className="text-gray-500 text-sm">
                                        28 Supporters
                                    </p>

                                </div>

                            </div>

                            {/* Progress */}
                            <div className="mt-8">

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

                            {/* Stats */}
                            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-8">

                                <div className="bg-gray-50 rounded-2xl p-4">

                                    <p className="text-sm text-gray-500">
                                        Received
                                    </p>

                                    <h4 className="text-xl font-bold text-[#0F172A]">
                                        ₹45,000
                                    </h4>

                                </div>

                                <div className="bg-gray-50 rounded-2xl p-4">

                                    <p className="text-sm text-gray-500">
                                        Remaining
                                    </p>

                                    <h4 className="text-xl font-bold text-[#0F172A]">
                                        ₹55,000
                                    </h4>

                                </div>

                                <div className="bg-gray-50 rounded-2xl p-4">

                                    <p className="text-sm text-gray-500">
                                        Supporters
                                    </p>

                                    <h4 className="text-xl font-bold text-[#0F172A]">
                                        28
                                    </h4>

                                </div>

                                <div className="bg-gray-50 bg-orange-50 rounded-2xl p-4">

                                    <p className="text-sm text-gray-500">
                                        Days Left
                                    </p>

                                    <h4 className="text-xl font-bold text-orange-500">
                                        2 Days
                                    </h4>

                                </div>

                            </div>

                            {/* Buttons */}
                            <div className="flex flex-wrap gap-4 mt-8">

                                <button className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-xl font-medium">
                                    View Request
                                </button>

                                <button className="border border-gray-300 hover:bg-gray-50 px-6 py-3 rounded-xl font-medium">
                                    Add Update
                                </button>

                                <button className="border border-gray-300 hover:bg-gray-50 px-6 py-3 rounded-xl font-medium">
                                    Share Request
                                </button>

                            </div>

                            {/* Latest Update */}
                            <div className="mt-8 pt-6 border-t">

                                <h4 className="font-semibold text-[#0F172A] mb-4">
                                    Latest Update
                                </h4>

                                <div className="bg-blue-50 rounded-2xl p-4">

                                    <p className="text-sm text-gray-500">
                                        15 June 2026
                                    </p>

                                    <p className="mt-2 text-[#0F172A]">
                                        Hospital appointment confirmed. Surgery scheduled for next week.
                                    </p>

                                </div>

                            </div>

                        </div>

                    </div>
                </section>

                <section className="mt-12">

                    <h2 className="text-2xl font-bold text-[#0F172A]">
                        Recent Donations
                    </h2>

                    <div className="mt-6 bg-white border rounded-3xl p-8 shadow-sm">

                        <div className="space-y-3">

                            <div className="flex items-center justify-between border-b pb-4">

                                <div className="flex items-center gap-4">

                                    <div className="flex items-center justify-between p-4 rounded-xl bg-gray-50">

                                        <Heart
                                            size={20}
                                            className="text-blue-600"
                                        />

                                    </div>

                                    <div>

                                        <h3 className="font-semibold text-[#0F172A]">
                                            Arun Kumar
                                        </h3>

                                        <p className="text-sm text-gray-500">
                                            2 hours ago
                                        </p>

                                    </div>

                                </div>

                                <span className="font-semibold text-green-600">
                                    ₹500
                                </span>

                            </div>

                            <div className="flex items-center justify-between border-b pb-4">

                                <div className="flex items-center gap-4">

                                    <div className="w-12 h-12 rounded-full bg-gray-100 flex items-center justify-center">

                                        <Heart
                                            size={20}
                                            className="text-gray-600"
                                        />

                                    </div>

                                    <div>

                                        <h3 className="font-semibold text-[#0F172A]">
                                            Anonymous Donor
                                        </h3>

                                        <p className="text-sm text-gray-500">
                                            5 hours ago
                                        </p>

                                    </div>

                                </div>

                                <span className="font-semibold text-green-600">
                                    ₹1,000
                                </span>

                            </div>

                            <div className="flex items-center justify-between">

                                <div className="flex items-center gap-4">

                                    <div className="w-12 h-12 rounded-full bg-purple-100 flex items-center justify-center">

                                        <Heart
                                            size={20}
                                            className="text-purple-600"
                                        />

                                    </div>

                                    <div>

                                        <h3 className="font-semibold text-[#0F172A]">
                                            Priya S
                                        </h3>

                                        <p className="text-sm text-gray-500">
                                            Yesterday
                                        </p>

                                    </div>

                                </div>

                                <span className="font-semibold text-green-600">
                                    ₹2,500
                                </span>

                            </div>

                        </div>

                    </div>

                </section>
            </div>
        </main>
    );
}