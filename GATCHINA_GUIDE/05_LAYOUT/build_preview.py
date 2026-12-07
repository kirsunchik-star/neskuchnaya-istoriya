"""Собирает автономный HTML из template.html + styles.css + картинок и печатает PDF через Chrome.
Запуск: python3 build_preview.py
"""
import base64, re, pathlib, shutil, subprocess
L = pathlib.Path(__file__).resolve().parent
E = L.parent / "06_EXPORT"
html = (L / "template.html").read_text(encoding="utf-8")
css = (L / "styles.css").read_text(encoding="utf-8")
html = html.replace('<link rel="stylesheet" href="styles.css">', "<style>\n" + css + "\n</style>")
def inline(m):
    path = (L / m.group(1)).resolve()
    mime = "image/jpeg" if path.suffix.lower() in (".jpg", ".jpeg") else "image/png"
    return 'src="data:%s;base64,%s"' % (mime, base64.b64encode(path.read_bytes()).decode())
html = re.sub(r'src="(\.\./04_IMAGES/[^"]+)"', inline, html)
E.mkdir(exist_ok=True)
out = E / "gatchina_design_preview.html"
out.write_text(html, encoding="utf-8")
print("HTML:", out)
chrome = shutil.which("google-chrome") or shutil.which("chromium") or shutil.which("chromium-browser")
if chrome:
    pdf = E / "gatchina_design_preview.pdf"
    subprocess.run([chrome, "--headless=new", "--no-sandbox", "--disable-gpu", "--no-pdf-header-footer",
                    f"--print-to-pdf={pdf}", out.as_uri()], check=True, capture_output=True, timeout=120)
    print("PDF:", pdf)
