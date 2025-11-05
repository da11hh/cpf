import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";

type FilterStatus = "todas" | "aprovada" | "rejeitada" | "revisar" | "pendente" | "processando";

interface FilterTabsProps {
  activeFilter: FilterStatus;
  onFilterChange: (filter: FilterStatus) => void;
  counts: Record<FilterStatus, number>;
}

export default function FilterTabs({ activeFilter, onFilterChange, counts }: FilterTabsProps) {
  const filters: { value: FilterStatus; label: string }[] = [
    { value: "todas", label: "Todas" },
    { value: "aprovada", label: "Aprovadas" },
    { value: "rejeitada", label: "Rejeitadas" },
    { value: "revisar", label: "Revisar" },
    { value: "pendente", label: "Pendentes" },
    { value: "processando", label: "Processando" },
  ];

  return (
    <Tabs value={activeFilter} onValueChange={(value) => onFilterChange(value as FilterStatus)}>
      <TabsList className="h-auto flex-wrap justify-start gap-2">
        {filters.map((filter) => (
          <TabsTrigger
            key={filter.value}
            value={filter.value}
            className="text-sm"
            data-testid={`tab-filter-${filter.value}`}
          >
            {filter.label}
            <span className="ml-2 text-xs bg-muted px-2 py-0.5 rounded-full">
              {counts[filter.value]}
            </span>
          </TabsTrigger>
        ))}
      </TabsList>
    </Tabs>
  );
}
