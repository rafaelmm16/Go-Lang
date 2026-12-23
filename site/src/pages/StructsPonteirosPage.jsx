import React, { useState } from 'react';
import { Cake, Plus, RotateCcw, ArrowRight } from 'lucide-react';
import CodeViewer from '../components/CodeViewer';
import TerminalBox from '../components/TerminalBox';
import { ModuleHeader, ModuleFooterNav } from '../components/ModuleChrome';
import { GO_SOURCES } from '../data/modules';

export default function StructsPonteirosPage({ completed, onToggleComplete }) {
  const [activeTab, setActiveTab] = useState('ponteiro');

  // Struct Lab
  const [pessoas, setPessoas] = useState([
    { Nome: 'Pedro', Idade: 30 },
    { Nome: 'Lipe', Idade: 33 },
    { Nome: 'Blue', Idade: 36 },
  ]);
  const [newUserName, setNewUserName] = useState('');
  const [createdUsers, setCreatedUsers] = useState([
    { Nome: 'rafael', Idade: 13 },
    { Nome: 'Jõao', Idade: 13 },
    { Nome: 'Maria', Idade: 13 },
  ]);

  // Pointer Lab
  const [ageInMemory, setAgeInMemory] = useState(30);
  const [usePointer, setUsePointer] = useState(true);
  const [pointerLogs, setPointerLogs] = useState([
    'Inicializado: a := "Pedro", i := 30 (endereço 0xc00001a080)',
  ]);
  const [justMutated, setJustMutated] = useState(false);

  const handleHappyBirth = () => {
    if (usePointer) {
      const next = ageInMemory + 1;
      setAgeInMemory(next);
      setJustMutated(true);
      setTimeout(() => setJustMutated(false), 600);
      setPointerLogs((prev) => [
        ...prev,
        { type: 'ok', text: `HappyBirth(&i) -> *i += 1 => Recebi e atualizei ${next}` },
        `Valor resgatado na main(): Pedro ${next}`,
      ]);
    } else {
      const copyVal = ageInMemory + 1;
      setPointerLogs((prev) => [
        ...prev,
        {
          type: 'warn',
          text: `HappyBirthCopia(i) -> cópia local virou ${copyVal}, mas endereço 0xc00001a080 continua ${ageInMemory}!`,
        },
        { type: 'err', text: `Valor resgatado na main(): Pedro ${ageInMemory} (não mudou)` },
      ]);
    }
  };

  const structTerminal = [
    ...pessoas.map((p) => `Pessoa: ${p.Nome}\t\tIdade: ${p.Idade}`),
    '--- NewUser() ---',
    ...createdUsers.map((p) => ({
      type: 'ok',
      text: `Pessoa: ${p.Nome}\t\tIdade: ${p.Idade}`,
    })),
  ];

  return (
    <div>
      <ModuleHeader
        moduleId="02-structs-e-ponteiros"
        completed={completed}
        onToggleComplete={onToggleComplete}
      />

      <div className="tabs">
        <button
          type="button"
          className={`tab-btn ${activeTab === 'ponteiro' ? 'active' : ''}`}
          onClick={() => setActiveTab('ponteiro')}
        >
          ponteiro/ponteiro.go
        </button>
        <button
          type="button"
          className={`tab-btn ${activeTab === 'struct' ? 'active' : ''}`}
          onClick={() => setActiveTab('struct')}
        >
          struct/struct.go
        </button>
      </div>

      {activeTab === 'ponteiro' ? (
        <div className="grid-2">
          <div className="card">
            <div className="card-header">
              <h2 className="card-title">Laboratório de Memória e Ponteiros</h2>
              <span className={`pill ${usePointer ? 'pill-green' : 'pill-amber'}`}>
                {usePointer ? 'Com Ponteiro (*int)' : 'Sem Ponteiro (Cópia)'}
              </span>
            </div>

            <div style={{ display: 'flex', gap: 8, marginBottom: 16, flexWrap: 'wrap' }}>
              <button
                type="button"
                className={`btn btn-sm ${usePointer ? 'btn-primary' : ''}`}
                onClick={() => setUsePointer(true)}
              >
                Usar Ponteiro (&amp;i / *int)
              </button>
              <button
                type="button"
                className={`btn btn-sm ${!usePointer ? 'btn-primary' : ''}`}
                onClick={() => setUsePointer(false)}
              >
                Comparar Sem Ponteiro (cópia)
              </button>
            </div>

            <div
              style={{
                display: 'grid',
                gridTemplateColumns: '1fr auto 1fr',
                gap: 10,
                alignItems: 'center',
                marginBottom: 18,
              }}
            >
              <div className={`mem-box ${justMutated ? 'mutated' : ''}`}>
                <div className="mem-addr">0xc00001a080</div>
                <div style={{ fontSize: 12, color: 'var(--text-secondary)' }}>main().i (int)</div>
                <div style={{ fontSize: 28, fontWeight: 700, color: 'var(--ink)' }}>
                  {ageInMemory}
                </div>
              </div>

              <ArrowRight size={20} color={usePointer ? '#2e900d' : '#c97a16'} />

              <div className="mem-box">
                <div className="mem-addr">{usePointer ? 'ponteiro *int' : 'nova cópia 0xc00001a098'}</div>
                <div style={{ fontSize: 12, color: 'var(--text-secondary)' }}>HappyBirth(...)</div>
                <div style={{ fontSize: 14, fontWeight: 700, color: usePointer ? '#2e900d' : '#a6620c' }}>
                  {usePointer ? 'Aponta para 0xc00001a080' : `Recebe cópia (${ageInMemory})`}
                </div>
              </div>
            </div>

            <div style={{ display: 'flex', gap: 10, marginBottom: 16 }}>
              <button type="button" className="btn btn-primary" onClick={handleHappyBirth}>
                <Cake size={15} />
                Chamar {usePointer ? 'HappyBirth(&i)' : 'HappyBirthCopia(i)'}
              </button>
              <button
                type="button"
                className="btn"
                onClick={() => {
                  setAgeInMemory(30);
                  setPointerLogs(['Resetado: a := "Pedro", i := 30 (endereço 0xc00001a080)']);
                }}
              >
                <RotateCcw size={15} />
                Resetar
              </button>
            </div>

            <TerminalBox command="go run ./conteudos/02-structs-e-ponteiros/ponteiro" lines={pointerLogs} />
          </div>

          <CodeViewer
            title="conteudos/02-structs-e-ponteiros/ponteiro/ponteiro.go"
            code={GO_SOURCES.ponteiro}
            highlightLines={usePointer ? [11, 12, 26, 28] : []}
          />
        </div>
      ) : (
        <div className="grid-2">
          <div className="card">
            <div className="card-header">
              <h2 className="card-title">Construtor NewUser() e Slice []Pessoa</h2>
              <span className="pill pill-cyan">type Pessoa struct</span>
            </div>

            <p style={{ color: 'var(--text-secondary)', fontSize: 13.5, marginBottom: 14 }}>
              A função <code>NewUser(name string) Pessoa</code> sempre cria uma struct{' '}
              <code>Pessoa</code> com <code>Idade: 13</code>. Experimente criar novos usuários:
            </p>

            <div style={{ display: 'flex', gap: 8, marginBottom: 16 }}>
              <input
                className="input"
                placeholder="Nome para NewUser(...)"
                value={newUserName}
                onChange={(e) => setNewUserName(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' && newUserName.trim()) {
                    setCreatedUsers((prev) => [...prev, { Nome: newUserName.trim(), Idade: 13 }]);
                    setNewUserName('');
                  }
                }}
              />
              <button
                type="button"
                className="btn btn-primary"
                onClick={() => {
                  if (!newUserName.trim()) return;
                  setCreatedUsers((prev) => [...prev, { Nome: newUserName.trim(), Idade: 13 }]);
                  setNewUserName('');
                }}
              >
                <Plus size={15} />
                NewUser()
              </button>
            </div>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 16 }}>
              {pessoas.map((p, idx) => (
                <div key={idx} className="mem-box" style={{ padding: '8px 12px', fontSize: 12 }}>
                  <span style={{ color: '#2e900d', fontWeight: 600 }}>Pessoa</span>
                  {'{'}Nome: &quot;{p.Nome}&quot;, Idade: {p.Idade}
                  {'}'}
                </div>
              ))}
            </div>

            <TerminalBox command="go run ./conteudos/02-structs-e-ponteiros/struct" lines={structTerminal} />
          </div>

          <CodeViewer
            title="conteudos/02-structs-e-ponteiros/struct/struct.go"
            code={GO_SOURCES.struct}
            highlightLines={[5, 6, 7, 8, 10, 11, 12, 13, 14]}
          />
        </div>
      )}

      <ModuleFooterNav moduleId="02-structs-e-ponteiros" />
    </div>
  );
}
