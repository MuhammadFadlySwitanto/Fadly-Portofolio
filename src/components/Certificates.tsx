import { Award } from 'lucide-react';
import { useInView } from '../hooks/useInView';
import { SectionLabel } from './About';
import { certificates } from '../data/portfolio';

function CertCard({
  title,
  issuer,
  index,
}: {
  title: string;
  issuer: string;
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
      <div className="flex items-start gap-4 p-4 sm:p-5 rounded-2xl bg-[#141414] border border-[#242424] hover:border-[#22C55E]/30 transition-all duration-300 h-full group">
        {/* Placeholder for certificate badge */}
        <div className="flex-shrink-0 w-10 h-10 rounded-xl bg-[#22C55E]/10 border border-[#22C55E]/20 flex items-center justify-center group-hover:bg-[#22C55E]/15 transition-colors">
          <Award size={16} className="text-[#22C55E]" />
        </div>
        <div className="min-w-0">
          <h3 className="text-sm font-semibold text-[#F5F5F5] leading-snug mb-1">
            {title}
          </h3>
          <p className="text-xs text-[#A3A3A3]">{issuer}</p>
        </div>
      </div>
    </div>
  );
}

export default function Certificates() {
  const { ref, inView } = useInView();

  return (
    <section id="certificates" className="py-24 bg-[#0D0D0D]">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div
          ref={ref}
          className={`transition-all duration-700 mb-12 ${
            inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <SectionLabel>Certifications</SectionLabel>
          <h2 className="text-3xl sm:text-4xl font-bold text-[#F5F5F5] tracking-tight">
            Certifications & Credentials
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {certificates.map((cert, i) => (
            <CertCard
              key={cert.title}
              title={cert.title}
              issuer={cert.issuer}
              index={i}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
