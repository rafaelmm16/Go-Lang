import React, { useState } from 'react';
import { BookMarked, CheckCircle2, HelpCircle, Lightbulb, XCircle } from 'lucide-react';
import { STUDY_CONTENT } from '../data/studyContent';

export default function StudyKit({ moduleId }) {
  const data = STUDY_CONTENT[moduleId];
  const [selectedAnswers, setSelectedAnswers] = useState({});

  if (!data) return null;

  const { concepts = [], tips = [], quiz = [] } = data;
  const answeredCount = Object.keys(selectedAnswers).length;
  const correctCount = quiz.reduce(
    (acc, q, idx) => (selectedAnswers[idx] === q.answer ? acc + 1 : acc),
    0
  );

  return (
    <section style={{ marginTop: 24, display: 'flex', flexDirection: 'column', gap: 18 }}>
      {/* Key Concepts */}
      <div className="card">
        <div className="card-header">
          <h2 className="card-title">
            <BookMarked size={18} color="#2e900d" />
            Conceitos-Chave do Módulo
          </h2>
          <span className="pill pill-green">{concepts.length} pilares</span>
        </div>

        <div className="grid-3">
          {concepts.map((c) => (
            <div
              key={c.title}
              style={{
                background: 'var(--bg-subtle)',
                border: '1px solid var(--border)',
                borderRadius: 20,
                padding: 16,
                display: 'flex',
                flexDirection: 'column',
                gap: 6,
              }}
            >
              <strong style={{ fontSize: 14, color: 'var(--ink)' }}>{c.title}</strong>
              <p style={{ fontSize: 13, color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                {c.body}
              </p>
            </div>
          ))}
        </div>

        {tips.length > 0 && (
          <div
            style={{
              marginTop: 16,
              background: 'var(--green-soft)',
              border: '1px solid rgba(46, 144, 13, 0.2)',
              borderRadius: 18,
              padding: '14px 16px',
              display: 'flex',
              flexDirection: 'column',
              gap: 6,
            }}
          >
            <div
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 6,
                fontSize: 12.5,
                fontWeight: 600,
                color: 'var(--green-forest)',
              }}
            >
              <Lightbulb size={15} />
              Boas práticas &amp; armadilhas em Go
            </div>
            <ul
              style={{
                paddingLeft: 18,
                fontSize: 13,
                color: 'var(--ink)',
                lineHeight: 1.6,
                display: 'flex',
                flexDirection: 'column',
                gap: 4,
              }}
            >
              {tips.map((tip, i) => (
                <li key={i}>{tip}</li>
              ))}
            </ul>
          </div>
        )}
      </div>

      {/* Interactive Mini-Quiz */}
      {quiz.length > 0 && (
        <div className="card">
          <div className="card-header">
            <h2 className="card-title">
              <HelpCircle size={18} color="#2e900d" />
              Quiz Rápido de Fixação
            </h2>
            <span className={`pill ${answeredCount === quiz.length && correctCount === quiz.length ? 'pill-green' : ''}`}>
              Acertos: {correctCount}/{quiz.length}
            </span>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            {quiz.map((q, qIdx) => {
              const chosen = selectedAnswers[qIdx];
              const isAnswered = chosen !== undefined;
              const isCorrect = chosen === q.answer;

              return (
                <div
                  key={qIdx}
                  style={{
                    background: 'var(--bg-subtle)',
                    border: '1px solid var(--border)',
                    borderRadius: 20,
                    padding: 16,
                  }}
                >
                  <div style={{ fontSize: 14, fontWeight: 600, color: 'var(--ink)', marginBottom: 12 }}>
                    {qIdx + 1}. {q.question}
                  </div>

                  <div className="grid-2" style={{ gap: 8 }}>
                    {q.options.map((opt, optIdx) => {
                      const selected = chosen === optIdx;
                      const showRight = isAnswered && optIdx === q.answer;
                      const showWrong = isAnswered && selected && !isCorrect;

                      let bg = '#ffffff';
                      let borderColor = 'var(--border)';
                      let textColor = 'var(--ink)';

                      if (showRight) {
                        bg = 'var(--green-soft)';
                        borderColor = 'var(--green-core)';
                        textColor = 'var(--green-forest)';
                      } else if (showWrong) {
                        bg = '#fdecef';
                        borderColor = '#d9384a';
                        textColor = '#c22538';
                      }

                      return (
                        <button
                          key={optIdx}
                          type="button"
                          onClick={() =>
                            setSelectedAnswers((prev) => ({ ...prev, [qIdx]: optIdx }))
                          }
                          style={{
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'space-between',
                            gap: 8,
                            padding: '10px 14px',
                            borderRadius: 14,
                            border: `1.5px solid ${borderColor}`,
                            background: bg,
                            color: textColor,
                            fontSize: 13,
                            fontWeight: selected || showRight ? 600 : 500,
                            textAlign: 'left',
                            cursor: 'pointer',
                            transition: 'all 0.16s ease',
                          }}
                        >
                          <span>{opt}</span>
                          {showRight && <CheckCircle2 size={15} style={{ flexShrink: 0 }} />}
                          {showWrong && <XCircle size={15} style={{ flexShrink: 0 }} />}
                        </button>
                      );
                    })}
                  </div>

                  {isAnswered && (
                    <div
                      style={{
                        marginTop: 10,
                        fontSize: 12.5,
                        lineHeight: 1.5,
                        color: isCorrect ? 'var(--green-forest)' : '#c22538',
                        fontWeight: 500,
                      }}
                    >
                      {isCorrect ? '✓ Correto! ' : '✗ Quase lá: '}
                      {q.explanation}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}
    </section>
  );
}
