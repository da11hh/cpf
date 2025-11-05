import { Badge } from "@/components/ui/badge";
import { CheckCircle, XCircle, AlertTriangle, Clock, Loader2 } from "lucide-react";

type StatusType = "aprovada" | "rejeitada" | "revisar" | "pendente" | "processando";

interface StatusBadgeProps {
  status: StatusType;
  className?: string;
}

const statusConfig: Record<StatusType, { label: string; icon: React.ComponentType<any>; className: string }> = {
  aprovada: {
    label: "APROVADA",
    icon: CheckCircle,
    className: "bg-status-approved text-status-approved-foreground",
  },
  rejeitada: {
    label: "REJEITADA",
    icon: XCircle,
    className: "bg-status-rejected text-status-rejected-foreground",
  },
  revisar: {
    label: "REVISAR",
    icon: AlertTriangle,
    className: "bg-status-review text-status-review-foreground",
  },
  processando: {
    label: "PROCESSANDO",
    icon: Loader2,
    className: "bg-status-processing text-status-processing-foreground",
  },
  pendente: {
    label: "PENDENTE",
    icon: Clock,
    className: "bg-status-pending text-status-pending-foreground",
  },
};

export default function StatusBadge({ status, className }: StatusBadgeProps) {
  const config = statusConfig[status] || statusConfig.pendente;
  const Icon = config.icon;

  return (
    <Badge className={`${config.className} ${className} rounded-full px-3 py-1 font-medium text-xs uppercase`} data-testid={`badge-status-${status}`}>
      <Icon className={`w-3 h-3 mr-1 ${status === "processando" ? "animate-spin" : ""}`} />
      {config.label}
    </Badge>
  );
}
