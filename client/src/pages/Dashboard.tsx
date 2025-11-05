import { useState, useEffect } from "react";
import { useQuery } from "@tanstack/react-query";
import DashboardHeader from "@/components/DashboardHeader";
import FilterTabs from "@/components/FilterTabs";
import CandidataTable from "@/components/CandidataTable";
import CandidataDetailModal from "@/components/CandidataDetailModal";
import { useToast } from "@/hooks/use-toast";
import { format } from "date-fns";

type StatusType = "aprovada" | "rejeitada" | "revisar" | "pendente" | "processando";
type FilterStatus = "todas" | StatusType;

interface Candidata {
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

export default function Dashboard() {
  const [activeFilter, setActiveFilter] = useState<FilterStatus>("todas");
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCandidataId, setSelectedCandidataId] = useState<string | null>(null);
  const [lastUpdate, setLastUpdate] = useState(format(new Date(), "dd/MM/yyyy HH:mm"));
  const { toast } = useToast();

  // Fetch candidatas from backend
  const { data: candidatas = [], isLoading, refetch, isRefetching } = useQuery<Candidata[]>({
    queryKey: ["/api/candidatas"],
  });

  // Fetch selected candidata details
  const { data: selectedCandidataDetail } = useQuery<Candidata>({
    queryKey: ["/api/candidata", selectedCandidataId],
    enabled: !!selectedCandidataId,
  });

  const filteredCandidatas = candidatas.filter((c) => {
    const matchesFilter = activeFilter === "todas" || c.status_verificacao === activeFilter;
    const matchesSearch =
      c.nome.toLowerCase().includes(searchTerm.toLowerCase()) ||
      c.cpf.includes(searchTerm);
    return matchesFilter && matchesSearch;
  });

  const counts: Record<FilterStatus, number> = {
    todas: candidatas.length,
    aprovada: candidatas.filter((c) => c.status_verificacao === "aprovada").length,
    rejeitada: candidatas.filter((c) => c.status_verificacao === "rejeitada").length,
    revisar: candidatas.filter((c) => c.status_verificacao === "revisar").length,
    pendente: candidatas.filter((c) => c.status_verificacao === "pendente").length,
    processando: candidatas.filter((c) => c.status_verificacao === "processando").length,
  };

  const handleRefresh = async () => {
    await refetch();
    setLastUpdate(format(new Date(), "dd/MM/yyyy HH:mm"));
    toast({
      title: "Dados atualizados",
      description: "Lista de candidatas atualizada com sucesso",
    });
  };

  const handleReverify = async (id: string) => {
    try {
      const response = await fetch(`/api/reverificar/${id}`, {
        method: "POST",
      });

      if (!response.ok) {
        throw new Error("Erro ao reverificar");
      }

      toast({
        title: "Reverificação iniciada",
        description: "A candidata será reverificada em instantes",
      });

      // Refetch after a short delay to show processing status
      setTimeout(() => {
        refetch();
      }, 1000);
    } catch (error) {
      toast({
        title: "Erro",
        description: "Não foi possível reverificar a candidata",
        variant: "destructive",
      });
    }
  };

  // Auto-refresh every 5 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      refetch();
      setLastUpdate(format(new Date(), "dd/MM/yyyy HH:mm"));
    }, 5000);
    return () => clearInterval(interval);
  }, [refetch]);

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
          <p className="text-muted-foreground">Carregando candidatas...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <DashboardHeader
        totalCount={candidatas.length}
        searchTerm={searchTerm}
        onSearchChange={setSearchTerm}
        onRefresh={handleRefresh}
        lastUpdate={lastUpdate}
        isRefreshing={isRefetching}
      />

      <div className="container mx-auto px-4 py-6 flex-1">
        <div className="mb-6">
          <FilterTabs
            activeFilter={activeFilter}
            onFilterChange={setActiveFilter}
            counts={counts}
          />
        </div>

        <CandidataTable
          candidatas={filteredCandidatas}
          onViewDetails={setSelectedCandidataId}
          onReverify={handleReverify}
        />
      </div>

      <CandidataDetailModal
        candidata={selectedCandidataDetail || null}
        open={selectedCandidataId !== null}
        onClose={() => setSelectedCandidataId(null)}
        onReverify={handleReverify}
      />
    </div>
  );
}
