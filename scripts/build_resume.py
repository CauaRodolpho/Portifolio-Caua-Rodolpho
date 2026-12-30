"""Build the Portuguese, text-based one-column resume used by the portfolio."""
from pathlib import Path
from xml.sax.saxutils import escape

from reportlab.lib import colors
from reportlab.lib.enums import TA_LEFT
from reportlab.lib.pagesizes import A4
from reportlab.lib.styles import ParagraphStyle
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont
from reportlab.platypus import SimpleDocTemplate, Paragraph

ROOT = Path(__file__).resolve().parents[1]
FONT_CANDIDATES = [
    ("C:/Windows/Fonts/arial.ttf", "C:/Windows/Fonts/arialbd.ttf"),
    ("/usr/share/fonts/truetype/liberation/LiberationSans-Regular.ttf", "/usr/share/fonts/truetype/liberation/LiberationSans-Bold.ttf"),
    ("/Library/Fonts/Arial.ttf", "/Library/Fonts/Arial Bold.ttf"),
]
regular_font, bold_font = next(pair for pair in FONT_CANDIDATES if all(Path(p).exists() for p in pair))
pdfmetrics.registerFont(TTFont("Resume", regular_font))
pdfmetrics.registerFont(TTFont("ResumeBold", bold_font))
pdfmetrics.registerFontFamily("Resume", normal="Resume", bold="ResumeBold")
body = ParagraphStyle("Body", fontName="Resume", fontSize=10, leading=12.8, spaceAfter=3, alignment=TA_LEFT)
heading = ParagraphStyle("Heading", parent=body, fontName="ResumeBold", fontSize=11, leading=14, spaceBefore=7, spaceAfter=3, textColor=colors.HexColor("#20334b"))
name = ParagraphStyle("Name", parent=body, fontName="ResumeBold", fontSize=21, leading=25, spaceAfter=4)
role = ParagraphStyle("Role", parent=body, fontName="ResumeBold", fontSize=10.5, leading=14)
links = ParagraphStyle("Links", parent=body, fontSize=9.5, leading=12.4)
item = ParagraphStyle("Item", parent=body, leftIndent=11, bulletIndent=2, spaceAfter=1.5)
entry = ParagraphStyle("Entry", parent=body, spaceBefore=3, spaceAfter=1.5, keepWithNext=1)
story = []


def paragraph(text, style=body):
    story.append(Paragraph(text, style))


def bullets(*items):
    for text in items:
        story.append(Paragraph(text, item, bulletText="•"))


def section(title):
    paragraph(title, heading)


def link(label, url):
    return f'<a href="{escape(url, {chr(34): "&quot;"})}" color="#20334b">{escape(label)}</a>'


paragraph("Cauã da Silva Rodolpho", name)
paragraph("Desenvolvedor Front-End Júnior | React e TypeScript", role)
paragraph("Barueri, SP | (16) 99624-7033 | cauarodolpho@gmail.com")
paragraph(link("github.com/CauaRodolpho", "https://github.com/CauaRodolpho") + " | " + link("linkedin.com/in/cauã-rodolpho", "https://www.linkedin.com/in/cau%C3%A3-rodolpho/"), links)
paragraph(link("portifolio-caua-rodolpho-hazel.vercel.app", "https://portifolio-caua-rodolpho-hazel.vercel.app/"), links)

section("Resumo profissional")
paragraph("Desenvolvedor front-end (frontend) com foco em React e TypeScript e uma loja on-line publicada para cliente real. Desenvolvo interfaces responsivas, integro APIs em Node.js e escrevo testes automatizados. Estudante de Análise e Desenvolvimento de Sistemas, busco minha primeira vaga como desenvolvedor júnior.")

section("Habilidades técnicas")
paragraph("<b>Front-end:</b> React, TypeScript, JavaScript, HTML, CSS, Tailwind CSS, Next.js e Angular.<br/><b>Back-end:</b> Node.js, Express, APIs REST, autenticação JWT, Prisma e MongoDB.<br/><b>Ferramentas:</b> Git, GitHub, GitHub Actions, Vitest, Postman, Figma e Vercel.<br/><b>Em aprofundamento:</b> SQL, PostgreSQL e modelagem relacional.")

section("Experiência profissional")
paragraph("<b>Desenvolvedor Front-End Freelance | Ateliê AnaCraft | nov/2026</b><br/>React, TypeScript, Vite e Tailwind CSS | " + link("Loja: loja-atelie-phi.vercel.app", "https://loja-atelie-phi.vercel.app/"), entry)
bullets(
    "Desenvolvi e publiquei a loja de encomendas de um ateliê de produtos personalizados, para computador e celular.",
    "Criei catálogo com busca e filtros, favoritos e carrinho que separa itens com personalizações diferentes.",
    "Integrei o checkout a uma API que registra os pedidos.",
)
paragraph("<b>Repositor de Mercadorias | Supermercado Rubinho | fev/2025 a mai/2026</b>", entry)
bullets("Organizei estoque e reposição em diferentes setores do mercado, seguindo as prioridades da loja.")

section("Projetos")
paragraph("<b>ApexMetrics | Angular, TypeScript, Node.js, Express e RxJS</b><br/>" + link("Demo: fullstack-formula1.vercel.app", "https://fullstack-formula1.vercel.app/") + " | " + link("Código: github.com/CauaRodolpho/FullStack-Formula1", "https://github.com/CauaRodolpho/FullStack-Formula1"), entry)
bullets(
    "Desenvolvi um painel de Fórmula 1 com classificação, calendário, gráficos e comparação entre pilotos.",
    "Criei uma API própria que reúne duas fontes externas, com validação, cache e tratamento de falhas.",
    "Cobri front-end e back-end com 53 testes automatizados, executados no GitHub Actions.",
)
paragraph("<b>AuthFlow | React, TypeScript, Node.js, Express, Prisma e MongoDB</b><br/>" + link("Demo: authflow-web-pink.vercel.app", "https://authflow-web-pink.vercel.app/") + " | " + link("Código: github.com/CauaRodolpho/authflow-fullstack", "https://github.com/CauaRodolpho/authflow-fullstack"), entry)
bullets(
    "Desenvolvi login, criação de conta, rotas protegidas e painel de cadastro, edição e exclusão de usuários.",
    "Protegi senhas com bcrypt e sessões com JWT, com testes de autorização e integração contínua.",
)
paragraph("<b>SnorksLife | React, TypeScript, Express, Prisma e PostgreSQL</b><br/>" + link("Demo: lifetracker-ruddy.vercel.app/demo", "https://lifetracker-ruddy.vercel.app/demo"), entry)
bullets("Idealizei e publiquei um organizador pessoal em beta; defini prioridades, validei a usabilidade e conduzi o desenvolvimento com apoio de IA no código e nos testes.")

section("Formação e cursos")
paragraph("<b>Tecnologia em Análise e Desenvolvimento de Sistemas | UNINTER</b><br/>Em andamento desde out/2026. Previsão de conclusão: abr/2029.")
paragraph("<b>Formações concluídas na DIO (2026):</b> Node.js Fundamentals, Angular Developer, GitHub Copilot, TypeScript Fullstack Developer, Santander AI React Front-End, React Developer e JavaScript Developer.")

section("Idiomas e voluntariado")
paragraph("Português nativo; inglês básico, em estudo.<br/><b>Interact:</b> planejamento de ações sociais, plantio de árvores e campanha McDia Feliz.")

SimpleDocTemplate(
    str(ROOT / "public/curriculo-caua-rodolpho.pdf"), pagesize=A4,
    leftMargin=40, rightMargin=40, topMargin=28, bottomMargin=24,
    title="Cauã Rodolpho | Currículo", author="Cauã Rodolpho",
).build(story)
