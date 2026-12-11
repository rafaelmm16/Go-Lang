import React, { useState } from 'react';
import { NavLink, Link } from 'react-router-dom';
import {
  Home,
  BookOpen,
  Cpu,
  Boxes,
  Globe,
  FileJson,
  FolderTree,
  Gamepad2,
  CheckCircle2,
  Menu,
  X,
  ExternalLink,
} from 'lucide-react';
import { MODULES } from '../data/modules';

const ICONS = {
  '01-introducao': BookOpen,
  '02-structs-e-ponteiros': Cpu,
  '03-oop-go': Boxes,
  '04-get-e-api': Globe,
  '05-json': FileJson,
  '06-organizacao': FolderTree,
  projetos: Gamepad2,
};

export default function Layout({ completedIds, children }) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const total = MODULES.length;
  const doneCount = completedIds.length;
  const pct = Math.round((doneCount / total) * 100);

  return (
    <div className="app-shell">
      <header className="mobile-header">
        <Link to="/" className="brand" onClick={() => setSidebarOpen(false)}>
          <div className="brand-logo">Go</div>
          <div>
            <div className="brand-title">Go-Lang Interativo</div>
            <div className="brand-subtitle">{doneCount}/{total} módulos</div>
          </div>
        </Link>
        <button
          type="button"
          className="menu-btn"
          aria-label="Abrir menu"
          onClick={() => setSidebarOpen((v) => !v)}
        >
          {sidebarOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </header>

      <div
        className={`sidebar-backdrop ${sidebarOpen ? 'open' : ''}`}
        onClick={() => setSidebarOpen(false)}
      />

      <aside className={`sidebar ${sidebarOpen ? 'open' : ''}`}>
        <div className="sidebar-header">
          <Link to="/" className="brand" onClick={() => setSidebarOpen(false)}>
            <div className="brand-logo">Go</div>
            <div>
              <div className="brand-title">Go-Lang</div>
              <div className="brand-subtitle">Laboratório Interativo</div>
            </div>
          </Link>
        </div>

        <div className="sidebar-progress">
          <div className="progress-label">
            <span>Progresso</span>
            <strong>
              {doneCount}/{total} ({pct}%)
            </strong>
          </div>
          <div className="progress-track">
            <div className="progress-fill" style={{ width: `${pct}%` }} />
          </div>
        </div>

        <nav className="sidebar-nav">
          <NavLink
            to="/"
            end
            className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}
            onClick={() => setSidebarOpen(false)}
          >
            <Home size={16} />
            <span className="nav-item-text">Visão Geral</span>
          </NavLink>

          <div className="nav-section-label">Pastas do Repositório</div>

          {MODULES.map((mod) => {
            const Icon = ICONS[mod.id] || BookOpen;
            const isDone = completedIds.includes(mod.id);
            return (
              <NavLink
                key={mod.id}
                to={mod.path}
                className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}
                onClick={() => setSidebarOpen(false)}
              >
                <Icon size={16} style={{ flexShrink: 0 }} />
                <span className="nav-item-text">
                  <span>{mod.shortTitle}</span>
                  <span className="nav-item-folder">{mod.folder}</span>
                </span>
                {isDone && <CheckCircle2 size={15} className="nav-done-dot" />}
              </NavLink>
            );
          })}
        </nav>

        <div className="sidebar-footer">
          <a
            href="https://github.com/rafaelmm16/Go-Lang"
            target="_blank"
            rel="noreferrer"
            className="github-link"
          >
            <ExternalLink size={15} />
            rafaelmm16/Go-Lang
          </a>
        </div>
      </aside>

      <main className="main-content">{children}</main>
    </div>
  );
}
