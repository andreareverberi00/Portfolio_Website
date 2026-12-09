import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { getProjects } from "./utils/markdownLoader";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { useSectionNavigation } from "../hooks/useSectionNavigation";
import { useLanguage } from "../context/LanguageContext";

export default function AllProjects() {
  const navigate = useNavigate();
  const projects = getProjects();
  const scrollToSection = useSectionNavigation();
  const { copy } = useLanguage();
  const { allProjects, projects: projectsCopy } = copy;
  const tags = Array.from(new Set(projects.flatMap((project) => project.tags))).slice(0, 8);

  return (
    <div className="min-h-screen py-28">
      <div className="container mx-auto px-4 space-y-12">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <motion.button
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            onClick={() => navigate("/")}
            className="text-violet-300 hover:text-white flex items-center gap-2 text-sm uppercase tracking-[0.3em]"
          >
            <ArrowLeft size={16} />
            {allProjects.backLabel}
          </motion.button>
          <p className="text-gray-400 text-sm">{allProjects.statsLabel}: {projects.length}</p>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-6 text-center max-w-3xl mx-auto"
        >
          <h2 className="text-4xl font-bold">{allProjects.title}</h2>
          <p className="text-gray-400">
            {allProjects.description}
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            {tags.map((tag) => (
              <span
                key={tag}
                className="rounded-full border border-white/10 px-4 py-1 text-xs uppercase tracking-[0.3em] text-gray-300"
              >
                {tag}
              </span>
            ))}
          </div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <motion.article
              key={project.slug}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0, transition: { delay: index * 0.05 } }}
              onClick={() => navigate(`/project/${project.slug}`)}
              className="group cursor-pointer rounded-3xl overflow-hidden border border-white/10 bg-white/5 shadow-xl shadow-black/30"
            >
              <div className="relative h-64 overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
                <div className="absolute bottom-4 left-4 text-sm text-gray-200">
                  {project.details.engine}
                </div>
              </div>

              <div className="p-6 space-y-4">
                <div className="flex items-center justify-between text-sm text-gray-400">
                  <span>{project.details.role}</span>
                  <span className="inline-flex items-center gap-1 text-violet-300">
                    {projectsCopy.caseStudyLabel}
                    <ArrowUpRight size={14} />
                  </span>
                </div>
                <h3 className="text-3xl font-semibold text-white">{project.title}</h3>
                <p className="text-gray-300">{project.description}</p>
                <div className="flex flex-wrap gap-2">
                  {(project.demoNotice ? project.tags : project.tags.slice(0, 3)).map((tag) => (
                    <span key={tag} className="rounded-full bg-white/10 px-3 py-1 text-xs uppercase tracking-[0.3em]">
                      {tag}
                    </span>
                  ))}
                </div>
                {project.demoNotice && project.demoUrl && (
                  <div className="space-y-3">
                    <p className="text-sm text-gray-400">{project.demoNotice}</p>
                    <a
                      href={project.demoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(event) => event.stopPropagation()}
                      className="inline-flex items-center gap-2 rounded-full bg-violet-600 px-5 py-2 text-sm font-semibold text-white hover:bg-violet-700 transition-colors"
                    >
                      {project.demoCta || projectsCopy.caseStudyLabel}
                      <ArrowUpRight size={16} />
                    </a>
                  </div>
                )}
              </div>
            </motion.article>
          ))}
        </div>

        <div className="rounded-3xl border border-white/10 bg-white/5 p-8 text-center space-y-4">
          <h3 className="text-2xl font-semibold">{allProjects.ctaTitle}</h3>
          <p className="text-gray-400">
            {allProjects.ctaDescription}
          </p>
          <button
            onClick={() => scrollToSection("contact")}
            className="inline-flex items-center gap-2 rounded-full bg-violet-600 px-6 py-3 font-semibold text-white"
          >
            {allProjects.ctaButton}
            <ArrowUpRight size={16} />
          </button>
        </div>
      </div>
    </div>
  );
}
