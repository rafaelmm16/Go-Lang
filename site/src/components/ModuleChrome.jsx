import React from 'react';
import { Link } from 'react-router-dom';
import { FolderOpen, CheckCircle2, Circle, ArrowLeft, ArrowRight } from 'lucide-react';
import { MODULES } from '../data/modules';
import StudyKit from './StudyKit';

export function ModuleHeader({ moduleId, completed, onToggleComplete }) {
  const mod = MODULES.find((m) => m.id === moduleId);
  if (!mod) return null;

  return (
    <div className="page-header">
      <div>
        <div className="folder-badge">
          <FolderOpen size={13} />
          {mod.folder}
        </div>
        <h1 className="page-title">{mod.title}</h1>
        <p className="page-desc">{mod.description}</p>
      </div>
      <button
        type="button"
        className={`btn ${completed ? 'btn-success' : ''}`}
        onClick={() => onToggleComplete(moduleId)}
      >
        {completed ? <CheckCircle2 size={16} /> : <Circle size={16} />}
        {completed ? 'Módulo concluído' : 'Marcar como estudado'}
      </button>
    </div>
  );
}

export function ModuleFooterNav({ moduleId }) {
  const idx = MODULES.findIndex((m) => m.id === moduleId);
  const prev = idx > 0 ? MODULES[idx - 1] : null;
  const next = idx < MODULES.length - 1 ? MODULES[idx + 1] : null;

  return (
    <>
      <StudyKit moduleId={moduleId} />
      <div className="page-nav-footer">
        <div>
          {prev ? (
            <Link to={prev.path} className="btn">
              <ArrowLeft size={15} />
              Anterior: {prev.shortTitle}
            </Link>
          ) : (
            <Link to="/" className="btn">
              <ArrowLeft size={15} />
              Voltar ao Início
            </Link>
          )}
        </div>
        <div>
          {next && (
            <Link to={next.path} className="btn btn-primary">
              Próximo: {next.shortTitle}
              <ArrowRight size={15} />
            </Link>
          )}
        </div>
      </div>
    </>
  );
}
