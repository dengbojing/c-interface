import React, { useEffect, useRef, useState } from 'react';
import illustration from './pixel-desk.webp';
import { runCommand } from './terminal.js';

const initialLog = [{ id: -2, command: 'uname -n', output: runCommand('uname -n').output }];

function BashPrompt() {
  return <span className="bash-prompt" aria-hidden="true"><span>guest@crt</span>:<span className="bash-path">~</span>$</span>;
}

export function Workstation({ t, locale, children }) {
  const [input, setInput] = useState('');
  const [log, setLog] = useState(initialLog);
  const logRef = useRef(null);
  const commandRef = useRef(null);
  const history = useRef([]);
  const position = useRef(null);
  const draft = useRef('');
  const nextId = useRef(0);

  // The visitor's local date is only known after hydration.
  useEffect(() => {
    const command = 'date +%F';
    const date = { id: -1, command, output: runCommand(command).output };
    setLog((entries) => entries === initialLog ? [...entries, date] : entries);
  }, []);

  useEffect(() => {
    const logElement = logRef.current;
    if (logElement) logElement.scrollTop = logElement.scrollHeight;
  }, [log]);

  function focusPrompt(event) {
    if (event.target === commandRef.current || window.getSelection()?.isCollapsed === false) return;
    commandRef.current?.focus({ preventScroll: true });
  }

  function submit(event) {
    event.preventDefault();
    const command = input.trim();
    const reply = runCommand(command, locale);
    if (!reply) return;
    if (history.current.at(-1) !== command) history.current = [...history.current.slice(-29), command];
    position.current = null;
    draft.current = '';
    const id = nextId.current++;
    setLog((previous) => reply.clear ? [] : [...previous.slice(-23), { id, command, output: reply.output }]);
    setInput('');
  }

  function navigateHistory(event) {
    if (event.nativeEvent.isComposing || !history.current.length) return;
    const entries = history.current;
    if (event.key === 'ArrowUp') {
      event.preventDefault();
      if (position.current === null) draft.current = input;
      position.current = Math.max(0, (position.current ?? entries.length) - 1);
      setInput(entries[position.current]);
    }
    if (event.key === 'ArrowDown' && position.current !== null) {
      event.preventDefault();
      position.current += 1;
      if (position.current >= entries.length) {
        position.current = null;
        setInput(draft.current);
      } else setInput(entries[position.current]);
    }
  }

  return (
    <div className="hero-frame notch workstation">
      <div className="workstation-art">
        {children}
        <div className="workspace-picture">
          <img src={illustration} width="1774" height="887" fetchPriority="high" alt={t.imageAlt} />
          <span className="hero-starlight" aria-hidden="true" />
          <span className="hero-starlight hero-starlight--two" aria-hidden="true" />
          <div className="crt-led" aria-hidden="true" />
          <div className="crt-interface" data-nosnippet="" onClick={focusPrompt}>
            <div className="bash-session bash-log" role="log" aria-label={t.bash.output} ref={logRef} tabIndex="0">
              {log.map(({ id, command, output }) => (
                <div key={id} className="bash-entry">
                  <p className="bash-line"><BashPrompt /><span className="bash-command">{command}</span></p>
                  {output && <p className="bash-output">{output}</p>}
                </div>
              ))}
            </div>
            <form className="bash-session bash-line bash-input-line" onSubmit={submit}>
              <BashPrompt />
              <input ref={commandRef} aria-label={t.bash.input} value={input} onChange={(event) => setInput(event.target.value)} onKeyDown={navigateHistory} placeholder="▌" maxLength={120} autoCapitalize="off" autoComplete="off" spellCheck={false} enterKeyHint="go" />
            </form>
          </div>
        </div>
      </div>
      <span className="frame-notch frame-notch--start" aria-hidden="true" />
    </div>
  );
}
