import Hero from "./components/Hero";
import Upload from "./components/Upload";
import Features from "./components/Features";
import Footer from "./components/Footer";

export default function Home() {
  return (
    <div className="min-h-screen bg-gray-100">
      <Hero />
      <Upload />
      <Features />
      <Footer />
    </div>
  );
}
