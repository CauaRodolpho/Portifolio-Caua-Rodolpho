"""Build the Portuguese, text-based one-column resume used by the portfolio."""
from pathlib import Path
from xml.sax.saxutils import escape

from reportlab.lib import colors
from reportlab.lib.enums import TA_LEFT
from reportlab.lib.pagesizes import A4
from reportlab.lib.styles import ParagraphStyle
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont
from reportlab.platypus import SimpleDocTemplate, Paragraph, Spacer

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
body = ParagraphStyle("Body", fontName="Resume", fontSize=9.5, leading=12.4, spaceAfter=4, alignment=TA_LEFT)
heading = ParagraphStyle("Heading", parent=body, fontName="ResumeBold", fontSize=11, leading=14, spaceBefore=8, spaceAfter=5, textColor=colors.HexColor("#20334b"))
name = ParagraphStyle("Name", parent=body, fontName="ResumeBold", fontSize=21, leading=25, spaceAfter=4)
role = ParagraphStyle("Role", parent=body, fontName="ResumeBold", fontSize=10.5, leading=14)
links = ParagraphStyle("Links", parent=body, fontSize=8.7, leading=11.5)
story = []


def paragraph(text, style=body):
    story.append(Paragraph(text, style))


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
paragraph("Estudante de Análise e Desenvolvimento de Sistemas na UNINTER, em busca da primeira oportunidade como desenvolvedor front-end júnior. Prática com React, TypeScript, interfaces responsivas, integração com APIs e projetos Full Stack publicados. Experiência freelance no desenvolvimento de uma loja on-line e experiência anterior no varejo.")

section("Habilidades técnicas")
paragraph("<b>Front-end:</b> HTML, CSS, JavaScript, TypeScript, React, Next.js, Angular e Tailwind CSS.<br/><b>Back-end e ferramentas:</b> Node.js, Express, Prisma, MongoDB, PostgreSQL, Git, GitHub, Vitest e Postman.<br/><b>Em aprofundamento:</b> SQL e modelagem relacional.")

section("Projetos de desenvolvimento")
paragraph("<b>AuthFlow | React, TypeScript, Node.js, Express e MongoDB</b><br/>Desenvolvi autenticação, rotas protegidas e um painel de cadastro, edição e exclusão de usuários. Integrei a interface à API e publiquei uma demonstração com acesso sem cadastro.<br/>" + link("authflow-web-pink.vercel.app", "https://authflow-web-pink.vercel.app/"))
story.append(Spacer(1, 3))
paragraph("<b>ApexMetrics | Angular, TypeScript, Node.js, RxJS e Vitest</b><br/>Desenvolvi uma aplicação de Fórmula 1 com classificação, calendário, comparação de pilotos e gráficos. Integrei API própria e fontes externas, com validação de respostas, cache e tratamento de falhas.<br/>" + link("fullstack-formula1.vercel.app", "https://fullstack-formula1.vercel.app/"))
story.append(Spacer(1, 3))
paragraph("<b>SnorksLife | React, TypeScript, Express, Prisma e PostgreSQL</b><br/>Idealizei e conduzi a evolução de um organizador pessoal em beta com tarefas, hábitos e metas. Defini prioridades, validei a usabilidade e configurei a publicação, com apoio de IA no código, nos testes e no diagnóstico. Demonstração pública com dados fictícios.<br/>" + link("lifetracker-ruddy.vercel.app", "https://lifetracker-ruddy.vercel.app/"))

section("Experiência profissional")
paragraph("<b>Desenvolvedor Front-End Freelance · Ateliê AnaCraft | 2026</b><br/>Desenvolvi a loja de encomendas de um ateliê de produtos personalizados: catálogo com busca e filtros, personalização de produtos, favoritos e carrinho que separa itens com opções diferentes. Integrei o checkout a uma API de pedidos. React, TypeScript, Vite e Tailwind CSS.<br/>" + link("loja-atelie-phi.vercel.app", "https://loja-atelie-phi.vercel.app/"))
story.append(Spacer(1, 3))
paragraph("<b>Repositor de Mercadorias | fev/2025 a mai/2026</b><br/>Organizei e abasteci mercadorias e estoque em diferentes setores do mercado. Apoiei hortifrúti, refrigerados e congelados, seguindo as prioridades da loja.")

section("Formação acadêmica")
paragraph("<b>Tecnologia em Análise e Desenvolvimento de Sistemas | UNINTER</b><br/>Em andamento desde out/2026. Previsão de conclusão: abr/2029.")

section("Cursos e certificações")
paragraph("<b>Concluídos na DIO:</b> Node.js Fundamentals (nov/2026); Angular Developer e GitHub Copilot (out/2026); TypeScript Fullstack Developer (set/2026); Santander AI React Front-End (ago/2026); React Developer (jun/2026); JavaScript Developer (fev/2026).<br/><b>Em andamento:</b> SQL Database Specialist e English4Tech (DIO); New U-best (UNINTER).")

section("Idiomas e atividades complementares")
paragraph("Português nativo; inglês em desenvolvimento.<br/><b>Voluntariado - Interact:</b> participação no planejamento de ações sociais, plantio de árvores e campanha McDia Feliz.")

SimpleDocTemplate(
    str(ROOT / "public/curriculo-caua-rodolpho.pdf"), pagesize=A4,
    leftMargin=40, rightMargin=40, topMargin=32, bottomMargin=30,
    title="Cauã Rodolpho | Currículo", author="Cauã Rodolpho",
).build(story)
