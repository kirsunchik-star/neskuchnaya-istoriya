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

g = inline((ROOT / "gatchina/index.html").read_text(encoding="utf-8"), ROOT / "gatchina", {"../index.html": "index.html"})
(OUT / "gatchina.html").write_text(g, encoding="utf-8")
pu = inline((ROOT / "pushkin/index.html").read_text(encoding="utf-8"), ROOT / "pushkin", {"../index.html": "index.html"})
(OUT / "pushkin.html").write_text(pu, encoding="utf-8")  # фото Пушкина грузятся с Wikimedia Commons
kr = inline((ROOT / "kronstadt/index.html").read_text(encoding="utf-8"), ROOT / "kronstadt", {"../index.html": "index.html"})
(OUT / "kronstadt.html").write_text(kr, encoding="utf-8")  # фото Кронштадта грузятся с Wikimedia Commons
pe = inline((ROOT / "peterhof/index.html").read_text(encoding="utf-8"), ROOT / "peterhof", {"../index.html": "index.html"})
(OUT / "peterhof.html").write_text(pe, encoding="utf-8")  # фото Петергофа грузятся с Wikimedia Commons
vy = inline((ROOT / "vyborg/index.html").read_text(encoding="utf-8"), ROOT / "vyborg", {"../index.html": "index.html"})
(OUT / "vyborg.html").write_text(vy, encoding="utf-8")  # фото Выборга грузятся с Wikimedia Commons
sl = inline((ROOT / "staraya-ladoga/index.html").read_text(encoding="utf-8"), ROOT / "staraya-ladoga", {"../index.html": "index.html"})
(OUT / "staraya-ladoga.html").write_text(sl, encoding="utf-8")  # фото Старой Ладоги грузятся с Wikimedia Commons
h = inline((ROOT / "index.html").read_text(encoding="utf-8"), ROOT, {"gatchina/index.html": "gatchina.html", "pushkin/index.html": "pushkin.html", "kronstadt/index.html": "kronstadt.html", "peterhof/index.html": "peterhof.html", "vyborg/index.html": "vyborg.html", "staraya-ladoga/index.html": "staraya-ladoga.html"})
(OUT / "index.html").write_text(h, encoding="utf-8")
print("готово:", OUT)
