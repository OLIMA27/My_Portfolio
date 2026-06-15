const education = [
  {
    year: "2022 – 2026",
    degree: "B.E. Computer Science Engineering",
    school: "T.J.S Engineering College, Chennai",
    score: "CGPA: 8.2 / 10",
  },
  {
    year: "2021 – 2022",
    degree: "Higher Secondary (12th Grade)",
    school: "Tamil Nadu State Board",
    score: "Score: 75%",
  },
  {
    year: "2019 – 2020",
    degree: "Secondary (10th Grade)",
    school: "Tamil Nadu State Board",
    score: "Score: 80%",
  },
];

export default function Education() {
  return (
    <section id="education" className="py-20 px-[6vw] bg-[#fff5ec]">
      <span className="inline-block text-[0.71rem] font-bold tracking-[0.14em] uppercase text-orange-500 bg-[#fff3ea] border border-[#f5c9a4] rounded-full px-3 py-1 mb-2">
        My background
      </span>
      <h2 className="font-serif font-extrabold text-[clamp(1.9rem,3.5vw,2.8rem)] tracking-tight mb-1">
        Education
      </h2>
      <div className="w-11 h-1 bg-gradient-to-r from-orange-500 to-orange-400 rounded-sm mb-8" />

      <div className="grid grid-cols-[repeat(auto-fill,minmax(280px,1fr))] gap-4 mt-4">
        {education.map((e) => (
          <div
            key={e.degree}
            className="bg-white border border-[#f0ddd0] rounded-[16px] p-6 relative overflow-hidden hover:shadow-[0_8px_28px_rgba(232,98,26,0.09)] hover:-translate-y-1 transition-all duration-200 before:content-[''] before:absolute before:top-0 before:left-0 before:right-0 before:h-1 before:bg-gradient-to-r before:from-orange-500 before:to-orange-400"
          >
            <p className="text-[0.71rem] text-orange-500 font-bold tracking-[0.07em] uppercase mb-1.5">
              {e.year}
            </p>
            <p className="text-[0.97rem] font-bold text-[#1c1814] mb-1">{e.degree}</p>
            <p className="text-[0.84rem] text-[#7a6859] mb-3">{e.school}</p>
            <span className="inline-block bg-gradient-to-br from-[#fde8d4] to-[#f5c5a0] border border-[#f5c9a4] rounded-[7px] px-3 py-1 text-[0.76rem] text-[#9b3e0c] font-bold">
              {e.score}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}