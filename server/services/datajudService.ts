const DATAJUD_API_KEY = process.env.DATAJUD_API_KEY!;
const DATAJUD_BASE_URL = "https://api-publica.datajud.cnj.jus.br";

const TRIBUNAIS = [
  { nome: "TJSP", id: "api_publica_tjsp" },
  { nome: "TJRJ", id: "api_publica_tjrj" },
  { nome: "TJMG", id: "api_publica_tjmg" },
  { nome: "TRF3", id: "api_publica_trf3" },
  { nome: "TRT2", id: "api_publica_trt2" },
];

interface ProcessoDataJud {
  numeroProcesso?: string;
  classe?: { nome?: string };
  assuntos?: Array<{ nome?: string }>;
  tribunal?: string;
  [key: string]: any;
}

export class DataJudService {
  private async consultarTribunal(tribunalId: string, nome: string): Promise<any[]> {
    try {
      console.log(`Consultando ${tribunalId} para: ${nome}`);
      
      const response = await fetch(
        `${DATAJUD_BASE_URL}/${tribunalId}/_search`,
        {
          method: "POST",
          headers: {
            "Authorization": `APIKey ${DATAJUD_API_KEY}`,
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            query: {
              match: {
                "nome": nome
              }
            },
            size: 100
          }),
        }
      );

      if (!response.ok) {
        const errorText = await response.text();
        console.error(`Erro ${response.status} ao consultar ${tribunalId}:`, errorText);
        return [];
      }

      const data = await response.json();
      const processos = data?.hits?.hits?.map((hit: any) => ({
        ...hit._source,
        tribunal: tribunalId,
      })) || [];

      console.log(`${tribunalId}: ${processos.length} processos encontrados`);
      return processos;
    } catch (error) {
      console.error(`Erro ao consultar ${tribunalId}:`, error);
      return [];
    }
  }

  async buscarProcessosPorNome(nome: string) {
    console.log(`\n=== Iniciando busca de processos para: ${nome} ===`);
    
    const promessas = TRIBUNAIS.map((tribunal) =>
      this.consultarTribunal(tribunal.id, nome)
    );

    const resultados = await Promise.all(promessas);
    
    const todoProcessos = resultados.flat();
    console.log(`Total de processos encontrados: ${todoProcessos.length}`);

    const detalhes: Record<string, any[]> = {};
    TRIBUNAIS.forEach((tribunal, index) => {
      if (resultados[index].length > 0) {
        detalhes[tribunal.nome] = resultados[index];
      }
    });

    return {
      processos: todoProcessos,
      detalhes,
    };
  }

  classificarProcesso(processo: ProcessoDataJud): "criminal" | "trabalhista" | "civil" {
    const textoCompleto = JSON.stringify({
      classe: processo.classe?.nome || "",
      assuntos: processo.assuntos?.map(a => a.nome).join(" ") || "",
    }).toLowerCase();

    if (textoCompleto.includes("criminal") || textoCompleto.includes("penal")) {
      return "criminal";
    }

    if (textoCompleto.includes("trabalh")) {
      return "trabalhista";
    }

    return "civil";
  }

  async testConnection() {
    try {
      console.log("Testando conexão com DataJud API...");
      
      const response = await fetch(
        `${DATAJUD_BASE_URL}/api_publica_tjsp/_search`,
        {
          method: "POST",
          headers: {
            "Authorization": `APIKey ${DATAJUD_API_KEY}`,
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            query: { match_all: {} },
            size: 1
          }),
        }
      );

      if (!response.ok) {
        const errorText = await response.text();
        console.error(`Erro ${response.status}:`, errorText);
        return { 
          success: false, 
          message: `Erro ${response.status}: ${errorText}` 
        };
      }

      const data = await response.json();
      console.log("DataJud API respondeu:", data);
      
      return { 
        success: true, 
        message: "DataJud API conectada com sucesso",
        sample: data
      };
    } catch (error) {
      console.error("Erro ao testar DataJud:", error);
      return { 
        success: false, 
        message: `Erro: ${error instanceof Error ? error.message : String(error)}` 
      };
    }
  }
}

export const datajudService = new DataJudService();
