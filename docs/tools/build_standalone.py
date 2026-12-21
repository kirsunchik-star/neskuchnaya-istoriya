"""Собирает автономные HTML-файлы (всё внутри одного файла) в папку standalone/.
Запуск из любой папки: python3 tools/build_standalone.py
"""
import base64, re, pathlib
ROOT = pathlib.Path(__file__).resolve().parent.parent
OUT = ROOT / "standalone"; OUT.mkdir(exist_ok=True)

def b64(path):
    mime = "image/jpeg" if path.suffix.lower() in (".jpg", ".jpeg") else "image/png"
    return f"data:{mime};base64," + base64.b64encode(path.read_bytes()).decode()

def inline(html, base, link_map):
    def css(m):
        return "<style>\n" + (base / m.group(1)).resolve().read_text(encoding="utf-8") + "\n</style>"
    html = re.sub(r'<link rel="stylesheet" href="([^"]+)">', css, html)
    def js(m):
        code = (base / m.group(1)).resolve().read_text(encoding="utf-8")
        # картинки, на которые ссылаются данные
        code = re.sub(r'"(\.\./assets/img/[^"]+)"', lambda mm: '"' + b64((base / mm.group(1)).resolve()) + '"', code)
        return "<script>\n" + code + "\n</script>"
    html = re.sub(r'<script src="([^"]+)"></script>', js, html)
    html = re.sub(r'src="((?:\.\./)?assets/img/[^"]+)"', lambda m: 'src="' + b64((base / m.group(1)).resolve()) + '"', html)
    for a, b in link_map.items():
        html = html.replace(f'href="{a}', f'href="{b}')
    return html

SECTIONS = ["lenoblast", "spb", "ancient"]
CITIES = ["gatchina", "pushkin", "kronstadt", "peterhof", "vyborg", "staraya-ladoga"]  # фото всех городов, кроме Гатчины, грузятся с Wikimedia Commons
# ссылки между страницами: в standalone/ все файлы лежат рядом
up = {"../index.html": "index.html"}
up.update({f"../{x}/index.html": f"{x}.html" for x in SECTIONS + CITIES})
for x in SECTIONS + CITIES:
    html = inline((ROOT / x / "index.html").read_text(encoding="utf-8"), ROOT / x, up)
    (OUT / f"{x}.html").write_text(html, encoding="utf-8")
h = inline((ROOT / "index.html").read_text(encoding="utf-8"), ROOT, {f"{x}/index.html": f"{x}.html" for x in SECTIONS + CITIES})
(OUT / "index.html").write_text(h, encoding="utf-8")
print("готово:", OUT)
