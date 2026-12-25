import { useEffect, useRef, useState } from 'react';
import { executeTerminalCommand } from '../../data/terminalCommands.js';
import styles from './DeveloperTerminal.module.css';

const INITIAL_PREVIEW_COMMANDS = ['whoami', 'about', 'skills'];
const TERMINAL_CHIPS = ['help', 'skills', 'experience', 'projects', 'contact', 'clear'];

function buildInitialEntries() {
  return INITIAL_PREVIEW_COMMANDS.map((cmd, index) => {
    const result = executeTerminalCommand(cmd);
    return {
      id: `init-${index}-${cmd}`,
      command: cmd,
      type: result.type,
      lines: result.lines,
    };
  });
}

export default function DeveloperTerminal() {
  const [entries, setEntries] = useState(buildInitialEntries);
  const [inputValue, setInputValue] = useState('');
  const [history, setHistory] = useState([]);
  const [historyIndex, setHistoryIndex] = useState(-1);

  const bodyRef = useRef(null);
  const entryCounterRef = useRef(0);
  const hasInteractedRef = useRef(false);

  useEffect(() => {
    if (!hasInteractedRef.current || !bodyRef.current) {
      return;
    }
    bodyRef.current.scrollTop = bodyRef.current.scrollHeight;
  }, [entries]);

  const runCommand = (rawCommand) => {
    const trimmed = String(rawCommand ?? '').trim();
    if (!trimmed) {
      return;
    }

    hasInteractedRef.current = true;
    setHistory((prev) => [...prev, trimmed]);
    setHistoryIndex(-1);

    const result = executeTerminalCommand(trimmed);

    if (result.type === 'clear') {
      setEntries([]);
      setInputValue('');
      return;
    }

    entryCounterRef.current += 1;
    setEntries((prev) => [
      ...prev,
      {
        id: `cmd-${entryCounterRef.current}`,
        command: trimmed,
        type: result.type,
        lines: result.lines,
      },
    ]);
    setInputValue('');
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    runCommand(inputValue);
  };

  const handleKeyDown = (event) => {
    if (event.key === 'ArrowUp') {
      if (!history.length) {
        return;
      }
      event.preventDefault();
      const nextIndex = historyIndex === -1 ? history.length - 1 : Math.max(0, historyIndex - 1);
      setHistoryIndex(nextIndex);
      setInputValue(history[nextIndex]);
      return;
    }

    if (event.key === 'ArrowDown') {
      if (!history.length || historyIndex === -1) {
        return;
      }
      event.preventDefault();
      if (historyIndex >= history.length - 1) {
        setHistoryIndex(-1);
        setInputValue('');
      } else {
        const nextIndex = historyIndex + 1;
        setHistoryIndex(nextIndex);
        setInputValue(history[nextIndex]);
      }
    }
  };

  return (
    <div
      className={styles.terminal}
      role="region"
      aria-label="Developer terminal profile preview"
    >
      <div className={styles.header}>
        <div className={styles.dots} aria-hidden="true">
          <span className={`${styles.dot} ${styles.dotRed}`} />
          <span className={`${styles.dot} ${styles.dotYellow}`} />
          <span className={`${styles.dot} ${styles.dotGreen}`} />
        </div>
        <span className={styles.title}>tharusha@portfolio:~</span>
        <span className={styles.badge}>interactive</span>
      </div>

      <div ref={bodyRef} className={styles.body} aria-live="polite">
        {entries.length ? (
          entries.map((entry) => (
            <div key={entry.id} className={styles.block}>
              <div className={styles.commandLine}>
                <span className={styles.prompt} aria-hidden="true">
                  $
                </span>
                <span>{entry.command}</span>
              </div>
              {entry.lines.map((line, index) => (
                <div
                  key={`${entry.id}-${index}`}
                  className={entry.type === 'error' ? styles.errorLine : styles.outputLine}
                >
                  {line}
                </div>
              ))}
            </div>
          ))
        ) : (
          <p className={styles.emptyHint}>Terminal cleared. Type &quot;help&quot; to list commands.</p>
        )}
      </div>

      <form className={styles.inputForm} onSubmit={handleSubmit}>
        <span className={styles.prompt} aria-hidden="true">
          $
        </span>
        <label htmlFor="terminal-command-input" className="sr-only">
          Developer terminal command input
        </label>
        <input
          id="terminal-command-input"
          type="text"
          value={inputValue}
          onChange={(event) => setInputValue(event.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Type a command (e.g. help)"
          className={styles.input}
          aria-label="Developer terminal command input"
          autoComplete="off"
          spellCheck={false}
        />
      </form>

      <div className={styles.footer}>
        <div className={styles.chips} role="group" aria-label="Quick terminal commands">
          {TERMINAL_CHIPS.map((cmd) => (
            <button
              key={cmd}
              type="button"
              className={styles.chipButton}
              onClick={() => runCommand(cmd)}
            >
              {cmd}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
