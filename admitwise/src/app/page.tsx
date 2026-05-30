import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import CollegeCard from "../components/CollegeCard";
import { colleges } from "../data/colleges";

export default function Home() {
  return (
    <>
      <Navbar />
      <Hero />

      <section className="max-w-7xl mx-auto px-6 py-16">
        <h2 className="text-3xl font-bold mb-2">
            Featured Colleges
        </h2>
        <p className="text-slate-500 mb-8">
          Explore India's top-ranked institutions
        </p>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {colleges.slice(0, 4).map((college) => (
            <CollegeCard
              key={college.id}
              college={college}
            />
          ))}
        </div>
      </section>

      <main className="p-10">
        <h1>UniScout</h1>
      </main>
      
    </>
  );
}
