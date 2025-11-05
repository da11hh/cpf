# Sistema de Verificação Automática de Candidatas

Sistema completo para verificação automática de candidatas usando integração com **Supabase** e **API DataJud do CNJ**.

## 🚀 Funcionalidades

### Backend
- ✅ **Webhook automático** - Recebe novas candidatas do Supabase e dispara verificação
- ✅ **Consulta em 5 tribunais** - TJSP, TJRJ, TJMG, TRF3, TRT2 (consultas paralelas)
- ✅ **Classificação inteligente** - Processos criminais, trabalhistas e cíveis
- ✅ **Regras de aprovação automática**:
  - **REJEITADA**: Se possui processos criminais
  - **REVISAR**: Se > 5 processos trabalhistas OU > 20 processos totais
  - **APROVADA**: Nos demais casos
- ✅ **API REST completa** - Listagem, detalhes, reverificação
- ✅ **Health check** - Verifica status de Supabase e DataJud

### Frontend
- ✅ **Dashboard profissional** - Lista todas candidatas com filtros
- ✅ **Filtros por status** - Todas, Aprovadas, Rejeitadas, Revisar, Pendentes, Processando
- ✅ **Busca em tempo real** - Por nome ou CPF
- ✅ **Modal de detalhes** - Visualização completa dos processos
- ✅ **Auto-refresh** - Atualização automática a cada 5 segundos
- ✅ **Modo claro/escuro** - Toggle de tema
- ✅ **Página de testes** - Interface para testar API DataJud

## 📋 Estrutura do Projeto

```
/
├── server/
│   ├── controllers/
│   │   └── candidataController.ts    # Lógica de verificação
│   ├── services/
│   │   ├── datajudService.ts         # Integração API DataJud
│   │   └── supabaseService.ts        # Operações Supabase
│   ├── utils/
│   │   └── analisadorProcessos.ts    # Regras de aprovação
│   ├── routes.ts                      # Endpoints da API
│   └── index.ts                       # Servidor Express
├── client/
│   └── src/
│       ├── components/                # Componentes React
│       │   ├── StatusBadge.tsx
│       │   ├── ProcessCard.tsx
│       │   ├── CandidataTable.tsx
│       │   ├── FilterTabs.tsx
│       │   ├── CandidataDetailModal.tsx
│       │   └── DashboardHeader.tsx
│       └── pages/
│           ├── Dashboard.tsx          # Dashboard principal
│           └── TestDataJud.tsx        # Página de testes
└── shared/
    └── schema.ts                      # Schema Drizzle
```

## ⚙️ Configuração

### 1. Variáveis de Ambiente (Secrets)

As seguintes secrets já estão configuradas:

```env
DATAJUD_API_KEY=cDZHYzlZa0JadVREZDJCendQbXY6SkJlTzNjLV9TRENyQk1RdnFKZGRQdw==
SUPABASE_URL=https://seu-projeto.supabase.co
SUPABASE_SERVICE_ROLE_KEY=sua-service-role-key
```

### 2. Schema do Banco de Dados (Supabase)

A tabela `candidatas` já foi criada automaticamente com:

```sql
- id (UUID, primary key)
- nome (text)
- cpf (text)
- telefone (text)
- email (text)
- estado (text)
- created_at (timestamp)
- status_verificacao (text) - valores: 'pendente', 'processando', 'aprovada', 'rejeitada', 'revisar'
- total_processos (integer)
- processos_criminais (integer)
- processos_civeis (integer)
- processos_trabalhistas (integer)
- detalhes_processos (jsonb)
- ultima_consulta (timestamp)
- motivo_rejeicao (text)
```

## 🧪 Testes

### Teste 1: Health Check

Verifica se todas as conexões estão funcionando:

```bash
curl http://localhost:5000/health
```

**Resposta esperada:**
```json
{
  "status": "ok",
  "timestamp": "2025-11-05T21:30:00.000Z",
  "services": {
    "supabase": {
      "success": true,
      "message": "Supabase conectado com sucesso"
    },
    "datajud": {
      "success": true,
      "message": "DataJud API conectada com sucesso"
    }
  }
}
```

### Teste 2: Buscar Processos (API DataJud)

**Via Frontend:**
1. Acesse: `http://localhost:5000/test-datajud`
2. Digite um nome (ex: "Maria Silva")
3. Clique em "Buscar"
4. Veja os resultados dos 5 tribunais

**Via cURL:**
```bash
curl -X POST http://localhost:5000/api/test-datajud \
  -H "Content-Type: application/json" \
  -d '{"nome": "Maria Silva"}'
```

**Resposta esperada:**
```json
{
  "nome": "Maria Silva",
  "total_processos": 12,
  "classificacao": {
    "criminal": 0,
    "trabalhista": 6,
    "civil": 6
  },
  "detalhes_por_tribunal": {
    "TJSP": [...],
    "TJRJ": [...],
    "TJMG": [...]
  },
  "processos_completos": [...]
}
```

### Teste 3: Webhook - Verificar Candidata

Simula o webhook do Supabase ao inserir uma nova candidata:

```bash
curl -X POST http://localhost:5000/api/verificar-candidata \
  -H "Content-Type: application/json" \
  -d '{
    "id": "123e4567-e89b-12d3-a456-426614174000",
    "nome": "Ana Paula Oliveira",
    "cpf": "123.456.789-00"
  }'
```

**Resposta:**
```json
{
  "success": true,
  "message": "Verificação iniciada",
  "candidata_id": "123e4567-e89b-12d3-a456-426614174000"
}
```

A verificação será processada em background e atualizará o Supabase automaticamente.

### Teste 4: Listar Candidatas

```bash
# Todas as candidatas
curl http://localhost:5000/api/candidatas

# Filtrar por status
curl http://localhost:5000/api/candidatas?status_verificacao=aprovada

# Buscar por nome
curl "http://localhost:5000/api/candidatas?search=Maria"

# Com paginação
curl "http://localhost:5000/api/candidatas?limit=10&offset=0"
```

### Teste 5: Detalhes de uma Candidata

```bash
curl http://localhost:5000/api/candidata/123e4567-e89b-12d3-a456-426614174000
```

### Teste 6: Reverificar Candidata

```bash
curl -X POST http://localhost:5000/api/reverificar/123e4567-e89b-12d3-a456-426614174000
```

## 📊 Dashboard

Acesse: `http://localhost:5000/`

### Recursos do Dashboard:
- **Filtros**: Todas, Aprovadas, Rejeitadas, Revisar, Pendentes, Processando
- **Busca**: Por nome ou CPF em tempo real
- **Visualização**: Tabela completa com todos os dados
- **Detalhes**: Modal com breakdown de processos por tipo
- **Ações**: Visualizar detalhes e reverificar candidatas
- **Auto-refresh**: Atualização automática a cada 5 segundos
- **Tema**: Toggle entre modo claro e escuro

### Cores por Status:
- 🟢 **Verde**: Aprovada
- 🔴 **Vermelho**: Rejeitada
- 🟡 **Amarelo**: Revisar
- 🔵 **Azul**: Processando
- ⚪ **Cinza**: Pendente

## 🔧 API Endpoints

### GET `/health`
Verifica status das conexões.

### POST `/api/verificar-candidata`
Webhook para verificar nova candidata.
```json
{
  "id": "uuid",
  "nome": "Nome Completo",
  "cpf": "123.456.789-00"
}
```

### GET `/api/candidatas`
Lista todas candidatas com filtros opcionais.
- Query params: `status_verificacao`, `search`, `limit`, `offset`

### GET `/api/candidata/:id`
Retorna detalhes completos de uma candidata.

### POST `/api/reverificar/:id`
Reinicia verificação de uma candidata.

### POST `/api/test-datajud`
Testa API DataJud diretamente (útil para debug).
```json
{
  "nome": "Nome para buscar"
}
```

## 🎯 Fluxo de Verificação

1. **Nova candidata** → Inserida no Supabase
2. **Webhook dispara** → `/api/verificar-candidata`
3. **Status: Processando** → Atualiza candidata
4. **Consulta paralela** → 5 tribunais simultaneamente (Promise.all)
5. **Classificação** → Separa processos por tipo
6. **Análise** → Aplica regras de aprovação
7. **Atualização** → Grava resultados no Supabase
8. **Dashboard** → Auto-refresh mostra novo status

## 🔒 Segurança

- ✅ Secrets gerenciadas pelo Replit (nunca expostas no frontend)
- ✅ API Keys protegidas em variáveis de ambiente
- ✅ Validação de entrada em todos os endpoints
- ✅ Try/catch em todas as operações
- ✅ Logs detalhados para auditoria

## 🚀 Performance

- ✅ **Consultas paralelas**: Promise.all nos 5 tribunais
- ✅ **Processamento assíncrono**: Verificação em background
- ✅ **Auto-refresh inteligente**: Polling a cada 5 segundos
- ✅ **Cache de queries**: React Query no frontend

## 🐛 Tratamento de Erros

- Se a API DataJud falhar, a candidata **NÃO** é bloqueada
- Status retorna para "pendente" com mensagem de erro
- Logs detalhados no console para debug
- Respostas HTTP apropriadas (200, 400, 404, 500)

## 📝 Logs

Todos os logs aparecem no console do servidor:
- Conexões com Supabase e DataJud
- Início/fim de verificações
- Processos encontrados por tribunal
- Classificação e status final
- Erros detalhados

## 🎨 Tecnologias

**Backend:**
- Node.js + Express
- Supabase Client
- DataJud API
- Drizzle ORM

**Frontend:**
- React + TypeScript
- Wouter (routing)
- TanStack Query
- Shadcn/ui + Tailwind CSS
- Lucide Icons

## 📞 Suporte

Para testes exaustivos da API DataJud:
1. Acesse `/test-datajud` no navegador
2. Teste o Health Check primeiro
3. Busque por nomes reais para ver resultados
4. Verifique logs no console do servidor
