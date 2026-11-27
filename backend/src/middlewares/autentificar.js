import jwt from "jsonwebtoken";

export function autorizar(req, res, next) {
  const authorization = req.headers.authorization;

  if (!authorization?.startsWith("Bearer ")) {
    return res.status(401).json({ mensagem: "Token ausente ou inválido" });
  }

  const token = authorization.slice(7);

  try {
    req.usuario = jwt.verify(token, process.env.JWT_SECRET);
    next();
  } catch {
    return res.status(401).json({ mensagem: "Token ausente ou inválido" });
  }
}