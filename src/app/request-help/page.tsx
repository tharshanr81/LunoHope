import {
    HeartPulse,
    GraduationCap,
    Utensils,
    TriangleAlert,
} from "lucide-react";
export default function RequestHelpPage() {
    return (
        <main className="min-h-screen bg-[#F8FAFC] py-12 px-4">

            <div className="max-w-3xl mx-auto bg-white rounded-3xl shadow-lg p-8">

                <h1 className="text-3xl font-bold text-[#0F172A]">
                    Request Help
                </h1>

                <p className="text-gray-500 mt-2">
                    Fill out the details below and our community can support you.
                </p>

                <div className="mt-8 text-gray-600">

                    <label className="block text-sm text-gray-600 font-medium mb-3">
                        Help Category
                    </label>

                    <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                        <button
                            type="button"
                            className="border rounded-2xl p-5 flex items-center justify-center gap-3 text-gray-500 hover:border-blue-500 hover:bg-blue-50 hover:text-blue-600 transition-all duration-300"
                        >
                            <HeartPulse size={24} />
                            <span className="font-medium">Medical</span>
                        </button>

                        <button
                            type="button"
                            className="border rounded-2xl p-5 flex items-center justify-center gap-3 text-gray-500 hover:border-blue-500 hover:bg-blue-50 hover:text-blue-600 transition-all duration-300"
                        >
                            <GraduationCap size={24} />
                            <span className="font-medium">Education</span>
                        </button>

                        <button
                            type="button"
                            className="border rounded-2xl p-5 flex items-center justify-center gap-3 text-gray-500 hover:border-blue-500 hover:bg-blue-50 hover:text-blue-600 transition-all duration-300"
                        >
                            <Utensils size={24} />
                            <span className="font-medium">Food</span>
                        </button>

                        <button
                            type="button"
                            className="border rounded-2xl p-5 flex items-center justify-center gap-3 text-gray-500 hover:border-blue-500 hover:bg-blue-50 hover:text-blue-600 transition-all duration-300"
                        >
                            <TriangleAlert size={24} />
                            <span className="font-medium">Emergency</span>
                        </button>

                    </div>
                    <div className="mt-8">
                        <label className="block text-sm font-medium mb-2">
                            Request Title
                        </label>

                        <input
                            type="text"
                            placeholder="e.g. Heart Surgery for 2 Year Old Child"
                            className="w-full border border-gray-300 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
                        />
                    </div>

                    <div className="grid md:grid-cols-2 gap-6 mt-6">

                        <div>
                            <label className="block text-sm font-medium mb-2">
                                Amount Needed (₹)
                            </label>

                            <input
                                type="number"
                                placeholder="100000"
                                className="w-full border border-gray-300 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-medium mb-2">
                                Location
                            </label>

                            <input
                                type="text"
                                placeholder="Chennai"
                                className="w-full border border-gray-300 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
                            />
                        </div>
                        <div className="mt-6">

                            <label className="block text-sm font-medium mb-2">
                                Need Before Date
                            </label>

                            <input
                                type="date"
                                className="w-full border border-gray-300 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
                            />

                        </div>
                        <div className="mt-6">

                            <label className="block text-sm font-medium mb-2">
                                Tell Your Story
                            </label>

                            <textarea
                                rows={6}
                                placeholder="Explain your situation, why you need help, how the funds will be used, and any important details..."
                                className="w-full border border-gray-300 rounded-xl px-4 py-3 outline-none resize-none focus:ring-2 focus:ring-blue-500"
                            />

                        </div>
                        <div className="mt-6">
                            <label className="block text-sm font-medium mb-2">
                                Name of the Person Needing Help
                            </label>

                            <input
                                type="text"
                                placeholder="Full Name"
                                className="w-full border border-gray-300 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
                            />
                        </div>

                        <div className="mt-6">
                            <label className="block text-sm font-medium mb-2">
                                Age of the Person Needing Help
                            </label>

                            <input
                                type="number"
                                placeholder="Age"
                                className="w-full border border-gray-300 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
                            />
                        </div>
                        <div className="mt-6">

                            <label className="block text-sm font-medium mb-2">
                                Situation Photo <span className="text-red-500">*</span>
                            </label>

                            <input
                                type="file"
                                accept="image/*"
                                className="w-full border border-dashed border-gray-300 rounded-xl p-4"
                            />

                            <p className="text-sm text-gray-500 mt-2">
                                Upload a clear photo showing the person or situation that needs support.
                            </p>

                        </div>
                        <div className="mt-4 border rounded-xl h-56 flex items-center justify-center text-gray-400">

                            Photo Preview

                        </div>
                        <div className="mt-6">

                            <label className="block text-sm font-medium mb-2">
                                Proof Documents
                            </label>

                            <input
                                type="file"
                                className="w-full border border-dashed border-gray-300 rounded-xl p-4"
                            />

                            <p className="text-sm text-gray-500 mt-2">
                                Upload documents that help verify your request.
                                Examples: medical bills, fee receipts, identity proof, NGO certificates.
                            </p>

                        </div>

                    </div>
                    <div className="mt-8 p-6 border rounded-2xl bg-blue-50">

                        <h3 className="font-semibold text-lg text-[#0F172A]">
                            Review Your Request
                        </h3>

                        <p className="mt-2 text-gray-600">
                            Please check your details before submitting.
                        </p>

                        <div className="mt-4 space-y-2 text-sm">

                            <div>
                                <span className="font-medium">Category:</span> Medical
                            </div>

                            <div>
                                <span className="font-medium">Amount Needed:</span> ₹1,00,000
                            </div>

                            <div>
                                <span className="font-medium">Location:</span> Chennai
                            </div>

                            <div>
                                <span className="font-medium">Need Before:</span> 20 June 2026
                            </div>

                        </div>

                    </div>
                    <div className="mt-8 flex items-start gap-3">

                        <input
                            type="checkbox"
                            className="mt-1"
                        />

                        <p className="text-sm text-gray-600">
                            I confirm that the information provided is true and I understand that false requests may be removed.
                        </p>

                    </div>

                    <button
                        type="submit"
                        className="w-full mt-8 bg-blue-600 hover:bg-blue-700 text-white py-4 rounded-xl font-semibold transition-all duration-300"
                    >
                        Submit Request
                    </button>
                </div>
            </div>

        </main>
    );
}