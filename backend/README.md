# Backend — planeamento

O MVP inicial funciona sem servidor e guarda os dados no LocalStorage. Esta pasta documenta a futura API.

## Responsabilidades previstas
- Autenticação e gestão de sessões.
- CRUD de listas e produtos.
- Partilha de listas por convite.
- Histórico de compras.
- Comparação de preços por estabelecimento.
- Limites de utilização e subscrições.

## Contrato inicial sugerido
- `GET /api/lists` — listar listas do utilizador.
- `POST /api/lists` — criar lista.
- `PATCH /api/lists/:id` — atualizar lista.
- `DELETE /api/lists/:id` — apagar lista.
- `POST /api/lists/:id/items` — adicionar produto.
- `PATCH /api/items/:id` — atualizar produto.
- `DELETE /api/items/:id` — remover produto.

A implementação deverá validar o utilizador no servidor e aplicar autorização por proprietário da lista. Nunca colocar chaves secretas no frontend.
