"""Build the English, text-based one-column resume used by the portfolio."""
from pathlib import Path
from xml.sax.saxutils import escape

from reportlab.lib import colors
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
body = ParagraphStyle("Body", fontName="Resume", fontSize=9.5, leading=12.4, spaceAfter=4)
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
paragraph("Junior Front-End Developer | React and TypeScript", role)
paragraph("Barueri, São Paulo, Brazil | +55 16 99624-7033 | cauarodolpho@gmail.com")
paragraph(link("github.com/CauaRodolpho", "https://github.com/CauaRodolpho") + " | " + link("linkedin.com/in/cauã-rodolpho", "https://www.linkedin.com/in/cau%C3%A3-rodolpho/"), links)
paragraph(link("portifolio-caua-rodolpho-hazel.vercel.app", "https://portifolio-caua-rodolpho-hazel.vercel.app/"), links)

section("Professional Summary")
paragraph("Systems Analysis and Development student at UNINTER seeking a first role as a junior front-end developer. Hands-on practice with React, TypeScript, responsive interfaces, API integration, and deployed full-stack projects. Freelance experience building an online store and previous retail experience.")

section("Technical Skills")
paragraph("<b>Front-end:</b> HTML, CSS, JavaScript, TypeScript, React, Next.js, Angular, and Tailwind CSS.<br/><b>Back-end and tools:</b> Node.js, Express, Prisma, MongoDB, PostgreSQL, Git, GitHub, Vitest, and Postman.<br/><b>Currently studying:</b> SQL and relational data modeling.")

section("Development Projects")
paragraph("<b>AuthFlow | React, TypeScript, Node.js, Express, and MongoDB</b><br/>Developed authentication, protected routes, and a dashboard for creating, editing, and deleting users. Integrated the interface with the API and deployed a public demo accessible without registration.<br/>" + link("authflow-web-pink.vercel.app", "https://authflow-web-pink.vercel.app/"))
story.append(Spacer(1, 3))
paragraph("<b>ApexMetrics | Angular, TypeScript, Node.js, RxJS, and Vitest</b><br/>Developed a Formula 1 application with standings, a race calendar, driver comparisons, and charts. Integrated a custom API and external data sources, including response validation, caching, and error handling.<br/>" + link("fullstack-formula1.vercel.app", "https://fullstack-formula1.vercel.app/"))
story.append(Spacer(1, 3))
paragraph("<b>SnorksLife | React, TypeScript, Express, Prisma, and PostgreSQL</b><br/>Conceived and guided the development of a personal organizer in public beta with tasks, habits, and goals. Set priorities, validated usability, and configured deployment, with AI assistance for code, testing, and troubleshooting. Public demo uses fictional data.<br/>" + link("lifetracker-ruddy.vercel.app", "https://lifetracker-ruddy.vercel.app/"))

section("Work Experience")
paragraph("<b>Freelance Front-End Developer · Ateliê AnaCraft | 2026</b><br/>Built the custom-order store for a personalized crafts studio: catalog with search and filters, product customization, favorites, and a cart that keeps differently customized items separate. Connected checkout to an orders API. React, TypeScript, Vite, and Tailwind CSS.<br/>" + link("loja-atelie-phi.vercel.app", "https://loja-atelie-phi.vercel.app/"))
story.append(Spacer(1, 3))
paragraph("<b>Stock Clerk | Feb 2025 - May 2026</b><br/>Organized and replenished merchandise and stock across supermarket departments. Supported produce, refrigerated, and frozen goods sections according to store priorities.")

section("Education")
paragraph("<b>Undergraduate Technology Degree in Systems Analysis and Development | UNINTER</b><br/>In progress since October 2026. Expected graduation: April 2029.")

section("Courses and Certifications")
paragraph("<b>Completed at DIO:</b> Node.js Fundamentals (Nov 2026); Angular Developer and GitHub Copilot (Oct 2026); TypeScript Fullstack Developer (Sep 2026); Santander AI React Front-End (Aug 2026); React Developer (Jun 2026); JavaScript Developer (Feb 2026).<br/><b>In progress:</b> SQL Database Specialist and English4Tech (DIO); New U-best (UNINTER).")

section("Languages and Additional Activities")
paragraph("Portuguese: native. English: currently studying.<br/><b>Volunteering - Interact:</b> helped plan community initiatives, tree planting, and the McDia Feliz fundraising campaign.")

SimpleDocTemplate(
    str(ROOT / "public/caua-rodolpho-resume-en.pdf"), pagesize=A4,
    leftMargin=40, rightMargin=40, topMargin=32, bottomMargin=30,
    title="Cauã Rodolpho | Resume", author="Cauã Rodolpho",
).build(story)
