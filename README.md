# Casas — API Client

CRUD de casas feito com **Next.js**, **React**, **Tailwind CSS** e **shadcn/ui**, consumindo uma API do [mockapi.io](https://mockapi.io/).

**Produção:** https://casas-flax.vercel.app

## Funcionalidades

- **Listar** as casas cadastradas (`/casas`)
- **Cadastrar** uma casa (endereço e número)
- **Alterar** uma casa (botão Editar preenche o formulário)
- **Excluir** uma casa (com confirmação)
- Menu de navegação entre Início e Casas

## API

Recurso `casas` no mockapi.io, com os campos:

| Campo      | Tipo   |
|------------|--------|
| `id`       | string |
| `endereco` | string |
| `numero`   | string |

Endpoint: `https://6b077ff958419b87a43846f2.mockapi.io/casas`

## Como rodar

```bash
npm install
npm run dev
```

Abra http://localhost:3000.

## Tecnologias

Next.js · React · Tailwind CSS · shadcn/ui · TypeScript
