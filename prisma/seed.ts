import { prisma } from "../src/lib/prisma";
import bcrypt from "bcryptjs";

async function main() {
  console.log("🌱 Iniciando o processo de povoamento (seed)...");

  // 🧹 LIMPEZA: Deleta registros antigos para evitar erro de duplicidade
  await prisma.ticket.deleteMany();
  await prisma.user.deleteMany();
  await prisma.company.deleteMany();

  // 1. Criptografar senha padronizada
  const passwordHash = await bcrypt.hash("123456", 10);

  // 2. Criar Empresa de teste
  const company = await prisma.company.create({
    data: {
      name: "Empresa Tech Solutions",
    },
  });

  console.log(`✅ Empresa criada: ${company.name}`);

  // 3. Criar Usuário Administrador
  const admin = await prisma.user.create({
    data: {
      name: "Admin Helpdesk",
      email: "admin@tech.com",
      passwordHash: passwordHash,
      role: "SUPER_ADMIN",
      companyId: company.id,
    },
  });

  console.log(`✅ Usuário criado: ${admin.email}`);
}

main()
  .catch((e) => {
    console.error("❌ Erro ao rodar o seed:", e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });