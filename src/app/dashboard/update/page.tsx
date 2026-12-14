export default function UpdatePage() {
    return (
        <main className="min-h-screen text-gray-500 bg-[#F8FAFC] py-10 px-4">

            <div className="max-w-3xl mx-auto bg-white rounded-3xl p-8 shadow-sm border">

                <h1 className="text-3xl font-bold text-[#0F172A]">
                    Share an Update
                </h1>

                <p className="mt-2 text-gray-500">
                    Let supporters know about the latest progress.
                </p>
                <label className="block my-3 font-medium text-[#0F172A]">
                    Update Type
                </label>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-4 ">

                    <button className="border rounded-xl py-3 hover:border-blue-500 hover:text-blue-500">
                        Treatment
                    </button>

                    <button className="border rounded-xl py-3 hover:border-blue-500 hover:text-blue-500">
                        Admission
                    </button>

                    <button className="border rounded-xl py-3 hover:border-blue-500 hover:text-blue-500">
                        Documents
                    </button>

                    <button className="border rounded-xl py-3 hover:border-blue-500 hover:text-blue-500">
                        Other
                    </button>

                </div>

                <label className="block my-3 font-medium text-[#0F172A]">
                    What would you like to tell your supporters?
                </label>

                <textarea
                    placeholder="Describe the latest progress..."
                    rows={6}
                    className="w-full border rounded-2xl p-4"
                />
                <div className="my-6 bg-blue-50 rounded-xl p-4">

                    <p className="font-medium text-blue-700">
                        Example Update
                    </p>

                    <p className="mt-2 text-gray-600">
                        Patient has been admitted to the hospital and surgery is scheduled for next week.
                    </p>

                </div>
                <div className="border-2 border-dashed border-gray-300 rounded-2xl p-6 text-center">
                    <h3 className="text-lg mt-2 font-bold text-[#0F172A]">
                        Add Photo or Document (Optional)
                    </h3>
                    <p className="text-sm text-gray-500 mb-3">
                        Upload hospital photos, bills, receipts, certificates, or supporting documents.
                    </p>
                    <input
                        type="file"
                        className="w-full mt-4 border rounded-2xl p-4"
                    />
                </div>
                <button className="mt-4 w-full bg-blue-600 hover:bg-blue-700 text-white py-4 rounded-xl font-semibold">
                    Publish Update
                </button>

            </div>

        </main>
    );
}