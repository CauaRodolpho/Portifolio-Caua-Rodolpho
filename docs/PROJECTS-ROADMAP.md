# Plano de evolução dos projetos

Base: revisão exploratória de 14/12/2026 e leitura do código. Esta entrega padroniza documentação; não implementa as correções dos aplicativos.

| Projeto         | Vercel                                                      | Roadmap                                                                                | Primeira entrega                         |
| --------------- | ----------------------------------------------------------- | -------------------------------------------------------------------------------------- | ---------------------------------------- |
| Chronos.ai      | [Abrir](https://chronosai-one.vercel.app/)                  | [Plano](https://github.com/CauaRodolpho/Chronos.ia/blob/main/ROADMAP.md)               | Indicadores financeiros coerentes        |
| Ateliê AnaCraft | [Abrir](https://loja-atelie-phi.vercel.app/)                | [Plano](https://github.com/CauaRodolpho/Loja-Atelie/blob/main/ROADMAP.md)              | Preços, pacotes e mínimos claros         |
| AuthFlow        | [Abrir](https://authflow-web-pink.vercel.app/)              | [Plano](https://github.com/CauaRodolpho/authflow-fullstack/blob/main/ROADMAP.md)       | Demo isolada com exemplos                |
| ApexMetrics     | [Abrir](https://fullstack-formula1.vercel.app/)             | [Plano](https://github.com/CauaRodolpho/FullStack-Formula1/blob/main/ROADMAP.md)       | Pular para o conteúdo sem trocar de rota |
| FlowTask        | [Abrir](https://flowstack-ivory.vercel.app/)                | [Plano](https://github.com/CauaRodolpho/FlowStack/blob/main/ROADMAP.md)                | Indicadores com escopo explícito         |
| SnorksLife      | [Abrir](https://lifetracker-ruddy.vercel.app/)              | [Plano](https://github.com/CauaRodolpho/Lifetracker/blob/main/ROADMAP.md)              | Homologação real do cadastro e acesso    |
| Portfólio       | [Abrir](https://portifolio-caua-rodolpho-hazel.vercel.app/) | [Plano](https://github.com/CauaRodolpho/Portifolio-Caua-Rodolpho/blob/main/ROADMAP.md) | Cases correspondem aos aplicativos       |

## Ordem entre projetos

1. **Chronos:** separar números determinísticos antes de expandir a IA.
2. **AnaCraft:** confirmar regras comerciais com a Ana e testar a API externa em homologação.
3. **Portfólio:** sincronizar cases de Chronos e AnaCraft com as versões publicadas.
4. **SnorksLife:** acompanhar cadastro/recuperação e melhorar a etapa por link; sem preparar código de seis dígitos.
5. **FlowTask e AuthFlow:** deixar as demos coerentes e reproduzíveis.
6. **ApexMetrics:** fechar âncora de acessibilidade, aliases e falhas das fontes.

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

## Dependências do usuário

- Ana confirma preços, mínimos e composição dos kits; fornece ambiente para pedidos de teste.
- Conta de teste/caixa postal para homologação do SnorksLife; senhas e chaves ficam nos serviços, não no chat ou Git.
- Decidir exemplos e isolamento da demo AuthFlow antes de popular qualquer banco.
- Aparelho móvel e revisão humana para encerrar os cenários físicos.

## Escopo

Os seis aplicativos publicados e o portfólio recebem README, modelo/guia e roadmap. LIRIAS 2.0 não foi incluído: não aparece na interface publicada observada nem tem Vercel dessa versão confirmada. O README do perfil pessoal do GitHub não foi alterado.
