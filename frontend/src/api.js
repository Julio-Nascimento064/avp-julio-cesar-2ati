async function requisicao(url, { metodo = "GET", corpo, token } = {}) {
  const cabecalhos = { "Content-Type": "application/json" };
  if (token) cabecalhos.Authorization = `Bearer ${token}`;

  let resposta;
  try {
    resposta = await fetch(url, {
      method: metodo,
      headers: cabecalhos,
      body: corpo ? JSON.stringify(corpo) : undefined,
    });
  } catch {
    throw new Error("Falha de comunicação com o servidor");
  }

  const dados = await resposta.json().catch(() => ({}));

  if (!resposta.ok) {
    throw new Error(dados.mensagem || "Erro inesperado");
  }

  return dados;
}

export const cadastrarUsuario = (dados) =>
  requisicao("/usuarios/cadastro", { metodo: "POST", corpo: dados });

export const login = (dados) =>
  requisicao("/usuarios/login", { metodo: "POST", corpo: dados });

export const listarFilmes = () => requisicao("/filmes");

export const cadastrarFilme = (dados, token) =>
  requisicao("/filmes", { metodo: "POST", corpo: dados, token });