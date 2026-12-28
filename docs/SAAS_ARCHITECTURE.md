# Arquitectura SaaS

## Estado actual
O frontend React + TypeScript + Vite contém o MVP local. Os dados ainda são guardados no LocalStorage do navegador. A estrutura Supabase e a migração SQL estão preparadas, mas só funcionam depois de configurar um projecto Supabase e as variáveis de ambiente.

## Stack proposta
- Frontend: React, TypeScript e Vite.
- Backend: Supabase (PostgreSQL, Auth e Row Level Security).
- Deploy: Vercel ou Netlify.
- Pagamentos: integrar futuramente um fornecedor disponível no mercado-alvo. Não guardar dados de cartões na aplicação.

## Módulos
1. Autenticação: registo, login, logout e recuperação de palavra-passe.
2. Perfil: nome e moeda preferida.
3. Listas: operações CRUD pertencentes ao utilizador.
4. Produtos: quantidade, unidade, categoria, preço e estado de compra.
5. Inteligência: histórico de preços, orçamento e comparação de lojas.
6. Subscrições: limites Free/Premium validados no servidor.

## Segurança
- A chave service_role nunca deve ser exposta no browser.
- Apenas VITE_SUPABASE_URL e VITE_SUPABASE_ANON_KEY podem estar no frontend.
- RLS deve permanecer activo nas tabelas com dados de utilizadores.
- Não confiar em limites de plano implementados apenas no frontend.

Consultar DEPLOYMENT.md para configuração. Até as variáveis Supabase estarem configuradas, o MVP continua em modo local.
