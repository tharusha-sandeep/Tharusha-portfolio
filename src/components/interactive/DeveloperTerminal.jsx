import { executeTerminalCommand } from '../../data/terminalCommands.js';
import styles from './DeveloperTerminal.module.css';

const PREVIEW_COMMANDS = ['whoami', 'about', 'skills'];

export default function DeveloperTerminal() {
  const blocks = PREVIEW_COMMANDS.map((cmd) => ({
    command: cmd,
    result: executeTerminalCommand(cmd),
  }));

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
        <span className={styles.badge}>preview</span>
      </div>

      <div className={styles.body}>
        {blocks.map(({ command, result }) => (
          <div key={command} className={styles.block}>
            <div className={styles.commandLine}>
              <span className={styles.prompt} aria-hidden="true">
                $
              </span>
              <span>{command}</span>
            </div>
            {result.lines.map((line, index) => (
              <div key={`${command}-${index}`} className={styles.outputLine}>
                {line}
              </div>
            ))}
          </div>
        ))}
      </div>

      <div className={styles.footer}>
        <span className={styles.idlePrompt}>
          <span className={styles.prompt} aria-hidden="true">
            $
          </span>
          <span>ready</span>
          <span className={styles.cursor} aria-hidden="true" />
        </span>
        <div className={styles.chips} aria-hidden="true">
          {PREVIEW_COMMANDS.map((cmd) => (
            <span key={cmd} className={styles.chip}>
              {cmd}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
