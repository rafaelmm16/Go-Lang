import React from 'react';
import { Terminal } from 'lucide-react';

export default function TerminalBox({ command = 'go run .', lines = [], emptyText = 'Clique em Executar para ver a saída do programa.' }) {
  return (
    <div className="terminal">
      <div className="terminal-bar">
        <span className="dot dot-red" />
        <span className="dot dot-yellow" />
        <span className="dot dot-green" />
        <span style={{ marginLeft: 8, display: 'inline-flex', alignItems: 'center', gap: 6 }}>
          <Terminal size={12} />
          {command}
        </span>
      </div>
      <div className="terminal-body">
        {lines.length === 0 ? (
          <span style={{ color: '#64748b' }}>{emptyText}</span>
        ) : (
          lines.map((item, idx) => {
            if (typeof item === 'string') {
              return <div key={idx}>{item}</div>;
            }
            return (
              <div key={idx} className={item.type ? `term-${item.type}` : undefined}>
                {item.prompt && <span className="term-prompt">$</span>}
                {item.text}
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}
