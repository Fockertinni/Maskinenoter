#!/usr/bin/env python3
"""Bygger studie/emnetraek/forb/data.json og fig/ (Eksamen-knappen på forsiden).
Kør efter ændringer i forb/14-eksamen2026.md: python3 noter/kilde/emnetraek.py   (kræver markdown og pillow)
Figurerne klippes ud af noter/forb/eksamen2026/s-NN.jpg efter tabellen F: navn: (side, x0, y0, x1, y1) i en 640 px bred side."""
import sys, json, shutil
from pathlib import Path
HER = Path(__file__).resolve().parent; REPO = HER.parents[1]; UD = REPO / "studie/emnetraek/forb"
sys.path.insert(0, str(HER))
import byg as mn
from PIL import Image

F={
 '1a':(3,70,140,375,372),'1b':(3,378,140,512,372),'1c':(4,75,88,232,248),'1d':(4,245,98,397,248),
 '2a':(5,70,162,410,320),'2b':(6,165,68,457,348),
 '3a':(7,65,90,433,192),'3b':(7,62,282,434,331),
 '4a':(8,78,140,336,229),'4b':(8,340,142,500,229),'4c':(8,75,248,425,346),
 '5a':(10,90,118,450,350),'5b':(11,90,100,378,332),
 '6a':(12,70,112,290,342),'6b':(12,314,200,508,345),'6c':(13,80,130,335,275),'6d':(13,358,55,460,265),
 '7a':(14,85,75,285,335),
 '9a':(16,115,98,330,340),'9b':(17,90,54,469,288),
 '10a':(18,85,92,382,295),'10b':(18,86,353,190,374),
 '11a':(19,62,150,245,300),'11b':(19,300,130,555,300),
 '12a':(20,100,130,330,332),'12b':(20,355,150,545,332),
 '13a':(21,72,142,335,386),'13b':(21,360,137,565,386),'13c':(22,62,60,577,326),
 '14a':(23,62,145,412,391),
 '15a':(24,68,78,280,322),'15b':(24,280,90,570,318),'15c':(25,62,42,547,328),
 '16a':(26,62,160,257,325),'16b':(26,262,135,410,325),'16c':(26,415,135,565,325),'16d':(27,62,72,578,322),
 '17a':(28,62,105,498,300),
 '18a':(29,62,155,240,300),'18b':(29,68,312,311,392),'18c':(29,290,168,518,300),
 '19a':(30,380,125,625,390),'19b':(31,70,62,445,300),
 '20a':(32,78,142,372,348),'20b':(32,372,165,520,345),
 '21a':(33,64,115,220,336),'21b':(33,228,240,382,328),'21c':(34,66,117,336,326),
 '22a':(35,94,188,190,372),'22b':(35,196,154,450,364),'22c':(36,78,88,428,210),
 '23a':(37,86,186,280,402),'23b':(37,320,64,615,374),'23c':(38,60,78,250,302),'23d':(38,280,125,465,305),
 '24a':(39,65,155,317,310),'24b':(39,320,120,520,308),'24c':(40,62,42,458,322),
 '25a':(41,88,190,270,342),'25b':(41,340,130,540,345),'25c':(42,88,40,231,160),'29b':(42,62,166,438,405),
 '26a':(43,82,242,312,408),'26b':(43,368,70,626,382),
 '27a':(44,62,120,577,378),'27b':(45,62,112,468,332),
 '28a':(46,64,132,298,308),'28b':(46,318,93,470,308),'28c':(47,62,72,300,335),
 '29a':(48,62,62,551,288),
 '30a':(49,74,98,293,352),'30b':(49,325,105,455,332),'30c':(49,470,95,630,325),'30d':(50,392,47,600,362),
}

raa = REPO / "noter/kilde/forb/14-eksamen2026.md"
_, d = mn.laes(raa)
g = mn.kort(d["Kort"], "x")
ud = []
for x in g:
    ud.append({"nr": x["nr"], "titel": x["titel"], "spm": [{"nr": k["nr"], "q": k["q"], "a": k["a"].replace("eksamen2026/sankey-29.jpg", "forb/fig/sankey-29.jpg").replace("<table>", '<div class="tbl"><table>').replace("</table>", "</table></div>")} for k in x["kort"]]})
(UD / "fig").mkdir(parents=True, exist_ok=True)
S = 1754 / 640; str_ = {}
for k, (n, a, b, c, e) in F.items():
    im = Image.open(REPO / f"noter/forb/eksamen2026/s-{n:02d}.jpg").convert("RGB").crop([int(v * S) for v in (a, b, c, e)])
    im.save(UD / f"fig/{k}.jpg", quality=86); str_[k] = im.size
shutil.copy(REPO / "noter/forb/eksamen2026/sankey-29.jpg", UD / "fig/sankey-29.jpg")
(UD / "data.json").write_text(json.dumps({"emner": ud, "fig": str_}, ensure_ascii=False, separators=(",", ":")), encoding="utf-8")
print(len(ud), "emner", sum(len(x["spm"]) for x in ud), "spørgsmål", len(F), "figurer")
