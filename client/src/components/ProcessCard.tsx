import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

type ProcessType = "criminal" | "trabalhista" | "civil";

interface ProcessCardProps {
  type: ProcessType;
  count: number;
}

const processConfig: Record<ProcessType, { label: string; color: string; borderColor: string }> = {
  criminal: {
    label: "Processos Criminais",
    color: "bg-red-50 dark:bg-red-950/20",
    borderColor: "border-l-process-criminal border-l-4",
  },
  trabalhista: {
    label: "Processos Trabalhistas",
    color: "bg-orange-50 dark:bg-orange-950/20",
    borderColor: "border-l-process-trabalhista border-l-4",
  },
  civil: {
    label: "Processos Cíveis",
    color: "bg-blue-50 dark:bg-blue-950/20",
    borderColor: "border-l-process-civil border-l-4",
  },
};

export default function ProcessCard({ type, count }: ProcessCardProps) {
  const config = processConfig[type];

  return (
    <Card className={`${config.borderColor} ${config.color}`} data-testid={`card-process-${type}`}>
      <CardHeader className="pb-3">
        <CardTitle className="text-sm font-medium">{config.label}</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="text-3xl font-bold" data-testid={`text-count-${type}`}>{count}</div>
      </CardContent>
    </Card>
  );
}
