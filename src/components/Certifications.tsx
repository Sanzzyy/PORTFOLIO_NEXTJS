export default function Certifications() {
  return (
    <section
      id="certifications"
      className="min-h-screen py-24 border-b border-[#AAAAAA]/20"
    >
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="text-center mb-16">
          <h2 className="text-sm font-semibold text-[#AAAAAA] tracking-widest uppercase mb-3">
            Achievements
          </h2>
          <h3 className="text-3xl md:text-4xl font-bold text-[#FFFFFF]">
            Licenses & Certifications
          </h3>
        </div>

        <div className="space-y-6">
          {/* Sertifikat 1 (Contoh Cisco) */}
          <div className="bg-[#1A1A1A] border border-[#AAAAAA]/20 rounded-xl p-6 flex flex-col md:flex-row items-start md:items-center justify-between hover:bg-[#222222] transition-colors duration-300">
            <div>
              <h4 className="text-xl font-bold text-[#FFFFFF] mb-1">
                Introduction to Data Science
              </h4>
              <p className="text-[#AAAAAA] text-sm">Cisco Networking Academy</p>
            </div>
            <div className="mt-4 md:mt-0 flex items-center gap-4">
              <span className="text-sm text-[#AAAAAA]">Issued Feb 2026</span>
              {/* Tombol View Credential */}
              <a
                href="#"
                className="px-4 py-2 text-xs font-semibold rounded-lg bg-[#FFFFFF] text-[#111111] hover:bg-[#AAAAAA] transition-colors"
              >
                View Credential
              </a>
            </div>
          </div>

          {/* Sertifikat 2 (Placeholder) */}
          <div className="bg-[#1A1A1A] border border-[#AAAAAA]/20 rounded-xl p-6 flex flex-col md:flex-row items-start md:items-center justify-between hover:bg-[#222222] transition-colors duration-300">
            <div>
              <h4 className="text-xl font-bold text-[#FFFFFF] mb-1">
                Frontend Web Development
              </h4>
              <p className="text-[#AAAAAA] text-sm">
                [Issuer Name/Institution]
              </p>
            </div>
            <div className="mt-4 md:mt-0 flex items-center gap-4">
              <span className="text-sm text-[#AAAAAA]">
                Issued [Month Year]
              </span>
              <a
                href="#"
                className="px-4 py-2 text-xs font-semibold rounded-lg bg-[#FFFFFF] text-[#111111] hover:bg-[#AAAAAA] transition-colors"
              >
                View Credential
              </a>
            </div>
          </div>

          {/* Sertifikat 3 (Placeholder) */}
          <div className="bg-[#1A1A1A] border border-[#AAAAAA]/20 rounded-xl p-6 flex flex-col md:flex-row items-start md:items-center justify-between hover:bg-[#222222] transition-colors duration-300">
            <div>
              <h4 className="text-xl font-bold text-[#FFFFFF] mb-1">
                Mobile Programming 1
              </h4>
              <p className="text-[#AAAAAA] text-sm">
                Universitas Teknokrat Indonesia
              </p>
            </div>
            <div className="mt-4 md:mt-0 flex items-center gap-4">
              <span className="text-sm text-[#AAAAAA]">
                Issued [Month Year]
              </span>
              <a
                href="#"
                className="px-4 py-2 text-xs font-semibold rounded-lg bg-[#FFFFFF] text-[#111111] hover:bg-[#AAAAAA] transition-colors"
              >
                View Credential
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
