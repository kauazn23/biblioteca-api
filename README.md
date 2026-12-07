# api-biblioteca

## Testes com Postman

Após iniciar o banco e a API:


npm run db:up

npm run dev

### Testar pelo Postman

Crie uma requisição no Postman para cada teste abaixo. Em todos, use a URL base `http://localhost:3000`. Para requisições com JSON, selecione **Body → raw → JSON**; o Postman deve definir `Content-Type: application/json`.

#### Listar livros

- Método: `GET`
- URL: `http://localhost:3000/livros`
- Esperado: `200 OK` e um array JSON.

#### Cadastrar um livro

- Método: `POST`
- URL: `http://localhost:3000/livros`
- Body → raw → JSON:

```json
{
  "titulo": "Dom Casmurro",
  "autor": "Machado de Assis"
}
```

- Esperado: `201 Created` com o livro criado.
- Copie o valor de `id` da resposta para os próximos testes.

#### Verificar validação

- Método: `POST`
- URL: `http://localhost:3000/livros`
- Body → raw → JSON:

```json
{
  "titulo": "",
  "autor": ""
}
```

- Esperado: `400 Bad Request`.

#### Buscar por ID

- Método: `GET`
- URL: `http://localhost:3000/livros/ID_RETORNADO`
- Substitua `ID_RETORNADO` pelo `id` copiado do POST.
- Esperado: `200 OK`; para um ID inexistente, `404 Not Found`.

#### Atualizar um livro

- Método: `PATCH`
- URL: `http://localhost:3000/livros/ID_RETORNADO`
- Body → raw → JSON:

```json
{
  "disponivel": false
}
```

- Esperado: `200 OK` com o livro atualizado.

#### Filtrar livros

- Método: `GET`
- URL: `http://localhost:3000/livros?disponivel=true`
- Esperado: `200 OK` e uma lista de livros disponíveis.
- Para testar valor inválido, use `http://localhost:3000/livros?disponivel=qualquer`; esperado: `400 Bad Request`.

#### Remover um livro

- Método: `DELETE`
- URL: `http://localhost:3000/livros/ID_RETORNADO`
- Esperado: `204 No Content`. Se o livro não existir, esperado: `404 Not Found`.

Resultados esperados:

| Operação | Status |
|---|---:|
| Listar livros | 200 |
| Criar livro válido | 201 |
| Dados inválidos | 400 |
| Livro existente | 200 |
| Livro inexistente ou ID inválido | 404 |
| Atualizar livro existente | 200 |
| Remover livro existente | 204 |
| Remover livro inexistente | 404 |
| Filtro booleano inválido | 400 |
| Rota inexistente | 404 |
| JSON malformado | 400 |
