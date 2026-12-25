import { useCallback, useMemo, useRef, useState } from 'react';
import { projectFilters, projects } from '../data/projects.js';
import { useGitHubRepos } from '../hooks/useGitHubRepos.js';
import SectionHeader from '../components/common/SectionHeader.jsx';
import Reveal from '../components/common/Reveal.jsx';
import TiltCard from '../components/interactive/TiltCard.jsx';
import ProjectCard from '../components/projects/ProjectCard.jsx';
import ProjectModal from '../components/projects/ProjectModal.jsx';
import GitHubShowcase from '../components/projects/GitHubShowcase.jsx';
import styles from './Projects.module.css';

export default function Projects() {
  const [activeFilter, setActiveFilter] = useState('All');
  const [selectedProject, setSelectedProject] = useState(null);
  const triggerElementRef = useRef(null);

  const { repos, isLoading, source } = useGitHubRepos();

  const filteredProjects = useMemo(() => {
    if (activeFilter === 'All') {
      return projects;
    }
    return projects.filter((project) => project.scopeType === activeFilter);
  }, [activeFilter]);

  const handleOpenDetails = useCallback((project, triggerEl) => {
    triggerElementRef.current = triggerEl ?? null;
    setSelectedProject(project);
  }, []);

  const handleCloseModal = useCallback(() => {
    setSelectedProject(null);
  }, []);

  return (
    <section id="projects" className="container section" aria-labelledby="projects-heading">
      <Reveal>
        <SectionHeader
          id="projects-heading"
          eyebrow="04 / PROJECTS"
          title="Featured Projects"
          subtitle="Verified individual and collaborative full-stack builds with clear separation between team context and my individual contributions."
        />
      </Reveal>

      <Reveal delay={0.06} className={styles.filterBar} role="group" aria-label="Filter projects by scope">
        {projectFilters.map((filter) => {
          const isActive = activeFilter === filter;
          return (
            <button
              key={filter}
              type="button"
              className={`${styles.filterButton} ${isActive ? styles.filterButtonActive : ''}`}
              aria-pressed={isActive}
              onClick={() => setActiveFilter(filter)}
            >
              {filter}
            </button>
          );
        })}
      </Reveal>

      <div className={styles.grid}>
        {filteredProjects.map((project, index) => (
          <Reveal key={project.id} delay={index * 0.06}>
            <TiltCard>
              <ProjectCard
                project={project}
                onOpenDetails={handleOpenDetails}
              />
            </TiltCard>
          </Reveal>
        ))}
      </div>

      <Reveal delay={0.08}>
        <GitHubShowcase repos={repos} isLoading={isLoading} source={source} />
      </Reveal>

      <ProjectModal
        project={selectedProject}
        onClose={handleCloseModal}
        returnFocusRef={triggerElementRef}
      />
    </section>
  );
}
