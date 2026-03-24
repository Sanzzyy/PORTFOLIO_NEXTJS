export default function Contact() {
  return (
    <section
      id="contact"
      className="py-24 bg-[#111111] flex flex-col items-center justify-center relative"
    >
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 w-full text-center">
        <h2 className="text-sm font-semibold text-[#AAAAAA] tracking-widest uppercase mb-4">
          What's Next?
        </h2>
        <h3 className="text-4xl md:text-5xl font-extrabold text-[#FFFFFF] mb-6">
          Get In Touch
        </h3>

        <p className="text-[#AAAAAA] text-lg max-w-2xl mx-auto mb-10 leading-relaxed">
          I'm currently looking for new opportunities, whether it's an
          internship, freelance project, or just a casual chat about web
          development. My inbox is always open!
        </p>

        {/* Tombol Email */}
        <a
          href="mailto:emailmu@example.com"
          className="inline-block px-8 py-4 border-2 border-[#FFFFFF] text-[#FFFFFF] font-bold text-lg rounded-full hover:bg-[#FFFFFF] hover:text-[#111111] transition-all duration-300 mb-20"
        >
          Say Hello
        </a>
      </div>

      {/* Minimalist Footer */}
      <footer className="w-full border-t border-[#AAAAAA]/20 pt-8 pb-8 flex flex-col items-center justify-center mt-auto">
        {/* Social Links */}
        <div className="flex gap-6 mb-4">
          <a
            href="https://github.com/username-kamu"
            target="_blank"
            rel="noreferrer"
            className="text-[#AAAAAA] hover:text-[#FFFFFF] transition-colors"
          >
            GitHub
          </a>
          <a
            href="https://linkedin.com/in/username-kamu"
            target="_blank"
            rel="noreferrer"
            className="text-[#AAAAAA] hover:text-[#FFFFFF] transition-colors"
          >
            LinkedIn
          </a>
          <a
            href="https://tiktok.com/@username-kamu"
            target="_blank"
            rel="noreferrer"
            className="text-[#AAAAAA] hover:text-[#FFFFFF] transition-colors"
          >
            TikTok
          </a>
        </div>

        <p className="text-sm text-[#AAAAAA]/60">
          Designed & Built by Muhammad Sajid Izzulhaq ©{" "}
          {new Date().getFullYear()}
        </p>
      </footer>
    </section>
  );
}
