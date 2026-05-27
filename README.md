# LP Consignado INSS

Landing page em React, Vite e Tailwind para Consignado INSS.

## Scripts

```bash
npm install
npm run dev
npm run build
npm run preview
```

## Publicacao no Netlify

O projeto ja esta configurado para build estatico no Netlify.

- Build command: `npm run build`
- Publish directory: `dist`
- Node: `20`

O arquivo `netlify.toml` tambem inclui redirect de SPA para o React Router.

## GitHub

Esta pasta ainda precisa ser conectada a um repositorio remoto antes do push:

```bash
git init
git add .
git commit -m "Prepare LP INSS for Netlify"
git branch -M main
git remote add origin <url-do-repositorio>
git push -u origin main
```
