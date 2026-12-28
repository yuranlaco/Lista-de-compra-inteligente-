# Lista de Compra Inteligente

Uma aplicação web para organizar compras, acompanhar despesas e planear listas de forma simples.

## Funcionalidades do MVP
- Criar várias listas de compras.
- Adicionar, editar, concluir e remover produtos.
- Definir quantidade e preço unitário.
- Calcular automaticamente subtotais e total da lista.
- Pesquisar produtos e filtrar por estado.
- Guardar os dados localmente no navegador.

## Tecnologias
- React + TypeScript + Vite
- CSS responsivo
- LocalStorage no MVP
- SQL preparado para PostgreSQL/Supabase

## Executar localmente
Requer Node.js 20 ou superior.

```bash
npm install
npm run dev
```

Abra o endereço indicado pelo Vite (normalmente http://localhost:5173).

## Estrutura
- `src/`: aplicação frontend.
- `database/`: esquema SQL inicial.
- `docs/`: visão do produto e roadmap.
- `backend/`: documentação da futura API.

## Próximas etapas
1. Criar autenticação e contas de utilizador.
2. Sincronizar listas na base de dados.
3. Partilhar listas entre familiares.
4. Comparar preços entre lojas.
5. Criar planos gratuitos e pagos.

> O MVP atual guarda os dados apenas neste navegador. Ainda não existe sincronização entre dispositivos nem sistema de pagamentos.
