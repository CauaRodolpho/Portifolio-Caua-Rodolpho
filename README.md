<div align="center">

<img src="public/favicon.svg" width="56" alt="Monograma CR" />

# Cauã Rodolpho · Portfólio

Interfaces, projetos e a trajetória de um desenvolvedor front-end em formação.

**Estado:** publicado na Vercel em português e inglês.

[**Aplicação na Vercel**](https://portifolio-caua-rodolpho-hazel.vercel.app/)

![React](https://img.shields.io/badge/React-19-149eca?style=flat-square)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178c6?style=flat-square)
![GSAP](https://img.shields.io/badge/GSAP-ScrollTrigger-88ce02?style=flat-square)

</div>

![Hero do portfólio com nome, stack e a ilustração de Cauã Rodolpho](docs/images/hero-desktop.jpg)

## O projeto

Este é meu portfólio pessoal: uma seleção de trabalhos com contexto sobre o problema, minha contribuição, tecnologias utilizadas e limitações de cada entrega. O objetivo é permitir que quem avalia meu trabalho conheça as interfaces e entenda as decisões por trás delas.

A apresentação segue um único sistema visual: detalhes em ciano e painéis com cantos de HUD. O fundo da hero são fitas de fibras ópticas em 3D, escritas em WebGL sem biblioteca, que giram e se abrem com o mouse e mudam com o tema. Na frente ficam nome, stack, chamadas para projetos e currículo e a ilustração em estilo anime, com o nome em katakana por trás.

## Demonstração

1. Na seção **Projetos**, abra um trabalho e consulte a galeria e as decisões técnicas.
2. Use a demonstração para explorar o produto. Os projetos privados têm acesso restrito ao código.
3. Alterne o idioma para conferir a versão em inglês e escolha o currículo correspondente.

- [Currículo em português](public/curriculo-caua-rodolpho.pdf) · [Resume in English](public/caua-rodolpho-resume-en.pdf)

## Funcionalidades

- **Hero direta ao ponto:** nome, cargo, stack, botões para projetos e currículo e a ilustração, com entrada animada por GSAP (um corte de luz abre a cena) e versão sem movimento para `prefers-reduced-motion`.
- **Projetos com contexto:** capa, tecnologias, demonstração e modal com origem, funcionalidades, arquitetura e próximos passos.
- **Galerias:** navegação por setas, teclado e gesto horizontal no celular; mockups de dispositivos em WebP 4K nos projetos principais.
- **Habilidades em prática:** ferramentas agrupadas por uso, com referências aos projetos e explicação do uso de IA.
- **Português e inglês, tema claro e escuro:** preferências mantidas no armazenamento local.
- **Contato e currículos:** links para e-mail, GitHub, LinkedIn e WhatsApp, além dos PDFs nos dois idiomas.
- **Acessibilidade:** foco contido no modal e devolvido ao elemento de origem, fechamento por Escape, nomes acessíveis nos títulos animados e respeito a `prefers-reduced-motion`.

## Projetos em destaque

| Projeto         | O que apresenta                                                                           | Demonstração                                                       |
| --------------- | ----------------------------------------------------------------------------------------- | ------------------------------------------------------------------ |
| AuthFlow        | Autenticação e gestão de usuários fictícios em uma aplicação Full Stack.                  | [Acessar demo](https://authflow-web-pink.vercel.app/)              |
| ApexMetrics     | Informações de Fórmula 1, integração com APIs e visualização de dados.                    | [Explorar painel](https://fullstack-formula1.vercel.app/)          |
| Ateliê AnaCraft | Catálogo, personalização e registro de encomendas por API, sem pagamento online.          | [Abrir loja](https://loja-atelie-phi.vercel.app/)                  |
| SnorksLife      | Organizador pessoal em beta; idealização e evolução com desenvolvimento assistido por IA. | [Explorar demonstração](https://lifetracker-ruddy.vercel.app/demo) |

Chronos e FlowTask aparecem como estudos e experimentos. O portfólio sinaliza quando o código de um trabalho é privado; um link de demonstração não implica acesso público ao repositório.

## Tecnologias e decisões

| Camada             | Escolha                               | Uso no projeto                                                      |
| ------------------ | ------------------------------------- | ------------------------------------------------------------------- |
| Interface          | React 19 e TypeScript                 | Componentes, estado e contratos de dados.                           |
| Aplicação          | TanStack Start e Router               | Rotas, renderização no servidor e metadados.                        |
| Estilos            | Tailwind CSS 4 e CSS por seção        | Componentes compartilhados e composição responsiva.                 |
| Movimento          | GSAP e ScrollTrigger                  | Cena da hero, revelação de conteúdo e transições dos modais.        |
| Build e publicação | Vite 8, Nitro e Vercel                | Build da aplicação com preset de produção para Vercel.              |
| Validação          | TypeScript, ESLint, Prettier e Vitest | Verificação estática, formatação, testes de dados e de componentes. |

**Conteúdo curado:** os projetos exibidos são definidos em `src/data/portfolio.ts`. A página principal não depende de uma consulta ao GitHub para apresentar os trabalhos.

**Movimento progressivo:** as animações começam após a introdução. As seções de conteúdo não prendem a rolagem e só rearmam a entrada depois de sair inteiras da tela. A versão com movimento reduzido mantém o conteúdo disponível sem essas transições.

**Imagens:** os mockups em `public/projects/4k/` têm 3840 × 2160 pixels e aparecem só na galeria ampliada. Os cards e a ilustração da hero usam variantes WebP de 512 a 1920 px com `srcset`, geradas por `python3 scripts/optimize_images.py` (original da ilustração em `assets/scene/`). A primeira tela caiu de ~3,6 MB de PNG para ~100 KB.

**Introdução:** roda uma vez por sessão e pode ser pulada; quem recarrega a página vai direto ao conteúdo.

**Fundo da hero:** o shader em `src/features/portfolio/story/hero-fibers-shader.ts` calcula a curva de cada fibra, a perspectiva, o desvio em volta do ponteiro e os pulsos de luz. A animação para fora da tela, com a aba escondida, pelo botão de pausa e com `prefers-reduced-motion`; no celular roda a 30 quadros por segundo e com menos fibras, e reduz a resolução se o aparelho for lento. Sem WebGL, fica um gradiente em CSS. O katakana de `HeroKana.tsx` é um contorno em SVG gerado da fonte [Dela Gothic One](https://fonts.google.com/specimen/Dela+Gothic+One) (licença OFL).

## Executar localmente

Utilize Node.js 22.12+ e npm. A configuração de produção da Vercel utiliza Node.js 24.

```bash
git clone https://github.com/CauaRodolpho/Portifolio-Caua-Rodolpho.git
cd Portifolio-Caua-Rodolpho
npm ci
npm run dev
```

Abra [localhost:5173](http://localhost:5173). Se a porta estiver ocupada, consulte o endereço informado pelo Vite.

A página atual não exige arquivo `.env`, chave de API ou banco de dados para iniciar. Os links de demonstração abrem aplicações externas.

| Comando             | Finalidade                                            |
| ------------------- | ----------------------------------------------------- |
| `npm run dev`       | Servidor de desenvolvimento.                          |
| `npm run typecheck` | Verificação de tipos, sem emitir arquivos.            |
| `npm run lint`      | Análise estática com ESLint.                          |
| `npm run test`      | Testes automatizados com Vitest.                      |
| `npm run build`     | Build de produção com o preset Vercel.                |
| `npm run preview`   | Preview local do build, quando suportado pelo preset. |
| `npm run check`     | Lint, tipos, testes e build em sequência.             |
| `npm run format`    | Formatação dos arquivos com Prettier.                 |

### Organização do código

```text
src/
├── components/             # Tema, idioma, estado de inicialização e UI compartilhada
├── data/portfolio.ts       # Projetos e conteúdo curado
├── features/portfolio/
│   ├── boot/               # Introdução inicial
│   ├── navigation/         # Cabeçalho e menu responsivo
│   ├── story/              # Cena ativa: hero e Sobre
│   ├── projects/           # Listagem, modal e galeria
│   ├── skills/             # Tecnologias e práticas de desenvolvimento
│   └── contact/            # Contatos e download dos currículos
├── hooks/                  # Foco e animações compartilhadas
├── lib/                    # SEO, utilitários e gatilhos de rolagem
├── routes/                 # Composição da página e documento
└── test/                   # Testes de dados e de componentes (Testing Library)
assets/                     # Originais das imagens (fora do deploy)
public/                     # Imagens otimizadas, currículos e arquivos de SEO
scripts/                    # Geração dos currículos e das variantes de imagem
```

O ponto de entrada da página é `src/routes/index.tsx`.

Para atualizar projetos, edite `src/data/portfolio.ts` e confira a seleção de grupos em `src/features/portfolio/projects/Projects.tsx`. Os scripts usam Python com ReportLab (currículos) e Pillow (imagens); procuram Arial no Windows/macOS e Liberation Sans no Linux. São auxiliares e não fazem parte do build do site.

## Validação e limites

Os testes automatizados cobrem duas camadas:

- **Dados:** títulos únicos, links de repositórios, código privado sinalizado, contexto técnico e existência de cada imagem e de suas variantes responsivas.
- **Componentes (Testing Library + jsdom):** ordem dos projetos, abertura do modal, fechamento por Escape com retorno do foco, foco preso no modal, troca de idioma e introdução exibida uma vez por sessão.

Eles **não substituem a validação em navegadores e dispositivos reais**.

A revisão responsiva incluiu larguras de 320, 390, 768, 900, 1075 e 1440 px, orientação horizontal em 667 × 375, navegação móvel e modais. Também foram inspecionados inglês e tema claro. Essa rodada não representa cobertura de todos os navegadores, aparelhos ou tecnologias assistivas.

Pontos a acompanhar:

- Links e demonstrações dependem de serviços externos e podem ficar indisponíveis.
- A API dos projetos apresentados tem seus próprios limites e regras; o portfólio não garante a disponibilidade desses serviços.
- Não há autenticação ou banco de dados próprios na página principal do portfólio.

## Minha contribuição e aprendizados

O projeto evolui a partir de referências visuais, implementação, revisão e ajustes no navegador. IA foi utilizada como apoio na implementação, documentação, diagnóstico e verificação; as descrições dos projetos procuram distinguir a contribuição pessoal e esse apoio.

Problemas ou sugestões podem ser relatados pelas [issues do repositório](https://github.com/CauaRodolpho/Portifolio-Caua-Rodolpho/issues). Inclua a página, o tamanho da tela, o comportamento esperado e, se possível, uma captura.

Não há licença de uso definida neste repositório. A disponibilidade pública do código não deve ser interpretada como autorização para reutilizar imagens, marcas ou outros materiais de terceiros.

## Documentação dos projetos

- [Modelo de README para outros projetos](docs/README_TEMPLATE.md)
- [Guia do padrão de documentação](docs/README_GUIDE.md)

## Autor e contato

**Cauã Rodolpho** · Desenvolvedor Front-End Júnior

[GitHub](https://github.com/CauaRodolpho) · [LinkedIn](https://www.linkedin.com/in/cau%C3%A3-rodolpho/) · [E-mail](mailto:cauarodolpho@gmail.com)
