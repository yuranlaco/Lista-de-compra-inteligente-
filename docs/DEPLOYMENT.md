# Configuração e publicação

## Desenvolvimento local
1. Instalar Node.js LTS.
2. Clonar o repositório.
3. Executar npm install.
4. Copiar .env.example para .env.local.
5. Executar npm run dev.

## Supabase
1. Criar um projecto em https://supabase.com/.
2. Abrir o SQL Editor.
3. Executar supabase/migrations/202612280001_initial_saas_schema.sql.
4. Em Project Settings → API, copiar Project URL e anon/public key.
5. Colocar os valores em .env.local nas variáveis VITE_SUPABASE_URL e VITE_SUPABASE_ANON_KEY.
6. Reiniciar o servidor Vite.

Nunca colocar a chave service_role no frontend nem no GitHub.

## Build e deploy
Executar npm run build. A pasta de saída é dist. Ligar o repositório a Vercel ou Netlify e configurar as variáveis públicas do Supabase no ambiente de deploy.

A presença do esquema e da configuração não significa que autenticação, sincronização ou pagamentos já estejam activos. Esses módulos devem ser implementados e testados antes do lançamento.
