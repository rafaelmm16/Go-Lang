import React, { useState, useEffect } from 'react';
import { HashRouter, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home';
import IntroducaoPage from './pages/IntroducaoPage';
import StructsPonteirosPage from './pages/StructsPonteirosPage';
import OopPage from './pages/OopPage';
import ApiPage from './pages/ApiPage';
import JsonPage from './pages/JsonPage';
import OrganizacaoPage from './pages/OrganizacaoPage';
import ConcorrenciaPage from './pages/ConcorrenciaPage';
import ErrosTestesPage from './pages/ErrosTestesPage';
import ProjetosPage from './pages/ProjetosPage';

const STORAGE_KEY = 'golang-interativo-progress-v1';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [pathname]);
  return null;
}

export default function App() {
  const [completedIds, setCompletedIds] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(completedIds));
    } catch {
      // ignore storage errors
    }
  }, [completedIds]);

  const toggleComplete = (id) => {
    setCompletedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const resetProgress = () => setCompletedIds([]);

  return (
    <HashRouter>
      <ScrollToTop />
      <Layout completedIds={completedIds}>
        <Routes>
          <Route
            path="/"
            element={
              <Home
                completedIds={completedIds}
                onToggleComplete={toggleComplete}
                onResetProgress={resetProgress}
              />
            }
          />
          <Route
            path="/01-introducao"
            element={
              <IntroducaoPage
                completed={completedIds.includes('01-introducao')}
                onToggleComplete={toggleComplete}
              />
            }
          />
          <Route
            path="/02-structs-e-ponteiros"
            element={
              <StructsPonteirosPage
                completed={completedIds.includes('02-structs-e-ponteiros')}
                onToggleComplete={toggleComplete}
              />
            }
          />
          <Route
            path="/03-oop-go"
            element={
              <OopPage
                completed={completedIds.includes('03-oop-go')}
                onToggleComplete={toggleComplete}
              />
            }
          />
          <Route
            path="/04-get-e-api"
            element={
              <ApiPage
                completed={completedIds.includes('04-get-e-api')}
                onToggleComplete={toggleComplete}
              />
            }
          />
          <Route
            path="/05-json"
            element={
              <JsonPage
                completed={completedIds.includes('05-json')}
                onToggleComplete={toggleComplete}
              />
            }
          />
          <Route
            path="/06-organizacao"
            element={
              <OrganizacaoPage
                completed={completedIds.includes('06-organizacao')}
                onToggleComplete={toggleComplete}
              />
            }
          />
          <Route
            path="/07-concorrencia"
            element={
              <ConcorrenciaPage
                completed={completedIds.includes('07-concorrencia')}
                onToggleComplete={toggleComplete}
              />
            }
          />
          <Route
            path="/08-erros-e-testes"
            element={
              <ErrosTestesPage
                completed={completedIds.includes('08-erros-e-testes')}
                onToggleComplete={toggleComplete}
              />
            }
          />
          <Route
            path="/projetos"
            element={
              <ProjetosPage
                completed={completedIds.includes('projetos')}
                onToggleComplete={toggleComplete}
              />
            }
          />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Layout>
    </HashRouter>
  );
}
