import { createClient } from "@supabase/supabase-js";
import { db } from "../db";
import { candidatas as candidatasTable } from "../../shared/schema";
import { eq, or, ilike, desc, and } from "drizzle-orm";
import type { Candidata } from "../../shared/schema";

const supabaseUrl = process.env.SUPABASE_URL || "";
const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY || "";

// Use Supabase client for future features if needed
export const supabase = supabaseUrl && supabaseKey ? createClient(supabaseUrl, supabaseKey) : null;

export class SupabaseService {
  async getCandidatas(filters?: {
    status_verificacao?: string;
    search?: string;
    limit?: number;
    offset?: number;
  }) {
    try {
      let query = db.select().from(candidatasTable);

      // Apply filters with AND semantics
      const conditions = [];
      
      if (filters?.status_verificacao && filters.status_verificacao !== "todas") {
        conditions.push(eq(candidatasTable.status_verificacao, filters.status_verificacao));
      }

      if (filters?.search) {
        // OR only within search (nome OR cpf)
        conditions.push(
          or(
            ilike(candidatasTable.nome, `%${filters.search}%`),
            ilike(candidatasTable.cpf, `%${filters.search}%`)
          )!
        );
      }

      // Combine all conditions with AND using drizzle's and()
      if (conditions.length > 0) {
        query = query.where(and(...conditions));
      }

      query = query.orderBy(desc(candidatasTable.created_at));

      if (filters?.limit) {
        query = query.limit(filters.limit);
      }

      if (filters?.offset) {
        query = query.offset(filters.offset);
      }

      const data = await query;
      return data;
    } catch (error) {
      console.error("Erro ao buscar candidatas:", error);
      throw error;
    }
  }

  async getCandidataById(id: string) {
    try {
      const data = await db
        .select()
        .from(candidatasTable)
        .where(eq(candidatasTable.id, id))
        .limit(1);

      return data[0] || null;
    } catch (error) {
      console.error(`Erro ao buscar candidata ${id}:`, error);
      throw error;
    }
  }

  async updateCandidata(id: string, updates: Partial<Candidata>) {
    try {
      const data = await db
        .update(candidatasTable)
        .set(updates as any)
        .where(eq(candidatasTable.id, id))
        .returning();

      return data[0] || null;
    } catch (error) {
      console.error(`Erro ao atualizar candidata ${id}:`, error);
      throw error;
    }
  }

  async testConnection() {
    try {
      const data = await db.select().from(candidatasTable).limit(1);
      return { success: true, message: "Database PostgreSQL conectado com sucesso" };
    } catch (error) {
      console.error("Erro ao conectar com Database:", error);
      return { success: false, message: "Falha na conexão com Database" };
    }
  }
}

export const supabaseService = new SupabaseService();
