import StatusBadge from "../StatusBadge";

export default function StatusBadgeExample() {
  return (
    <div className="flex flex-col gap-4 p-8">
      <StatusBadge status="aprovada" />
      <StatusBadge status="rejeitada" />
      <StatusBadge status="revisar" />
      <StatusBadge status="processando" />
      <StatusBadge status="pendente" />
    </div>
  );
}
