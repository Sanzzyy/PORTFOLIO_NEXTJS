export default function Projects() {
  return (
    <section
      id="projects"
      className="min-h-screen py-24 border-b border-[#AAAAAA]/20"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="text-center mb-16">
          <h2 className="text-sm font-semibold text-[#AAAAAA] tracking-widest uppercase mb-3">
            Showcase
          </h2>
          <h3 className="text-3xl md:text-4xl font-bold text-[#FFFFFF]">
            Featured Projects
          </h3>
        </div>

        {/* Grid Layout untuk Kartu Project */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {/* Project 1: Syzen Hotel */}
          <div className="bg-[#1A1A1A] border border-[#AAAAAA]/20 rounded-2xl overflow-hidden hover:-translate-y-2 transition-transform duration-300 flex flex-col">
            {/* Area Gambar Thumbnail (Ganti dengan tag <img> nanti) */}
            <div className="h-48 bg-[#2A2A2A] flex items-center justify-center text-[#AAAAAA] text-sm">
              [Screenshot Syzen Hotel]
            </div>
            <div className="p-6 flex flex-col flex-grow">
              <h4 className="text-xl font-bold text-[#FFFFFF] mb-2">
                Syzen Hotel
              </h4>
              <p className="text-[#AAAAAA] text-sm mb-6 flex-grow leading-relaxed">
                A smart hotel management web application that integrates the
                Gemini API to provide intelligent recommendations and seamless
                user experiences.
              </p>
              {/* Tech Badges */}
              <div className="flex flex-wrap gap-2 mb-6">
                <span className="text-xs px-2 py-1 bg-[#111111] border border-[#AAAAAA]/30 text-[#EEEEEE] rounded-md">
                  Next.js
                </span>
                <span className="text-xs px-2 py-1 bg-[#111111] border border-[#AAAAAA]/30 text-[#EEEEEE] rounded-md">
                  Gemini API
                </span>
              </div>
              {/* Link Action */}
              <div className="flex gap-4 mt-auto">
                <a
                  href="#"
                  className="text-sm font-medium text-[#FFFFFF] hover:text-[#AAAAAA] transition-colors"
                >
                  GitHub ↗
                </a>
                <a
                  href="#"
                  className="text-sm font-medium text-[#FFFFFF] hover:text-[#AAAAAA] transition-colors"
                >
                  Live Demo ↗
                </a>
              </div>
            </div>
          </div>

          {/* Project 2: ManagementSmart */}
          <div className="bg-[#1A1A1A] border border-[#AAAAAA]/20 rounded-2xl overflow-hidden hover:-translate-y-2 transition-transform duration-300 flex flex-col">
            <div className="h-48 bg-[#2A2A2A] flex items-center justify-center text-[#AAAAAA] text-sm">
              [Screenshot ManagementSmart]
            </div>
            <div className="p-6 flex flex-col flex-grow">
              <h4 className="text-xl font-bold text-[#FFFFFF] mb-2">
                ManagementSmart
              </h4>
              <p className="text-[#AAAAAA] text-sm mb-6 flex-grow leading-relaxed">
                A personal finance management platform designed to help users
                track expenses, manage budgets, and achieve financial goals
                efficiently.
              </p>
              <div className="flex flex-wrap gap-2 mb-6">
                <span className="text-xs px-2 py-1 bg-[#111111] border border-[#AAAAAA]/30 text-[#EEEEEE] rounded-md">
                  React
                </span>
                <span className="text-xs px-2 py-1 bg-[#111111] border border-[#AAAAAA]/30 text-[#EEEEEE] rounded-md">
                  Tailwind
                </span>
                <span className="text-xs px-2 py-1 bg-[#111111] border border-[#AAAAAA]/30 text-[#EEEEEE] rounded-md">
                  Node.js
                </span>
              </div>
              <div className="flex gap-4 mt-auto">
                <a
                  href="#"
                  className="text-sm font-medium text-[#FFFFFF] hover:text-[#AAAAAA] transition-colors"
                >
                  GitHub ↗
                </a>
              </div>
            </div>
          </div>

          {/* Project 3: Dynamic Class Schedule */}
          <div className="bg-[#1A1A1A] border border-[#AAAAAA]/20 rounded-2xl overflow-hidden hover:-translate-y-2 transition-transform duration-300 flex flex-col">
            <div className="h-48 bg-[#2A2A2A] flex items-center justify-center text-[#AAAAAA] text-sm">
              [Screenshot Schedule App]
            </div>
            <div className="p-6 flex flex-col flex-grow">
              <h4 className="text-xl font-bold text-[#FFFFFF] mb-2">
                Dynamic Class Schedule
              </h4>
              <p className="text-[#AAAAAA] text-sm mb-6 flex-grow leading-relaxed">
                A web-based CRUD application tailored for university students to
                dynamically manage and organize their ongoing course schedules.
              </p>
              <div className="flex flex-wrap gap-2 mb-6">
                <span className="text-xs px-2 py-1 bg-[#111111] border border-[#AAAAAA]/30 text-[#EEEEEE] rounded-md">
                  React
                </span>
                <span className="text-xs px-2 py-1 bg-[#111111] border border-[#AAAAAA]/30 text-[#EEEEEE] rounded-md">
                  Tailwind
                </span>
              </div>
              <div className="flex gap-4 mt-auto">
                <a
                  href="#"
                  className="text-sm font-medium text-[#FFFFFF] hover:text-[#AAAAAA] transition-colors"
                >
                  GitHub ↗
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
