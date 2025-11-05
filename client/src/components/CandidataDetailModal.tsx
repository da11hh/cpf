import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";
import { Badge } from "@/components/ui/badge";
import { RefreshCw, X } from "lucide-react";
import StatusBadge from "./StatusBadge";
import ProcessCard from "./ProcessCard";
import { format } from "date-fns";

type StatusType = "aprovada" | "rejeitada" | "revisar" | "pendente" | "processando";

interface CandidataDetail {
  id: string;
  nome: string;
  cpf: string;
  telefone?: string;
  email: string;
  estado: string;
  status_verificacao: StatusType;
  total_processos: number;
  processos_criminais: number;
  processos_civeis: number;
  processos_trabalhistas: number;
  created_at: string;
  ultima_consulta?: string;
  motivo_rejeicao?: string;
  detalhes_processos?: any;
}

interface CandidataDetailModalProps {
  candidata: CandidataDetail | null;
  open: boolean;
  onClose: () => void;
  onReverify: (id: string) => void;
}

export default function CandidataDetailModal({
  candidata,
  open,
  onClose,
  onReverify,
}: CandidataDetailModalProps) {
  if (!candidata) return null;

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="max-w-4xl max-h-[90vh]" data-testid="modal-candidata-detail">
        <DialogHeader>
          <DialogTitle className="text-2xl flex items-center gap-3">
            {candidata.nome}
            <StatusBadge status={candidata.status_verificacao} />
          </DialogTitle>
          <DialogDescription>
            Detalhes completos da verificação e histórico de processos
          </DialogDescription>
        </DialogHeader>

        <ScrollArea className="max-h-[70vh] pr-4">
          <div className="space-y-6">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <h3 className="text-sm font-medium text-muted-foreground mb-1">CPF</h3>
                <p className="font-medium" data-testid="text-detail-cpf">{candidata.cpf}</p>
              </div>
              <div>
                <h3 className="text-sm font-medium text-muted-foreground mb-1">Estado</h3>
                <p className="font-medium" data-testid="text-detail-estado">{candidata.estado}</p>
              </div>
              <div>
                <h3 className="text-sm font-medium text-muted-foreground mb-1">Email</h3>
                <p className="font-medium" data-testid="text-detail-email">{candidata.email}</p>
              </div>
              {candidata.telefone && (
                <div>
                  <h3 className="text-sm font-medium text-muted-foreground mb-1">Telefone</h3>
                  <p className="font-medium" data-testid="text-detail-telefone">{candidata.telefone}</p>
                </div>
              )}
              <div>
                <h3 className="text-sm font-medium text-muted-foreground mb-1">Data de Cadastro</h3>
                <p className="font-medium" data-testid="text-detail-cadastro">
                  {format(new Date(candidata.created_at), "dd/MM/yyyy HH:mm")}
                </p>
              </div>
              {candidata.ultima_consulta && (
                <div>
                  <h3 className="text-sm font-medium text-muted-foreground mb-1">Última Consulta</h3>
                  <p className="font-medium" data-testid="text-detail-ultima-consulta">
                    {format(new Date(candidata.ultima_consulta), "dd/MM/yyyy HH:mm")}
                  </p>
                </div>
              )}
            </div>

            <Separator />

            <div>
              <h3 className="text-lg font-semibold mb-4">Processos Encontrados</h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <ProcessCard type="criminal" count={candidata.processos_criminais} />
                <ProcessCard type="trabalhista" count={candidata.processos_trabalhistas} />
                <ProcessCard type="civil" count={candidata.processos_civeis} />
              </div>
            </div>

            {candidata.motivo_rejeicao && (
              <>
                <Separator />
                <div className="bg-destructive/10 border border-destructive/20 rounded-md p-4">
                  <h3 className="text-sm font-semibold mb-2 text-destructive">Motivo da Rejeição</h3>
                  <p className="text-sm" data-testid="text-detail-motivo">{candidata.motivo_rejeicao}</p>
                </div>
              </>
            )}

            {candidata.detalhes_processos && (
              <>
                <Separator />
                <div>
                  <h3 className="text-lg font-semibold mb-3">Detalhes dos Processos</h3>
                  <div className="bg-muted rounded-md p-4">
                    <pre className="text-xs overflow-x-auto" data-testid="text-detail-json">
                      {JSON.stringify(candidata.detalhes_processos, null, 2)}
                    </pre>
                  </div>
                </div>
              </>
            )}
          </div>
        </ScrollArea>

        <div className="flex gap-2 justify-end pt-4 border-t">
          <Button variant="outline" onClick={onClose} data-testid="button-close">
            <X className="w-4 h-4 mr-2" />
            Fechar
          </Button>
          <Button onClick={() => onReverify(candidata.id)} data-testid="button-reverify-modal">
            <RefreshCw className="w-4 h-4 mr-2" />
            Reverificar
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
