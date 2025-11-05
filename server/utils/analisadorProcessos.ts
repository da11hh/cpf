interface ResultadoAnalise {
  status_verificacao: "aprovada" | "rejeitada" | "revisar";
  motivo_rejeicao?: string;
}

export function analisarProcessos(
  totalProcessos: number,
  processosCriminais: number,
  processosTrabalhistas: number
): ResultadoAnalise {
  // REGRA 1: REJEITADA se processos_criminais > 0
  if (processosCriminais > 0) {
    return {
      status_verificacao: "rejeitada",
      motivo_rejeicao: "Candidata possui processos criminais",
    };
  }

  // REGRA 2: REVISAR se processos_trabalhistas > 5 OU total_processos > 20
  if (processosTrabalhistas > 5) {
    return {
      status_verificacao: "revisar",
      motivo_rejeicao: `Candidata possui ${processosTrabalhistas} processos trabalhistas (limite: 5)`,
    };
  }

  if (totalProcessos > 20) {
    return {
      status_verificacao: "revisar",
      motivo_rejeicao: `Candidata possui ${totalProcessos} processos no total (limite: 20)`,
    };
  }

  // REGRA 3: APROVADA nos demais casos
  return {
    status_verificacao: "aprovada",
  };
}
