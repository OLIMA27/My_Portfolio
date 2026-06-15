
const projects = [
  {
    icon: "💸",
    title: "Expense Tracker",
    desc: "Fully responsive expense app with complete CRUD — add, edit, delete, and categorize transactions in real time across 5+ screen sizes.",
    tech: ["React.js", "Tailwind CSS", "React Hooks"],
    live: "https://expensetracker-two-sepia.vercel.app",
    note: "⚡ Lighthouse 95+ · 📱 Mobile-first",
  },
   {
    icon: "🛒",
    title: "E-Commerce Website",
    desc: "A modern online shopping website featuring product listings, responsive layouts, intuitive navigation, and an engaging user experience across all devices.",
    tech: ["React.js", "Tailwind CSS", "JavaScript"],
    live: "https://ecommerce-mystore.vercel.app/",
    note: "🛍️ Shopping Platform · ⚡ Responsive UI",
  },
  {
    icon: "🌍",
    title: "WonderAtlas",
    desc: "A responsive tourism website showcasing famous destinations, temples, parks, beaches, waterfalls, and attractions with interactive popups and a modern user interface.",
    tech: ["HTML5", "CSS3", "JavaScript"],
    live: "https://olima27.github.io/WonderAtlas/",
    note: "🗺️ Tourism Portal · 📱 Responsive Design",
  }
 
];



export default function Projects() {
  return (
    <section id="projects" className="py-20 px-[6vw] bg-[#fff5ec]">
      <span className="inline-block text-[0.71rem] font-bold tracking-[0.14em] uppercase text-orange-500 bg-[#fff3ea] border border-[#f5c9a4] rounded-full px-3 py-1 mb-2">
        What I've built
      </span>

      <h2 className="font-serif font-extrabold text-[clamp(1.9rem,3.5vw,2.8rem)] tracking-tight mb-1">
        Projects
      </h2>

      <div className="w-11 h-1 bg-gradient-to-r from-orange-500 to-orange-400 rounded-sm mb-3" />

      <p className="text-[#7a6859] max-w-[560px] font-light leading-[1.8] text-[0.97rem] mb-8">
        Live production apps deployed on Vercel with full CRUD functionality
        and mobile-first design.
      </p>

      <div className="grid grid-cols-[repeat(auto-fill,minmax(300px,1fr))] gap-5">
        {projects.map((p) => (
          <div
            key={p.title}
            className="bg-white border border-[#f0ddd0] rounded-[18px] overflow-hidden flex flex-col hover:-translate-y-1 hover:shadow-[0_18px_48px_rgba(232,98,26,0.11)] hover:border-[#e8c9b4] transition-all duration-200"
          >
            <div className="px-6 pt-5 pb-4 bg-gradient-to-br from-[#fff3ea] to-white border-b border-[#f0ddd0] flex items-start justify-between">
              <span className="text-4xl leading-none">{p.icon}</span>

              <a
                href={p.live}
                target="_blank"
                rel="noreferrer"
                className="w-8 h-8 bg-white border border-[#f0ddd0] rounded-[9px] flex items-center justify-center text-[#7a6859] no-underline text-sm font-bold hover:bg-orange-500 hover:text-white hover:border-orange-500 hover:-translate-y-0.5 transition-all duration-200"
              >
                ↗
              </a>
            </div>

            <div className="px-6 py-5 flex-1">
              <h3 className="text-[0.98rem] font-bold text-[#1c1814] mb-1.5">
                {p.title}
              </h3>

              <p className="text-[0.84rem] text-[#7a6859] leading-[1.68] mb-4">
                {p.desc}
              </p>

              <div className="flex flex-wrap gap-1.5">
                {p.tech.map((t) => (
                  <span
                    key={t}
                    className="bg-[#fde8d4] border border-[#f5c9a4] rounded-[7px] px-2.5 py-1 text-[0.72rem] text-[#9b3e0c] font-semibold"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>

            <div className="px-6 py-2.5 border-t border-[#f0ddd0] text-[0.75rem] text-[#7a6859] flex items-center gap-1.5">
              {p.note}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}