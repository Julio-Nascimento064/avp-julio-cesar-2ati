import "dotenv/config";
import app from "./src/app.js";
import prisma from "./src/config/prisma.js";

const port = process.env.PORT || 3000;

try {
  await prisma.$connect();
  console.log("Conexão com o banco de dados estabelecida com sucesso!");

  app.listen(port, () => {
    console.log(`Servidor rodando em http://localhost:${port}`);
  });
} catch (error) {
  console.error("Erro ao conectar ao banco de dados:", error);
  process.exit(1);
}
