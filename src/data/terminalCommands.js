import { profile } from './profile.js';
import { coreStack, skillCategories } from './skills.js';
import { workExperience, educationHistory } from './experience.js';
import { projects } from './projects.js';

export const TERMINAL_COMMANDS = [
  'help',
  'whoami',
  'about',
  'skills',
  'experience',
  'projects',
  'education',
  'contact',
  'clear',
];

export const QUICK_COMMANDS = ['whoami', 'skills', 'experience', 'projects', 'contact'];

export function executeTerminalCommand(rawInput) {
  const cmd = String(rawInput ?? '').trim().toLowerCase();

  if (!cmd) {
    return { type: 'output', lines: [] };
  }

  switch (cmd) {
    case 'clear':
      return { type: 'clear', lines: [] };

    case 'help':
      return {
        type: 'output',
        lines: [
          'Available commands:',
          '  whoami      - Identity & current role',
          '  about       - Engineering profile & languages',
          '  skills      - Verified technical stack',
          '  experience  - Work experience timeline',
          '  projects    - Featured verified projects',
          '  education   - Academic background',
          '  contact     - Public contact & profile links',
          '  clear       - Clear terminal output',
        ],
      };

    case 'whoami':
      return {
        type: 'output',
        lines: [
          profile.fullName,
          `${profile.currentRole} @ ${profile.currentCompany}`,
          `${profile.educationSummary} (${profile.educationPeriod})`,
          `Location: ${profile.location}`,
        ],
      };

    case 'about':
      return {
        type: 'output',
        lines: [
          profile.bio,
          `Focus: ${profile.careerFocus}`,
          `Languages: ${profile.spokenLanguages
            .map((item) => `${item.language} (${item.proficiency})`)
            .join(', ')}`,
        ],
      };

    case 'skills':
      return {
        type: 'output',
        lines: [
          `Core Stack: ${coreStack.join(' · ')}`,
          ...skillCategories.map((group) => `${group.title}: ${group.items.join(', ')}`),
        ],
      };

    case 'experience':
      return {
        type: 'output',
        lines: workExperience.flatMap((role) => [
          `${role.title} — ${role.organization} (${role.status} · ${role.period})`,
          `  ${role.summary}`,
        ]),
      };

    case 'projects':
      return {
        type: 'output',
        lines: projects.flatMap((project, index) => [
          `${index + 1}. ${project.title} (${project.year}) [${project.scopeLabel}]`,
          `   Stack: ${project.techStack.join(', ')}`,
          `   Repo:  ${project.repoUrl}`,
        ]),
      };

    case 'education':
      return {
        type: 'output',
        lines: educationHistory.flatMap((edu) => [
          `${edu.title} (${edu.period})`,
          `  ${edu.organization} — ${edu.status}`,
        ]),
      };

    case 'contact':
      return {
        type: 'output',
        lines: [
          `Email:    ${profile.email}`,
          `GitHub:   ${profile.githubUrl}`,
          `LinkedIn: ${profile.linkedinUrl}`,
          `Location: ${profile.location}`,
        ],
      };

    default:
      return {
        type: 'error',
        lines: [`Command not found: "${cmd}". Type "help" to list available commands.`],
      };
  }
}
