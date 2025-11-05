import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Loader2, Search, CheckCircle, XCircle } from "lucide-react";
import { apiRequest } from "@/lib/queryClient";

export default function TestDataJud() {
  const [nome, setNome] = useState("");
  const [loading, setLoading] = useState(false);
  const [resultado, setResultado] = useState<any>(null);
  const [healthStatus, setHealthStatus] = useState<any>(null);
  const [loadingHealth, setLoadingHealth] = useState(false);

  const testarAPI = async () => {
    if (!nome.trim()) return;

    setLoading(true);
    setResultado(null);

    try {
      const response = await fetch("/api/test-datajud", {
        method: "POST",
        body: JSON.stringify({ nome }),
        headers: { "Content-Type": "application/json" },
      });

      if (!response.ok) {
        throw new Error(`Erro ${response.status}: ${await response.text()}`);
      }

      const data = await response.json();
      setResultado(data);
    } catch (error) {
      setResultado({
        error: error instanceof Error ? error.message : "Erro ao buscar processos",
      });
    } finally {
      setLoading(false);
    }
  };

  const testarHealth = async () => {
    setLoadingHealth(true);
    try {
      const response = await fetch("/health");
      const data = await response.json();
      setHealthStatus(data);
    } catch (error) {
      setHealthStatus({
        status: "error",
        message: error instanceof Error ? error.message : "Erro ao verificar health",
      });
    } finally {
      setLoadingHealth(false);
    }
  };

  return (
    <div className="min-h-screen bg-background p-8">
      <div className="max-w-6xl mx-auto space-y-6">
        <div>
          <h1 className="text-3xl font-bold mb-2">Teste da API DataJud</h1>
          <p className="text-muted-foreground">
            Teste exaustivo da integração com a API DataJud do CNJ
          </p>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Health Check</CardTitle>
            <CardDescription>
              Verificar status das conexões com Supabase e DataJud
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Button
              onClick={testarHealth}
              disabled={loadingHealth}
              data-testid="button-health-check"
            >
              {loadingHealth ? (
                <Loader2 className="w-4 h-4 mr-2 animate-spin" />
              ) : (
                <CheckCircle className="w-4 h-4 mr-2" />
              )}
              Testar Conexões
            </Button>

            {healthStatus && (
              <div className="mt-4 p-4 bg-muted rounded-md">
                <pre className="text-xs overflow-x-auto">
                  {JSON.stringify(healthStatus, null, 2)}
                </pre>
              </div>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Buscar Processos por Nome</CardTitle>
            <CardDescription>
              Consulta os 5 tribunais (TJSP, TJRJ, TJMG, TRF3, TRT2) simultaneamente
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex gap-2">
              <Input
                placeholder="Digite o nome completo da candidata..."
                value={nome}
                onChange={(e) => setNome(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && testarAPI()}
                data-testid="input-nome"
              />
              <Button
                onClick={testarAPI}
                disabled={loading || !nome.trim()}
                data-testid="button-buscar"
              >
                {loading ? (
                  <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                ) : (
                  <Search className="w-4 h-4 mr-2" />
                )}
                Buscar
              </Button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <Button
                variant="outline"
                onClick={() => setNome("Maria Silva")}
                data-testid="button-preset-1"
              >
                Testar: Maria Silva
              </Button>
              <Button
                variant="outline"
                onClick={() => setNome("João Santos")}
                data-testid="button-preset-2"
              >
                Testar: João Santos
              </Button>
              <Button
                variant="outline"
                onClick={() => setNome("Ana Paula Oliveira")}
                data-testid="button-preset-3"
              >
                Testar: Ana Paula Oliveira
              </Button>
            </div>

            {resultado && (
              <div className="space-y-4">
                {resultado.error ? (
                  <div className="p-4 bg-destructive/10 border border-destructive/20 rounded-md">
                    <div className="flex items-center gap-2 text-destructive mb-2">
                      <XCircle className="w-5 h-5" />
                      <h3 className="font-semibold">Erro</h3>
                    </div>
                    <p className="text-sm">{resultado.error}</p>
                  </div>
                ) : (
                  <>
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                      <Card className="border-l-4 border-l-primary">
                        <CardHeader className="pb-3">
                          <CardTitle className="text-sm">Total de Processos</CardTitle>
                        </CardHeader>
                        <CardContent>
                          <div className="text-3xl font-bold">{resultado.total_processos}</div>
                        </CardContent>
                      </Card>

                      <Card className="border-l-4 border-l-process-criminal">
                        <CardHeader className="pb-3">
                          <CardTitle className="text-sm">Criminais</CardTitle>
                        </CardHeader>
                        <CardContent>
                          <div className="text-3xl font-bold">{resultado.classificacao.criminal}</div>
                        </CardContent>
                      </Card>

                      <Card className="border-l-4 border-l-process-trabalhista">
                        <CardHeader className="pb-3">
                          <CardTitle className="text-sm">Trabalhistas</CardTitle>
                        </CardHeader>
                        <CardContent>
                          <div className="text-3xl font-bold">{resultado.classificacao.trabalhista}</div>
                        </CardContent>
                      </Card>

                      <Card className="border-l-4 border-l-process-civil">
                        <CardHeader className="pb-3">
                          <CardTitle className="text-sm">Cíveis</CardTitle>
                        </CardHeader>
                        <CardContent>
                          <div className="text-3xl font-bold">{resultado.classificacao.civil}</div>
                        </CardContent>
                      </Card>
                    </div>

                    <Card>
                      <CardHeader>
                        <CardTitle>Processos por Tribunal</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="space-y-2">
                          {Object.keys(resultado.detalhes_por_tribunal || {}).length === 0 ? (
                            <p className="text-muted-foreground text-center py-4">
                              Nenhum processo encontrado em nenhum tribunal
                            </p>
                          ) : (
                            Object.entries(resultado.detalhes_por_tribunal).map(([tribunal, processos]: [string, any]) => (
                              <div key={tribunal} className="flex items-center justify-between p-3 bg-muted rounded-md">
                                <span className="font-semibold">{tribunal}</span>
                                <Badge variant="secondary">{processos.length} processos</Badge>
                              </div>
                            ))
                          )}
                        </div>
                      </CardContent>
                    </Card>

                    <Card>
                      <CardHeader>
                        <CardTitle>Dados Completos (JSON)</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="bg-muted p-4 rounded-md max-h-96 overflow-y-auto">
                          <pre className="text-xs">
                            {JSON.stringify(resultado, null, 2)}
                          </pre>
                        </div>
                      </CardContent>
                    </Card>
                  </>
                )}
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
