"use client";

import {
  AnimatePresence,
  motion,
  useSpring,
} from "framer-motion";
import { Brain, Cpu, ExternalLink, Github, Globe } from "lucide-react";
import { forwardRef, useState, type MouseEvent } from "react";
import {
  profile,
  projectFilters,
  projects,
  type Project,
  type ProjectCategory,
} from "../data";

const categoryIcon = { ai: Brain, web: Globe, systems: Cpu } as const;

// forwardRef is required: AnimatePresence "popLayout" measures its children.
const ProjectCard = forwardRef<HTMLElement, { project: Project }>(
  function ProjectCard({ project }, ref) {
  const rotateX = useSpring(0, { stiffness: 200, damping: 20 });
  const rotateY = useSpring(0, { stiffness: 200, damping: 20 });
  const Icon = categoryIcon[project.categories[0]];

  const onMove = (event: MouseEvent<HTMLElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    const px = (event.clientX - rect.left) / rect.width - 0.5;
    const py = (event.clientY - rect.top) / rect.height - 0.5;
    rotateY.set(px * 8);
    rotateX.set(-py * 8);
  };

  const reset = () => {
    rotateX.set(0);
    rotateY.set(0);
  };

  return (
    <motion.article
      ref={ref}
      layout
      className="project-card glass-card"
      initial={{ opacity: 0, scale: 0.92, y: 20 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.92 }}
      transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
      style={{ rotateX, rotateY, transformPerspective: 900 }}
      onMouseMove={onMove}
      onMouseLeave={reset}
    >
      <div className="project-top">
        <span className="project-icon">
          <Icon size={18} />
        </span>
        <span className={`project-badge ${project.live ? "live" : ""}`}>
          {project.live && <span className="status-dot" />}
          {project.badge}
        </span>
      </div>

      <h3>{project.title}</h3>
      <p className="project-tagline">{project.tagline}</p>
      <p className="project-description">{project.description}</p>

      <ul className="project-tags">
        {project.tags.map((tag) => (
          <li key={tag}>{tag}</li>
        ))}
      </ul>

      <div className="project-links">
        <a href={project.repo} target="_blank" rel="noreferrer">
          <Github size={15} /> Code
        </a>
        {project.live && (
          <a href={project.live} target="_blank" rel="noreferrer">
            <ExternalLink size={15} /> Live site
          </a>
        )}
      </div>
    </motion.article>
  );
  }
);

export default function Projects() {
  const [filter, setFilter] = useState<"all" | ProjectCategory>("all");

  const visible =
    filter === "all"
      ? projects
      : projects.filter((project) => project.categories.includes(filter));

  return (
    <>
      <div className="project-filters" role="tablist" aria-label="Filter projects">
        {projectFilters.map((item) => (
          <button
            key={item.id}
            role="tab"
            aria-selected={filter === item.id}
            className={`filter-button ${filter === item.id ? "active" : ""}`}
            onClick={() => setFilter(item.id)}
          >
            {filter === item.id && (
              <motion.span
                layoutId="filter-pill"
                className="filter-pill"
                transition={{ type: "spring", stiffness: 380, damping: 30 }}
              />
            )}
            <span>{item.label}</span>
          </button>
        ))}
      </div>

      <motion.div layout className="projects-grid">
        <AnimatePresence mode="popLayout">
          {visible.map((project) => (
            <ProjectCard key={project.title} project={project} />
          ))}
        </AnimatePresence>
      </motion.div>

      <div className="projects-more">
        <a href={profile.github} target="_blank" rel="noreferrer">
          <Github size={16} /> More on GitHub · @{profile.githubHandle}
        </a>
      </div>
    </>
  );
}
