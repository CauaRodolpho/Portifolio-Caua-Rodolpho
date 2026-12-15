# Roadmap — Portfólio

**Base:** revisão exploratória de 14/12/2026 e leitura do código atual. **Estado:** parcialmente implementado; aceite integral ainda depende de homologação.

[Aplicação na Vercel](https://portifolio-caua-rodolpho-hazel.vercel.app/) · [README](README.md) · [Padrão de documentação](docs/README_GUIDE.md) · [Revisão de origem](https://github.com/CauaRodolpho/Portifolio-Caua-Rodolpho/blob/main/docs/REVIEW-2026-12-14.md)

Fazer cada apresentação corresponder à versão realmente publicada e manter documentação, evidências e navegação consistentes.

## Prioridades e aceite

### P01 · P1 — Cases correspondem aos aplicativos

- [ ] Implementação e validação pendentes.
- **Como implementar:** Atualizar `src/data/portfolio.ts` e conteúdo em inglês: Chronos financeiro; AnaCraft com API externa de encomendas e WhatsApp, sem pagamento online.
- **Aceite:** Cards, modais, README e destinos contam a mesma história; planejar funcionalidade não a transforma em recurso entregue.
- **Dependências:** Conferir A06 e C02 com os respectivos repositórios.

### P02 · P2 — Links e chamadas consistentes

- [ ] Implementação e validação pendentes.
- **Como implementar:** Distinguir site, aplicativo, demo e código privado; conferir as seis Vercels, repositórios públicos, PDFs e contato.
- **Aceite:** Cada CTA abre o destino correto; privado continua privado; nenhum link é inventado para projeto sem deploy.
- **Dependências:** Não alterar o README de perfil pessoal do GitHub nesta rodada.

### P03 · P2 — Galeria e acessibilidade

- [ ] Implementação e validação pendentes.
- **Como implementar:** Preservar Escape e retorno de foco já observados; testar setas, gesto, conteúdo dos modais e teclado nos dois idiomas.
- **Aceite:** Próxima/anterior, contador, foco contido e fechamento funcionam; imagens têm descrição pertinente.
- **Dependências:** Aparelho físico para gesto.

### P04 · P2 — Responsividade e movimento

- [ ] Implementação e validação pendentes.
- **Como implementar:** Revisar 320/390/768/1024/1440px, temas e movimento reduzido; manter a direção aprovada da hero.
- **Aceite:** Sem conteúdo invisível por animação, sobreposição ou corte; registrar navegador e largura das evidências.
- **Dependências:** A tentativa de viewport da revisão anterior não foi efetivada: mobile ainda precisa de validação real.

### P05 · P2 — Padrão de documentação sustentável

- [ ] Implementação e validação pendentes.
- **Como implementar:** Aplicar a ordem do README_GUIDE e manter roadmaps com ID, dependência, implementação e aceite; conferir imagens e scripts existentes.
- **Aceite:** Todo projeto publicado possui Vercel e limite da demo; o roadmap fica separado do README conforme solicitado; não há comandos ou testes inexistentes.
- **Dependências:** Usar o padrão também em projetos futuros, adaptando seções técnicas.

### P06 · P2 — Evidências e ciclo de release

- [ ] Implementação e validação pendentes.
- **Como implementar:** Para cada melhoria, guardar caso reproduzido, diff, verificações locais e smoke da versão publicada; só então marcar a tarefa como concluída.
- **Aceite:** O histórico diferencia observação, hipótese, teste simulado e validação real; funcionalidades do produto não são certificadas por deploy verde.
- **Dependências:** Revisão do resultado antes de divulgação ampla.

## Como vamos implementar

1. Reproduzir o problema na versão publicada e registrar entrada, resultado atual e resultado esperado.
2. Abrir uma branch curta por grupo de mudanças, por exemplo `fix/ID-descricao`, a partir da main atual. Evitar misturar várias aplicações em uma correção.
3. Alterar a fonte da regra antes de ajustar só o texto visual; incluir teste de regressão quando houver cálculo, permissão, contrato ou persistência.
4. Executar os comandos existentes do projeto e o cenário manual da tarefa; usar dados sintéticos e ambiente separado para operações persistentes.
5. Revisar o diff, publicar preview quando disponível e validar o fluxo. Após integração, aguardar deploy e executar smoke no endereço publicado.
6. Atualizar este roadmap e o README com evidência: commit/PR, comandos/resultados, ambiente e data. Manter pendente o que depende de operação externa ou teste real.

### Critério comum de conclusão

Uma tarefa só fica concluída com comportamento aceito, verificação correspondente e documentação atualizada. Build verde sozinho não comprova integração, entrega de e-mail, segurança ou acessibilidade.

Matriz de interface planejada: 320, 390, 768, 1024 e 1440 pixels; teclado, foco, zoom, temas existentes e movimento reduzido. Testar também teclado virtual/toque em dispositivo físico. Não registrar essa matriz como aprovada antes de executá-la.

## Sequência

- **Etapa 1:** regras e consistência — tarefas P1 e dependências que impedem resultado correto.
- **Etapa 2:** experiência e resiliência — tarefas P2 de fluxo, conteúdo e falhas externas.
- **Etapa 3:** homologação — testes completos, acessibilidade, mobile físico e evidências.

Não há prazo fechado nem tarefas de aplicativo concluídas por esta atualização documental. A estimativa deve ser feita após reproduzir o cenário e conferir dependências.

## Comandos de validação

`npm run check`; revisar links e galeria em navegador, além de mobile físico. Validar as alterações de conteúdo nos dois idiomas.

Os comandos foram conferidos nos manifests. Esta rodada documental não executou novamente builds e suítes de todas as aplicações.

## Execução de 14/12/2026

Cases Chronos financeiro e AnaCraft com API corrigidos em PT/EN; CTA da demo explícito; hero preservada.

Lint, TypeScript, 6 testes e build passaram.

Galeria/toque, zoom e matriz completa precisam de homologação física. Não houve alteração do README de perfil GitHub.

Os itens sem aceite integral permanecem abertos. Evidências em `docs/IMPLEMENTATION-2026-12-14.md`.
