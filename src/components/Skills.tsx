import { useInView } from '../hooks/useInView';
import { SectionLabel } from './About';
import { skillCategories } from '../data/portfolio';

const categoryIcons: Record<string, string> = {
  Frontend: '▦',
  Mobile: '◱',
  'UI/UX': '◈',
  Integration: '⟳',
  Data: '◉',
  Tools: '◧',
};

function SkillCard({
  category,
  skills,
  index,
}: {
  category: string;
  skills: string[];
  index: number;
}) {
  const { ref, inView } = useInView(0.1);

  return (
    <div
      ref={ref}
      className={`transition-all duration-700 ${
        inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
      }`}
      style={{ transitionDelay: `${index * 80}ms` }}
    >
      <div className="rounded-2xl bg-[#141414] border border-[#242424] p-5 h-full hover:border-[#22C55E]/25 transition-all duration-300">
        <div className="flex items-center gap-2.5 mb-4">
          <span className="text-[#22C55E] text-lg leading-none">
            {categoryIcons[category] ?? '◦'}
          </span>
          <h3 className="text-sm font-semibold text-[#F5F5F5]">{category}</h3>
        </div>
        <div className="flex flex-wrap gap-2">
          {skills.map((skill) => (
            <span
              key={skill}
              className="px-2.5 py-1 text-xs rounded-lg bg-[#0B0B0B] border border-[#242424] text-[#A3A3A3] font-medium hover:border-[#22C55E]/30 hover:text-[#F5F5F5] transition-all duration-200 cursor-default"
            >
              {skill}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function Skills() {
  const { ref, inView } = useInView();

  return (
    <section id="skills" className="py-24 bg-[#0D0D0D]">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div
          ref={ref}
          className={`transition-all duration-700 mb-12 ${
            inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <SectionLabel>Skills</SectionLabel>
          <h2 className="text-3xl sm:text-4xl font-bold text-[#F5F5F5] tracking-tight">
            Technical Skills
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {skillCategories.map((cat, i) => (
            <SkillCard
              key={cat.category}
              category={cat.category}
              skills={cat.skills}
              index={i}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
