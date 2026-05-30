import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="bg-white border-b border-slate-200 px-8 h-16 flex items-center justify-between">
      {/* Logo */}
      <Link
        href="/"
        className="text-2xl font-bold text-blue-900 cursor-pointer">
          Uni<span className="text-amber-500">Scout</span>
      </Link>

      {/* Navigation */}
      <div className="flex items-center gap-6">
          <Link href="/" className="text-black hover:text-blue-900">
              Home
          </Link>
          <Link href="/colleges" className="text-black hover:text-blue-900">
              Colleges
          </Link>
          <Link href="/compare" className="text-black hover:text-blue-900">
              Compare
          </Link>
          <Link href="/predictor" className="text-black hover:text-blue-900">
             Predictor
          </Link>
      </div>

      {/* CTA */}
      <button className="bg-blue-900 text-white px-4 py-2 rounded-lg">
        Sign Up Free
      </button>
    </nav>
  );
}