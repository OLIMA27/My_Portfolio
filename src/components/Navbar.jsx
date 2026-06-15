import { useState, useEffect } from "react";

const links = [
  "About",
  "Skills",
  "Projects",
  "Experience",
  "Education",
  "Contact",
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-[5vw] h-[68px] bg-[rgba(255,250,245,0.95)] backdrop-blur-xl border-b border-[#f0ddd0] transition-shadow duration-300 ${
          scrolled ? "shadow-[0_2px_32px_rgba(232,98,26,0.1)]" : ""
        }`}
      >
        {/* Logo */}
        <a href="#" className="flex items-center gap-2.5 no-underline">
          <div className="w-9 h-9 rounded-[11px] bg-gradient-to-br from-orange-500 to-orange-400 flex items-center justify-center font-serif font-extrabold text-white text-base shadow-[0_4px_12px_rgba(232,98,26,0.3)]">
            O
          </div>
          <span className="font-serif font-extrabold text-[1.1rem] text-[#1c1814]">
            Olima <span className="text-orange-500">H</span>
          </span>
        </a>

        {/* Desktop links */}
        <ul className="hidden md:flex gap-1 list-none bg-[#fff3ea] border border-[#f0ddd0] rounded-full px-1.5 py-1.5">
          {links.map((l) => (
            <li key={l}>
              <a
                href={`#${l.toLowerCase()}`}
                className="text-[#7a6859] no-underline text-[0.82rem] font-medium px-4 py-1.5 rounded-full hover:bg-white hover:text-orange-500 hover:shadow-[0_1px_8px_rgba(232,98,26,0.14)] transition-all duration-200"
              >
                {l}
              </a>
            </li>
          ))}
        </ul>

        {/* Right buttons */}
        <div className="hidden md:flex items-center gap-3">
         <a
  href="/Olima H Resume.pdf"
  target="_blank"
  rel="noreferrer"
  className="bg-[#fff3ea] text-orange-500 border border-[#e8c9b4] rounded-[9px] px-4 py-2 text-[0.82rem] font-semibold no-underline hover:bg-[#fde8d4] hover:border-orange-500 transition-all duration-200"
>
  📄 Resume
</a>

        <a
  href="#contact"
  className="bg-gradient-to-br from-orange-500 to-orange-400 text-white rounded-[9px] px-4 py-2 text-[0.82rem] font-semibold no-underline shadow-[0_4px_14px_rgba(232,98,26,0.25)] hover:shadow-[0_8px_20px_rgba(232,98,26,0.32)] hover:-translate-y-0.5 transition-all duration-200"
>
  Hire Me ✉
</a>
        </div>

        {/* Mobile toggle */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="md:hidden border border-[#f0ddd0] rounded-lg px-2.5 py-1.5 text-[#1c1814] bg-transparent"
        >
          ☰
        </button>
      </nav>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="fixed top-[68px] left-0 right-0 z-40 bg-[rgba(255,250,245,0.98)] backdrop-blur-xl border-b border-[#f0ddd0] flex flex-col px-[5vw] py-4 gap-2">
          {links.map((l) => (
            <a
              key={l}
              href={`#${l.toLowerCase()}`}
              onClick={() => setMenuOpen(false)}
              className="text-[#1c1814] no-underline text-[0.95rem] font-medium py-2 border-b border-[#f0ddd0] hover:text-orange-500 transition-colors"
            >
              {l}
            </a>
          ))}

          <a
            href="mailto:olimanasrin0405@gmail.com"
            className="text-orange-500 font-semibold no-underline py-2"
          >
            Hire Me ✉
          </a>
        </div>
      )}
    </>
  );
}