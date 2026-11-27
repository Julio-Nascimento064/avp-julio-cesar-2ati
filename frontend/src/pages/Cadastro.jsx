import { useState } from "react";
import { cadastrarUsuario } from "../api.js";
import Mensagem from "../components/Mensagem.jsx";

export default function Cadastro({ aoCadastrar, aoAlternar }) {
    const [nome, setNome] = useState("");
    const [email, setEmail] = useState("");
    const [senha, setSenha] = useState("");
    const [confirmarSenha, setConfirmarSenha] = useState("");
    const [erro, setErro] = useState("");
    const [enviando, setEnviando] = useState(false);

    async function cadastrar(evento) {
        evento.preventDefault();
        setErro("");

        if (senha !== confirmarSenha) {
            setErro("As senhas não conferem");
            return;
        }

        setEnviando(true);
        try {
            await cadastrarUsuario({ nome, email, senha });
            aoCadastrar();
        } catch (e) {
            setErro(e.message);
        } finally {
            setEnviando(false);
        }
    }

    return (
        <main className="min-h-screen bg-slate-100 flex items-center justify-center p-4">
            <div className="bg-white p-8 rounded-xl shadow-lg w-full max-w-md">
                <h1 className="text-3xl font-bold text-blue-600 text-center mb-2">Criar uma conta</h1>
                <p className="text-center text-gray-500 mb-6">Preencha os dados para se cadastrar.</p>

                <form onSubmit={cadastrar} className="space-y-4">
                    <div>
                        <label htmlFor="nome" className="block mb-1 font-medium">Nome completo</label>
                        <input id="nome" type="text" value={nome}
                            onChange={(e) => setNome(e.target.value)} placeholder="Digite seu nome" required
                            className="w-full border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-blue-500" />
                    </div>

                    <div>
                        <label htmlFor="email" className="block mb-1 font-medium">E-mail</label>
                        <input id="email" type="email" value={email}
                            onChange={(e) => setEmail(e.target.value)} placeholder="seu@email.com" required
                            className="w-full border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-blue-500" />
                    </div>

                    <div>
                        <label htmlFor="senha" className="block mb-1 font-medium">Senha</label>
                        <input id="senha" type="password" value={senha}
                            onChange={(e) => setSenha(e.target.value)} placeholder="Mínimo de 8 caracteres"
                            minLength={8} required
                            className="w-full border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-blue-500" />
                    </div>

                    <div>
                        <label htmlFor="confirmarSenha" className="block mb-1 font-medium">Confirmar senha</label>
                        <input id="confirmarSenha" type="password" value={confirmarSenha}
                            onChange={(e) => setConfirmarSenha(e.target.value)} placeholder="Digite a senha novamente"
                            required
                            className="w-full border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-blue-500" />
                    </div>

                    <button type="submit" disabled={enviando}
                        className="w-full bg-blue-600 text-white font-semibold py-3 rounded-lg hover:bg-blue-700 cursor-pointer disabled:opacity-60">
                        {enviando ? "Criando conta..." : "Criar conta"}
                    </button>
                </form>

                <Mensagem tipo="erro" texto={erro} />

                <p className="mt-6 text-center text-gray-600">
                    Já tem conta?{" "}
                    <button type="button" onClick={aoAlternar}
                        className="text-blue-600 font-semibold hover:underline cursor-pointer">
                        Entrar
                    </button>
                </p>
            </div>
        </main>
    );
}

