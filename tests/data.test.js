import { profile } from '../src/data/profile.js';
import { coreStack, skillCategories } from '../src/data/skills.js';
import { workExperience, educationHistory } from '../src/data/experience.js';
import { projectFilters, projects } from '../src/data/projects.js';
import { TERMINAL_COMMANDS, executeTerminalCommand } from '../src/data/terminalCommands.js';

describe('Verified portfolio data modules', () => {
  it('stores verified profile fields with CV download disabled and no phone number', () => {
    expect(profile.fullName).toBe('Tharusha Sandeep Ranasinghe');
    expect(profile.showCvDownload).toBe(false);
    expect(profile.cvPath).toBe('/cv/Tharusha_Sandeep_Ranasinghe_CV.pdf');
    expect(profile.avatarPath).toBe('/images/profile/tharusha-profile.jpg');
    expect(profile.navLinks.map((link) => link.label)).toEqual([
      'Home',
      'About',
      'Skills',
      'Experience',
      'Projects',
      'Education',
      'Contact',
    ]);
    expect(JSON.stringify(profile)).not.toMatch(/\+94|\b07\d{8}\b/);
  });

  it('includes only verified skills and excludes unverified claims', () => {
    const allSkills = [
      ...coreStack,
      ...skillCategories.flatMap((category) => category.items),
    ];
    expect(allSkills).not.toContain('TypeScript');
    expect(allSkills).not.toContain('XGBoost');
    expect(skillCategories).toHaveLength(6);
  });

  it('defines verified work experience and education records', () => {
    expect(workExperience).toHaveLength(1);
    expect(workExperience[0].organization).toBe('Raxwo (Pvt) Ltd');
    expect(workExperience[0].period).toBe('Starting 28 Dec 2026');
    expect(educationHistory).toHaveLength(1);
    expect(educationHistory[0].period).toBe('2023 – 2027');
  });

  it('stores only the 3 verified projects and scope filters', () => {
    expect(projectFilters).toEqual(['All', 'Individual', 'Team']);
    expect(projects).toHaveLength(3);
    expect(projects.map((p) => p.scopeType)).toEqual(['Individual', 'Team', 'Team']);
  });

  it('executes terminal commands in sync with data modules', () => {
    expect(TERMINAL_COMMANDS).toContain('help');
    expect(executeTerminalCommand('whoami').lines[0]).toBe(profile.fullName);
    expect(executeTerminalCommand('clear').type).toBe('clear');
    expect(executeTerminalCommand('unknown-cmd').type).toBe('error');
  });
});
