import { useState, useEffect } from "react";

export default function Hero() {
  const roles = [
    "Frontend Developer",
    "React.js Developer",
    "MERN Stack Developer",
  ];

  const [roleIndex, setRoleIndex] = useState(0);
  const [displayText, setDisplayText] = useState("");

  useEffect(() => {
    let charIndex = 0;

    const typing = setInterval(() => {
      setDisplayText(roles[roleIndex].slice(0, charIndex + 1));
      charIndex++;

      if (charIndex === roles[roleIndex].length) {
        clearInterval(typing);

        setTimeout(() => {
          setRoleIndex((prev) => (prev + 1) % roles.length);
          setDisplayText("");
        }, 1200);
      }
    }, 100);

    return () => clearInterval(typing);
  }, [roleIndex]);

  return (
    <section className="min-h-screen grid md:grid-cols-[1.1fr_0.9fr] items-center gap-16 px-[6vw] pt-36 pb-20 relative overflow-hidden bg-[#fffaf5]">
      
      {/* Background blobs */}
      <div className="absolute top-[-120px] right-[-80px] w-[560px] h-[560px] rounded-full bg-[radial-gradient(circle,rgba(253,232,212,0.65)_0%,transparent_70%)] pointer-events-none" />
      <div className="absolute bottom-[-100px] left-[-100px] w-[400px] h-[400px] rounded-full bg-[radial-gradient(circle,rgba(255,240,224,0.75)_0%,transparent_70%)] pointer-events-none" />

      {/* LEFT SIDE */}
      <div className="relative z-10">

        {/* Badge */}
        <div className="inline-flex items-center gap-2 bg-[#fff3ea] border border-[#f5c9a4] rounded-full px-4 py-1.5 text-[0.73rem] text-orange-500 font-bold tracking-widest uppercase mb-5">
          <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
          Open to Work · Available Now
        </div>

        {/* Name */}
        <p className="text-[1.05rem] text-[#7a6859] mb-1 flex items-center gap-2">
          👋 Hi, I'm
        </p>

        <h1 className="font-serif font-extrabold text-[clamp(2.8rem,5vw,4.6rem)] leading-[1.06] mb-2">
          <span className="bg-gradient-to-r from-orange-500 to-[#f5924a] bg-clip-text text-transparent">
            Olima H
          </span>
        </h1>

        {/* Animated roles */}
        <div className="h-8 flex items-center mb-2">
          <span className="text-orange-500 font-bold text-xl">
            {displayText}
            <span className="animate-pulse">|</span>
          </span>
        </div>

        <div className="w-14 h-1 bg-gradient-to-r from-orange-500 to-orange-400 rounded-full my-5" />

        {/* Description */}
        <p className="text-[0.97rem] text-[#7a6859] max-w-[490px] leading-[1.95] mb-8">
          With experience in <b>React.js</b>, <b>Node.js</b>, <b>Express.js</b>, and{" "}
          <b>MongoDB</b>, I build responsive full-stack web apps.
        </p>

        {/* Buttons */}
        <div className="flex gap-3 flex-wrap mb-10">
          <a
            href="#projects"
            className="bg-orange-500 text-white rounded-[11px] px-6 py-3 font-semibold shadow-md hover:-translate-y-0.5 transition"
          >
            View My Work
          </a>

          <a
            href="#about"
            className="border border-orange-300 rounded-[11px] px-5 py-3 hover:bg-orange-50 hover:text-orange-500 transition"
          >
            About Me
          </a>

          <a
            href="https://github.com/OLIMA27"
            target="_blank"
            rel="noreferrer"
            className="border border-orange-300 rounded-[11px] px-5 py-3 hover:bg-orange-50 hover:text-orange-500 transition"
          >
            GitHub ↗
          </a>
        </div>

        {/* Stats */}
        <div className="flex gap-10 pt-6 border-t border-[#f0ddd0] flex-wrap">
          {[
            { n: "3+", l: "Live Projects" },
            { n: "95+", l: "Lighthouse Score" },
            { n: "8.2", l: "CGPA" },
            { n: "11", l: "GitHub Repos" },
          ].map((s) => (
            <div key={s.l}>
              <span className="text-orange-500 text-2xl font-bold">
                {s.n}
              </span>
              <p className="text-xs text-[#7a6859]">{s.l}</p>
            </div>
          ))}
        </div>
      </div>

      {/* RIGHT SIDE - PHOTO */}
      <div className="flex justify-center items-center">
        <div className="w-[270px] h-[270px] rounded-full bg-gradient-to-br from-orange-500 via-[#f5924a] to-[#fde8d4] p-1 shadow-lg">
          <div className="w-full h-full rounded-full bg-white p-1 overflow-hidden">
            <img
              src="/dudububu.jpg"
              alt="profile"
              className="w-full h-full object-cover rounded-full"
            />
          </div>
        </div>
      </div>

    </section>
  );
}