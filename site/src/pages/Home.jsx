import React from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  CheckCircle2,
  FolderOpen,
  Sparkles,
  FileCode2,
  RotateCcw,
} from 'lucide-react';
import { MODULES } from '../data/modules';

export default function Home({ completedIds, onResetProgress }) {
  const pct = Math.round((completedIds.length / MODULES.length) * 100);

  return (
    <div>
      <section
        className="card"
        style={{
          marginBottom: 28,
          background:
            'linear-gradient(135deg, rgba(0,173,216,0.14) 0%, rgba(17,26,46,0.95) 55%, rgba(139,92,246,0.12) 100%)',
          borderColor: 'rgba(0, 173, 216, 0.3)',
          padding: '32px 28px',
        }}
      >
        <div className="folder-badge">
          <Sparkles size={13} />
          Repositório Interativo em React
        </div>
        <h1 className="page-title" style={{ fontSize: 'clamp(28px, 4vw, 42px)', marginBottom: 12 }}>
          Explore cada pasta de <span style={{ color: 'var(--go-cyan-light)' }}>Go-Lang</span> na prática
        </h1>
        <p className="page-desc" style={{ marginBottom: 22 }}>
          Cada diretório do repositório ganhou um laboratório interativo próprio: simule loops,
          ponteiros em memória, interfaces, chamadas HTTP GET, desserialização JSON, arquitetura
          modular e até o Jogo Clicker TUI com goroutine e <code style={{ color: '#38bdf8' }}>sync.Mutex</code>.
        </p>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, alignItems: 'center' }}>
          <Link to="/01-introducao" className="btn btn-primary">
            Começar pelo Módulo 01
            <ArrowRight size={16} />
          </Link>
          <Link to="/projetos" className="btn">
            Jogar Clicker TUI
          </Link>
          {completedIds.length > 0 && (
            <button type="button" className="btn btn-sm" onClick={onResetProgress}>
              <RotateCcw size={13} />
              Zerar progresso ({pct}%)
            </button>
          )}
        </div>
      </section>

      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
        <h2 style={{ fontSize: 19, fontWeight: 700 }}>Todas as Pastas ({MODULES.length})</h2>
        <span className="pill pill-cyan">
          {completedIds.length} de {MODULES.length} concluídos
        </span>
      </div>

      <div className="grid-3">
        {MODULES.map((mod) => {
          const isDone = completedIds.includes(mod.id);
          return (
            <Link key={mod.id} to={mod.path} className="module-card">
              <div>
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: 8,
                    marginBottom: 10,
                  }}
                >
                  <span
                    className="pill"
                    style={{
                      fontFamily: 'var(--font-mono)',
                      color: mod.accent,
                      borderColor: `${mod.accent}55`,
                      background: `${mod.accent}18`,
                    }}
                  >
                    <FolderOpen size={12} />
                    {mod.folder}
                  </span>
                  {isDone && <CheckCircle2 size={18} color="#10b981" />}
                </div>

                <h3 style={{ fontSize: 16.5, fontWeight: 700, marginBottom: 8 }}>{mod.title}</h3>
                <p style={{ fontSize: 13.5, color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                  {mod.description}
                </p>
              </div>

              <div>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginBottom: 14 }}>
                  {mod.tags.map((tag) => (
                    <span key={tag} className="pill" style={{ fontSize: 11 }}>
                      {tag}
                    </span>
                  ))}
                </div>

                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    fontSize: 12.5,
                    color: 'var(--go-cyan-light)',
                    fontWeight: 600,
                    paddingTop: 10,
                    borderTop: '1px solid var(--border)',
                  }}
                >
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5, color: 'var(--text-muted)' }}>
                    <FileCode2 size={13} />
                    {mod.filesCount} {mod.filesCount === 1 ? 'arquivo' : 'arquivos'}
                  </span>
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}>
                    Abrir laboratório <ArrowRight size={14} />
                  </span>
                </div>
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
