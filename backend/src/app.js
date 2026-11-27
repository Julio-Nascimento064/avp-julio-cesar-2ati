import express from "express";
import swaggerUi from "swagger-ui-express";
import swaggerSpec, { swaggerUiOptions } from "./config/swagger.js";
import filmesRoutes from "./routes/filmesRoutes.js";
import usuariosRoutes from "./routes/usuariosRoutes.js";

const app = express();

app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerSpec, swaggerUiOptions));

app.use(express.json());

app.use("/filmes", filmesRoutes);
app.use("/usuarios", usuariosRoutes);

app.use((req, res) => {
  res.status(404).json({ mensagem: "Rota não encontrada" });
});

app.use((err, req, res, next) => {
  if (err instanceof SyntaxError && err.status === 400 && "body" in err) {
    return res.status(400).json({ mensagem: "JSON inválido" });
  }

  console.error(err);
  res.status(500).json({ mensagem: "Erro interno do servidor" });
});

export default app;