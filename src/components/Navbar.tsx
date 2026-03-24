export default function Navbar() {
  return (
    <nav className="fixed top-0 w-full bg-[#111111]/80 backdrop-blur-md border-b border-[#AAAAAA]/20 z-50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Bagian Kiri: Logo / Nama */}
          <div className="flex-shrink-0">
            <a
              href="#home"
              className="text-xl font-bold text-[#FFFFFF] tracking-widest uppercase"
            >
              Sajid.
            </a>
          </div>

          {/* Bagian Kanan: Menu Navigasi (Desktop) */}
          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-8 text-sm font-medium">
              <a
                href="#about"
                className="text-[#AAAAAA] hover:text-[#FFFFFF] transition-colors duration-300"
              >
                About
              </a>
              <a
                href="#projects"
                className="text-[#AAAAAA] hover:text-[#FFFFFF] transition-colors duration-300"
              >
                Projects
              </a>
              <a
                href="#certifications"
                className="text-[#AAAAAA] hover:text-[#FFFFFF] transition-colors duration-300"
              >
                Certifications
              </a>
              <a
                href="#contact"
                className="text-[#AAAAAA] hover:text-[#FFFFFF] transition-colors duration-300"
              >
                Contact
              </a>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
}
