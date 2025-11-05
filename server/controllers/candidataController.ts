import { datajudService } from "../services/datajudService";
import { supabaseService } from "../services/supabaseService";
import { analisarProcessos } from "../utils/analisadorProcessos";

export class CandidataController {
  async verificarCandidata(candidataId: string, nome: string) {
    try {
      console.log(`\n=== Verificando candidata ${candidataId}: ${nome} ===`);

      // Atualizar status para "processando"
      await supabaseService.updateCandidata(candidataId, {
        status_verificacao: "processando",
      });

      // Buscar processos em todos os tribunais
      const { processos, detalhes } = await datajudService.buscarProcessosPorNome(nome);

      // Classificar processos por tipo
      let processosCriminais = 0;
      let processosCiveis = 0;
      let processosTrabalhistas = 0;

      processos.forEach((processo) => {
        const tipo = datajudService.classificarProcesso(processo);
        if (tipo === "criminal") processosCriminais++;
        else if (tipo === "trabalhista") processosTrabalhistas++;
        else processosCiveis++;
      });

      const totalProcessos = processos.length;

      console.log(`Resultados:
        - Total: ${totalProcessos}
        - Criminais: ${processosCriminais}
        - Trabalhistas: ${processosTrabalhistas}
        - Cíveis: ${processosCiveis}
      `);

      // Analisar e determinar status
      const { status_verificacao, motivo_rejeicao } = analisarProcessos(
        totalProcessos,
        processosCriminais,
        processosTrabalhistas
      );

      console.log(`Status final: ${status_verificacao}`);

      // Atualizar candidata com resultados
      const candidataAtualizada = await supabaseService.updateCandidata(candidataId, {
        status_verificacao,
        total_processos: totalProcessos,
        processos_criminais: processosCriminais,
        processos_civeis: processosCiveis,
        processos_trabalhistas: processosTrabalhistas,
        detalhes_processos: detalhes as any,
        ultima_consulta: new Date() as any,
        motivo_rejeicao: motivo_rejeicao || null,
      });

      return candidataAtualizada;
    } catch (error) {
      console.error(`Erro ao verificar candidata ${candidataId}:`, error);
      
      // Em caso de erro, não bloquear a candidata
      await supabaseService.updateCandidata(candidataId, {
        status_verificacao: "pendente",
        motivo_rejeicao: "Erro ao processar verificação - tente novamente",
      });

      throw error;
    }
  }
}

export const candidataController = new CandidataController();
