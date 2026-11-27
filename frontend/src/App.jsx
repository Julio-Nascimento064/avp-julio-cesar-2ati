import { useCallback, useEffect, useState } from "react";
import Cadastro from "./pages/Cadastro.jsx";
import Login from "./pages/Login.jsx";
import FormFilme from "./components/FormFilme.jsx";
import ListaFilmes from "./components/ListaFilmes.jsx";
import Mensagem from "./components/Mensagem.jsx";
import { cadastrarFilme, listarFilmes } from "./api.js";

function lerUsuarioSalvo() {
  try {
    return JSON.parse(localStorage.getItem("usuario") || "null");
  } catch {
    return null;
  }
}

export default function App() {
  const [token, setToken] = useState(() => localStorage.getItem("token"));
  const [usuario, setUsuario] = useState(lerUsuarioSalvo);
  const [telaAuth, setTelaAuth] = useState("login");
  const [filmes, setFilmes] = useState([]);
  const [carregando, setCarregando] = useState(() => Boolean(localStorage.getItem("token")));
  const [enviando, setEnviando] = useState(false);
  const [mensagem, setMensagem] = useState({ tipo: "", texto: "" });

  const mostrar = useCallback((tipo, texto) => {
    setMensagem({ tipo, texto });
  }, []);

  const entrar = useCallback((novoToken, novoUsuario) => {
    localStorage.setItem("token", novoToken);
    localStorage.setItem("usuario", JSON.stringify(novoUsuario));
    setToken(novoToken);
    setUsuario(novoUsuario);
    setCarregando(true);
    mostrar("sucesso", `Bem-vindo, ${novoUsuario.nome}!`);
  }, [mostrar]);

  const sair = useCallback((motivo = "Sessão encerrada.") => {
    localStorage.removeItem("token");
    localStorage.removeItem("usuario");
    setToken(null);
    setUsuario(null);
    setFilmes([]);
    setCarregando(false);
    setTelaAuth("login");
    mostrar(motivo.startsWith("Sessão") ? "sucesso" : "erro", motivo);
  }, [mostrar]);

  const tratarErro = useCallback((erro) => {
    if (erro.message === "Token ausente ou inválido") {
      sair("Sua sessão expirou. Faça login novamente.");
    } else {
      mostrar("erro", erro.message);
    }
  }, [mostrar, sair]);

  useEffect(() => {
    if (!token) return undefined;

    let ativo = true;
    listarFilmes()
      .then((dados) => {
        if (ativo) setFilmes(dados);
      })
      .catch((erro) => {
        if (ativo) tratarErro(erro);
      })
      .finally(() => {
        if (ativo) setCarregando(false);
      });

    return () => {
      ativo = false;
    };
  }, [token, tratarErro]);

  async function adicionarFilme(dados) {
    setEnviando(true);
    try {
      const novoFilme = await cadastrarFilme(dados, token);
      setFilmes((anteriores) => [...anteriores, novoFilme]);
      mostrar("sucesso", "Filme cadastrado com sucesso!");
      return true;
    } catch (erro) {
      tratarErro(erro);
      return false;
    } finally {
      setEnviando(false);
    }
  }

  if (!token) {
    return (
      <>
        {telaAuth === "login" ? (
          <Login
            aoEntrar={entrar}
            aoAlternar={() => { setTelaAuth("cadastro"); mostrar("", ""); }}
          />
        ) : (
          <Cadastro
            aoCadastrar={() => {
              setTelaAuth("login");
              mostrar("sucesso", "Cadastro realizado! Faça login para continuar.");
            }}
            aoAlternar={() => { setTelaAuth("login"); mostrar("", ""); }}
          />
        )}
        <div className="max-w-md mx-auto px-4 -mt-16">
          <Mensagem tipo={mensagem.tipo} texto={mensagem.texto} />
        </div>
      </>
    );
  }

  return (
    <main className="min-h-screen bg-slate-100 p-4">
      <div className="max-w-3xl mx-auto space-y-6">
        <header className="flex items-center justify-between bg-white p-4 rounded-xl shadow">
          <h1 className="text-2xl font-bold text-blue-600">Filmes do Studio Ghibli</h1>
          <div className="flex items-center gap-3">
            <span className="text-gray-600">Olá, {usuario?.nome}</span>
            <button
              onClick={() => sair()}
              className="bg-gray-200 hover:bg-gray-300 px-4 py-2 rounded-lg cursor-pointer"
            >
              Sair
            </button>
          </div>
        </header>

        <Mensagem tipo={mensagem.tipo} texto={mensagem.texto} />

        <FormFilme aoSalvar={adicionarFilme} enviando={enviando} />

        <section>
          <h2 className="text-xl font-bold text-gray-800 mb-3">Filmes cadastrados</h2>
          <ListaFilmes filmes={filmes} carregando={carregando} />
        </section>
      </div>
    </main>
  );
}
