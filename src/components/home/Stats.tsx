export default function Stats() {
  return (
    <section className="px-4 sm:px-6 md:px-10 pb-16 md:pb-20">

      <div className="mt-15 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">

        {/* Card 1 */}
        <div className="bg-white p-6 md:p-8 rounded-2xl shadow-sm text-center hover:shadow-lg transition">
          <h3 className="text-2xl md:text-3xl font-bold text-blue-600">
            1,284+
          </h3>

          <p className="text-gray-500 mt-2 text-sm md:text-base">
            Lives Helped
          </p>
        </div>

        {/* Card 2 */}
        <div className="bg-white p-6 md:p-8 rounded-2xl shadow-sm text-center hover:shadow-lg transition">
          <h3 className="text-2xl md:text-3xl font-bold text-green-600">
            ₹24 Lakhs
          </h3>

          <p className="text-gray-500 mt-2 text-sm md:text-base">
            Funds Raised
          </p>
        </div>

        {/* Card 3 */}
        <div className="bg-white p-6 md:p-8 rounded-2xl shadow-sm text-center hover:shadow-lg transition sm:col-span-2 lg:col-span-1">
          <h3 className="text-2xl md:text-3xl font-bold text-red-500">
            96%
          </h3>

          <p className="text-gray-500 mt-2 text-sm md:text-base">
            Verified Cases
          </p>
        </div>

      </div>
    </section>
  );
}