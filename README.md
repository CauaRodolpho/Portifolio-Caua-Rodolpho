# Cauã Rodolpho · Portfólio

Redesenho completo do portfólio com identidade azul e escura, projetos em destaque e cases compartilháveis. Baseado no repositório original de Cauã, preservando conteúdo, atribuições e currículos.

## Executar

Node.js 22.12+ e npm.

```bash
npm ci
npm run dev
```

Abra a URL mostrada no terminal. Para validar tudo: `npm run check`.

## Estrutura

- `src/features/editorial`: página principal, detalhes e índice de projetos.
- `src/data/portfolio.ts`: fonte de dados, origem, limitações e links dos projetos.
- `src/components/language-provider.tsx`: português e inglês.
- `src/components/theme-provider.tsx`: temas e persistência opcional.
- `src/routes/projetos/$slug.tsx`: cases com endereço próprio e 404 para slug inválido.
- `src/styles/globals.css`: sistema visual e responsividade.
- `ROADMAP.md`: plano, decisões e estado da entrega.

## Conteúdo

Os destaques são SnorksLife, AuthFlow e ApexMetrics. Os demais trabalhos continuam acessíveis. As informações sobre participação de IA e origem em cursos permanecem nos cases; não representam autoria manual integral ou métricas auditadas pelo portfólio.

SnorksLife usa prévias ilustrativas identificadas como tal. Capturas dos outros produtos são reaproveitadas dos projetos. O conteúdo principal não depende da API do GitHub.

## Publicação independente

Crie um projeto separado na Vercel, conectado ao novo repositório ou à branch do redesenho. Não substitua o projeto de produção existente antes da revisão.

Configure `VITE_SITE_URL` com o endereço definitivo (exemplo em `.env.example`) e execute o build novamente. Sem essa variável, previews omitem canonical e identidade de domínio. O prebuild gera automaticamente o sitemap com a página inicial e os cases quando `VITE_SITE_URL` estiver configurado.

`npm run build` gera `.vercel/output`. O site usa TanStack Start, React, TypeScript, Tailwind e Nitro. Nenhum serviço de backend ou chave de API é necessário para o portfólio.

## Referências de direção

Caio Avillis (imagens), Arthur Henrique (contexto dos cases), Allan Vinícius (hierarquia e movimento concentrado). Pesquisa de orientações em anthropics/skills, Leonxlnx/taste-skill e vercel-labs/agent-skills; nenhum instalador externo executado.
