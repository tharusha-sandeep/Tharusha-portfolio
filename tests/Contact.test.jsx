import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import Contact from '../src/sections/Contact.jsx';
import { profile } from '../src/data/profile.js';

describe('Contact section', () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('renders direct contact info, social links with rel="noopener noreferrer", hides CV, and omits phone number', () => {
    const { container } = render(<Contact endpoint="" onMailtoRedirect={vi.fn()} />);
    const section = container.querySelector('section#contact');

    expect(section).toBeInTheDocument();
    expect(section).toHaveAttribute('aria-labelledby', 'contact-heading');
    expect(
      screen.getByRole('heading', { level: 2, name: /Get In Touch/i })
    ).toHaveAttribute('id', 'contact-heading');

    expect(screen.getByRole('link', { name: profile.email })).toHaveAttribute(
      'href',
      `mailto:${profile.email}`
    );
    expect(screen.getByText(profile.location)).toBeInTheDocument();

    const githubLink = screen.getByRole('link', { name: /GitHub profile/i });
    const linkedinLink = screen.getByRole('link', { name: /LinkedIn profile/i });
    expect(githubLink).toHaveAttribute('rel', 'noopener noreferrer');
    expect(linkedinLink).toHaveAttribute('rel', 'noopener noreferrer');

    expect(screen.queryByRole('link', { name: /Download CV/i })).not.toBeInTheDocument();
    expect(container.textContent).not.toMatch(/\+94|\b07\d{8}\b/);
  });

  it('copies email address to clipboard and shows confirmation feedback', async () => {
    const writeText = vi.fn().mockResolvedValue(undefined);
    Object.defineProperty(navigator, 'clipboard', {
      value: { writeText },
      configurable: true,
    });

    render(<Contact endpoint="" onMailtoRedirect={vi.fn()} />);

    fireEvent.click(screen.getByRole('button', { name: /Copy email address/i }));

    await waitFor(() => {
      expect(writeText).toHaveBeenCalledWith(profile.email);
      expect(screen.getByText(/Email copied to clipboard\./i)).toBeInTheDocument();
    });
  });

  it('shows inline validation errors on empty or invalid form submission', () => {
    const mailtoSpy = vi.fn();
    render(<Contact endpoint="" onMailtoRedirect={mailtoSpy} />);

    fireEvent.click(screen.getByRole('button', { name: /Send Message/i }));

    expect(screen.getByText(/Please enter your name\./i)).toBeInTheDocument();
    expect(screen.getByText(/Please enter your email address\./i)).toBeInTheDocument();
    expect(screen.getByText(/Please enter a subject\./i)).toBeInTheDocument();
    expect(screen.getByText(/Please enter at least 10 characters\./i)).toBeInTheDocument();
    expect(mailtoSpy).not.toHaveBeenCalled();

    fireEvent.change(screen.getByLabelText(/^Email$/i), { target: { value: 'invalid-email' } });
    fireEvent.click(screen.getByRole('button', { name: /Send Message/i }));
    expect(screen.getByText(/Please enter a valid email address\./i)).toBeInTheDocument();
  });

  it('submits cleanly via mailto fallback when endpoint is empty', () => {
    const mailtoSpy = vi.fn();
    render(<Contact endpoint="" onMailtoRedirect={mailtoSpy} />);

    fireEvent.change(screen.getByLabelText(/^Name$/i), { target: { value: 'Recruiter' } });
    fireEvent.change(screen.getByLabelText(/^Email$/i), {
      target: { value: 'recruiter@company.com' },
    });
    fireEvent.change(screen.getByLabelText(/^Subject$/i), {
      target: { value: 'Engineering Role' },
    });
    fireEvent.change(screen.getByLabelText(/^Message$/i), {
      target: { value: 'Hello Tharusha, reaching out regarding a software engineering role.' },
    });

    fireEvent.click(screen.getByRole('button', { name: /Send Message/i }));

    expect(mailtoSpy).toHaveBeenCalledTimes(1);
    const mailtoArg = mailtoSpy.mock.calls[0][0];
    expect(mailtoArg).toContain(`mailto:${profile.email}?subject=Engineering%20Role&body=`);
    expect(
      screen.getByText(/Your email client has been prepared with your message\./i)
    ).toBeInTheDocument();
  });

  it('submits to configured endpoint and handles both success and failure responses', async () => {
    const fetchMock = vi
      .fn()
      .mockResolvedValueOnce({ ok: true })
      .mockResolvedValueOnce({ ok: false, status: 500 });
    vi.stubGlobal('fetch', fetchMock);

    render(<Contact endpoint="https://formspree.io/f/test-id" onMailtoRedirect={vi.fn()} />);

    const fillForm = () => {
      fireEvent.change(screen.getByLabelText(/^Name$/i), { target: { value: 'Alice' } });
      fireEvent.change(screen.getByLabelText(/^Email$/i), {
        target: { value: 'alice@example.com' },
      });
      fireEvent.change(screen.getByLabelText(/^Subject$/i), {
        target: { value: 'Collaboration' },
      });
      fireEvent.change(screen.getByLabelText(/^Message$/i), {
        target: { value: 'Would love to discuss a full-stack project with you.' },
      });
    };

    fillForm();
    fireEvent.click(screen.getByRole('button', { name: /Send Message/i }));

    await waitFor(() => {
      expect(
        screen.getByText(/Thank you! Your message has been sent successfully\./i)
      ).toBeInTheDocument();
    });
    expect(fetchMock).toHaveBeenCalledWith(
      'https://formspree.io/f/test-id',
      expect.objectContaining({
        method: 'POST',
      })
    );

    fillForm();
    fireEvent.click(screen.getByRole('button', { name: /Send Message/i }));

    await waitFor(() => {
      expect(
        screen.getByText(/Unable to send via the form service right now\./i)
      ).toBeInTheDocument();
    });
  });

  it('silently ignores submissions when the honeypot field is filled', () => {
    const fetchSpy = vi.fn();
    const mailtoSpy = vi.fn();
    vi.stubGlobal('fetch', fetchSpy);

    const { container } = render(
      <Contact endpoint="https://formspree.io/f/test-id" onMailtoRedirect={mailtoSpy} />
    );

    const honeypot = container.querySelector('input[name="website"]');
    fireEvent.change(honeypot, { target: { value: 'https://spam-bot.invalid' } });
    fireEvent.change(screen.getByLabelText(/^Name$/i), { target: { value: 'Bot' } });
    fireEvent.change(screen.getByLabelText(/^Email$/i), { target: { value: 'bot@spam.test' } });
    fireEvent.change(screen.getByLabelText(/^Subject$/i), { target: { value: 'Spam' } });
    fireEvent.change(screen.getByLabelText(/^Message$/i), {
      target: { value: 'Automated spam message content over ten chars.' },
    });

    fireEvent.click(screen.getByRole('button', { name: /Send Message/i }));

    expect(fetchSpy).not.toHaveBeenCalled();
    expect(mailtoSpy).not.toHaveBeenCalled();
    expect(screen.queryByRole('status')).not.toBeInTheDocument();
  });
});
