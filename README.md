# Lista de Compra Inteligente

SaaS em desenvolvimento para organizar compras, acompanhar despesas e planear listas. O mercado inicial considerado é Moçambique, com interface em português e moeda MZN.

## Estado do projecto
O repositório contém um MVP frontend funcional com armazenamento local e a estrutura inicial para evoluir para SaaS multiutilizador com Supabase. Autenticação cloud, sincronização entre dispositivos e pagamentos ainda não estão activos.

## Funcionalidades actuais
- Criar várias listas de compras.
- Adicionar produtos, quantidades, unidades, categorias e preços.
- Calcular subtotais e total em MZN.
- Marcar produtos como comprados.
- Pesquisar e filtrar produtos.
- Guardar dados no navegador.

## Stack
- React + TypeScript + Vite
- CSS responsivo
- Supabase (estrutura inicial para PostgreSQL e Auth)
- GitHub

## Executar localmente
Requer Node.js LTS (20 ou superior).

```bash
npm install
npm run dev
```

Abra o endereço indicado pelo Vite, normalmente http://localhost:5173.

Verificar a compilação:

```bash
npm run build
```

## Estrutura
- src/: aplicação frontend.
- src/lib/: configuração e tipos partilhados.
- database/: esquema SQL de referência.
- supabase/migrations/: migrações versionadas.
- docs/: produto, arquitectura, segurança e publicação.
- backend/: notas para serviços futuros.

## Configurar Supabase
Consultar docs/DEPLOYMENT.md e docs/SAAS_ARCHITECTURE.md. Copiar .env.example para .env.local e preencher as variáveis públicas do Supabase.

Nunca colocar a chave service_role no frontend ou no GitHub.

## Próximos passos
1. Criar o projecto Supabase.
2. Implementar registo, login e recuperação de palavra-passe.
3. Ligar listas e produtos à base de dados cloud.
4. Migrar dados locais sem perda.
5. Implementar partilha, histórico de preços e planos pagos.
