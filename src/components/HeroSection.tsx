import Image from "next/image";
import { BackgroundRippleEffect } from "./ui/background-ripple-effect";

export default function HeroSection() {
  return (
    <section
      id="home"
      className="min-h-screen flex items-center pt-16 relative overflow-hidden"
    >
      <div className="absolute inset-0 z-0">
        <BackgroundRippleEffect />
      </div>

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 w-full pointer-events-none">
        {/* Ubah menjadi Grid 2 Kolom di layar besar */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Kolom Kiri: Teks (Sama seperti sebelumnya) */}
          <div className="max-w-2xl">
            <p className="text-[#AAAAAA] tracking-widest uppercase text-sm font-semibold mb-4">
              Selamat Datang
            </p>

            <h1 className="text-5xl md:text-7xl font-extrabold text-[#FFFFFF] tracking-tight mb-6">
              Hi, <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#FFFFFF] to-[#AAAAAA]">
                I&apos;m Sajid,
              </span>
            </h1>

            <p className="text-lg md:text-xl text-[#AAAAAA] leading-relaxed mb-10">
              I&apos;m a Frontend Developer and 4th-semester university student.
              I enjoy building dynamic, responsive, and modern web applications
              focusing on clean code and great user experiences using React,
              Next.js, and Tailwind CSS.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <a
                href="#projects"
                className="inline-flex justify-center items-center px-8 py-3 rounded-full bg-[#FFFFFF] text-[#111111] font-semibold hover:bg-[#AAAAAA] transition-colors duration-300"
              >
                View Showcase
              </a>
              <a
                href="/cv-sajid.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex justify-center items-center px-8 py-3 rounded-full border border-[#AAAAAA] text-[#FFFFFF] hover:bg-[#AAAAAA]/10 transition-colors duration-300"
              >
                Download CV
              </a>
            </div>
          </div>

          {/* Kolom Kanan: Area Visual Baru */}
          <div className="hidden lg:flex justify-end items-center relative">
            {/* Lingkaran Dekorasi Background (Glow halus) */}
            <div className="absolute w-72 h-72 bg-[#FFFFFF] rounded-full mix-blend-overlay filter blur-[100px] opacity-10"></div>

            {/* Kontainer Foto / Visual */}
            <div className="relative w-[400px] h-[500px] rounded-3xl border border-[#AAAAAA]/20 bg-gradient-to-br from-[#1A1A1A] to-[#111111] overflow-hidden flex items-center justify-center group">
              {/* Nanti tag <img> foto kamu bisa ditaruh di sini */}
              <p className="text-[#AAAAAA] font-mono text-sm tracking-widest group-hover:scale-110 transition-transform duration-500">
                <Image
                  src="/images/foto_me3.jpeg"
                  alt="Foto Sajid"
                  width={400}
                  height={500}
                />
              </p>

              {/* Dekorasi Sudut untuk estetika tech */}
              <div className="absolute top-4 left-4 w-2 h-2 bg-[#AAAAAA] rounded-full"></div>
              <div className="absolute bottom-4 right-4 w-2 h-2 bg-[#AAAAAA] rounded-full"></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
