import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { requests } from "@/data/requests";
import SectionTitle from "@/components/common/SectionTitle";
import { FileText, Download } from "lucide-react";
import {
    ShieldCheck,
    BadgeCheck,
    Phone,
    FileCheck,
    Clock
} from "lucide-react";

type RequestPageProps = {
    params: Promise<{
        id: string;
    }>;
};

export default async function RequestPage({
    params,
}: RequestPageProps) {

    const { id } = await params;

    const request = requests.find(
        (item) => item.id === Number(id)
    );

    if (!request) {

        return (
            <main className="min-h-screen flex items-center justify-center">
                <h1 className="text-4xl font-bold">
                    Request Not Found
                </h1>
            </main>
        );
    } const progress = (request.raised / request.goal) * 100;

    return (
        <main className="text-black min-h-screen bg-[#F8FAFC] py-10 px-4 md:px-8">
            <Link
                href="/browse"
                className="inline-flex xs:mb-10 items-center gap-2 text-gray-600 hover:text-blue-600 transition font-medium"
            >
                <ArrowLeft size={25} />Back
            </Link>
            <div className="max-w-6xl mx-auto bg-white rounded-3xl overflow-hidden shadow-sm">

                {/* Image */}
                <div
                    className="h-[220px] md:h-[350px] bg-cover bg-center"
                    style={{
                        backgroundImage: `url(${request.image})`,
                    }}
                />

                {/* Content */}
                <div className="p-5 md:p-8">

                    {/* Top */}
                    <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-6">

                        <div>

                            <span className="bg-green-100 text-green-700 px-4 py-1 rounded-full text-sm font-semibold">
                                Verified Request
                            </span>

                            <h1 className="mt-5 text-2xl md:text-4xl font-bold text-[#0F172A]">
                                {request.title}
                            </h1>

                            <p className="mt-3 text-gray-500">
                                {request.location}
                            </p>

                        </div>

                        <div className="bg-red-100 flex justify-center gap-3 text-red-600 px-5 py-3 rounded-2xl font-semibold h-fit">
                            <Clock className="text-red-400" size={24} />  {request.daysLeft}
                        </div>

                    </div>

                    {/* Progress */}
                    <div className="mt-10">

                        <div className="flex justify-between mb-3">

                            <p className="font-semibold text-lg">
                                ₹{request.raised.toLocaleString("en-IN")}
                            </p>

                            <p className="text-gray-500">
                                ₹{request.goal.toLocaleString("en-IN")}
                            </p>

                        </div>

                        <div className="w-full h-4 bg-gray-200 rounded-full overflow-hidden">
                            <div className="h-full bg-green-500 rounded-full" style={{ width: `${progress}%` }}></div>
                        </div>

                    </div>
                    {/* Trust Section */}
                    <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-6">

                        {/* Beneficiary */}
                        <div className="bg-[#F8FAFC] rounded-2xl p-6">

                            <p className="text-xs text-gray-500">
                                Beneficiary
                            </p>

                            <h3 className="mt-2 text-lg font-bold text-[#0F172A]">
                                {request.beneficiary}
                            </h3>

                        </div>

                        {/* Verified By */}
                        <div className="bg-[#F8FAFC] rounded-2xl p-6">

                            <p className="text-xs text-gray-500">
                                Verified By
                            </p>

                            <h3 className="mt-2 text-lg font-bold text-[#0F172A]">
                                {request.verifiedBy}
                            </h3>

                        </div>

                        {/* Supporters */}
                        <div className="bg-[#F8FAFC] rounded-2xl p-6">

                            <p className="text-xs text-gray-500">
                                Supporters
                            </p>

                            <h3 className="mt-2 text-lg font-bold text-[#0F172A]">
                                {request.supporters} People
                            </h3>

                        </div>

                        {/* Updated */}
                        <div className="bg-[#F8FAFC] rounded-2xl p-6">

                            <p className="text-xs text-gray-500">
                                Last Updated
                            </p>

                            <h3 className="mt-2 text-lg font-bold text-[#0F172A]">
                                {request.updatedAt}
                            </h3>

                        </div>

                    </div>

                    {/* Story */}
                    <div className="mt-12">

                        <SectionTitle
                            title="Story"
                        />

                        <p className="text-gray-600 text-sm leading-7 text-base md:text-base">
                            {request.description}
                        </p>
                        <section className="mt-12">

                            <h2 className="text-xl md:text-2xl font-bold text-[#0F172A]">
                                Supporting Documents
                            </h2>

                            <p className="mt-2 text-gray-500">
                                Documents submitted by the requester for verification.
                            </p>

                            <div className="mt-6 grid gap-4">

                                <div className="flex items-center justify-between border rounded-2xl p-5 hover:border-blue-300 transition-all">

                                    <div className="flex items-center gap-4">

                                        <div className="p-3 bg-blue-50 rounded-xl">
                                            <FileText size={24} className="text-blue-600" />
                                        </div>

                                        <div>
                                            <h3 className="text-lg font-semibold text-[#0F172A]">
                                                Hospital Estimate.pdf
                                            </h3>

                                            <p className="text-sm text-gray-500">
                                                Uploaded by requester
                                            </p>
                                        </div>

                                    </div>

                                    <button className="flex items-center gap-5 font-medium">

                                        <Download size={18} className="hover:text-blue-600 cursor-pointer" />

                                        <span className="hover:text-blue-600 cursor-pointer">View</span>

                                    </button>

                                </div>

                            </div>

                        </section>
                        <section className="mt-12">

                            <h2 className="text-xl md:text-2xl font-bold text-[#0F172A]">
                                Situation Photos
                            </h2>

                            <p className="mt-2 text-gray-500">
                                Photos shared by the requester.
                            </p>

                            <div className="grid md:grid-cols-2 gap-4 mt-6">

                                <img
                                    src="/patient.jpg"
                                    alt="Situation"
                                    className="w-full h-72 object-cover rounded-2xl"
                                />

                                <img
                                    src="/hospital.jpg"
                                    alt="Situation"
                                    className="w-full h-72 object-cover rounded-2xl"
                                />

                            </div>

                        </section>
                        <section className="mt-10">

                            <h2 className="text-lg md:text-xl font-bold text-[#0F172A]">

                                Trust & Verification
                            </h2>


                            <p className="mt-2 text-sm text-gray-500">
                                Verification details to help donors make informed decisions.
                            </p>
                            <div className="grid md:grid-cols-2 gap-4 mt-6">

                                <div className="border rounded-2xl p-5 flex items-center gap-4">

                                    <div className="bg-green-100 p-3 rounded-xl">
                                        <BadgeCheck className="text-green-600" size={24} />
                                    </div>

                                    <div>
                                        <h3 className="text-sm font-semibold text-[#0F172A]">
                                            Identity Verified
                                        </h3>

                                        <p className="text-xs text-gray-500">
                                            Government ID has been verified.
                                        </p>
                                    </div>

                                </div>

                                <div className="border rounded-2xl p-5 flex items-center gap-4">

                                    <div className="bg-green-100 p-3 rounded-xl">
                                        <Phone className="text-green-600" size={24} />
                                    </div>

                                    <div>
                                        <h3 className="text-sm font-semibold text-[#0F172A]">
                                            Phone Verified
                                        </h3>

                                        <p className="text-xs text-gray-500">
                                            Mobile number verified via OTP.
                                        </p>
                                    </div>

                                </div>

                                <div className="border rounded-2xl p-5 flex items-center gap-4">

                                    <div className="bg-green-100 p-3 rounded-xl">
                                        <FileCheck className="text-green-600" size={24} />
                                    </div>

                                    <div>
                                        <h3 className="text-sm font-semibold text-[#0F172A]">
                                            Documents Verified
                                        </h3>

                                        <p className="text-xs text-gray-500">
                                            Supporting documents reviewed.
                                        </p>
                                    </div>

                                </div>

                                <div className="border rounded-2xl p-5 flex items-center gap-4">

                                    <div className="bg-green-100 p-3 rounded-xl">
                                        <ShieldCheck className="text-green-600" size={24} />
                                    </div>

                                    <div>
                                        <h3 className="text-sm font-semibold text-[#0F172A]">
                                            Platform Verified
                                        </h3>

                                        <p className="text-xs text-gray-500">
                                            Request approved by LunoHope.
                                        </p>
                                    </div>

                                </div>

                            </div>
                            <div className="mt-6 bg-blue-50 border border-blue-100 rounded-2xl p-6">

                                <div className="flex items-center justify-between">

                                    <div>

                                        <h3 className="text-sm font-semibold text-[#0F172A]">
                                            Donation Transparency
                                        </h3>

                                        <p className="text-sm text-gray-500 mt-1">
                                            100% of donations go to the beneficiary.
                                            LunoHope does not deduct any amount from this contribution.
                                        </p>

                                    </div>

                                   

                                </div>

                            </div>
                        </section>
                    </div>
                    {/* Updates Timeline */}
                    <div className="mt-14">

                        <SectionTitle
                            title="Recent Updates"
                        />

                        <div className="space-y-6">

                            {request.updates.map((update, index) => (

                                <div
                                    key={index}
                                    className="flex gap-4"
                                >

                                    {/* Dot */}
                                    <div className="mt-2 w-4 h-4 rounded-full bg-blue-600 shrink-0"></div>

                                    {/* Content */}
                                    <div className="bg-[#F8FAFC] rounded-2xl p-5 w-full">

                                        <p className="text-xs text-gray-500">
                                            {update.date}
                                        </p>

                                        <p className="mt-2 text-gray-700 leading-7">
                                            {update.message}
                                        </p>

                                    </div>

                                </div>

                            ))}

                        </div>

                    </div>

                    {/* CTA */}
                    <div className="mt-12 flex flex-col sm:flex-row gap-4">

                        <button className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-2xl font-semibold text-lg transition">
                            Donate Now
                        </button>

                        <button className="bg-gray-100 hover:bg-gray-200 px-6 py-3 rounded-2xl font-semibold text-lg transition">
                            Share Request
                        </button>

                    </div>

                </div>

            </div>

        </main>
    );
}