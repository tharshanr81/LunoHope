import Image from "next/image";

import {
  Search,
  Filter,
  ShieldCheck,
  UserRound,
  HandHeart,
  HeartHandshake,
  BadgeCheck,
  Eye,
  Ban,
  Trash2,
  MoreVertical,
} from "lucide-react";

export default function ManageUsersPage() {
  return (
    <main className="min-h-screen bg-[#F8FAFC] py-10 px-4">

      <div className="max-w-7xl mx-auto">

        {/* Header */}

        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">

          <div>

            <h1 className="text-4xl font-bold text-[#0F172A]">
              Manage Users
            </h1>

            <p className="mt-2 text-gray-500">
              View, verify and manage all platform users.
            </p>

          </div>

          <div className="flex gap-4">

            <div className="relative">

              <Search
                size={18}
                className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
              />

              <input
                placeholder="Search users..."
                className="pl-11 pr-4 py-3 bg-white border rounded-xl w-72 outline-none focus:ring-2 focus:ring-blue-500"
              />

            </div>

            <button className="border bg-white rounded-xl px-5 hover:bg-gray-50 transition flex items-center gap-2">

              <Filter size={18} />

              Filter

            </button>

          </div>

        </div>

        {/* Stats */}

        <div className="grid md:grid-cols-4 gap-6 mt-10">

          <div className="bg-white border rounded-3xl p-6 shadow-sm">

            <UserRound
              className="text-blue-600"
              size={30}
            />

            <p className="mt-4 text-gray-500">
              Total Users
            </p>

            <h2 className="text-4xl font-bold text-[#0F172A]">
              2,154
            </h2>

          </div>

          <div className="bg-white border rounded-3xl p-6 shadow-sm">

            <HandHeart
              className="text-green-600"
              size={30}
            />

            <p className="mt-4 text-gray-500">
              Donors
            </p>

            <h2 className="text-4xl font-bold text-[#0F172A]">
              1,248
            </h2>

          </div>

          <div className="bg-white border rounded-3xl p-6 shadow-sm">

            <HeartHandshake
              className="text-purple-600"
              size={30}
            />

            <p className="mt-4 text-gray-500">
              Requesters
            </p>

            <h2 className="text-4xl font-bold text-[#0F172A]">
              906
            </h2>

          </div>

          <div className="bg-white border rounded-3xl p-6 shadow-sm">

            <ShieldCheck
              className="text-orange-600"
              size={30}
            />

            <p className="mt-4 text-gray-500">
              Verified
            </p>

            <h2 className="text-4xl font-bold text-[#0F172A]">
              1,875
            </h2>

          </div>

        </div>

        {/* Users Table */}

        <div className="mt-12 bg-white border rounded-3xl shadow-sm overflow-hidden">

          <div className="grid grid-cols-12 px-8 py-5 bg-gray-50 font-semibold text-gray-600">

            <div className="col-span-4">
              User
            </div>

            <div className="col-span-2">
              Role
            </div>

            <div className="col-span-2">
              Status
            </div>

            <div className="col-span-2">
              Joined
            </div>

            <div className="col-span-2 text-right">
              Actions
            </div>

          </div>

          {/* User */}

          <div className="grid grid-cols-12 items-center px-8 py-6 border-t hover:bg-gray-50 transition">

            <div className="col-span-4 flex items-center gap-4">

              <Image
                src="/profile.webp"
                alt="User"
                width={55}
                height={55}
                className="rounded-full"
              />

              <div>

                <h3 className="font-semibold text-[#0F172A]">
                  Arun Kumar
                </h3>

                <p className="text-gray-500 text-sm">
                  arun@gmail.com
                </p>

              </div>

            </div>

            <div className="col-span-2">

              <span className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-sm">

                Donor

              </span>

            </div>

            <div className="col-span-2">

              <span className="flex items-center gap-2 text-green-600 font-medium">

                <BadgeCheck size={18} />

                Verified

              </span>

            </div>

            <div className="col-span-2 text-gray-500">

              15 Jun 2026

            </div>

            <div className="col-span-2 flex justify-end gap-3">

              <button className="w-10 h-10 rounded-xl border hover:bg-blue-50">

                <Eye
                  size={18}
                  className="mx-auto text-blue-600"
                />

              </button>

              <button className="w-10 h-10 rounded-xl border hover:bg-orange-50">

                <Ban
                  size={18}
                  className="mx-auto text-orange-600"
                />

              </button>

              <button className="w-10 h-10 rounded-xl border hover:bg-red-50">

                <Trash2
                  size={18}
                  className="mx-auto text-red-600"
                />

              </button>

              <button className="w-10 h-10 rounded-xl border hover:bg-gray-100">

                <MoreVertical
                  size={18}
                  className="mx-auto"
                />

              </button>

            </div>

          </div>

        </div>

      </div>

    </main>
  );
}