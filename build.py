#!/usr/bin/env python3
"""Genera gastos.html (una sola pieza, para Claude) a partir de los archivos separados
y actualiza la versión (?v=...) de index.html para que Safari no use copias viejas.
Uso:  python3 build.py"""
import re,time,pathlib
root=pathlib.Path(__file__).parent
rd=lambda f:(root/f).read_text(encoding="utf-8")
html=rd("index.html")
v=time.strftime("%Y%m%d%H%M")
html=re.sub(r"\?v=\w+","?v="+v,html)
(root/"index.html").write_text(html,encoding="utf-8")
single=html
single=re.sub(r'<link rel="stylesheet" href="styles.css[^"]*">',lambda m:"<style>\n"+rd("styles.css")+"</style>",single)
single=re.sub(r'<script defer src="([\w.-]+\.js)[^"]*"></script>',lambda m:"<script>\n"+rd(m.group(1))+"</script>",single)
single=re.sub(r'<link rel="(manifest|apple-touch-icon)"[^>]*>',"",single)
(root/"gastos.html").write_text(single,encoding="utf-8")
print("ok · versión",v,"· gastos.html",len(single),"bytes")
