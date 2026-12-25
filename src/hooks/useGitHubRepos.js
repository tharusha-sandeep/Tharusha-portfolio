import { useEffect, useState } from 'react';
import { profile } from '../data/profile.js';
import { projects } from '../data/projects.js';

const CACHE_KEY = 'tharusha_portfolio_github_repos_v1';
const CACHE_TTL_MS = 15 * 60 * 1000;
const GITHUB_REPOS_ENDPOINT = `https://api.github.com/users/${profile.githubUsername}/repos?sort=updated&per_page=6`;

export const FALLBACK_REPOS = projects.map((project) => ({
  id: project.id,
  name: project.repoUrl.split('/').filter(Boolean).pop() ?? project.id,
  description: project.summary,
  language: project.techStack[0] ?? null,
  html_url: project.repoUrl,
  updated_at: null,
  scopeLabel: project.scopeLabel,
  year: project.year,
  isFallback: true,
}));

function readCachedRepos() {
  if (typeof window === 'undefined') {
    return null;
  }

  try {
    const raw = window.sessionStorage.getItem(CACHE_KEY);
    if (!raw) {
      return null;
    }

    const parsed = JSON.parse(raw);
    if (
      !parsed ||
      !Array.isArray(parsed.repos) ||
      !parsed.repos.length ||
      typeof parsed.timestamp !== 'number'
    ) {
      return null;
    }

    if (Date.now() - parsed.timestamp >= CACHE_TTL_MS) {
      window.sessionStorage.removeItem(CACHE_KEY);
      return null;
    }

    return parsed.repos;
  } catch {
    return null;
  }
}

function writeCachedRepos(repos) {
  if (typeof window === 'undefined') {
    return;
  }

  try {
    window.sessionStorage.setItem(
      CACHE_KEY,
      JSON.stringify({
        timestamp: Date.now(),
        repos,
      })
    );
  } catch {
    // Ignore storage quota or private-mode restrictions.
  }
}

function normalizeGitHubRepos(rawRepos) {
  if (!Array.isArray(rawRepos)) {
    return [];
  }

  return rawRepos
    .filter((repo) => repo && typeof repo.name === 'string' && typeof repo.html_url === 'string')
    .slice(0, 6)
    .map((repo) => ({
      id: repo.id ?? repo.name,
      name: repo.name,
      description: repo.description || 'Public GitHub repository.',
      language: repo.language || null,
      html_url: repo.html_url,
      updated_at: repo.updated_at || null,
      scopeLabel: null,
      year: null,
      isFallback: false,
    }));
}

export function useGitHubRepos() {
  const [state, setState] = useState(() => {
    const cached = readCachedRepos();
    return {
      repos: cached ?? FALLBACK_REPOS,
      source: cached ? 'cache' : 'fallback',
      isLoading: !cached,
    };
  });

  useEffect(() => {
    const cached = readCachedRepos();
    if (cached || typeof fetch !== 'function') {
      return undefined;
    }

    const controller = new AbortController();

    async function fetchRepos() {
      try {
        const response = await fetch(GITHUB_REPOS_ENDPOINT, {
          signal: controller.signal,
          headers: {
            Accept: 'application/vnd.github+json',
          },
        });

        if (!response.ok) {
          if (!controller.signal.aborted) {
            setState({ repos: FALLBACK_REPOS, source: 'fallback', isLoading: false });
          }
          return;
        }

        const data = await response.json();
        const normalized = normalizeGitHubRepos(data);

        if (!normalized.length) {
          if (!controller.signal.aborted) {
            setState({ repos: FALLBACK_REPOS, source: 'fallback', isLoading: false });
          }
          return;
        }

        writeCachedRepos(normalized);
        if (!controller.signal.aborted) {
          setState({ repos: normalized, source: 'live', isLoading: false });
        }
      } catch {
        if (!controller.signal.aborted) {
          setState({ repos: FALLBACK_REPOS, source: 'fallback', isLoading: false });
        }
      }
    }

    fetchRepos();

    return () => controller.abort();
  }, []);

  return state;
}
