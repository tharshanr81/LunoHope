import Link from "next/link";
import Button from "../common/Button";
import Card from "../common/Card";
type RequestCardProps = {
  id: string | number;
  title: string;
  location: string;
  raised: number;
  goal: number;
  daysLeft: string;
  image: string;
  isFoodDonation?: boolean;
};

export default function RequestCard({
  id,
  title,
  location,
  raised,
  goal,
  daysLeft,
  image,
}: RequestCardProps) {
  const progress = goal > 0 ? Math.min(100, (raised / goal) * 100) : 0;
  return (
    <Card className="overflow-hidden transition-all duration-300">

      <div className="flex flex-col md:flex-row">

        {/* Image */}
        <div
          className="w-full md:w-[320px] h-[284px] bg-cover bg-center"
          style={{
            backgroundImage: `url(${image})`,
          }}
        />

        {/* Content */}
        <div className="flex-1 p-4 md:p-6">

          {/* Top Section */}
          <div className="flex justify-between items-start gap-4">

            <div>
              <span className="bg-green-100 text-green-700 text-xs font-semibold px-3 py-1 rounded-full">
                Verified
              </span>

              <h2 className="mt-4 text-xl md:text-2xl font-bold text-[#0F172A]">
                {title}
              </h2>

              <p className="mt-2 text-gray-500 text-sm">
                {location}
              </p>
            </div>

            <div className="text-right">
              <p className="text-red-500 text-sm font-semibold whitespace-nowrap">
                ⏳ {daysLeft}
              </p>

              <p className="mt-2 text-sm text-gray-500">
                Trust Score: 94
              </p>
            </div>

          </div>

          {/* Progress */}
          <div className="mt-6">

            <div className="flex justify-between text-sm mb-2">
              <p className="font-medium text-gray-700">
                ₹{raised.toLocaleString("en-IN")} Raised
              </p>

              <p className="text-gray-500">
                Goal ₹{goal.toLocaleString("en-IN")}
              </p>
            </div>

            <div className="w-full h-3 bg-gray-200 rounded-full overflow-hidden">
              <div className="h-full bg-green-500 rounded-full" style={{ width: `${progress}%` }}></div>
            </div>

          </div>

          {/* Buttons */}
          <div className="mt-6 flex flex-col sm:flex-row gap-3">

            <Link href={`/donate?requestId=${id}`}>
              <Button variant="primary">
                Support Now
              </Button>
            </Link>

            <Link
              href={`/request/${id}`}
              className="bg-gray-100 hover:bg-gray-200 px-6 py-3 rounded-xl font-semibold transition text-center"
            >
              View Details
            </Link>

          </div>

        </div>

      </div>
    </Card>
  );
}