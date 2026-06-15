
export default function Experience() {
  return (
    <section id="experience" className="py-20 px-[6vw] bg-[#fffaf5]">
      <span className="inline-block text-[0.71rem] font-bold tracking-[0.14em] uppercase text-orange-500 bg-[#fff3ea] border border-[#f5c9a4] rounded-full px-3 py-1 mb-2">
        Where I've worked
      </span>

      <h2 className="font-serif font-extrabold text-[clamp(1.9rem,3.5vw,2.8rem)] tracking-tight mb-1">
        Experience
      </h2>

      <div className="w-11 h-1 bg-gradient-to-r from-orange-500 to-orange-400 rounded-sm mb-8" />

      <div className="relative pl-9 mt-5 before:content-[''] before:absolute before:left-0 before:top-2 before:bottom-2 before:w-0.5 before:bg-gradient-to-b before:from-orange-500 before:to-[rgba(232,98,26,0.15)]">
        {/* Current Internship */}
        <div className="relative mb-10">
          <div className="absolute -left-[2.6rem] top-1 w-3.5 h-3.5 rounded-full bg-gradient-to-br from-orange-500 to-orange-400 border-[3px] border-[#fffaf5] shadow-[0_0_0_3px_rgba(232,98,26,0.2)]" />

          <p className="text-[0.72rem] text-orange-500 font-bold tracking-[0.06em] uppercase mb-1">
            Nov 2025 – Present
          </p>

          <h3 className="font-serif font-extrabold text-[1.05rem] text-[#1c1814] mb-0.5">
            MERN Stack Intern
          </h3>

          <p className="text-[0.86rem] text-[#7a6859] mb-3 flex items-center gap-1.5 before:content-['📍'] before:text-sm">
            Inetz Technologies, Chennai
          </p>

          <div className="bg-white border border-[#f0ddd0] rounded-[16px] p-6 hover:shadow-[0_4px_24px_rgba(232,98,26,0.08)] transition-shadow">
            <ul className="list-none space-y-2">
              {[
                "Built 8+ production-ready responsive web pages using React.js and Tailwind CSS.",
                "Developed mobile-first UI components achieving 95+ Lighthouse performance scores.",
                "Currently learning backend development with Node.js, Express.js, and MongoDB.",
                "Collaborating with the team on REST API integration using Axios.",
                "Deploying live projects on Vercel for production use.",
              ].map((item) => (
                <li
                  key={item}
                  className="text-[0.85rem] text-[#7a6859] pl-5 relative leading-[1.6] before:content-['›'] before:absolute before:left-0 before:text-orange-500 before:font-bold before:text-lg before:leading-[1.4]"
                >
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Previous Internship */}
        <div className="relative mb-10">
          <div className="absolute -left-[2.6rem] top-1 w-3.5 h-3.5 rounded-full bg-gradient-to-br from-orange-500 to-orange-400 border-[3px] border-[#fffaf5] shadow-[0_0_0_3px_rgba(232,98,26,0.2)]" />

          <p className="text-[0.72rem] text-orange-500 font-bold tracking-[0.06em] uppercase mb-1">
            Nov 2024 – Dec 2024
          </p>

          <h3 className="font-serif font-extrabold text-[1.05rem] text-[#1c1814] mb-0.5">
            Frontend Developer Intern
          </h3>

          <p className="text-[0.86rem] text-[#7a6859] mb-3 flex items-center gap-1.5 before:content-['📍'] before:text-sm">
            Inetz Technologies, Chennai
          </p>

          <div className="bg-white border border-[#f0ddd0] rounded-[16px] p-6 hover:shadow-[0_4px_24px_rgba(232,98,26,0.08)] transition-shadow">
            <ul className="list-none space-y-2">
              {[
                "Developed 8+ responsive web pages using HTML5, CSS3, and media queries for mobile and desktop breakpoints.",
                "Improved UI/UX across 4 screens to enhance the user experience and responsiveness.",
                "Collaborated with a 3-member team to complete all project milestones within a 4-week timeline.",
              ].map((item) => (
                <li
                  key={item}
                  className="text-[0.85rem] text-[#7a6859] pl-5 relative leading-[1.6] before:content-['›'] before:absolute before:left-0 before:text-orange-500 before:font-bold before:text-lg before:leading-[1.4]"
                >
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

