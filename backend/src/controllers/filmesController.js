import * as filmesModel from "../models/filmesModel.js";

const CAMPOS_PERMITIDOS = ["titulo", "diretor", "anoLancamento", "personagemPrincipal"];

function lerId(req) {
  const id = Number(req.params.id);
  return Number.isInteger(id) && id > 0 ? id : null;
}

function validarCampos({ titulo, diretor, anoLancamento, personagemPrincipal }) {
  if (titulo !== undefined && (typeof titulo !== "string" || titulo.length > 100)) {
    return "Título inválido (até 100 caracteres)";
  }
  if (diretor !== undefined && (typeof diretor !== "string" || diretor.length > 100)) {
    return "Diretor inválido (até 100 caracteres)";
  }
  if (personagemPrincipal !== undefined && (typeof personagemPrincipal !== "string" || personagemPrincipal.length > 100)) {
    return "Personagem principal inválido (até 100 caracteres)";
  }
  if (anoLancamento !== undefined && !/^\d{4}$/.test(String(anoLancamento))) {
    return "Ano de lançamento deve ter 4 dígitos";
  }
  return null;
}

export async function obterTodosFilmes(req, res) {
  const filmes = await filmesModel.listar();
  res.json(filmes);
}

export async function obterFilmePorId(req, res) {
  const id = lerId(req);
  if (id === null) {
    return res.status(400).json({ mensagem: "ID inválido" });
  }

  const filme = await filmesModel.obterFilmePorId(id);
  if (!filme) {
    return res.status(404).json({ mensagem: "Filme não encontrado" });
  }

  res.json(filme);
}

export async function adicionarFilme(req, res) {
  const { titulo, diretor, anoLancamento, personagemPrincipal } = req.body;

  if (!titulo || !diretor || !anoLancamento || !personagemPrincipal) {
    return res.status(400).json({ mensagem: "Todos os campos do filme são obrigatórios" });
  }

  const erro = validarCampos({ titulo, diretor, anoLancamento, personagemPrincipal });
  if (erro) {
    return res.status(400).json({ mensagem: erro });
  }

  const novoFilme = await filmesModel.criar({
    titulo,
    diretor,
    anoLancamento: String(anoLancamento),
    personagemPrincipal,
  });

  res.status(201).json(novoFilme);
}

export async function atualizarFilme(req, res) {
  const id = lerId(req);
  if (id === null) {
    return res.status(400).json({ mensagem: "ID inválido" });
  }

  const filme = await filmesModel.obterFilmePorId(id);
  if (!filme) {
    return res.status(404).json({ mensagem: "Filme não encontrado" });
  }

  const camposRecebidos = Object.keys(req.body);
  const camposInvalidos = camposRecebidos.some((campo) => !CAMPOS_PERMITIDOS.includes(campo));

  if (!camposRecebidos.length || camposInvalidos) {
    return res.status(400).json({ mensagem: "Informe pelo menos um campo válido para atualizar" });
  }

  const erro = validarCampos(req.body);
  if (erro) {
    return res.status(400).json({ mensagem: erro });
  }

  const dados = { ...req.body };
  if (dados.anoLancamento !== undefined) {
    dados.anoLancamento = String(dados.anoLancamento);
  }

  const filmeAtualizado = await filmesModel.editar(id, dados);
  res.json(filmeAtualizado);
}

export async function removerFilme(req, res) {
  const id = lerId(req);
  if (id === null) {
    return res.status(400).json({ mensagem: "ID inválido" });
  }

  const filme = await filmesModel.obterFilmePorId(id);
  if (!filme) {
    return res.status(404).json({ mensagem: "Filme não encontrado" });
  }

  await filmesModel.remover(id);
  res.json({ mensagem: "Filme removido com sucesso", filme });
}