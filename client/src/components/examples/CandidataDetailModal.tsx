import { useState } from "react";
import { Button } from "@/components/ui/button";
import CandidataDetailModal from "../CandidataDetailModal";

export default function CandidataDetailModalExample() {
  const [open, setOpen] = useState(false);

  const mockCandidataDetail = {
    id: "1",
    nome: "Maria Silva Santos",
    cpf: "123.456.789-00",
    telefone: "(11) 98765-4321",
    email: "maria.silva@email.com",
    estado: "SP",
    status_verificacao: "revisar" as const,
    total_processos: 12,
    processos_criminais: 0,
    processos_civeis: 6,
    processos_trabalhistas: 6,
    created_at: new Date().toISOString(),
    ultima_consulta: new Date().toISOString(),
    detalhes_processos: {
      TJSP: [
        { numero: "1000001-12.2023.8.26.0100", classe: "Procedimento Comum Cível", tribunal: "TJSP" },
        { numero: "1000002-12.2023.8.26.0100", classe: "Execução Trabalhista", tribunal: "TJSP" },
      ],
      TJRJ: [
        { numero: "2000001-12.2023.8.19.0001", classe: "Procedimento Comum Cível", tribunal: "TJRJ" },
      ],
    },
  };

  return (
    <div className="p-8">
      <Button onClick={() => setOpen(true)}>Abrir Detalhes</Button>
      <CandidataDetailModal
        candidata={mockCandidataDetail}
        open={open}
        onClose={() => setOpen(false)}
        onReverify={(id) => console.log("Reverify:", id)}
      />
    </div>
  );
}
