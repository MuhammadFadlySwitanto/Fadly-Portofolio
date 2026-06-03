import { ExternalLink, Github } from 'lucide-react';
import { useInView } from '../hooks/useInView';
import { SectionLabel } from './About';
import { projects } from '../data/portfolio';

function ProjectCard({
  project,
  index,
}: {
  project: (typeof projects)[0];
  index: number;
}) {
  const { ref, inView } = useInView(0.1);

  return (
    <div
      ref={ref}
      className={`transition-all duration-700 ${
        inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
      }`}
      style={{ transitionDelay: `${index * 100}ms` }}
    >
      <div className="rounded-2xl bg-[#141414] border border-[#242424] overflow-hidden hover:border-[#22C55E]/30 transition-all duration-300 group h-full flex flex-col">
        {/* Image placeholder */}
        <div className="w-full h-44 bg-[#1a1a1a] relative overflow-hidden flex-shrink-0">
          <div className="absolute inset-0 flex items-center justify-center">
            {/* <div className="text-center">
              <div className="w-12 h-12 rounded-xl bg-[#242424] mx-auto mb-2 flex items-center justify-center">
                <div className="w-5 h-5 rounded-sm bg-[#333]" />
              </div>
              <p className="text-xs text-[#333] font-medium">
                Add project image
              </p>
            </div> */}
            <img
              src={project.image}
              alt={project.title}
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
          </div>
          {/* Skeleton shimmer overlay */}
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-[#F5F5F5]/[0.02] to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
        </div>

        <div className="p-5 flex flex-col flex-1">
          <h3 className="text-base font-semibold text-[#F5F5F5] mb-2 leading-snug">
            {project.title}
          </h3>
          <p className="text-sm text-[#A3A3A3] leading-relaxed mb-4 flex-1">
            {project.description}
          </p>

          <div className="flex flex-wrap gap-1.5 mb-4">
            {project.tags.map((tag) => (
              <span
                key={tag}
                className="px-2 py-0.5 text-xs rounded-md bg-[#0B0B0B] border border-[#242424] text-[#A3A3A3] font-medium"
              >
                {tag}
              </span>
            ))}
          </div>

          <div className="flex gap-3 mt-auto">
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 text-xs font-medium text-[#A3A3A3] hover:text-[#F5F5F5] transition-colors"
            >
              <Github size={13} />
              GitHub
            </a>
            {/* <a
              href={project.demo}
              className="flex items-center gap-1.5 text-xs font-medium text-[#A3A3A3] hover:text-[#22C55E] transition-colors"
            >
              <ExternalLink size={13} />
              Live Demo
            </a> */}
          </div>
        </div>
      </div>
    </div>
  );
}

export default function Projects() {
  const { ref, inView } = useInView();

  return (
    <section id="projects" className="py-24 bg-[#0B0B0B]">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div
          ref={ref}
          className={`transition-all duration-700 mb-12 ${
            inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <SectionLabel>Projects</SectionLabel>
          <h2 className="text-3xl sm:text-4xl font-bold text-[#F5F5F5] tracking-tight">
            Selected Work
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 gap-5">
          {projects.map((project, i) => (
            <ProjectCard key={project.id} project={project} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
