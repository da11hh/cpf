import { useState } from "react";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Eye, RefreshCw } from "lucide-react";
import StatusBadge from "./StatusBadge";
import { format } from "date-fns";

type StatusType = "aprovada" | "rejeitada" | "revisar" | "pendente" | "processando";

interface Candidata {
  id: string;
  nome: string;
  cpf: string;
  email: string;
  estado: string;
  status_verificacao: StatusType;
  total_processos: number;
  ultima_consulta?: string;
}

interface CandidataTableProps {
  candidatas: Candidata[];
  onViewDetails: (id: string) => void;
  onReverify: (id: string) => void;
}

export default function CandidataTable({ candidatas, onViewDetails, onReverify }: CandidataTableProps) {
  const [hoveredRow, setHoveredRow] = useState<string | null>(null);

  return (
    <div className="border rounded-md overflow-hidden">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Nome</TableHead>
            <TableHead>CPF</TableHead>
            <TableHead>Email</TableHead>
            <TableHead>Estado</TableHead>
            <TableHead>Status</TableHead>
            <TableHead className="text-center">Processos</TableHead>
            <TableHead>Última Consulta</TableHead>
            <TableHead className="text-right">Ações</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {candidatas.length === 0 ? (
            <TableRow>
              <TableCell colSpan={8} className="h-24 text-center text-muted-foreground">
                Nenhuma candidata encontrada
              </TableCell>
            </TableRow>
          ) : (
            candidatas.map((candidata) => (
              <TableRow
                key={candidata.id}
                className="hover-elevate"
                onMouseEnter={() => setHoveredRow(candidata.id)}
                onMouseLeave={() => setHoveredRow(null)}
                data-testid={`row-candidata-${candidata.id}`}
              >
                <TableCell className="font-medium" data-testid={`text-nome-${candidata.id}`}>{candidata.nome}</TableCell>
                <TableCell data-testid={`text-cpf-${candidata.id}`}>{candidata.cpf}</TableCell>
                <TableCell className="text-muted-foreground" data-testid={`text-email-${candidata.id}`}>{candidata.email}</TableCell>
                <TableCell data-testid={`text-estado-${candidata.id}`}>{candidata.estado}</TableCell>
                <TableCell>
                  <StatusBadge status={candidata.status_verificacao} />
                </TableCell>
                <TableCell className="text-center font-semibold" data-testid={`text-processos-${candidata.id}`}>
                  {candidata.total_processos}
                </TableCell>
                <TableCell className="text-muted-foreground text-sm" data-testid={`text-consulta-${candidata.id}`}>
                  {candidata.ultima_consulta 
                    ? format(new Date(candidata.ultima_consulta), "dd/MM/yyyy HH:mm")
                    : "-"}
                </TableCell>
                <TableCell className="text-right">
                  <div className="flex gap-2 justify-end">
                    <Button
                      size="sm"
                      variant="ghost"
                      onClick={() => onViewDetails(candidata.id)}
                      data-testid={`button-view-${candidata.id}`}
                    >
                      <Eye className="w-4 h-4" />
                    </Button>
                    <Button
                      size="sm"
                      variant="ghost"
                      onClick={() => onReverify(candidata.id)}
                      data-testid={`button-reverify-${candidata.id}`}
                    >
                      <RefreshCw className="w-4 h-4" />
                    </Button>
                  </div>
                </TableCell>
              </TableRow>
            ))
          )}
        </TableBody>
      </Table>
    </div>
  );
}
