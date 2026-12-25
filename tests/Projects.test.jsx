import { fireEvent, render, screen, waitFor, within } from '@testing-library/react';
import Projects from '../src/sections/Projects.jsx';
import { projects } from '../src/data/projects.js';

describe('Projects section', () => {
  beforeEach(() => {
    window.sessionStorage.clear();
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('renders all 3 verified projects and excludes unverified claims', async () => {
    vi.stubGlobal(
      'fetch',
      vi.fn().mockResolvedValue({
        ok: false,
        status: 403,
      })
    );

    const { container } = render(<Projects />);
    const section = container.querySelector('section#projects');

    expect(section).toBeInTheDocument();
    expect(section).toHaveAttribute('aria-labelledby', 'projects-heading');
    expect(
      screen.getByRole('heading', { level: 2, name: /Featured Projects/i })
    ).toHaveAttribute('id', 'projects-heading');

    projects.forEach((project) => {
      expect(
        screen.getByRole('heading', { level: 3, name: project.title })
      ).toBeInTheDocument();
    });

    expect(container.textContent).not.toMatch(/Financial Stress|TypeScript|XGBoost/i);

    await waitFor(() => {
      expect(
        screen.getByText(/Verified project repositories · @tharusha-sandeep/i)
      ).toBeInTheDocument();
    });
  });

  it('filters projects accurately by scope (All, Individual, Team)', async () => {
    vi.stubGlobal('fetch', vi.fn().mockRejectedValue(new Error('offline')));

    render(<Projects />);
    await waitFor(() => {
      expect(
        screen.getByText(/Verified project repositories · @tharusha-sandeep/i)
      ).toBeInTheDocument();
    });

    const filterGroup = screen.getByRole('group', { name: /Filter projects by scope/i });
    const allBtn = within(filterGroup).getByRole('button', { name: 'All' });
    const individualBtn = within(filterGroup).getByRole('button', { name: 'Individual' });
    const teamBtn = within(filterGroup).getByRole('button', { name: 'Team' });

    expect(allBtn).toHaveAttribute('aria-pressed', 'true');
    expect(screen.getAllByRole('article')).toHaveLength(3);

    fireEvent.click(individualBtn);
    expect(individualBtn).toHaveAttribute('aria-pressed', 'true');
    expect(screen.getAllByRole('article')).toHaveLength(1);
    expect(
      screen.getByRole('heading', { level: 3, name: /LibraHub — Library Management System/i })
    ).toBeInTheDocument();

    fireEvent.click(teamBtn);
    expect(teamBtn).toHaveAttribute('aria-pressed', 'true');
    expect(screen.getAllByRole('article')).toHaveLength(2);
    expect(
      screen.getByRole('heading', { level: 3, name: /Smart Campus Management System/i })
    ).toBeInTheDocument();
    expect(
      screen.getByRole('heading', { level: 3, name: /Campus Lost & Found System/i })
    ).toBeInTheDocument();

    fireEvent.click(allBtn);
    expect(allBtn).toHaveAttribute('aria-pressed', 'true');
    expect(screen.getAllByRole('article')).toHaveLength(3);
  });

  it('opens ProjectModal with Team Context and My Contributions and closes via button and Escape', async () => {
    vi.stubGlobal('fetch', vi.fn().mockRejectedValue(new Error('offline')));

    render(<Projects />);
    await waitFor(() => {
      expect(
        screen.getByText(/Verified project repositories · @tharusha-sandeep/i)
      ).toBeInTheDocument();
    });

    const detailButtons = screen.getAllByRole('button', { name: /View Details/i });
    expect(detailButtons).toHaveLength(3);

    fireEvent.click(detailButtons[1]);

    const dialog = screen.getByRole('dialog');
    expect(dialog).toHaveAttribute('aria-modal', 'true');
    expect(
      within(dialog).getByRole('heading', { name: /Smart Campus Management System/i })
    ).toBeInTheDocument();
    expect(within(dialog).getByRole('heading', { name: /Team Context/i })).toBeInTheDocument();
    expect(within(dialog).getByRole('heading', { name: /My Contributions/i })).toBeInTheDocument();
    expect(
      within(dialog).getByText(/Built collaboratively by a 2-member team/i)
    ).toBeInTheDocument();
    expect(
      within(dialog).getByText(/Developed the Booking Management System\./i)
    ).toBeInTheDocument();

    const modalRepoLink = within(dialog).getByRole('link', {
      name: /View Repository on GitHub/i,
    });
    expect(modalRepoLink).toHaveAttribute('rel', 'noopener noreferrer');

    fireEvent.click(within(dialog).getByRole('button', { name: /Close project details/i }));
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();

    fireEvent.click(detailButtons[0]);
    expect(screen.getByRole('dialog')).toBeInTheDocument();
    fireEvent.keyDown(document, { key: 'Escape' });
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
    expect(detailButtons[0]).toHaveFocus();
  });

  it('adds rel="noopener noreferrer" to all GitHub links', async () => {
    vi.stubGlobal('fetch', vi.fn().mockRejectedValue(new Error('offline')));

    render(<Projects />);
    await waitFor(() => {
      expect(
        screen.getByText(/Verified project repositories · @tharusha-sandeep/i)
      ).toBeInTheDocument();
    });

    const githubLinks = screen
      .getAllByRole('link')
      .filter((link) => link.getAttribute('href')?.includes('github.com'));

    expect(githubLinks.length).toBeGreaterThanOrEqual(7);
    githubLinks.forEach((link) => {
      expect(link).toHaveAttribute('target', '_blank');
      expect(link).toHaveAttribute('rel', 'noopener noreferrer');
    });
  });

  it('renders live GitHub repositories on successful fetch and falls back cleanly on 403/rejection', async () => {
    const consoleErrorSpy = vi.spyOn(console, 'error').mockImplementation(() => {});

    vi.stubGlobal(
      'fetch',
      vi.fn().mockResolvedValue({
        ok: true,
        json: async () => [
          {
            id: 101,
            name: 'Library-Management-System',
            description: 'Flask library management system',
            language: 'Python',
            html_url: 'https://github.com/tharusha-sandeep/Library-Management-System',
            updated_at: '2026-11-15T10:00:00Z',
          },
        ],
      })
    );

    const { unmount } = render(<Projects />);

    const repoStrip = screen.getByLabelText(/Public GitHub repositories/i);
    await waitFor(() => {
      expect(within(repoStrip).getByText('Flask library management system')).toBeInTheDocument();
    });
    expect(within(repoStrip).getByText(/Updated Nov 2026/i)).toBeInTheDocument();
    expect(consoleErrorSpy).not.toHaveBeenCalled();

    unmount();
    window.sessionStorage.clear();

    vi.stubGlobal(
      'fetch',
      vi.fn().mockResolvedValue({
        ok: false,
        status: 403,
      })
    );

    render(<Projects />);
    const fallbackStrip = screen.getByLabelText(/Public GitHub repositories/i);
    await waitFor(() => {
      expect(
        screen.getByText(/Verified project repositories · @tharusha-sandeep/i)
      ).toBeInTheDocument();
    });
    expect(within(fallbackStrip).getByText('Library-Management-System')).toBeInTheDocument();
    expect(within(fallbackStrip).getByText('lostandfound')).toBeInTheDocument();
    expect(consoleErrorSpy).not.toHaveBeenCalled();
  });
});
