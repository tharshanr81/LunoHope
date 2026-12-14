"use client";
import { useState } from "react";
import RequestCard from "@/components/browse/RequestCard";
import Navbar from "@/components/layout/Navbar";
import { requests } from "@/data/requests";
import FilterSidebar from "@/components/browse/FilterSidebar";
export default function BrowsePage() {
  const [showFilters, setShowFilters] = useState(false);
  const [search, setSearch] = useState("");
  const [selectedCategories, setSelectedCategories] =
  useState<string[]>([]);
  const filteredRequests = requests.filter((request) => {

    const matchesSearch =
      request.title
        .toLowerCase()
        .includes(search.toLowerCase());

    const matchesCategory =
  selectedCategories.length === 0 ||
  selectedCategories.includes(request.category);

    return matchesSearch && matchesCategory;
  });
  return (
    <main className="min-h-screen bg-[#F8FAFC] text-[#0F172A]">

      {/* Navbar */}
      <Navbar />

      {/* Main Layout */}
      <div className="text-[#0F172A] flex flex-col lg:flex-row pt-24 px-4 sm:px-6 lg:px-8 gap-6">

        {/* Desktop Sidebar */}
        <div className="hidden lg:block">
          <FilterSidebar
            selectedCategories={selectedCategories}
            setSelectedCategories={setSelectedCategories}
          />
        </div>
        {/* Mobile Filter Button */}
        <button
          onClick={() => setShowFilters(true)}
          className="lg:hidden fixed bottom-6 right-6 z-40 bg-blue-600 text-white px-5 py-3 rounded-full shadow-xl"
        >
          Filters
        </button>

        {/* Requests Area */}
        <section className="flex-1">

          {/* Heading */}
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-6">
            <h2 className="text-3xl font-bold">
              Urgent Help Requests
            </h2>

            <input
              type="text"
              placeholder="Search requests..." value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="bg-white px-5 py-3 rounded-xl shadow-sm outline-none w-full md:w-[300px]"
            />
          </div>

          {/* Cards */}
          <div className="space-y-6">

            {filteredRequests.length > 0 ? (

              filteredRequests.map((request) => (
                <RequestCard
                  key={request.id}
                  id={request.id}
                  title={request.title}
                  location={request.location}
                  raised={request.raised}
                  goal={request.goal}
                  daysLeft={request.daysLeft}
                  image={request.image}
                />
              ))

            ) : (

              <div className="bg-white rounded-3xl p-12 text-center shadow-sm">

                <h2 className="text-2xl font-bold text-[#0F172A]">
                  No Requests Found
                </h2>

                <p className="mt-4 text-gray-500">
                  Try searching with another keyword or category.
                </p>

              </div>

            )}

          </div>
        </section>
      </div>
      {/* Mobile Filter Drawer */}
      {showFilters && (
        <div className="fixed inset-0 z-50 lg:hidden">

          {/* Overlay */}
          <div
            onClick={() => setShowFilters(false)}
            className="absolute inset-0 bg-black/40"
          />

          {/* Drawer */}
          <div className="absolute bottom-0 left-0 w-full bg-white rounded-t-3xl p-6 max-h-[85vh] overflow-y-auto">

            {/* Top */}
            <div className="flex items-center justify-between mb-6">

              <h2 className="text-2xl font-bold">
                Filters
              </h2>

              <button
                onClick={() => setShowFilters(false)}
                className="text-gray-500 text-lg"
              >
                ✕
              </button>

            </div>

            {/* Reuse Sidebar */}
            <div className="block lg:hidden">
              <FilterSidebar
                selectedCategories={selectedCategories}
                setSelectedCategories={setSelectedCategories}
              />
            </div>

          </div>

        </div>
      )}
    </main>

  );
}