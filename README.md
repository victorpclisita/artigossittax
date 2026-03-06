# Sittax — Gerador de Artigos SEO/GEO

Ferramenta interna da Sittax para geração automatizada de artigos de blog otimizados para SEO e GEO, com 14 etapas automáticas de redação, polimento e auditoria.

---

## Deploy (Vercel + Render)

### 1. Render — Backend (API)

1. Acesse [render.com](https://render.com) e crie uma conta
2. Clique em **New → Web Service**
3. Conecte este repositório do GitHub
4. Configure:
   - **Name:** `sittax-backend`
   - **Runtime:** Node
   - **Build Command:** `npm install`
   - **Start Command:** `npm start`
5. Em **Environment Variables**, adicione:
   - `ANTHROPIC_API_KEY` = `sk-ant-...` (sua chave da Anthropic)
6. Clique em **Create Web Service**
7. Anote a URL gerada (ex: `https://sittax-backend.onrender.com`)

---

### 2. vercel.json — Apontar para o Render

Abra o arquivo `vercel.json` e substitua a URL pelo endereço real do seu Render:

```json
{
  "rewrites": [
    {
      "source": "/api/:path*",
      "destination": "https://SEU-BACKEND.onrender.com/api/:path*"
    }
  ]
}
```

Faça o commit dessa alteração antes de continuar.

---

### 3. Vercel — Frontend

1. Acesse [vercel.com](https://vercel.com) e crie uma conta
2. Clique em **Add New → Project**
3. Conecte este repositório do GitHub
4. Configure:
   - **Framework Preset:** Vite
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
5. Clique em **Deploy**
6. Acesse o link gerado — a ferramenta estará online para todo o time ✅

---

## Rodando localmente

```bash
# 1. Instale as dependências
npm install

# 2. Crie um arquivo .env na raiz com:
# ANTHROPIC_API_KEY=sk-ant-...

# 3. Inicie servidor + frontend
npm run dev
```

Acesse [http://localhost:5173](http://localhost:5173)

---

## Fluxo de geração

```
Pesquisa → Corpo → FAQ → Conclusão/CTA → Polimento ✨
→ Auditoria 1 → Revisão 1 → Fontes 🔗 → Links Internos 🏠
→ Auditoria 2 → Revisão 2 → Auditoria 3 → Revisão 3 → Pronto 🎉
```

- Score mínimo **90/100** para aprovação
- Critérios Yoast: palavras de transição ≥ 30%, voz passiva ≤ 10%
- Links externos para fontes oficiais (Planalto, Receita Federal, IBGE...)
- Links internos para artigos do blog Sittax
- Download em HTML pronto para PDF (Ctrl+P)
- Metadados WordPress incluídos

---

## Arquivos

| Arquivo | Descrição |
|---|---|
| `app.js` | Backend Express — proxy seguro para a API Anthropic |
| `vercel.json` | Redireciona `/api/*` para o backend no Render |
| `sittax-artigos-v6.jsx` | Componente React principal |
| `index.html` | HTML da aplicação |
| `main.jsx` | Entry point do React |
| `style.css` | Estilos globais |
| `vite.config.js` | Configuração do Vite |
| `package.json` | Dependências e scripts |
