type FilterSidebarProps = {
  selectedCategories: string[];

  setSelectedCategories: (
    categories: string[]
  ) => void;
};
export default function FilterSidebar({
  selectedCategories,
  setSelectedCategories,
}: FilterSidebarProps) {
  return (
    <aside className="w-full lg:w-[300px] bg-white rounded-2xl shadow-sm p-6 h-fit lg:sticky lg:top-28">

      <h2 className="text-3xl font-bold text-[#0F172A] mb-8">
        Filters
      </h2>

      {/* Cause Type */}
      <div className="mb-10">

        <h3 className="font-semibold text-lg mb-4 text-gray-800">
          Cause Type
        </h3>

        <div className="space-y-4 text-gray-600">

          <label className="flex items-center gap-3">
            <input
              type="checkbox"
              checked={selectedCategories.includes("Medical")}
              onChange={() => {

                if (selectedCategories.includes("Medical")) {

                  setSelectedCategories(
                    selectedCategories.filter(
                      (item) => item !== "Medical"
                    )
                  );

                } else {

                  setSelectedCategories([
                    ...selectedCategories,
                    "Medical",
                  ]);

                }

              }}
            />
            Medical Fund
          </label>

          <label className="flex items-center gap-3">
            <input
              type="checkbox"
              checked={selectedCategories.includes("Food")}
              onChange={() => {

                if (selectedCategories.includes("Food")) {

                  setSelectedCategories(
                    selectedCategories.filter(
                      (item) => item !== "Food"
                    )
                  );

                } else {

                  setSelectedCategories([
                    ...selectedCategories,
                    "Food",
                  ]);

                }

              }}
            />
            Food Fund
          </label>

          <label className="flex items-center gap-3">
            <input
              type="checkbox"
              checked={selectedCategories.includes("Education")}
              onChange={() => {

                if (selectedCategories.includes("Education")) {

                  setSelectedCategories(
                    selectedCategories.filter(
                      (item) => item !== "Education"
                    )
                  );

                } else {

                  setSelectedCategories([
                    ...selectedCategories,
                    "Education",
                  ]);

                }

              }}
            />
            Education Fund
          </label>

          <label className="flex items-center gap-3">
            <input
              type="checkbox"
              checked={selectedCategories.includes("Emergency")}
              onChange={() => {

                if (selectedCategories.includes("Emergency")) {

                  setSelectedCategories(
                    selectedCategories.filter(
                      (item) => item !== "Emergency"
                    )
                  );

                } else {

                  setSelectedCategories([
                    ...selectedCategories,
                    "Emergency",
                  ]);

                }

              }}
            />
            Emergency Help
          </label>


        </div>

      </div>

      {/* Verification */}
      <div className="mb-10">

        <h3 className="font-semibold text-lg mb-4 text-gray-800">
          Verification
        </h3>

        <div className="space-y-4 text-gray-600">

          <label className="flex items-center gap-3">
            <input
              type="checkbox"
              checked={selectedCategories.includes("Verified")}
              onChange={() => {

                if (selectedCategories.includes("Verified")) {

                  setSelectedCategories(
                    selectedCategories.filter(
                      (item) => item !== "Verified"
                    )
                  );

                } else {

                  setSelectedCategories([
                    ...selectedCategories,
                    "Verified",
                  ]);

                }

              }}
            />
            Verified by LunoHope Team
          </label>

          <label className="flex items-center gap-3">
            <input
              type="checkbox"
              checked={selectedCategories.includes("HighTrust")}
              onChange={() => {
                if (selectedCategories.includes("HighTrust")) {
                  setSelectedCategories(
                    selectedCategories.filter((item) => item !== "HighTrust")
                  );
                } else {
                  setSelectedCategories([...selectedCategories, "HighTrust"]);
                }
              }}
            />
            High Trust Score
          </label>

        </div>

      </div>

             

      {/* Urgency */}
      <div>

        <h3 className="font-semibold text-lg mb-4 text-gray-800">
          Urgency
        </h3>

        <div className="space-y-4 text-gray-600">

          <label className="flex items-center gap-3">
            <input
              type="checkbox"
              checked={selectedCategories.includes("Critical")}
              onChange={() => {
                if (selectedCategories.includes("Critical")) {
                  setSelectedCategories(
                    selectedCategories.filter((item) => item !== "Critical")
                  );
                } else {
                  setSelectedCategories([...selectedCategories, "Critical"]);
                }
              }}
            />
            Critical Now
          </label>

          <label className="flex items-center gap-3">
            <input
              type="checkbox"
              checked={selectedCategories.includes("Today")}
              onChange={() => {
                if (selectedCategories.includes("Today")) {
                  setSelectedCategories(
                    selectedCategories.filter((item) => item !== "Today")
                  );
                } else {
                  setSelectedCategories([...selectedCategories, "Today"]);
                }
              }}
            />
            Needed Today
          </label>
        </div>

      </div>

    </aside>
  );
}