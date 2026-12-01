# LUMIÉ - Frontend

Site em HTML, CSS e JavaScript puro (sem build). Conversa com a API do projeto `back_lumie`.

## Rodar no computador
1. Deixe o backend rodando (`npm start` no `back_lumie`, em http://localhost:3000).
2. Abra esta pasta no VS Code, clique com o botão direito no `index.html` e em **Open with Live Server**.
   O site abre em `http://127.0.0.1:5500/index.html` e usa a API em `http://localhost:3000` sozinho.

## Publicar na Vercel
1. Crie um projeto na Vercel apontando para este repositório (raiz = esta pasta).
   Framework: **Other**. Sem comando de build.
2. Publique o backend em outra hospedagem (veja o README do `back_lumie`).
3. Abra `js/api.js` e preencha `API_URL_PRODUCAO` com o endereço público do backend,
   sem barra no final. Exemplo: `const API_URL_PRODUCAO = 'https://lumie-backend.onrender.com'`.
   Sem isso o site publicado abre, mas não consegue buscar produtos, fazer login etc.

## Observações
- As fotos de produtos enviadas pelo painel admin ficam no backend (`/uploads/...`); o site completa o
  endereço sozinho. Fotos por link (Unsplash etc.) funcionam em qualquer lugar.
- Mapa (Leaflet), gráficos (Chart.js) e algumas imagens vêm da internet: precisa de conexão.
