import { sql } from "drizzle-orm";
import { pgTable, text, varchar, integer, timestamp, jsonb } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const candidatas = pgTable("candidatas", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  nome: text("nome").notNull(),
  cpf: text("cpf").notNull(),
  telefone: text("telefone"),
  email: text("email"),
  estado: text("estado"),
  created_at: timestamp("created_at").defaultNow(),
  status_verificacao: text("status_verificacao").default("pendente"),
  total_processos: integer("total_processos").default(0),
  processos_criminais: integer("processos_criminais").default(0),
  processos_civeis: integer("processos_civeis").default(0),
  processos_trabalhistas: integer("processos_trabalhistas").default(0),
  detalhes_processos: jsonb("detalhes_processos"),
  ultima_consulta: timestamp("ultima_consulta"),
  motivo_rejeicao: text("motivo_rejeicao"),
});

export const insertCandidataSchema = createInsertSchema(candidatas).omit({
  id: true,
  created_at: true,
  ultima_consulta: true,
});

export type InsertCandidatа = z.infer<typeof insertCandidataSchema>;
export type Candidata = typeof candidatas.$inferSelect;
