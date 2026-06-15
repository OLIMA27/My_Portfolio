const highlights = [
  { icon: "🎓", title: "B.E. CSE · CGPA 8.2", sub: "TJS Engineering College" },
  { icon: "📍", title: "Tamil Nadu, India", sub: "Gummidipoondi" },
  { icon: "💼", title: "Inetz Technologies", sub: "MERN Intern · Nov 2025–Present" },
  { icon: "🚀", title: "3 Live Projects", sub: "Deployed on Vercel" },
];

const stats = [
  { n: "95+", l: "Lighthouse performance score", icon: "⚡" },
  { n: "5+", l: "Screen sizes — true mobile-first", icon: "📱" },
  { n: "8+", l: "Responsive pages built at internship", icon: "🛠️" },
  { n: "11", l: "Public repos on GitHub", icon: "📦" },
];

export default function About() {
  return (
    <section
      id="about"
      className="py-20 px-[6vw] bg-[#fff5ec] relative overflow-hidden"
    >
      <div className="absolute top-[-200px] right-[-200px] w-[500px] h-[500px] rounded-full bg-[radial-gradient(circle,rgba(253,232,212,0.4)_0%,transparent_70%)] pointer-events-none" />

      <span className="inline-block text-[0.71rem] font-bold tracking-[0.14em] uppercase text-orange-500 bg-[#fff3ea] border border-[#f5c9a4] rounded-full px-3 py-1 mb-2">
        Who I am
      </span>

      <h2 className="font-serif font-extrabold text-[clamp(1.9rem,3.5vw,2.8rem)] tracking-tight mb-1">
        About Me
      </h2>

      <div className="w-11 h-1 bg-gradient-to-r from-orange-500 to-orange-400 rounded-sm mb-10" />

      <div className="grid md:grid-cols-2 gap-16 items-start">
        {/* Left */}
        <div>
          <p className="text-[#7a6859] font-light leading-[1.92] mb-4 text-[0.97rem]">
            I'm <strong className="text-[#1c1814] font-semibold">Olima H</strong> —
            a Frontend Developer based in Gummidipoondi, Tamil Nadu, who turns
            design ideas into fast, responsive web experiences people actually
            enjoy using.
          </p>

          <p className="text-[#7a6859] font-light leading-[1.92] mb-4 text-[0.97rem]">
            Currently completing my{" "}
            <strong className="text-[#1c1814] font-semibold">
              B.E. Computer Science Engineering
            </strong>{" "}
            at T.J.S Engineering College (2022–2026) with a CGPA of{" "}
            <strong className="text-[#1c1814] font-semibold">8.2 / 10</strong>,
            while putting theory into practice through hands-on internship work.
          </p>

          <p className="text-[#7a6859] font-light leading-[1.92] mb-4 text-[0.97rem]">
            At{" "}
            <strong className="text-[#1c1814] font-semibold">
              Inetz Technologies, Chennai
            </strong>
            , I've shipped 8+ production-ready responsive pages and I'm now
            growing into full-stack — building REST APIs with Node.js,
            Express.js, and MongoDB.
          </p>

          <div className="grid grid-cols-2 gap-3 mt-7">
            {highlights.map((h) => (
              <div
                key={h.title}
                className="bg-white border border-[#f0ddd0] border-l-[3px] border-l-orange-500 rounded-[13px] p-4 flex items-start gap-3 hover:shadow-[0_6px_20px_rgba(232,98,26,0.09)] hover:-translate-y-0.5 transition-all duration-200"
              >
                <span className="text-lg mt-0.5 flex-shrink-0">
                  {h.icon}
                </span>

                <div>
                  <span className="text-[0.83rem] font-semibold text-[#1c1814] block mb-0.5">
                    {h.title}
                  </span>

                  <span className="text-[0.73rem] text-[#7a6859]">
                    {h.sub}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right */}
        <div className="flex flex-col gap-3">
          {stats.map((s) => (
            <div
              key={s.l}
              className="bg-white border border-[#f0ddd0] rounded-[16px] p-5 flex items-center gap-4 hover:translate-x-1.5 hover:shadow-[0_6px_24px_rgba(232,98,26,0.09)] hover:border-[#e8c9b4] transition-all duration-200"
            >
              <div className="w-11 h-11 rounded-[13px] bg-gradient-to-br from-[#fde8d4] to-[#f5c5a0] flex items-center justify-center text-2xl flex-shrink-0">
                {s.icon}
              </div>

              <div>
                <span className="font-serif font-extrabold text-[1.45rem] text-orange-500 block leading-none">
                  {s.n}
                </span>

                <span className="text-[0.76rem] text-[#7a6859] mt-0.5 block">
                  {s.l}
                </span>
              </div>
            </div>
          ))}

         <a
  href="/Olima H Resume.pdf"
  target="_blank"
  rel="noreferrer"
  className="mt-1 flex items-center justify-center gap-2 bg-gradient-to-br from-orange-500 to-orange-400 text-white rounded-[13px] py-3.5 text-[0.92rem] font-semibold no-underline shadow-[0_6px_20px_rgba(232,98,26,0.22)] hover:-translate-y-0.5 hover:shadow-[0_12px_30px_rgba(232,98,26,0.3)] transition-all duration-200"
>
  📄 View Resume
</a>
        </div>
      </div>
    </section>
  );
}