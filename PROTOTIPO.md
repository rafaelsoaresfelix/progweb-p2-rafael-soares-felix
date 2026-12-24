# Protótipo — Projeto 2

Autor: Rafael Soares Felix

## O produto

Um sistema web para clínicas médicas (**Clínica Ágil**) que permite gerenciar pacientes e agendar consultas de forma simples, acessível e organizada.

## Telas do fluxo principal

1. **Lista de pacientes** (com busca por nome e os quatro estados: vazio, carregando, erro e sucesso)
2. **Cadastro de novo paciente** (formulário controlado com rótulos claros e validação)
3. **Confirmação de ação e atualização da lista** (aviso acessível em `role="status"` com prefixo textual `Pronto:` / `Erro:` e lista atualizada)

## Os três problemas do Projeto 1 que este projeto resolve

| # | Problema (do REL_HEURISTICA.md) | Heurística | Gravidade | Como resolvo |
|---|---|---|---|---|
| 1 | Campo "Data e Hora" de consultas em texto ISO cru (`AAAA-MM-DDTHH:MM:SSZ`) e exibição sem formatação brasileira | 2 (Mundo real) / 10 (Ajuda) | 3 | Usar seletor nativo de data/hora (`datetime-local`), dica ao lado do campo e exibir datas formatadas em `pt-BR` na tela de consultas |
| 2 | Jargões técnicos no cabeçalho/rodapé ("Semana 3/4"), coluna `#` (ID interno) e confirmação citando `#id` em vez do nome | 8 (Design minimalista) / 2 (Mundo real) | 2 | **Já resolvido nesta S7:** cabeçalho em linguagem do usuário, remoção da coluna `#` da tabela e confirmação de exclusão exibindo o nome do paciente |
| 3 | Ausência de busca ou filtro nas listas de pacientes e consultas | 7 (Flexibilidade e eficiência) | 2 | **Já resolvido nesta S7 (pacientes):** campo de busca por nome/e-mail acima da lista de pacientes (e filtro por paciente/status nas consultas nas próximas semanas) |

## Wireframe e componentes

![Wireframe no papel](docs/s7/wireframe.jpg)

- **Componentes:** `App`, `Cabecalho`, `Aviso`, `FormPaciente`, `ListaPacientes`, `ItemPaciente`.
- **Estado e onde ele mora:**
  - `App`: `pacientes` (array de pacientes), `aviso` (`null` ou `{ tipo, texto }`) e `busca` (texto do filtro) — mora no `App` porque o formulário, a busca e a lista compartilham esses dados.
  - `FormPaciente`: `nome`, `email` e `telefone` (campos controlados do formulário).

## Link do Figma

*(em casa: cole aqui o link de compartilhamento com "Anyone with the link · can view")*

## Teste com uma pessoa

*(em casa: quem testou e dois pontos em que ela travou)*
