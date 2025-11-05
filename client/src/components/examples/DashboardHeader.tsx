import { useState } from "react";
import DashboardHeader from "../DashboardHeader";

export default function DashboardHeaderExample() {
  const [searchTerm, setSearchTerm] = useState("");
  const [isRefreshing, setIsRefreshing] = useState(false);

  const handleRefresh = () => {
    setIsRefreshing(true);
    setTimeout(() => setIsRefreshing(false), 1000);
  };

  return (
    <DashboardHeader
      totalCount={48}
      searchTerm={searchTerm}
      onSearchChange={setSearchTerm}
      onRefresh={handleRefresh}
      lastUpdate="05/11/2025 14:32"
      isRefreshing={isRefreshing}
    />
  );
}
