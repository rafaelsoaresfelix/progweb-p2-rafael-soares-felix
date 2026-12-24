import { formatarTelefone } from '../services/pacienteRegras.js';

// Uma linha da tabela de pacientes. Recebe UM paciente por props e só lê.
// Para remover, avisa o pai chamando onRemover.
export default function ItemPaciente({ paciente, onRemover }) {
  return (
    <tr>
      <td>{paciente.nome}</td>
      <td>{paciente.email}</td>
      <td>{formatarTelefone(paciente.telefone)}</td>
      <td className="text-end text-nowrap">
        <button
          type="button"
          className="btn btn-sm btn-outline-danger"
          onClick={() => onRemover(paciente)}
        >
          Remover
          <span className="visually-hidden"> {paciente.nome}</span>
        </button>
      </td>
    </tr>
  );
}
