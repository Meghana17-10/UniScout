import Navbar from "../components/Navbar";
import Hero from "../components/Hero";

export default function Home() {
  return (
    <>
      <Navbar />
      <Hero />

      <main className="p-10">
        <h1>UniScout</h1>
      </main>
    </>
  );
}
