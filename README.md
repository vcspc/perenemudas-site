# Perene Produção de Mudas

Site institucional e blog da Perene, migrados para Next.js com App Router e TypeScript. As páginas são pré-renderizadas durante a build. As imagens e fontes ficam em `public/assets/`.

## Desenvolvimento

Com Node.js 20.9 ou superior, execute na pasta do projeto.

```sh
npm ci
npm run dev
```

Abra [o site local](http://localhost:3000). Use `npm run build` e, em seguida, `npm start` para rodar a build de produção.

## Conteúdo

- `app/page.tsx` contém a página institucional.
- `lib/posts.ts` reúne o conteúdo do blog. A rota `app/blog/[slug]/page.tsx` gera as páginas dos artigos.
- `app/globals.css` contém os estilos compartilhados.
