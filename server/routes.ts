import type { Express } from "express";
import { createServer, type Server } from "http";
import { supabaseService } from "./services/supabaseService";
import { datajudService } from "./services/datajudService";
import { candidataController } from "./controllers/candidataController";

export async function registerRoutes(app: Express): Promise<Server> {
  // Health check endpoint
  app.get("/health", async (req, res) => {
    try {
      const supabaseStatus = await supabaseService.testConnection();
      const datajudStatus = await datajudService.testConnection();

      res.json({
        status: "ok",
        timestamp: new Date().toISOString(),
        services: {
          supabase: supabaseStatus,
          datajud: datajudStatus,
        },
      });
    } catch (error) {
      res.status(500).json({
        status: "error",
        message: error instanceof Error ? error.message : "Unknown error",
      });
    }
  });

  // Webhook endpoint - recebe nova candidata do Supabase
  app.post("/api/verificar-candidata", async (req, res) => {
    try {
      const { id, nome, cpf } = req.body;

      if (!id || !nome) {
        return res.status(400).json({
          error: "Dados incompletos. Necessário: id, nome",
        });
      }

      console.log(`\n[WEBHOOK] Nova candidata recebida: ${nome} (${id})`);

      // Processar verificação em background
      candidataController.verificarCandidata(id, nome).catch((error) => {
        console.error("Erro ao verificar candidata em background:", error);
      });

      res.json({
        success: true,
        message: "Verificação iniciada",
        candidata_id: id,
      });
    } catch (error) {
      console.error("Erro no webhook:", error);
      res.status(500).json({
        error: error instanceof Error ? error.message : "Erro desconhecido",
      });
    }
  });

  // Listar todas candidatas com filtros
  app.get("/api/candidatas", async (req, res) => {
    try {
      const { status_verificacao, search, limit, offset } = req.query;

      const candidatas = await supabaseService.getCandidatas({
        status_verificacao: status_verificacao as string,
        search: search as string,
        limit: limit ? parseInt(limit as string) : undefined,
        offset: offset ? parseInt(offset as string) : undefined,
      });

      res.json(candidatas);
    } catch (error) {
      console.error("Erro ao listar candidatas:", error);
      res.status(500).json({
        error: error instanceof Error ? error.message : "Erro desconhecido",
      });
    }
  });

  // Obter detalhes de uma candidata específica
  app.get("/api/candidata/:id", async (req, res) => {
    try {
      const { id } = req.params;

      const candidata = await supabaseService.getCandidataById(id);

      if (!candidata) {
        return res.status(404).json({ error: "Candidata não encontrada" });
      }

      res.json(candidata);
    } catch (error) {
      console.error("Erro ao buscar candidata:", error);
      res.status(500).json({
        error: error instanceof Error ? error.message : "Erro desconhecido",
      });
    }
  });

  // Reverificar uma candidata manualmente
  app.post("/api/reverificar/:id", async (req, res) => {
    try {
      const { id } = req.params;

      const candidata = await supabaseService.getCandidataById(id);

      if (!candidata) {
        return res.status(404).json({ error: "Candidata não encontrada" });
      }

      console.log(`\n[REVERIFICAÇÃO] Iniciando para: ${candidata.nome} (${id})`);

      // Processar verificação em background
      candidataController.verificarCandidata(id, candidata.nome).catch((error) => {
        console.error("Erro ao reverificar candidata:", error);
      });

      res.json({
        success: true,
        message: "Reverificação iniciada",
        candidata_id: id,
      });
    } catch (error) {
      console.error("Erro ao reverificar:", error);
      res.status(500).json({
        error: error instanceof Error ? error.message : "Erro desconhecido",
      });
    }
  });

  // Endpoint de teste direto da API DataJud
  app.post("/api/test-datajud", async (req, res) => {
    try {
      const { nome } = req.body;

      if (!nome) {
        return res.status(400).json({ error: "Nome é obrigatório" });
      }

      console.log(`\n[TESTE DATAJUD] Buscando processos para: ${nome}`);

      const resultado = await datajudService.buscarProcessosPorNome(nome);

      // Classificar processos
      const classificacao = {
        criminal: 0,
        trabalhista: 0,
        civil: 0,
      };

      resultado.processos.forEach((processo) => {
        const tipo = datajudService.classificarProcesso(processo);
        classificacao[tipo]++;
      });

      res.json({
        nome,
        total_processos: resultado.processos.length,
        classificacao,
        detalhes_por_tribunal: resultado.detalhes,
        processos_completos: resultado.processos,
      });
    } catch (error) {
      console.error("Erro no teste DataJud:", error);
      res.status(500).json({
        error: error instanceof Error ? error.message : "Erro desconhecido",
      });
    }
  });

  const httpServer = createServer(app);

  return httpServer;
}
