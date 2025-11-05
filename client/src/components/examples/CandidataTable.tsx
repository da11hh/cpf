import CandidataTable from "../CandidataTable";

export default function CandidataTableExample() {
  const mockCandidatas = [
    {
      id: "1",
      nome: "Maria Silva Santos",
      cpf: "123.456.789-00",
      email: "maria.silva@email.com",
      estado: "SP",
      status_verificacao: "aprovada" as const,
      total_processos: 2,
      ultima_consulta: new Date().toISOString(),
    },
    {
      id: "2",
      nome: "Ana Paula Oliveira",
      cpf: "987.654.321-00",
      email: "ana.paula@email.com",
      estado: "RJ",
      status_verificacao: "rejeitada" as const,
      total_processos: 5,
      ultima_consulta: new Date().toISOString(),
    },
    {
      id: "3",
      nome: "Juliana Costa Lima",
      cpf: "456.789.123-00",
      email: "juliana.costa@email.com",
      estado: "MG",
      status_verificacao: "revisar" as const,
      total_processos: 12,
      ultima_consulta: new Date().toISOString(),
    },
  ];

  return (
    <div className="p-8">
      <CandidataTable
        candidatas={mockCandidatas}
        onViewDetails={(id) => console.log("View details:", id)}
        onReverify={(id) => console.log("Reverify:", id)}
      />
    </div>
  );
}
