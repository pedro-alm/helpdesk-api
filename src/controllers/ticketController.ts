import { Response } from "express";
import { prisma } from "../lib/prisma";
import { AuthRequest } from "../middlewares/authMiddleware";

// 1. Criar um novo chamado
export async function createTicket(req: AuthRequest, res: Response) {
  try {
    const { title, description, priority } = req.body;
    const userId = req.user?.id;
    const companyId = req.user?.companyId;

    if (!title || !description) {
      return res.status(400).json({ error: "Título e descrição são obrigatórios." });
    }

    if (!companyId) {
      return res.status(400).json({ error: "Usuário não está associado a nenhuma empresa." });
    }

    const ticket = await prisma.ticket.create({
      data: {
        title,
        description,
        priority: priority || "MEDIUM",
        createdById: userId!,
        companyId: companyId,
      },
    });

    return res.status(201).json(ticket);
  } catch (error) {
    console.error("Erro ao criar chamado:", error);
    return res.status(500).json({ error: "Erro interno ao criar o chamado." });
  }
}

// 2. Listar todos os chamados da empresa do usuário
export async function listTickets(req: AuthRequest, res: Response) {
  try {
    const companyId = req.user?.companyId;

    if (!companyId) {
      return res.status(400).json({ error: "Usuário não possui empresa vinculada." });
    }

    const tickets = await prisma.ticket.findMany({
      where: {
        companyId: companyId,
      },
      include: {
        createdBy: {
          select: { id: true, name: true, email: true },
        },
        assignedTo: {
          select: { id: true, name: true, email: true },
        },
      },
      orderBy: {
        createdAt: "desc",
      },
    });

    return res.json(tickets);
  } catch (error) {
    console.error("Erro ao listar chamados:", error);
    return res.status(500).json({ error: "Erro interno ao listar chamados." });
  }
}