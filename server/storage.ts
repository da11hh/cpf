import { type Candidata, type InsertCandidatа } from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  getCandidatas(): Promise<Candidata[]>;
  getCandidataById(id: string): Promise<Candidata | undefined>;
  createCandidata(candidata: InsertCandidatа): Promise<Candidata>;
  updateCandidata(id: string, updates: Partial<Candidata>): Promise<Candidata | undefined>;
}

export class MemStorage implements IStorage {
  private candidatas: Map<string, Candidata>;

  constructor() {
    this.candidatas = new Map();
  }

  async getCandidatas(): Promise<Candidata[]> {
    return Array.from(this.candidatas.values());
  }

  async getCandidataById(id: string): Promise<Candidata | undefined> {
    return this.candidatas.get(id);
  }

  async createCandidata(insertCandidatа: InsertCandidatа): Promise<Candidata> {
    const id = randomUUID();
    const candidata: Candidata = {
      id,
      nome: insertCandidatа.nome,
      cpf: insertCandidatа.cpf,
      telefone: insertCandidatа.telefone || null,
      email: insertCandidatа.email || null,
      estado: insertCandidatа.estado || null,
      created_at: new Date(),
      status_verificacao: insertCandidatа.status_verificacao || "pendente",
      total_processos: insertCandidatа.total_processos || 0,
      processos_criminais: insertCandidatа.processos_criminais || 0,
      processos_civeis: insertCandidatа.processos_civeis || 0,
      processos_trabalhistas: insertCandidatа.processos_trabalhistas || 0,
      detalhes_processos: insertCandidatа.detalhes_processos || null,
      ultima_consulta: null,
      motivo_rejeicao: insertCandidatа.motivo_rejeicao || null,
    };
    this.candidatas.set(id, candidata);
    return candidata;
  }

  async updateCandidata(id: string, updates: Partial<Candidata>): Promise<Candidata | undefined> {
    const candidata = this.candidatas.get(id);
    if (!candidata) return undefined;
    
    const updated = { ...candidata, ...updates };
    this.candidatas.set(id, updated);
    return updated;
  }
}

export const storage = new MemStorage();
