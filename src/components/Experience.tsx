import { Briefcase } from 'lucide-react';
import { useInView } from '../hooks/useInView';
import { SectionLabel } from './About';

const responsibilities = [
  'Developed a production monitoring dashboard',
  'Visualized real-time and historical production data',
  'Integrated IoT machine data using MQTT and REST APIs',
  'Built responsive UI using React.js and Tailwind CSS',
  'Collaborated with IoT and Mechatronics teams',
  'Supported backend integration and API optimization',
];

export default function Experience() {
  const { ref, inView } = useInView();

  return (
    <section id="experience" className="py-24 bg-[#0D0D0D]">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div
          ref={ref}
          className={`transition-all duration-700 ${
            inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <SectionLabel>Experience</SectionLabel>
          <h2 className="text-3xl sm:text-4xl font-bold text-[#F5F5F5] tracking-tight mb-12">
            Work Experience
          </h2>

          <div className="relative">
            {/* Timeline line */}
            <div className="absolute left-5 top-0 bottom-0 w-px bg-[#242424] hidden sm:block" />

            <div className="sm:pl-16 relative">
              {/* Timeline dot */}
              <div className="absolute left-3.5 top-5 w-3 h-3 rounded-full bg-[#22C55E] border-2 border-[#0B0B0B] hidden sm:block" />

              <div className="rounded-2xl bg-[#141414] border border-[#242424] p-6 sm:p-8 hover:border-[#22C55E]/30 transition-all duration-300">
                <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 mb-6">
                  <div className="flex items-start gap-4">
                    <div className="flex-shrink-0 w-11 h-11 rounded-xl bg-[#22C55E]/10 border border-[#22C55E]/20 flex items-center justify-center">
                      <Briefcase size={18} className="text-[#22C55E]" />
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold text-[#F5F5F5] leading-tight">
                        UI/UX Engineer & Front-End Developer Intern
                      </h3>
                      <p className="text-[#22C55E] text-sm font-medium mt-0.5">
                        PT Saka Farma Laboratories (Kalbe Group)
                      </p>
                    </div>
                  </div>
                  <div className="flex-shrink-0">
                    <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-[#22C55E]/10 text-[#22C55E] border border-[#22C55E]/20">
                      Sep 2024 – Jun 2025
                    </span>
                  </div>
                </div>

                <ul className="space-y-2.5">
                  {responsibilities.map((item, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <span className="flex-shrink-0 w-1.5 h-1.5 rounded-full bg-[#22C55E] mt-2" />
                      <span className="text-sm text-[#A3A3A3] leading-relaxed">
                        {item}
                      </span>
                    </li>
                  ))}
                </ul>

                <div className="mt-6 pt-6 border-t border-[#242424] flex flex-wrap gap-2">
                  {['React.js', 'Tailwind CSS', 'MQTT', 'REST API', 'IoT'].map(
                    (tag) => (
                      <span
                        key={tag}
                        className="px-2.5 py-1 text-xs rounded-md bg-[#0B0B0B] border border-[#242424] text-[#A3A3A3] font-medium"
                      >
                        {tag}
                      </span>
                    )
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
