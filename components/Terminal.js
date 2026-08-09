import { useEffect, useRef, useState } from 'react';

const LINES = [
  { prompt: '$ whoami', output: 'alireza-ebrahimi — front-end developer' },
  { prompt: '$ cat status.txt', output: 'open to new roles & freelance work' },
  { prompt: '$ echo $stack', output: 'html · css · javascript · react · next.js' },
];

export default function Terminal() {
  const [renderedLines, setRenderedLines] = useState([]);
  const [currentText, setCurrentText] = useState('');
  const [phase, setPhase] = useState('prompt'); // 'prompt' | 'output'
  const timeoutRef = useRef(null);
  const stateRef = useRef({ lineIndex: 0, charIndex: 0 });

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion) {
      setRenderedLines(LINES);
      return;
    }

    function step() {
      const { lineIndex, charIndex } = stateRef.current;
      if (lineIndex >= LINES.length) return;

      const line = LINES[lineIndex];
      const text = phase === 'prompt' ? line.prompt : line.output;

      if (charIndex <= text.length) {
        setCurrentText(text.slice(0, charIndex));
        stateRef.current.charIndex = charIndex + 1;
        timeoutRef.current = setTimeout(step, phase === 'prompt' ? 35 : 18);
        return;
      }

      if (phase === 'prompt') {
        setRenderedLines((prev) => [...prev, { prompt: line.prompt, output: null }]);
        setPhase('output');
        stateRef.current.charIndex = 0;
        timeoutRef.current = setTimeout(step, 200);
      } else {
        setRenderedLines((prev) => {
          const next = [...prev];
          next[next.length - 1] = { prompt: line.prompt, output: line.output };
          return next;
        });
        setCurrentText('');
        stateRef.current = { lineIndex: lineIndex + 1, charIndex: 0 };
        setPhase('prompt');
        if (lineIndex + 1 < LINES.length) {
          timeoutRef.current = setTimeout(step, 400);
        }
      }
    }

    timeoutRef.current = setTimeout(step, 300);
    return () => clearTimeout(timeoutRef.current);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [phase]);

  const isTypingPrompt = phase === 'prompt' && stateRef.current.lineIndex < LINES.length;

  return (
    <div className="hero-terminal" aria-hidden="true">
      <div className="terminal-window">
        <div className="terminal-titlebar">
          <span className="dot dot-red" />
          <span className="dot dot-yellow" />
          <span className="dot dot-green" />
          <span className="terminal-title">alireza — zsh</span>
        </div>
        <div className="terminal-body">
          {renderedLines.map((line, i) => (
            <div key={i}>
              <div>
                <span className="prompt">{line.prompt}</span>
              </div>
              {line.output && <div className="output">{line.output}</div>}
              {i < renderedLines.length - 1 && <br />}
            </div>
          ))}
          <div>
            <span className={isTypingPrompt ? 'prompt' : 'output'}>{currentText}</span>
            <span className="terminal-cursor" />
          </div>
        </div>
      </div>
    </div>
  );
}
