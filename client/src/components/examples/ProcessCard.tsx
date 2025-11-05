import ProcessCard from "../ProcessCard";

export default function ProcessCardExample() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 p-8">
      <ProcessCard type="criminal" count={0} />
      <ProcessCard type="trabalhista" count={3} />
      <ProcessCard type="civil" count={8} />
    </div>
  );
}
