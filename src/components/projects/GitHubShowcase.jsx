import { ArrowUpRight, ExternalLink, FolderGit2 } from 'lucide-react';
import { profile } from '../../data/profile.js';
import GlassCard from '../common/GlassCard.jsx';
import { GitHubIcon } from '../common/SocialIcons.jsx';
import styles from './GitHubShowcase.module.css';

function formatUpdatedDate(isoDate) {
  if (!isoDate) {
    return null;
  }

  const parsed = new Date(isoDate);
  if (Number.isNaN(parsed.getTime())) {
    return null;
  }

  return `Updated ${new Intl.DateTimeFormat('en-US', {
    month: 'short',
    year: 'numeric',
  }).format(parsed)}`;
}

export default function GitHubShowcase({ repos, isLoading, source }) {
  const subtitle =
    source === 'fallback'
      ? `Verified project repositories · @${profile.githubUsername}`
      : `Public repositories · @${profile.githubUsername}`;

  return (
    <GlassCard className={styles.container} hoverable={false}>
      <div className={styles.header}>
        <div className={styles.headingGroup}>
          <div className={styles.iconBadge} aria-hidden="true">
            <FolderGit2 size={20} />
          </div>
          <div>
            <h3 className={styles.title}>GitHub Repositories</h3>
            <p className={styles.subtitle}>
              {isLoading ? `Loading repositories for @${profile.githubUsername}...` : subtitle}
            </p>
          </div>
        </div>

        <a
          href={profile.githubUrl}
          target="_blank"
          rel="noopener noreferrer"
          className={styles.profileLink}
        >
          <GitHubIcon size={16} />
          <span>View Full GitHub Profile</span>
          <ArrowUpRight size={15} aria-hidden="true" />
        </a>
      </div>

      <div className={styles.grid} aria-label="Public GitHub repositories">
        {repos.map((repo) => {
          const updatedLabel = formatUpdatedDate(repo.updated_at);
          const fallbackLabel = repo.scopeLabel && repo.year
            ? `${repo.scopeLabel} · ${repo.year}`
            : null;

          return (
            <a
              key={repo.id}
              href={repo.html_url}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.repoCard}
            >
              <div className={styles.repoHeader}>
                <span className={styles.repoName}>{repo.name}</span>
                <ExternalLink size={14} className={styles.repoArrow} aria-hidden="true" />
              </div>

              <p className={styles.repoDesc}>{repo.description}</p>

              <div className={styles.repoMeta}>
                {repo.language ? (
                  <span className={styles.langTag}>
                    <span className={styles.langDot} aria-hidden="true" />
                    <span>{repo.language}</span>
                  </span>
                ) : (
                  <span />
                )}

                {updatedLabel || fallbackLabel ? (
                  <span>{updatedLabel ?? fallbackLabel}</span>
                ) : null}
              </div>
            </a>
          );
        })}
      </div>
    </GlassCard>
  );
}
