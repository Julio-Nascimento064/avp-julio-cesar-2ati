import { useState } from "react";
import { login } from "../api.js";
import Mensagem from "../components/Mensagem.jsx";

export default function Login({ aoEntrar, aoAlternar }) {
	const [email, setEmail] = useState("");
	const [senha, setSenha] = useState("");
	const [erro, setErro] = useState("");
	const [enviando, setEnviando] = useState(false);

	async function entrar(evento) {
		evento.preventDefault();
		setErro("");
		setEnviando(true);

		try {
			const dados = await login({ email, senha });
			aoEntrar(dados.token, dados.usuario);
		} catch (e) {
			setErro(e.message);
		} finally {
			setEnviando(false);
		}
	}

	return (
		<main className="min-h-screen bg-slate-100 flex items-center justify-center p-4">
			<div className="bg-white p-8 rounded-xl shadow-lg w-full max-w-md">
				<h1 className="text-3xl font-bold text-blue-600 text-center mb-2">Entrar</h1>
				<p className="text-center text-gray-500 mb-6">Acesse sua conta para gerenciar os filmes.</p>

				<form onSubmit={entrar} className="space-y-4">
					<div>
						<label htmlFor="email" className="block mb-1 font-medium">E-mail</label>
						<input
							id="email"
							type="email"
							value={email}
							onChange={(e) => setEmail(e.target.value)}
							placeholder="seu@email.com"
							required
							className="w-full border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
						/>
					</div>

					<div>
						<label htmlFor="senha" className="block mb-1 font-medium">Senha</label>
						<input
							id="senha"
							type="password"
							value={senha}
							onChange={(e) => setSenha(e.target.value)}
							placeholder="Digite sua senha"
							required
							className="w-full border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
						/>
					</div>

					<button
						type="submit"
						disabled={enviando}
						className="w-full bg-blue-600 text-white font-semibold py-3 rounded-lg hover:bg-blue-700 cursor-pointer disabled:opacity-60"
					>
						{enviando ? "Entrando..." : "Entrar"}
					</button>
				</form>

				<Mensagem tipo="erro" texto={erro} />

				<p className="mt-6 text-center text-gray-600">
					Não tem conta?{" "}
					<button type="button" onClick={aoAlternar}
						className="text-blue-600 font-semibold hover:underline cursor-pointer">
						Criar conta
					</button>
				</p>
			</div>
		</main>
	);
}
