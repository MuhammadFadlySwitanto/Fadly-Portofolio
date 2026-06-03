import { Mail, Linkedin, Github, ArrowUpRight } from 'lucide-react';
import { useInView } from '../hooks/useInView';
import { SectionLabel } from './About';

const contactLinks = [
  {
    icon: Mail,
    label: 'Email',
    value: 'muhammadfadlyswitanto@gmail.com',
    href: 'mailto:muhammadfadlyswitanto@gmail.com',
    description: 'Send me an email',
  },
  {
    icon: Linkedin,
    label: 'LinkedIn',
    value: 'linkedin.com/in/MuhammadFadlySwitanto',
    href: 'https://www.linkedin.com/in/muhammad-fadly-switanto-146391315',
    description: 'Connect on LinkedIn',
  },
  {
    icon: Github,
    label: 'GitHub',
    value: 'github.com/MuhammadFadlySwitanto',
    href: 'https://github.com/MuhammadFadlySwitanto',
    description: 'View my repositories',
  },
];

export default function Contact() {
  const { ref, inView } = useInView();

  return (
    <section id="contact" className="py-24 bg-[#0B0B0B]">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div
          ref={ref}
          className={`transition-all duration-700 ${
            inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <SectionLabel>Contact</SectionLabel>
          <div className="max-w-2xl mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold text-[#F5F5F5] tracking-tight mb-4">
              Get In Touch
            </h2>
            <p className="text-[#A3A3A3] leading-relaxed">
              I'm open to Frontend Developer, UI/UX Designer, IT Graduate
              Program, or Junior Software Engineer roles. Feel free to reach out
              through any of the channels below.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {contactLinks.map((contact, i) => {
              const Icon = contact.icon;
              return (
                <a
                  key={contact.label}
                  href={contact.href}
                  target={contact.label !== 'Email' ? '_blank' : undefined}
                  rel={
                    contact.label !== 'Email'
                      ? 'noopener noreferrer'
                      : undefined
                  }
                  className={`group p-5 sm:p-6 rounded-2xl bg-[#141414] border border-[#242424] hover:border-[#22C55E]/40 transition-all duration-300 ${
                    inView
                      ? 'opacity-100 translate-y-0'
                      : 'opacity-0 translate-y-8'
                  }`}
                  style={{ transitionDelay: `${i * 100 + 200}ms` }}
                >
                  <div className="flex items-start justify-between mb-4">
                    <div className="w-10 h-10 rounded-xl bg-[#22C55E]/10 border border-[#22C55E]/20 flex items-center justify-center group-hover:bg-[#22C55E]/15 transition-colors">
                      <Icon size={16} className="text-[#22C55E]" />
                    </div>
                    <ArrowUpRight
                      size={14}
                      className="text-[#333] group-hover:text-[#22C55E] transition-colors"
                    />
                  </div>
                  <p className="text-xs text-[#A3A3A3] mb-0.5">
                    {contact.label}
                  </p>
                  <p className="text-sm font-medium text-[#F5F5F5] group-hover:text-[#22C55E] transition-colors truncate">
                    {contact.value}
                  </p>
                  <p className="text-xs text-[#A3A3A3] mt-1">
                    {contact.description}
                  </p>
                </a>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
