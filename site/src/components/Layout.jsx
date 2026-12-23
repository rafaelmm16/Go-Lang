import React, { useState } from 'react';
import { NavLink, Link } from 'react-router-dom';
import {
  LayoutGrid,
  BookOpen,
  Cpu,
  Boxes,
  Globe,
  FileJson,
  FolderTree,
  Zap,
  FlaskConical,
  Gamepad2,
  Menu,
  X,
  ExternalLink,
  CheckCircle2,
} from 'lucide-react';
import { MODULES } from '../data/modules';

const ICONS = {
  '01-introducao': BookOpen,
  '02-structs-e-ponteiros': Cpu,
  '03-oop-go': Boxes,
  '04-get-e-api': Globe,
  '05-json': FileJson,
  '06-organizacao': FolderTree,
  '07-concorrencia': Zap,
  '08-erros-e-testes': FlaskConical,
  projetos: Gamepad2,
};

export default function Layout({ completedIds, children }) {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const total = MODULES.length;
  const doneCount = completedIds.length;
  const pct = Math.round((doneCount / total) * 100);

  return (
    <div className="tendr-shell">
      {/* Top Pill Navigation Bar */}
      <header className="topbar">
        <div className="topbar-left">
          <Link
            to="/"
            className="brand-mark"
            title="Go-Lang Interativo — Visão Geral"
            onClick={() => setDrawerOpen(false)}
          >
            <img src="./favicon.svg" alt="Go-Lang" width={40} height={40} style={{ display: 'block', borderRadius: 13 }} />
          </Link>

          <nav className="topnav-pills" aria-label="Navegação principal">
            <NavLink
              to="/"
              end
              className={({ isActive }) => `topnav-pill ${isActive ? 'active' : ''}`}
            >
              <LayoutGrid size={14} />
              <span>Visão Geral</span>
            </NavLink>

            {MODULES.map((mod) => {
              const isDone = completedIds.includes(mod.id);
              return (
                <NavLink
                  key={mod.id}
                  to={mod.path}
                  className={({ isActive }) => `topnav-pill ${isActive ? 'active' : ''}`}
                >
                  <span>{mod.shortTitle}</span>
                  {isDone && <span className="topnav-done-dot" aria-label="Concluído" />}
                </NavLink>
              );
            })}
          </nav>
        </div>

        <div className="topbar-right">
          <div className="topbar-progress-chip">
            <span className="pulse-dot" />
            <span>
              <strong>
                {doneCount}/{total}
              </strong>{' '}
              concluídos ({pct}%)
            </span>
          </div>

          <button
            type="button"
            className="mobile-menu-btn"
            aria-label="Abrir navegação"
            onClick={() => setDrawerOpen((v) => !v)}
          >
            {drawerOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </header>

      {/* Mobile Drawer */}
      <div
        className={`mobile-drawer-backdrop ${drawerOpen ? 'open' : ''}`}
        onClick={() => setDrawerOpen(false)}
      />
      <aside className={`mobile-drawer ${drawerOpen ? 'open' : ''}`}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: 10 }} onClick={() => setDrawerOpen(false)}>
            <span className="brand-mark">
              <img src="./favicon.svg" alt="Go-Lang" width={40} height={40} style={{ display: 'block', borderRadius: 13 }} />
            </span>
            <div>
              <div style={{ fontSize: 15, fontWeight: 700, color: 'var(--ink)' }}>Go-Lang</div>
              <div style={{ fontSize: 11.5, color: 'var(--text-muted)' }}>
                {doneCount}/{total} módulos ({pct}%)
              </div>
            </div>
          </Link>
          <button
            type="button"
            className="rail-btn"
            aria-label="Fechar menu"
            onClick={() => setDrawerOpen(false)}
          >
            <X size={16} />
          </button>
        </div>

        <nav style={{ display: 'flex', flexDirection: 'column', gap: 6, overflowY: 'auto', flex: 1 }}>
          <NavLink
            to="/"
            end
            className={({ isActive }) => `topnav-pill ${isActive ? 'active' : ''}`}
            style={{ justifyContent: 'space-between' }}
            onClick={() => setDrawerOpen(false)}
          >
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
              <LayoutGrid size={15} />
              Visão Geral
            </span>
          </NavLink>

          {MODULES.map((mod) => {
            const Icon = ICONS[mod.id] || BookOpen;
            const isDone = completedIds.includes(mod.id);
            return (
              <NavLink
                key={mod.id}
                to={mod.path}
                className={({ isActive }) => `topnav-pill ${isActive ? 'active' : ''}`}
                style={{ justifyContent: 'space-between' }}
                onClick={() => setDrawerOpen(false)}
              >
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
                  <Icon size={15} />
                  {mod.shortTitle}
                </span>
                {isDone && <CheckCircle2 size={14} color="#57a717" />}
              </NavLink>
            );
          })}
        </nav>

        <a
          href="https://github.com/rafaelmm16/Go-Lang"
          target="_blank"
          rel="noreferrer"
          className="btn"
          style={{ width: '100%' }}
        >
          <ExternalLink size={14} />
          rafaelmm16/Go-Lang
        </a>
      </aside>

      {/* Main Shell Body: Left Circular Icon Rail + Content */}
      <div className="shell-body">
        <aside className="icon-rail" aria-label="Atalhos dos módulos">
          <div className="rail-stack">
            <NavLink
              to="/"
              end
              title="Visão Geral"
              className={({ isActive }) => `rail-btn ${isActive ? 'active' : ''}`}
            >
              <LayoutGrid size={17} />
            </NavLink>

            {MODULES.map((mod) => {
              const Icon = ICONS[mod.id] || BookOpen;
              const isDone = completedIds.includes(mod.id);
              return (
                <NavLink
                  key={mod.id}
                  to={mod.path}
                  title={mod.title}
                  className={({ isActive }) => `rail-btn ${isActive ? 'active' : ''}`}
                >
                  <Icon size={17} />
                  {isDone && <span className="rail-done-pip" />}
                </NavLink>
              );
            })}
          </div>

          <div className="rail-stack">
            <a
              href="https://github.com/rafaelmm16/Go-Lang"
              target="_blank"
              rel="noreferrer"
              className="rail-btn"
              title="Repositório no GitHub"
            >
              <ExternalLink size={16} />
            </a>
            <div className="rail-avatar" title={`Progresso: ${pct}%`}>
              {pct}%
            </div>
          </div>
        </aside>

        <main className="main-content">{children}</main>
      </div>
    </div>
  );
}
