# Redesenho do portfólio de Cauã Rodolpho

Base: main e4488a7 (10/12/2026). Trabalho isolado do site publicado.

## Objetivo

Apresentar Cauã como desenvolvedor Front-End Júnior, preservando azul, temas e personalidade tecnológica. Priorizar projetos reais, leitura e evidências. Não inventar experiência, resultados, métricas ou autoria.

## Etapas e critérios

- [x] 1. Consolidar direção: fundo azul escuro neutro, tipografia Manrope, azul pontual, composição editorial, conteúdo visível sem introdução.
- [x] 2. Abertura: nome, posicionamento, projetos e currículo. Navegação compacta, idioma e tema acessíveis.
- [x] 3. Projetos: SnorksLife em destaque; AuthFlow e ApexMetrics em dupla; outros trabalhos em lista. Imagens inteiras e textos fora das capturas.
- [x] 4. Cases compartilháveis: endereço próprio, problema, contribuição/origem, arquitetura, aprendizados, limites e links.
- [x] 5. Sobre e tecnologias: formação e aprendizado sem porcentagens ou classificações; ferramentas em contexto. Contato direto.
- [x] 6. Qualidade: português/inglês, claro/escuro persistentes, teclado, foco, movimento reduzido, celular, falha de imagens/API e rotas diretas.
- [ ] 7. Verificação: lint, TypeScript, testes e produção; inspeção visual desktop/celular e revisão final.
- [ ] 8. Entrega: repositório novo se a conexão permitir; caso contrário branch isolada com PR. Publicação em domínio novo depende de conexão de hospedagem.

## Referências

- Caio Avillis: destaque para imagens dos trabalhos.
- Arthur Henrique: cases com contexto e hierarquia tipográfica.
- Allan Vinícius: interação concentrada, interface legível.
- Anthropic frontend-design: orientação visual e escrita específica.
- Leonxlnx/taste-skill: pesquisa seletiva; não aplicar regras rígidas de altura ou proibição de legendas.
- Vercel web-design-guidelines: revisão de interação, acessibilidade e desempenho.

## Decisões

- Manter React, TypeScript, TanStack Start/Router e Tailwind. Evitar migração de stack.
- Remover boot, brilho permanente, scanlines, trilha gamificada e carrosséis automáticos da página principal.
- Reaproveitar dados e traduções, mantendo créditos a cursos e à participação de IA.
- Dados locais são a fonte da apresentação; GitHub complementa sem bloquear conteúdo.
- Imagens ilustrativas devem ser identificadas. Nenhuma captura sintética apresentada como tela real.
- Não alterar main nem o deploy existente durante o trabalho.

## Verificação realizada

- `npm run check`: lint, TypeScript, 6 testes e build de produção aprovados.
- SSR: `/`, `/projetos/snorkslife` e `/projetos/authflow` retornaram 200 com títulos corretos; `/projetos/not-a-project` retornou 404.
- Inspeção visual em desktop/celular pendente: o navegador remoto não alcança o servidor local desta execução. Não declarar revisão visual concluída.
- Branch remota: `codex/portfolio-redesign`. Abertura de PR pela conexão falhou; trabalho permanece salvo na branch.
- Repositório novo: pendente. A conexão não disponibiliza criação de repositório e o navegador apresentou login do GitHub.
- Site de produção e `main` preservados.
