import { fireEvent, render, screen, within } from '@testing-library/react';
import DeveloperTerminal from '../src/components/interactive/DeveloperTerminal.jsx';
import { profile } from '../src/data/profile.js';

describe('DeveloperTerminal interactive CLI', () => {
  it('renders initial preview output (whoami, about, skills) on mount', () => {
    render(<DeveloperTerminal />);

    const terminal = screen.getByRole('region', {
      name: /Developer terminal profile preview/i,
    });
    expect(within(terminal).getByText('tharusha@portfolio:~')).toBeInTheDocument();
    expect(within(terminal).getByText(profile.fullName)).toBeInTheDocument();
    expect(within(terminal).getByText(/Software Engineering Intern @ Raxwo \(Pvt\) Ltd/i)).toBeInTheDocument();
  });

  it('executes typed commands (help, projects, experience, contact) and shows error hint for unknown commands', () => {
    render(<DeveloperTerminal />);

    const input = screen.getByLabelText(/Developer terminal command input/i);

    const submitCommand = (cmd) => {
      fireEvent.change(input, { target: { value: cmd } });
      fireEvent.submit(input.closest('form'));
    };

    submitCommand('help');
    expect(screen.getByText(/Available commands:/i)).toBeInTheDocument();
    expect(input).toHaveValue('');

    submitCommand('projects');
    expect(screen.getByText(/LibraHub — Library Management System/i)).toBeInTheDocument();

    submitCommand('experience');
    expect(screen.getByText(/Software Engineering Intern — Raxwo \(Pvt\) Ltd/i)).toBeInTheDocument();

    submitCommand('contact');
    expect(screen.getByText(new RegExp(profile.email, 'i'))).toBeInTheDocument();

    submitCommand('foobar');
    expect(
      screen.getByText(/Command not found: "foobar"\. Type "help" to list available commands\./i)
    ).toBeInTheDocument();
  });

  it('executes quick-command chips and clears output with clear command', () => {
    render(<DeveloperTerminal />);

    const quickGroup = screen.getByRole('group', { name: /Quick terminal commands/i });

    fireEvent.click(within(quickGroup).getByRole('button', { name: 'projects' }));
    expect(screen.getByText(/Smart Campus Management System/i)).toBeInTheDocument();

    fireEvent.click(within(quickGroup).getByRole('button', { name: 'clear' }));
    expect(screen.queryByText(/Smart Campus Management System/i)).not.toBeInTheDocument();
    expect(screen.getByText(/Terminal cleared\./i)).toBeInTheDocument();
  });

  it('navigates command history with ArrowUp and ArrowDown keys', () => {
    render(<DeveloperTerminal />);

    const input = screen.getByLabelText(/Developer terminal command input/i);
    const form = input.closest('form');

    fireEvent.change(input, { target: { value: 'help' } });
    fireEvent.submit(form);

    fireEvent.change(input, { target: { value: 'projects' } });
    fireEvent.submit(form);

    fireEvent.keyDown(input, { key: 'ArrowUp' });
    expect(input).toHaveValue('projects');

    fireEvent.keyDown(input, { key: 'ArrowUp' });
    expect(input).toHaveValue('help');

    fireEvent.keyDown(input, { key: 'ArrowDown' });
    expect(input).toHaveValue('projects');

    fireEvent.keyDown(input, { key: 'ArrowDown' });
    expect(input).toHaveValue('');
  });
});
