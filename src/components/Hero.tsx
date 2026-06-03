import { ArrowDown, Github, Linkedin, Mail } from 'lucide-react';
import profilePhoto from '../assets/Profile Gwehj.webp'; 

export default function Hero() {
  const handleScroll = (href: string) => {
    const el = document.getElementById(href.replace('#', ''));
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="home"
      className="min-h-screen flex items-center relative overflow-hidden"
    >
      {/* Subtle grid background */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage:
            'linear-gradient(#F5F5F5 1px, transparent 1px), linear-gradient(90deg, #F5F5F5 1px, transparent 1px)',
          backgroundSize: '64px 64px',
        }}
      />
      {/* Green glow */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-[#22C55E]/5 rounded-full blur-3xl pointer-events-none" />

      <div className="relative max-w-6xl mx-auto px-5 sm:px-8 w-full pt-24 pb-16">
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-16">
          {/* Left content */}
          <div className="flex-1 text-center lg:text-left">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-[#242424] bg-[#141414] mb-6">
              <span className="w-2 h-2 rounded-full bg-[#22C55E] animate-pulse" />
              <span className="text-xs text-[#A3A3A3] font-medium tracking-wide">
                Open to opportunities
              </span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-[#F5F5F5] leading-[1.1] tracking-tight mb-4">
              Muhammad Fadly
              <br />
              <span className="text-[#22C55E]">Switanto</span>
            </h1>

            <p className="text-lg sm:text-xl text-[#A3A3A3] font-normal leading-relaxed mb-3 max-w-xl mx-auto lg:mx-0">
              Information Systems Graduate
            </p>
            <p className="text-base text-[#A3A3A3] leading-relaxed mb-8 max-w-xl mx-auto lg:mx-0">
              Building Practical Digital Solutions Through Frontend Development,
              IoT Integration, and Data Visualization
            </p>

            <p className="text-sm text-[#A3A3A3] leading-relaxed mb-10 max-w-lg mx-auto lg:mx-0 border-l-2 border-[#22C55E]/40 pl-4">
              Graduated from President University with hands-on experience
              developing production monitoring dashboards integrated with IoT
              machine data. Experienced in React.js, Tailwind CSS, UI/UX Design,
              and data visualization.
            </p>

            <div className="flex flex-col sm:flex-row items-center lg:items-start gap-4 justify-center lg:justify-start">
              <button
                onClick={() => handleScroll('#projects')}
                className="w-full sm:w-auto px-6 py-3 rounded-lg bg-[#22C55E] text-[#0B0B0B] font-semibold text-sm hover:bg-[#16a34a] transition-all duration-200 hover:shadow-lg hover:shadow-[#22C55E]/20 active:scale-95"
              >
                View Projects
              </button>
              <a
                href="#"
                className="w-full sm:w-auto px-6 py-3 rounded-lg border border-[#242424] text-[#F5F5F5] font-semibold text-sm hover:border-[#22C55E]/50 hover:text-[#22C55E] transition-all duration-200 text-center"
              >
                Download CV
              </a>
            </div>

            <div className="flex items-center gap-4 mt-8 justify-center lg:justify-start">
              <a
                href="mailto:muhammadfadlyswitanto@gmail.com"
                className="text-[#A3A3A3] hover:text-[#22C55E] transition-colors"
                aria-label="Email"
              >
                <Mail size={18} />
              </a>
              <a
                href="https://www.linkedin.com/in/muhammad-fadly-switanto-146391315"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#A3A3A3] hover:text-[#22C55E] transition-colors"
                aria-label="LinkedIn"
              >
                <Linkedin size={18} />
              </a>
              <a
                href="https://github.com/MuhammadFadlySwitanto"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#A3A3A3] hover:text-[#22C55E] transition-colors"
                aria-label="GitHub"
              >
                <Github size={18} />
              </a>
            </div>
          </div>

          {/* Right — profile placeholder */}
          <div className="flex-shrink-0 relative">
            <div className="w-56 h-56 sm:w-64 sm:h-64 lg:w-72 lg:h-72 rounded-full bg-[#141414] border-2 border-[#242424] relative overflow-hidden flex items-center justify-center">
              {/* Placeholder ring decoration */}
              {/* <div className="absolute inset-3 rounded-full border border-[#242424]" /> */}
              <div className="absolute inset-6 rounded-full border border-[#22C55E]/10" />
              {/* Initials placeholder */}
              {/* <span className="text-4xl font-bold text-[#242424] select-none z-10">
                MFS
              </span> */}
              <img
                src={profilePhoto}
                alt="Muhammad Fadly Switanto"
                className="w-full h-full object-cover object-[50%_15%]"
              />

            </div>
            {/* Outer glow ring */}
            <div className="absolute inset-0 rounded-full border-2 border-[#22C55E]/20 scale-110 pointer-events-none" />
            {/* Replace this div with an <img> tag when you have a photo */}
          </div>
        </div>

        {/* Scroll cue */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 hidden lg:flex flex-col items-center gap-2 text-[#A3A3A3]">
          <span className="text-xs tracking-widest uppercase">Scroll</span>
          <ArrowDown size={14} className="animate-bounce" />
        </div>
      </div>
    </section>
  );
}
