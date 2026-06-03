import { useInView } from '../hooks/useInView';

function SectionLabel({ children }: { children: string }) {
  return (
    <div className="flex items-center gap-3 mb-3">
      <span className="text-xs font-semibold tracking-widest uppercase text-[#22C55E]">
        {children}
      </span>
      <div className="h-px flex-1 bg-[#242424]" />
    </div>
  );
}

export { SectionLabel };

export default function About() {
  const { ref, inView } = useInView();

  return (
    <section id="about" className="py-24 bg-[#0B0B0B]">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div
          ref={ref}
          className={`transition-all duration-700 ${
            inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <SectionLabel>About Me</SectionLabel>
          <h2 className="text-3xl sm:text-4xl font-bold text-[#F5F5F5] tracking-tight mb-12">
            Who I Am
          </h2>

          <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 lg:gap-12">
            <div className="lg:col-span-3 space-y-5">
              <p className="text-[#A3A3A3] leading-[1.85] text-base">
                I am an Information Systems graduate with internship experience
                at Kalbe Group, where I contributed to developing a production
                monitoring dashboard integrated with IoT machine data.
              </p>
              <p className="text-[#A3A3A3] leading-[1.85] text-base">
                My interests span frontend development, UI/UX design, IoT
                systems, and data analytics. I enjoy building practical
                solutions that combine usability, technology, and real-world
                business needs.
              </p>
              <p className="text-[#A3A3A3] leading-[1.85] text-base">
                I continuously improve my skills through personal projects,
                certifications, and hands-on experimentation with modern
                technologies.
              </p>
            </div>

            <div className="lg:col-span-2 grid grid-cols-2 gap-4">
              {[
                { label: 'Degree', value: 'B.Sc. Information Systems' },
                { label: 'GPA', value: '3.79 / 4.00' },
                { label: 'University', value: 'President University' },
                { label: 'Graduation', value: 'Cum Laude' },
              ].map((item) => (
                <div
                  key={item.label}
                  className="p-4 rounded-xl bg-[#141414] border border-[#242424]"
                >
                  <p className="text-xs text-[#A3A3A3] mb-1 font-medium">
                    {item.label}
                  </p>
                  <p className="text-sm font-semibold text-[#F5F5F5] leading-snug">
                    {item.value}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
