import { useState } from "react";
import FilterTabs from "../FilterTabs";

export default function FilterTabsExample() {
  const [activeFilter, setActiveFilter] = useState<"todas" | "aprovada" | "rejeitada" | "revisar" | "pendente" | "processando">("todas");

  const mockCounts = {
    todas: 48,
    aprovada: 32,
    rejeitada: 5,
    revisar: 8,
    pendente: 2,
    processando: 1,
  };

  return (
    <div className="p-8">
      <FilterTabs
        activeFilter={activeFilter}
        onFilterChange={setActiveFilter}
        counts={mockCounts}
      />
    </div>
  );
}
