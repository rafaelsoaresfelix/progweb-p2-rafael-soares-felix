import { useState } from 'react';
import Aviso from './components/Aviso.jsx';
import Cabecalho from './components/Cabecalho.jsx';
import FormPaciente from './components/FormPaciente.jsx';
import ListaPacientes from './components/ListaPacientes.jsx';
import { pacientesIniciais } from './data/pacientes.js';
import { prepararPaciente } from './services/pacienteRegras.js';

export default function App() {
  // Estado: a memória do componente. Mora no App porque o formulário,
  // a busca e a lista precisam compartilhar esses dados.
  const [pacientes, setPacientes] = useState(pacientesIniciais);
  const [aviso, setAviso] = useState(null); // null ou { tipo, texto }
  const [busca, setBusca] = useState('');

  // Devolve true se cadastrou e false se houve erro, para o formulário decidir se limpa.
  function cadastrar(campos) {
    try {
      const dados = prepararPaciente(campos);
      const duplicado = pacientes.some(
        (p) => p.email.toLowerCase() === dados.email.toLowerCase(),
      );
      if (duplicado) {
        throw new Error('Já existe um paciente cadastrado com este e-mail.');
      }

      const id = Math.max(0, ...pacientes.map((p) => p.id)) + 1;
      // Nunca altere o array que está no estado: crie um novo.
      setPacientes([...pacientes, { id, ...dados }]);
      setAviso({ tipo: 'sucesso', texto: `paciente ${dados.nome} cadastrado.` });
      return true;
    } catch (e) {
      setAviso({ tipo: 'erro', texto: e.message });
      return false;
    }
  }

  function remover(paciente) {
    if (!confirm(`Remover ${paciente.nome}?`)) return;
    setPacientes(pacientes.filter((p) => p.id !== paciente.id));
    setAviso({ tipo: 'sucesso', texto: `paciente ${paciente.nome} removido.` });
  }

  const termo = busca.trim().toLowerCase();
  const pacientesFiltrados = termo
    ? pacientes.filter(
        (p) =>
          p.nome.toLowerCase().includes(termo) ||
          p.email.toLowerCase().includes(termo),
      )
    : pacientes;

  return (
    <>
      <Cabecalho
        titulo="Clínica Ágil · Pacientes"
        subtitulo="Gestão de pacientes e agendamentos"
      />

      <main className="container pb-5">
        <Aviso aviso={aviso} />

        <div className="row g-4">
          <section className="col-lg-4" aria-labelledby="titulo-form-paciente">
            <div className="card shadow-sm">
              <div className="card-header">
                <h2 id="titulo-form-paciente" className="h5 mb-0">
                  Novo paciente
                </h2>
              </div>
              <div className="card-body">
                <FormPaciente onCadastrar={cadastrar} />
              </div>
            </div>
          </section>

          <section className="col-lg-8" aria-labelledby="titulo-lista-pacientes">
            <div className="card shadow-sm">
              <div className="card-header d-flex flex-wrap gap-2 justify-content-between align-items-center">
                <h2 id="titulo-lista-pacientes" className="h5 mb-0">
                  Pacientes ({pacientesFiltrados.length})
                </h2>
                <div className="d-flex align-items-center gap-2">
                  <label htmlFor="busca-paciente" className="visually-hidden">
                    Buscar paciente por nome ou e-mail
                  </label>
                  <input
                    id="busca-paciente"
                    type="search"
                    className="form-control form-control-sm"
                    placeholder="Buscar por nome ou e-mail…"
                    value={busca}
                    onChange={(evento) => setBusca(evento.target.value)}
                  />
                </div>
              </div>
              <div className="card-body">
                <ListaPacientes
                  pacientes={pacientesFiltrados}
                  onRemover={remover}
                  temFiltro={termo.length > 0}
                />
              </div>
            </div>
          </section>
        </div>
      </main>
    </>
  );
}
