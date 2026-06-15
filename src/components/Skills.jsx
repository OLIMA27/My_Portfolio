const skills = [
  {
    icon: "🎨",
    title: "Frontend Core",
    tags: ["HTML5", "CSS3", "JavaScript ES6+", "React.js"],
    active: true,
  },
  {
    icon: "💨",
    title: "Styling & Design",
    tags: ["Tailwind CSS", "Responsive Design", "Mobile-First"],
    active: true,
  },
  {
    icon: "⚛️",
    title: "React Ecosystem",
    tags: ["React Router", "React Hooks", "useState", "useEffect"],
    active: true,
  },
  {
    icon: "🌱",
    title: "Backend (Learning)",
    tags: ["Node.js", "Express.js", "MongoDB", "REST APIs", "Axios"],
    active: false,
  },
  {
    icon: "🛠️",
    title: "Tools & Workflow",
    tags: ["Git", "GitHub", "VS Code", "Vercel"],
    active: true,
  },
  {
    icon: "🤝",
    title: "Soft Skills",
    tags: ["Problem Solving", "Communication", "Teamwork"],
    active: false,
  },
];

export default function Skills() {
  return (
    <section id="skills" className="py-20 px-[6vw] bg-[#fffaf5]">
      <span className="inline-block text-[0.71rem] font-bold tracking-[0.14em] uppercase text-orange-500 bg-[#fff3ea] border border-[#f5c9a4] rounded-full px-3 py-1 mb-2">
        What I work with
      </span>
      <h2 className="font-serif font-extrabold text-[clamp(1.9rem,3.5vw,2.8rem)] tracking-tight mb-1">
        Technical Skills
      </h2>
      <div className="w-11 h-1 bg-gradient-to-r from-orange-500 to-orange-400 rounded-sm mb-3" />
      <p className="text-[#7a6859] max-w-[560px] font-light leading-[1.8] text-[0.97rem] mb-8">
        A focused skill set built through real internship experience and live production projects.
      </p>

      <div className="grid grid-cols-[repeat(auto-fill,minmax(255px,1fr))] gap-4">
        {skills.map((s) => (
          <div
            key={s.title}
            className="group bg-white border border-[#f0ddd0] rounded-[16px] p-6 relative overflow-hidden hover:border-[#e8c9b4] hover:-translate-y-1 hover:shadow-[0_10px_32px_rgba(232,98,26,0.09)] transition-all duration-200 after:content-[''] after:absolute after:bottom-0 after:left-0 after:right-0 after:h-[3px] after:bg-gradient-to-r after:from-orange-500 after:to-orange-400 after:scale-x-0 after:origin-left after:transition-transform after:duration-300 hover:after:scale-x-100"
          >
            <div className="w-10 h-10 bg-gradient-to-br from-[#fde8d4] to-[#f5c5a0] rounded-[11px] flex items-center justify-center text-lg mb-3.5">
              {s.icon}
            </div>
            <h4 className="text-[0.9rem] font-semibold text-[#1c1814] mb-2.5">{s.title}</h4>
            <div className="flex flex-wrap gap-1.5">
              {s.tags.map((t) => (
                <span
                  key={t}
                  className={`rounded-[7px] px-2.5 py-1 text-[0.73rem] border ${
                    s.active
                      ? "bg-[#fde8d4] border-[#f5c9a4] text-[#9b3e0c] font-semibold"
                      : "bg-[#faf3ee] border-[#f0ddd0] text-[#7a6859]"
                  }`}
                >
                  {t}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}