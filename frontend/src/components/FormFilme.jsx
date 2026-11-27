import { useState } from "react";

const VAZIO = { titulo: "", diretor: "", anoLancamento: "", personagemPrincipal: "" };

export default function FormFilme({ aoSalvar, enviando }) {
  const [dados, setDados] = useState(VAZIO);

  function alterar(campo, valor) {
    setDados((anterior) => ({ ...anterior, [campo]: valor }));
  }

  async function enviar(evento) {
    evento.preventDefault();
    const sucesso = await aoSalvar(dados);
    if (sucesso) setDados(VAZIO);
  }

  const campo = "w-full border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-blue-500";

  return (
    <form onSubmit={enviar} className="bg-white p-6 rounded-xl shadow space-y-4">
      <h2 className="text-xl font-bold text-gray-800">Adicionar filme</h2>

      <input className={campo} placeholder="Título" value={dados.titulo}
        onChange={(e) => alterar("titulo", e.target.value)} maxLength={100} required />

      <input className={campo} placeholder="Diretor" value={dados.diretor}
        onChange={(e) => alterar("diretor", e.target.value)} maxLength={100} required />

      <input className={campo} placeholder="Ano de lançamento (ex: 2001)" value={dados.anoLancamento}
        onChange={(e) => alterar("anoLancamento", e.target.value)} pattern="\d{4}" maxLength={4}
        title="Digite 4 números" required />

      <input className={campo} placeholder="Personagem principal" value={dados.personagemPrincipal}
        onChange={(e) => alterar("personagemPrincipal", e.target.value)} maxLength={100} required />

      <button type="submit" disabled={enviando}
        className="w-full bg-blue-600 text-white font-semibold py-3 rounded-lg hover:bg-blue-700 cursor-pointer disabled:opacity-60">
        {enviando ? "Salvando..." : "Adicionar filme"}
      </button>
    </form>
  );
}