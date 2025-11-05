import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Search, RefreshCw } from "lucide-react";
import { ThemeToggle } from "./ThemeToggle";

interface DashboardHeaderProps {
  totalCount: number;
  searchTerm: string;
  onSearchChange: (value: string) => void;
  onRefresh: () => void;
  lastUpdate?: string;
  isRefreshing?: boolean;
}

export default function DashboardHeader({
  totalCount,
  searchTerm,
  onSearchChange,
  onRefresh,
  lastUpdate,
  isRefreshing = false,
}: DashboardHeaderProps) {
  return (
    <div className="border-b bg-card">
      <div className="container mx-auto px-4 py-4">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold" data-testid="text-title">
              Verificação de Candidatas
            </h1>
            <p className="text-muted-foreground mt-1" data-testid="text-subtitle">
              {totalCount} candidatas cadastradas
            </p>
          </div>

          <div className="flex items-center gap-3">
            <div className="relative flex-1 md:w-80">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                type="search"
                placeholder="Buscar por nome ou CPF..."
                value={searchTerm}
                onChange={(e) => onSearchChange(e.target.value)}
                className="pl-9"
                data-testid="input-search"
              />
            </div>
            <Button
              variant="outline"
              size="icon"
              onClick={onRefresh}
              disabled={isRefreshing}
              data-testid="button-refresh"
            >
              <RefreshCw className={`h-4 w-4 ${isRefreshing ? "animate-spin" : ""}`} />
            </Button>
            <ThemeToggle />
          </div>
        </div>

        {lastUpdate && (
          <div className="mt-3 text-xs text-muted-foreground" data-testid="text-last-update">
            Última atualização: {lastUpdate}
          </div>
        )}
      </div>
    </div>
  );
}
