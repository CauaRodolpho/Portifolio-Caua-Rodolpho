"""Build the English, text-based one-column resume used by the portfolio."""
from pathlib import Path
from xml.sax.saxutils import escape

from reportlab.lib import colors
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
body = ParagraphStyle("Body", fontName="Resume", fontSize=10, leading=12.8, spaceAfter=3)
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
paragraph("Junior Front-End Developer | React and TypeScript", role)
paragraph("Barueri, São Paulo, Brazil | +55 16 99624-7033 | cauarodolpho@gmail.com")
paragraph(link("github.com/CauaRodolpho", "https://github.com/CauaRodolpho") + " | " + link("linkedin.com/in/cauã-rodolpho", "https://www.linkedin.com/in/cau%C3%A3-rodolpho/"), links)
paragraph(link("portifolio-caua-rodolpho-hazel.vercel.app", "https://portifolio-caua-rodolpho-hazel.vercel.app/"), links)

section("Professional Summary")
paragraph("Front-end (frontend) developer focused on React and TypeScript, with an online store shipped for a real client. I build responsive interfaces, integrate Node.js APIs, and write automated tests. Systems Analysis and Development student seeking my first junior developer role.")

section("Technical Skills")
paragraph("<b>Front-end:</b> React, TypeScript, JavaScript, HTML, CSS, Tailwind CSS, Next.js, and Angular.<br/><b>Back-end:</b> Node.js, Express, REST APIs, JWT authentication, Prisma, and MongoDB.<br/><b>Tools:</b> Git, GitHub, GitHub Actions, Vitest, Postman, Figma, and Vercel.<br/><b>Currently studying:</b> SQL, PostgreSQL, and relational data modeling.")

section("Work Experience")
paragraph("<b>Freelance Front-End Developer | Ateliê AnaCraft | Nov 2026</b><br/>React, TypeScript, Vite, and Tailwind CSS | " + link("Store: loja-atelie-phi.vercel.app", "https://loja-atelie-phi.vercel.app/"), entry)
bullets(
    "Built and shipped the custom-order store for a personalized crafts studio, for desktop and mobile.",
    "Created a catalog with search and filters, favorites, and a cart that keeps different customizations separate.",
    "Connected checkout to an API that records the orders.",
)
paragraph("<b>Stock Clerk | Supermercado Rubinho | Feb 2025 - May 2026</b>", entry)
bullets("Organized stock and replenishment across supermarket departments, following store priorities.")

section("Projects")
paragraph("<b>ApexMetrics | Angular, TypeScript, Node.js, Express, and RxJS</b><br/>" + link("Demo: fullstack-formula1.vercel.app", "https://fullstack-formula1.vercel.app/") + " | " + link("Code: github.com/CauaRodolpho/FullStack-Formula1", "https://github.com/CauaRodolpho/FullStack-Formula1"), entry)
bullets(
    "Developed a Formula 1 dashboard with standings, a race calendar, charts, and driver comparisons.",
    "Built a custom API that combines two external sources, with validation, caching, and error handling.",
    "Covered front end and back end with 53 automated tests running on GitHub Actions.",
)
paragraph("<b>AuthFlow | React, TypeScript, Node.js, Express, Prisma, and MongoDB</b><br/>" + link("Demo: authflow-web-pink.vercel.app", "https://authflow-web-pink.vercel.app/") + " | " + link("Code: github.com/CauaRodolpho/authflow-fullstack", "https://github.com/CauaRodolpho/authflow-fullstack"), entry)
bullets(
    "Developed login, sign-up, protected routes, and a dashboard to create, edit, and delete users.",
    "Secured passwords with bcrypt and sessions with JWT, with authorization tests and continuous integration.",
)
paragraph("<b>SnorksLife | React, TypeScript, Express, Prisma, and PostgreSQL</b><br/>" + link("Demo: lifetracker-ruddy.vercel.app/demo", "https://lifetracker-ruddy.vercel.app/demo"), entry)
bullets("Conceived and launched a personal organizer in public beta; set priorities, validated usability, and guided development with AI assistance for code and testing.")

section("Education and Courses")
paragraph("<b>Undergraduate Technology Degree in Systems Analysis and Development | UNINTER</b><br/>In progress since October 2026. Expected graduation: April 2029.")
paragraph("<b>Programs completed at DIO (2026):</b> Node.js Fundamentals, Angular Developer, GitHub Copilot, TypeScript Fullstack Developer, Santander AI React Front-End, React Developer, and JavaScript Developer.")

section("Languages and Volunteering")
paragraph("Portuguese: native. English: basic, currently studying.<br/><b>Interact:</b> community initiatives, tree planting, and the McDia Feliz fundraising campaign.")

SimpleDocTemplate(
    str(ROOT / "public/caua-rodolpho-resume-en.pdf"), pagesize=A4,
    leftMargin=40, rightMargin=40, topMargin=28, bottomMargin=24,
    title="Cauã Rodolpho | Resume", author="Cauã Rodolpho",
).build(story)
