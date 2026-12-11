import React, { useState } from 'react';
import { Copy, Check, FileCode2 } from 'lucide-react';

const GO_KEYWORDS = new Set([
  'package',
  'import',
  'func',
  'var',
  'const',
  'type',
  'struct',
  'interface',
  'return',
  'if',
  'else',
  'for',
  'range',
  'switch',
  'case',
  'default',
  'break',
  'defer',
  'go',
  'true',
  'false',
  'nil',
]);

const GO_TYPES = new Set([
  'string',
  'int',
  'float64',
  'bool',
  'error',
  'byte',
  'rune',
]);

function highlightGoLine(line) {
  const commentIdx = line.indexOf('//');
  let codePart = line;
  let commentPart = '';

  if (commentIdx !== -1) {
    // Check if // is inside a string literal (like https://)
    const before = line.slice(0, commentIdx);
    const quoteCount = (before.match(/"/g) || []).length;
    if (quoteCount % 2 === 0) {
      codePart = before;
      commentPart = line.slice(commentIdx);
    }
  }

  const tokens = [];
  const regex = /(`[^`]*`|"(?:\\.|[^"\\])*"|\b\d+(?:\.\d+)?\b|\b[A-Za-z_][A-Za-z0-9_]*\b)/g;
  let lastIndex = 0;
  let match;

  while ((match = regex.exec(codePart)) !== null) {
    if (match.index > lastIndex) {
      tokens.push({ type: 'plain', text: codePart.slice(lastIndex, match.index) });
    }
    const text = match[0];
    if (text.startsWith('"') || text.startsWith('`')) {
      tokens.push({ type: 'str', text });
    } else if (/^\d/.test(text)) {
      tokens.push({ type: 'num', text });
    } else if (GO_KEYWORDS.has(text)) {
      tokens.push({ type: 'kw', text });
    } else if (GO_TYPES.has(text)) {
      tokens.push({ type: 'type', text });
    } else {
      tokens.push({ type: 'plain', text });
    }
    lastIndex = regex.lastIndex;
  }

  if (lastIndex < codePart.length) {
    tokens.push({ type: 'plain', text: codePart.slice(lastIndex) });
  }

  if (commentPart) {
    tokens.push({ type: 'cmt', text: commentPart });
  }

  return tokens.map((tok, i) => {
    if (tok.type === 'plain') return <React.Fragment key={i}>{tok.text}</React.Fragment>;
    return (
      <span key={i} className={`tok-${tok.type}`}>
        {tok.text}
      </span>
    );
  });
}

export default function CodeViewer({ title, code, highlightLines = [] }) {
  const [copied, setCopied] = useState(false);
  const lines = code.split('\n');
  const highlightSet = new Set(highlightLines);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // ignore clipboard errors
    }
  };

  return (
    <div className="code-box">
      <div className="code-header">
        <span style={{ display: 'inline-flex', alignItems: 'center', gap: 7 }}>
          <FileCode2 size={14} color="#00add8" />
          {title}
        </span>
        <button className="btn btn-sm" onClick={handleCopy} type="button">
          {copied ? <Check size={13} color="#10b981" /> : <Copy size={13} />}
          {copied ? 'Copiado!' : 'Copiar'}
        </button>
      </div>
      <pre className="code-pre">
        {lines.map((line, idx) => {
          const lineNumber = idx + 1;
          return (
            <div
              key={idx}
              className={`code-line ${highlightSet.has(lineNumber) ? 'highlight' : ''}`}
            >
              <span className="code-ln">{lineNumber}</span>
              <span>{line ? highlightGoLine(line) : ' '}</span>
            </div>
          );
        })}
      </pre>
    </div>
  );
}
