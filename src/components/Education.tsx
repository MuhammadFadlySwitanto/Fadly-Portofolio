import { GraduationCap, Award } from 'lucide-react';
import { useInView } from '../hooks/useInView';
import { SectionLabel } from './About';
import { coursework, currentlyLearning } from '../data/portfolio';

export default function Education() {
  const { ref, inView } = useInView();

  return (
    <section id="education" className="py-24 bg-[#0B0B0B]">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div
          ref={ref}
          className={`transition-all duration-700 ${
            inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <SectionLabel>Education</SectionLabel>
          <h2 className="text-3xl sm:text-4xl font-bold text-[#F5F5F5] tracking-tight mb-12">
            Academic Background
          </h2>

          <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
            {/* Education Card */}
            <div className="lg:col-span-3 rounded-2xl bg-[#141414] border border-[#242424] p-6 sm:p-8 hover:border-[#22C55E]/30 transition-all duration-300">
              <div className="flex items-start gap-4 mb-6">
                <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-[#22C55E]/10 border border-[#22C55E]/20 flex items-center justify-center">
                  <GraduationCap size={20} className="text-[#22C55E]" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-[#F5F5F5]">
                    President University
                  </h3>
                  <p className="text-sm text-[#A3A3A3] mt-0.5">
                    Bachelor of Information Systems
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3 mb-6">
                <div className="p-3 rounded-xl bg-[#0B0B0B] border border-[#242424]">
                  <p className="text-xs text-[#A3A3A3] mb-1">GPA</p>
                  <p className="text-xl font-bold text-[#22C55E]">3.79</p>
                  <p className="text-xs text-[#A3A3A3]">out of 4.00</p>
                </div>
                <div className="p-3 rounded-xl bg-[#0B0B0B] border border-[#242424] flex flex-col justify-center">
                  <div className="flex items-center gap-2">
                    <Award size={14} className="text-[#22C55E]" />
                    <p className="text-sm font-semibold text-[#F5F5F5]">
                      Cum Laude
                    </p>
                  </div>
                  <p className="text-xs text-[#A3A3A3] mt-1">Achievement</p>
                </div>
              </div>

              <div>
                <p className="text-xs font-semibold text-[#A3A3A3] uppercase tracking-wider mb-3">
                  Relevant Coursework
                </p>
                <div className="flex flex-wrap gap-2">
                  {coursework.map((course) => (
                    <span
                      key={course}
                      className="px-2.5 py-1 text-xs rounded-lg bg-[#0B0B0B] border border-[#242424] text-[#A3A3A3] font-medium"
                    >
                      {course}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Currently Learning */}
            <div className="lg:col-span-2 rounded-2xl bg-[#141414] border border-[#242424] p-6 sm:p-8">
              <p className="text-xs font-semibold text-[#22C55E] uppercase tracking-widest mb-1">
                Currently Learning
              </p>
              <h3 className="text-lg font-semibold text-[#F5F5F5] mb-6">
                Expanding Skills
              </h3>
              <div className="space-y-3">
                {currentlyLearning.map((item, i) => (
                  <div
                    key={item}
                    className="flex items-center gap-3 p-3 rounded-xl bg-[#0B0B0B] border border-[#242424] hover:border-[#22C55E]/20 transition-all duration-200"
                  >
                    <div className="w-6 h-6 rounded-md bg-[#22C55E]/10 border border-[#22C55E]/20 flex items-center justify-center flex-shrink-0">
                      <span className="text-[#22C55E] text-xs font-bold">
                        {String(i + 1).padStart(2, '0')}
                      </span>
                    </div>
                    <span className="text-sm text-[#A3A3A3] font-medium">
                      {item}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
