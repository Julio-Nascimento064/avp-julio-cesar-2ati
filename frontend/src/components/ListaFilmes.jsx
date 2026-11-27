export default function ListaFilmes({ filmes, carregando }) {
  if (carregando) {
    return <p className="text-center text-gray-500">Carregando filmes...</p>;
  }

  if (!filmes.length) {
    return <p className="text-center text-gray-500">Nenhum filme cadastrado ainda.</p>;
  }

  return (
    <ul className="space-y-3">
      {filmes.map((filme) => (
        <ItemFilme key={filme.id} filme={filme} />
      ))}
    </ul>
  );
}

function ItemFilme({ filme }) {
  return (
    <li className="bg-white p-4 rounded-xl shadow">
      <h3 className="font-bold text-lg text-blue-700">
        {filme.titulo} <span className="text-gray-500 font-normal">({filme.anoLancamento})</span>
      </h3>
      <p className="text-gray-700">Diretor: {filme.diretor}</p>
      <p className="text-gray-700">Personagem principal: {filme.personagemPrincipal}</p>
    </li>
  );
}