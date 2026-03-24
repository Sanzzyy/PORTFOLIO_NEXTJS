import About_Skills from "@/components/About_Skills";
import Certifications from "@/components/Certifications";
import Contact from "@/components/Contact";
import HeroSection from "@/components/HeroSection";
import Navbar from "@/components/Navbar";
import Projects from "@/components/Projects";
import Image from "next/image";

export default function Home() {
  return (
    <main className="min-h-screen">
      {/* Nanti komponen Navbar akan kita buat dan letakkan di sini */}
      <Navbar />
      {/* 1. Hero Section */}
      <HeroSection />

      {/* 2. About & Skills Section */}
      <About_Skills />

      {/* 3. Projects Showcase Section */}
      <Projects />

      {/* 4. Certifications Section */}
      <Certifications />

      {/* 5. Contact Section */}
      <Contact />
    </main>
  );
}
