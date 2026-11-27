import { Router } from "express";
import { cadastrarUsuario, login } from "../controllers/usuariosController.js";

const usuariosRoutes = Router();

usuariosRoutes.post("/cadastro", cadastrarUsuario);
usuariosRoutes.post("/login", login);

export default usuariosRoutes;