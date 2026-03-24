export default function About_Skills() {
  return (
    <section
      id="about"
      className="min-h-screen py-24 flex items-center border-b border-[#AAAAAA]/20"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
          {/* Bagian Kiri: Teks About */}
          <div>
            <h2 className="text-sm font-semibold text-[#AAAAAA] tracking-widest uppercase mb-3">
              About Me
            </h2>
            <h3 className="text-3xl md:text-4xl font-bold text-[#FFFFFF] mb-6">
              Passionate about building seamless web experiences.
            </h3>
            <div className="space-y-4 text-[#AAAAAA] leading-relaxed">
              <p>
                I am currently an undergraduate student in my 4th semester at
                Universitas Teknokrat Indonesia. My journey in tech is driven by
                a strong curiosity to understand how things work under the hood,
                leading me to explore both frontend and backend development.
              </p>
              <p>
                Beyond writing code, I am actively involved in the tech
                community. I am a member of the Protek Web organization and
                currently participating as a Google Student Ambassador 2026. I
                also enjoy creating tech content and tutorials to share my
                learning journey with others.
              </p>
            </div>
          </div>

          {/* Bagian Kanan: Skills & Tech Stack */}
          <div>
            <h2 className="text-sm font-semibold text-[#AAAAAA] tracking-widest uppercase mb-6">
              Tech Stack & Tools
            </h2>

            <div className="flex flex-wrap gap-3">
              {/* Array skills dipetakan menjadi badge */}
              {[
                "React",
                "Next.js",
                "Tailwind CSS",
                "GSAP",
                "Node.js",
                "Prisma",
                "Flutter",
                "Dart",
                "Cursor",
                "Git",
              ].map((skill) => (
                <span
                  key={skill}
                  className="px-4 py-2 border border-[#AAAAAA]/30 rounded-full text-sm text-[#EEEEEE] hover:border-[#FFFFFF] hover:text-[#FFFFFF] transition-colors duration-300 cursor-default"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
