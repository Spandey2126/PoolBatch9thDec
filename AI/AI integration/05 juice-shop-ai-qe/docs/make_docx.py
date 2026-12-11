from docx import Document
from docx.shared import Inches, Pt, RGBColor
from docx.enum.text import WD_ALIGN_PARAGRAPH
from docx.enum.table import WD_TABLE_ALIGNMENT, WD_CELL_VERTICAL_ALIGNMENT
from docx.enum.section import WD_SECTION
from docx.oxml import OxmlElement
from docx.oxml.ns import qn

OUT='/mnt/data/juice-shop-ai-qe/docs/OWASP-Juice-Shop-AI-QE-Execution-Guide.docx'
doc=Document()
sec=doc.sections[0]
sec.page_width=Inches(8.5); sec.page_height=Inches(11)
sec.top_margin=Inches(0.7); sec.bottom_margin=Inches(0.7); sec.left_margin=Inches(0.75); sec.right_margin=Inches(0.75)
styles=doc.styles
styles['Normal'].font.name='Aptos'; styles['Normal'].font.size=Pt(10.5)
for name,size,color in [('Title',28,'17324D'),('Heading 1',17,'17324D'),('Heading 2',13,'2F75B5'),('Heading 3',11,'2F75B5')]:
    s=styles[name]; s.font.name='Aptos Display' if name!='Normal' else 'Aptos'; s.font.size=Pt(size); s.font.color.rgb=RGBColor.from_string(color)

def shade(cell, fill):
    tcPr=cell._tc.get_or_add_tcPr(); shd=OxmlElement('w:shd'); shd.set(qn('w:fill'),fill); tcPr.append(shd)

def set_cell_text(cell,text,bold=False,color=None,size=9.5):
    cell.text=''; p=cell.paragraphs[0]; p.paragraph_format.space_after=Pt(0); r=p.add_run(text); r.bold=bold; r.font.size=Pt(size)
    if color: r.font.color.rgb=RGBColor.from_string(color)
    cell.vertical_alignment=WD_CELL_VERTICAL_ALIGNMENT.CENTER

def add_code(lines):
    p=doc.add_paragraph(); p.style=doc.styles['Normal']; p.paragraph_format.left_indent=Inches(.25); p.paragraph_format.right_indent=Inches(.25)
    r=p.add_run(lines); r.font.name='Consolas'; r.font.size=Pt(9); r.font.color.rgb=RGBColor.from_string('202020')
    shd=OxmlElement('w:shd'); shd.set(qn('w:fill'),'F2F4F7'); p._p.get_or_add_pPr().append(shd)

def add_bullets(items):
    for it in items:
        p=doc.add_paragraph(it, style='List Bullet'); p.paragraph_format.space_after=Pt(3)

# cover
p=doc.add_paragraph(); p.alignment=WD_ALIGN_PARAGRAPH.CENTER; p.paragraph_format.space_before=Pt(85)
r=p.add_run('OWASP Juice Shop\nAI-Integrated QE Automation'); r.bold=True; r.font.size=Pt(28); r.font.color.rgb=RGBColor.from_string('17324D')
p=doc.add_paragraph(); p.alignment=WD_ALIGN_PARAGRAPH.CENTER
r=p.add_run('Performance • Contract • Security\nPlaywright + TypeScript + Local Ollama/Llama 3'); r.font.size=Pt(15); r.font.color.rgb=RGBColor.from_string('2F75B5')
p=doc.add_paragraph(); p.alignment=WD_ALIGN_PARAGRAPH.CENTER; p.paragraph_format.space_before=Pt(20)
r=p.add_run('Execution Guide and Project Reference'); r.bold=True; r.font.size=Pt(12)
p=doc.add_paragraph(); p.alignment=WD_ALIGN_PARAGRAPH.CENTER; p.paragraph_format.space_before=Pt(140)
r=p.add_run('Target: https://demo.owasp-juice.shop/#/\nVersion 1.0'); r.font.size=Pt(10); r.font.color.rgb=RGBColor.from_string('666666')
doc.add_page_break()

# overview
h=doc.add_heading('1. Project Overview', level=1)
doc.add_paragraph('This project provides a beginner-friendly automation framework for safe quality engineering checks against the official OWASP Juice Shop demo or an authorized local instance. It combines Playwright, TypeScript, Zod contract validation, and local Llama 3 through Ollama.')

t=doc.add_table(rows=1, cols=3); t.alignment=WD_TABLE_ALIGNMENT.CENTER; t.autofit=False
widths=[1.55,2.15,3.15]
for i,w in enumerate(widths): t.columns[i].width=Inches(w)
for i,txt in enumerate(['Area','Framework capability','What is validated']): shade(t.rows[0].cells[i],'17324D'); set_cell_text(t.rows[0].cells[i],txt,True,'FFFFFF')
rows=[
('Performance','Playwright timing baselines','Page navigation, REST response time, capped read-only concurrency'),
('Contract','Playwright APIRequest + Zod','Status, content type, response envelope, product field types'),
('Security','Passive browser/API checks','HTTPS, headers, CORS, stack traces, mixed content, cookie flags'),
('AI','Ollama + Llama 3','Generates reviewable, low-risk test ideas as JSON')]
for row in rows:
    cells=t.add_row().cells
    for i,txt in enumerate(row): set_cell_text(cells[i],txt)

p=doc.add_paragraph(); p.paragraph_format.space_before=Pt(8)
r=p.add_run('Safety boundary: '); r.bold=True; r.font.color.rgb=RGBColor.from_string('C00000')
p.add_run('The project blocks unknown hosts and excludes brute force, denial-of-service, destructive actions, credential attacks, and exploit execution. AI output is never executed automatically.')

# prereqs
for title, items in [
('2. Prerequisites',[
'Windows 10/11, macOS, or Linux','Node.js 20 or later and npm 10 or later','Ollama installed locally','Llama 3 model available through Ollama','Internet access for the public demo and initial package/browser installation']),
('3. Project Structure',[
'playwright.config.ts - execution, browser, trace, screenshot, video, HTML and JSON reporting','tests/performance - navigation, API timing, and low-concurrency read-only checks','tests/contract - product-search API schema validation','tests/security - passive security headers, CORS, leakage, mixed-content, and cookie checks','src/ai - Ollama client and constrained test-idea generator','contracts - reusable Zod response schemas','reports/ai-generated - AI-generated JSON ideas','docs - Markdown and Word execution guides'])]:
    doc.add_heading(title,level=1); add_bullets(items)

# install

doc.add_heading('4. Installation and Setup',level=1)
doc.add_heading('4.1 Extract and open the project',level=2)
doc.add_paragraph('Extract the ZIP file, then open Command Prompt, PowerShell, Windows Terminal, or a terminal in the extracted project directory.')
doc.add_heading('4.2 Create the environment file',level=2)
doc.add_paragraph('Windows PowerShell:'); add_code('Copy-Item .env.example .env')
doc.add_paragraph('macOS/Linux:'); add_code('cp .env.example .env')
doc.add_heading('4.3 Install Node.js dependencies',level=2); add_code('npm install')
doc.add_heading('4.4 Install the Chromium browser',level=2); add_code('npx playwright install chromium')
doc.add_heading('4.5 Install and start Llama 3',level=2); add_code('ollama pull llama3\nollama serve')
doc.add_paragraph('In another terminal, verify the model:'); add_code('ollama list')

# config

doc.add_heading('5. Configuration',level=1)
doc.add_paragraph('Edit the .env file. The defaults are designed for the official demo and low-impact checks.')
t=doc.add_table(rows=1, cols=3); t.alignment=WD_TABLE_ALIGNMENT.CENTER; t.autofit=False
for i,w in enumerate([2.15,2.0,2.7]): t.columns[i].width=Inches(w)
for i,txt in enumerate(['Variable','Default','Purpose']): shade(t.rows[0].cells[i],'17324D'); set_cell_text(t.rows[0].cells[i],txt,True,'FFFFFF')
for row in [
('BASE_URL','https://demo.owasp-juice.shop','Target without the /#/ fragment'),
('OLLAMA_URL','http://127.0.0.1:11434','Local Ollama API'),
('OLLAMA_MODEL','llama3','Local model name'),
('PERF_NAVIGATION_MS','5000','Page navigation threshold'),
('PERF_API_MS','2500','REST response threshold'),
('PERF_CONCURRENT_USERS','5','Read-only burst; capped at 10'),
('ALLOW_PUBLIC_DEMO_TESTS','true','Allows only the official public demo')]:
    c=t.add_row().cells
    for i,txt in enumerate(row): set_cell_text(c[i],txt,size=9)

# execution

doc.add_heading('6. Execution Commands',level=1)
commands=[
('Smoke tests','npm run test:smoke'),('Performance tests','npm run test:performance'),('Contract tests','npm run test:contract'),('Security tests','npm run test:security'),('Generate AI test ideas','npm run ai:generate'),('Generate ideas, then run all tests','npm run test:all'),('Open HTML report','npm run report'),('TypeScript validation','npm run typecheck')]
t=doc.add_table(rows=1, cols=2); t.alignment=WD_TABLE_ALIGNMENT.CENTER; t.autofit=False
for i,w in enumerate([3.15,3.7]): t.columns[i].width=Inches(w)
for i,txt in enumerate(['Task','Command']): shade(t.rows[0].cells[i],'2F75B5'); set_cell_text(t.rows[0].cells[i],txt,True,'FFFFFF')
for a,b in commands:
    c=t.add_row().cells; set_cell_text(c[0],a); set_cell_text(c[1],b)

# coverage

doc.add_heading('7. Test Coverage Details',level=1)
doc.add_heading('7.1 Performance baselines',level=2)
add_bullets(['Measures DOM-content-loaded navigation time for the home page.','Measures response time for the read-only product-search API.','Runs a small concurrent read-only request burst. The framework caps concurrency at 10 to protect the shared demo.','Uses configurable thresholds from .env.'])
p=doc.add_paragraph(); r=p.add_run('Important: '); r.bold=True; p.add_run('Playwright is suitable for response-time baselines and browser timing, not sustained production load testing. Use k6, JMeter, or Gatling for load, spike, soak, and capacity testing.')
doc.add_heading('7.2 API contract checks',level=2)
add_bullets(['Validates HTTP 200 and JSON content type.','Validates the response envelope with status and data fields.','Validates product fields such as id, name, description, price, and image.','Uses Zod safe parsing so failures include readable schema details.'])
doc.add_heading('7.3 Passive security checks',level=2)
add_bullets(['HTTPS and response-header hardening checks.','CORS wildcard-plus-credentials misconfiguration check.','Stack-trace and framework-error leakage check.','Browser mixed-content detection.','Sensitive-cookie Secure and SameSite review.'])
p=doc.add_paragraph(); r=p.add_run('Expected behavior: '); r.bold=True; p.add_run('OWASP Juice Shop is intentionally vulnerable. Some security tests may fail by design. Treat those failures as security findings rather than framework defects.')

# AI

doc.add_heading('8. Local AI Integration',level=1)
doc.add_paragraph('The AI generator calls the local Ollama /api/generate endpoint using the model configured in OLLAMA_MODEL. Its prompt restricts output to non-destructive performance, contract, and passive security ideas. The response must be JSON and is saved for human review.')
add_code('npm run ai:generate')
doc.add_paragraph('Output: reports/ai-generated/test-ideas.json')
p=doc.add_paragraph(); r=p.add_run('Review gate: '); r.bold=True; p.add_run('The project never converts generated ideas into executable tests automatically. A QA engineer must review scope, safety, expected results, and authorization before implementation.')

# reports/troubleshooting

doc.add_heading('9. Reports and Evidence',level=1)
add_bullets(['playwright-report/index.html - interactive HTML report','reports/playwright-results.json - machine-readable execution results','test-results/ - traces, screenshots, and videos retained on failure','reports/ai-generated/test-ideas.json - local Llama 3 output'])
doc.add_heading('10. Troubleshooting',level=1)
t=doc.add_table(rows=1, cols=2); t.alignment=WD_TABLE_ALIGNMENT.CENTER; t.autofit=False
for i,w in enumerate([2.35,4.5]): t.columns[i].width=Inches(w)
for i,txt in enumerate(['Problem','Resolution']): shade(t.rows[0].cells[i],'17324D'); set_cell_text(t.rows[0].cells[i],txt,True,'FFFFFF')
for row in [
('Ollama connection failed','Run ollama serve and verify OLLAMA_URL.'),
('Model not found','Run ollama pull llama3 and confirm with ollama list.'),
('Chromium missing','Run npx playwright install chromium.'),
('Target rejected','Use localhost/127.0.0.1, or set ALLOW_PUBLIC_DEMO_TESTS=true only for the official demo.'),
('Contract test failed','Inspect the actual API response before changing the schema.'),
('Performance test failed','Retest on a stable network and agree realistic thresholds based on repeated baselines.'),
('Security test failed','Review as a likely Juice Shop finding; do not weaken the test without evidence.')]:
    c=t.add_row().cells
    for i,txt in enumerate(row): set_cell_text(c[i],txt,size=9)

doc.add_heading('11. Responsible Use Checklist',level=1)
add_bullets(['Test only systems you own or have explicit authorization to assess.','Keep the public-demo concurrency setting low.','Do not add brute-force, denial-of-service, destructive, credential-stuffing, or exploit-delivery scenarios.','Review AI-generated ideas before converting them into test code.','Store reports securely if they contain session data, traces, screenshots, or environment details.'])

# footer
for section in doc.sections:
    f=section.footer.paragraphs[0]; f.alignment=WD_ALIGN_PARAGRAPH.CENTER
    r=f.add_run('OWASP Juice Shop AI-Integrated QE Automation - Execution Guide'); r.font.size=Pt(8); r.font.color.rgb=RGBColor.from_string('777777')

doc.save(OUT)
print(OUT)
