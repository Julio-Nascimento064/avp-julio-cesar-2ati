import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import * as usuariosModel from "../models/usuariosModel.js";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function cadastrarUsuario(req, res) {
    const { nome, email, senha } = req.body;

    if (!nome || !email || !senha) {
        return res.status(400).json({ mensagem: "Nome, e-mail e senha são obrigatórios" });
    }

    if (typeof email !== "string" || !EMAIL_REGEX.test(email)) {
        return res.status(400).json({ mensagem: "E-mail inválido" });
    }

    if (typeof senha !== "string" || senha.length < 8) {
        return res.status(400).json({ mensagem: "A senha deve ter pelo menos 8 caracteres" });
    }

    const existente = await usuariosModel.buscarPorEmail(email);
    if (existente) {
        return res.status(409).json({ mensagem: "E-mail já cadastrado" });
    }

    const senhaHash = await bcrypt.hash(senha, 10);
    const novoUsuario = await usuariosModel.criar({ nome, email, senhaHash });

    res.status(201).json({
        mensagem: "Usuário cadastrado com sucesso",
        usuario: novoUsuario,
    });
}

export async function login(req, res) {
    const { email, senha } = req.body;

    if (!email || !senha || typeof senha !== "string") {
        return res.status(400).json({ mensagem: "E-mail e senha são obrigatórios" });
    }

    const usuario = await usuariosModel.buscarPorEmail(email);
    const senhaCorreta = usuario
        ? await bcrypt.compare(senha, usuario.senhaHash)
        : false;

    if (!senhaCorreta) {
        return res.status(401).json({ mensagem: "E-mail ou senha inválidos" });
    }

    const token = jwt.sign(
        { sub: usuario.id, nome: usuario.nome },
        process.env.JWT_SECRET,
        { expiresIn: "2h" }
    );

    res.json({
        mensagem: "Login realizado com sucesso",
        token,
        usuario: { id: usuario.id, nome: usuario.nome, email: usuario.email },
    });
}
