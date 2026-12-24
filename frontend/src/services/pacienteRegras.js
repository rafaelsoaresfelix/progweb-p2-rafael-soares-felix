// Regras do lado do front para Pacientes.
// Funções puras: não conhecem React, nem DOM, nem fetch.

export function formatarTelefone(telefone) {
  if (!telefone) return '—';
  const digitos = telefone.replace(/\D/g, '');
  if (digitos.length === 11) {
    return digitos.replace(/^(\d{2})(\d{5})(\d{4})$/, '($1) $2-$3');
  }
  return telefone;
}

// Limpa e valida o que veio do formulário. Se algo estiver errado, lança um Error.
export function prepararPaciente({ nome, email, telefone }) {
  const dados = {
    nome: (nome ?? '').trim(),
    email: (email ?? '').trim(),
    telefone: (telefone ?? '').trim() || null,
  };

  if (!dados.nome) {
    throw new Error('Informe o nome completo do paciente.');
  }
  if (!dados.email) {
    throw new Error('Informe o e-mail do paciente.');
  }
  if (!dados.email.includes('@') || !dados.email.includes('.')) {
    throw new Error('Informe um e-mail válido, como nome@exemplo.com.');
  }

  return dados;
}
