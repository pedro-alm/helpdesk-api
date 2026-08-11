import "dotenv/config";
import express from "express";
import cors from "cors";
import { login } from "./controllers/authController";
import { authenticateToken } from "./middlewares/authMiddleware";
import { createTicket, listTickets } from "./controllers/ticketController";

const app = express();

app.use(cors());
app.use(express.json());

// Rota de Healthcheck
app.get("/", (req, res) => {
  return res.json({ message: "API Helpdesk rodando perfeitamente!" });
});

// Rota de Login (Pública)
app.post("/login", login);

// Rotas de Chamados (Protegidas)
app.post("/tickets", authenticateToken, createTicket);
app.get("/tickets", authenticateToken, listTickets);

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`🚀 Servidor rodando em http://localhost:${PORT}`);
});