import Link from "next/link";

export default function Hero() {
  return (
    <section className="bg-gradient-to-br from-slate-900 via-blue-900 to-blue-700 py-24 px-6 text-center">
      <div className="max-w-4xl mx-auto">
        {/* Badge */}
        <div className="inline-block bg-amber-100 text-amber-700 px-4 py-2 rounded-full text-sm font-semibold mb-6">
          India's College Discovery Platform
        </div>

        {/* Heading */}
        <h1 className="text-5xl md:text-6xl font-bold text-white leading-tight mb-6">
          Find Your
          <span className="text-amber-400"> Perfect </span>
          College Match
        </h1>

        {/* Subtitle */}
        <p className="text-lg text-slate-300 max-w-2xl mx-auto mb-10">
          Search, compare, and discover top colleges across India.
          Make informed decisions about your future with UniScout.
        </p>

        {/* Search Box */}
        <div className="bg-white rounded-xl p-2 flex flex-col md:flex-row gap-2 max-w-2xl mx-auto shadow-xl">
          <input
            type="text"
            placeholder="Search colleges, courses, cities..."
            className="flex-1 px-4 py-3 outline-none text-slate-700"
          />

          <button className="bg-blue-900 text-white px-6 py-3 rounded-lg hover:bg-blue-800 transition">
            Search
          </button>
        </div>

        {/* Tags */}
        <div className="flex flex-wrap justify-center gap-3 mt-8">
          <span className="bg-white/10 text-white px-4 py-2 rounded-full text-sm">
            IIT
          </span>

          <span className="bg-white/10 text-white px-4 py-2 rounded-full text-sm">
            NIT
          </span>

          <span className="bg-white/10 text-white px-4 py-2 rounded-full text-sm">
            Medical
          </span>

          <span className="bg-white/10 text-white px-4 py-2 rounded-full text-sm">
            Law
          </span>

          <span className="bg-white/10 text-white px-4 py-2 rounded-full text-sm">
            MBA
          </span>

          <span className="bg-white/10 text-white px-4 py-2 rounded-full text-sm">
            Design
          </span>
        </div>

        {/* Predictor Button */}
        <div className="mt-10">
          <Link href="/predictor">
            <button className="bg-amber-500 hover:bg-amber-600 text-white px-8 py-4 rounded-xl font-semibold transition shadow-lg">
              Predict My College Chances →
            </button>
          </Link>
        </div>
      </div>
    </section>
  );
}