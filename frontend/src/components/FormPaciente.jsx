import { useState } from 'react';

// Formulário controlado: o que está em cada campo mora no estado.
// O formulário não sabe o que é "cadastrar": entrega os campos ao pai (onCadastrar).
export default function FormPaciente({ onCadastrar }) {
  const [nome, setNome] = useState('');
  const [email, setEmail] = useState('');
  const [telefone, setTelefone] = useState('');

  function handleSubmit(evento) {
    evento.preventDefault();
    const deuCerto = onCadastrar({ nome, email, telefone });
    if (deuCerto) {
      setNome('');
      setEmail('');
      setTelefone('');
    }
  }

  return (
    <form onSubmit={handleSubmit} noValidate>
      <div className="mb-3">
        <label htmlFor="pac-nome" className="form-label">Nome completo</label>
        <input
          id="pac-nome"
          type="text"
          className="form-control"
          value={nome}
          onChange={(evento) => setNome(evento.target.value)}
        />
      </div>

      <div className="mb-3">
        <label htmlFor="pac-email" className="form-label">E-mail</label>
        <input
          id="pac-email"
          type="email"
          className="form-control"
          value={email}
          onChange={(evento) => setEmail(evento.target.value)}
        />
      </div>

      <div className="mb-3">
        <label htmlFor="pac-telefone" className="form-label">Telefone (opcional)</label>
        <input
          id="pac-telefone"
          type="tel"
          className="form-control"
          aria-describedby="pac-telefone-dica"
          value={telefone}
          onChange={(evento) => setTelefone(evento.target.value)}
        />
        <div id="pac-telefone-dica" className="form-text">
          Ex.: 83999990000 (com DDD).
        </div>
      </div>

      <button type="submit" className="btn btn-primary">
        Cadastrar paciente
      </button>
    </form>
  );
}
