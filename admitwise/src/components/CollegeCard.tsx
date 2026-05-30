import Link from "next/link";
import { College } from "../types/colleges";

interface CollegeCardProps {
  college: College;
}

export default function CollegeCard({ college }: CollegeCardProps) {
  return (
    <Link href={`/college/${college.id}`}>
      <div className="bg-white border border-slate-200 rounded-xl overflow-hidden shadow-sm hover:shadow-lg hover:-translate-y-1 transition cursor-pointer">

        {/* Top Banner */}
        <div
          className="h-24 flex items-center justify-center text-4xl"
          style={{ backgroundColor: college.color }}
        >
          {college.emoji}
        </div>

        {/* Content */}
        <div className="p-4">
          <h3 className="font-bold text-lg text-slate-900">
            {college.name}
          </h3>

          <p className="text-sm text-slate-500">
            {college.city}, {college.state}
          </p>

          <div className="flex flex-wrap gap-2 mt-3">
            <span className="bg-blue-100 text-blue-700 text-xs px-2 py-1 rounded-full">
              {college.type}
            </span>

            <span className="bg-green-100 text-green-700 text-xs px-2 py-1 rounded-full">
              {college.stream}
            </span>

            <span className="bg-amber-100 text-amber-700 text-xs px-2 py-1 rounded-full">
              NIRF #{college.nirf}
            </span>
          </div>

          <div className="mt-4 flex justify-between items-center">
            <div>
              <p className="text-sm text-slate-500">Rating</p>
              <p className="font-semibold text-slate-900">
                ⭐ {college.rating}
              </p>
            </div>

            <div>
              <p className="text-sm text-slate-500">Fees</p>
              <p className="font-semibold text-slate-900">
                ₹{college.fees}L
              </p>
            </div>
          </div>
        </div>
      </div>
    </Link>
  );
}