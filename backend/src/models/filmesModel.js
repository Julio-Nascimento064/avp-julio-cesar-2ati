import prisma from "../config/prisma.js";

export function criar({ titulo, diretor, anoLancamento, personagemPrincipal }) {
  return prisma.filmes.create({
    data: { titulo, diretor, anoLancamento, personagemPrincipal },
  });
}

export function listar() {
  return prisma.filmes.findMany({
    orderBy: { id: "asc" },
  });
}

export function obterFilmePorId(id) {
  return prisma.filmes.findUnique({
    where: { id },
  });
}

export function editar(id, dados) {
  return prisma.filmes.update({
    where: { id },
    data: dados,
  });
}

export function remover(id) {
  return prisma.filmes.delete({
    where: { id },
  });
}