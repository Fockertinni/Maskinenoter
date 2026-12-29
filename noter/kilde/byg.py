#!/usr/bin/env python3
"""Bygger emnesiderne i noter/<fag>/ ud fra markdown-filerne i noter/kilde/<fag>/.

Kør:  python3 noter/kilde/byg.py      (kræver: pip install markdown)

Hver kildefil har en kort top med id, navn, ikon og intro, og derefter tre dele:
  # Noter     almindelig markdown
  # Formler   markdown; kodeblokke (```) bliver formelbokse
  # Quiz      spørgsmål i det lille format herunder
eller i stedet for de tre dele et kortsæt (ét spørgsmål ad gangen, svar ved tryk):
  # Kort
  ## 1 · Gruppens titel
  sider: 3, 4             (valgfri: sider i noter/<fag>/<id>/s-NN.jpg med opgavens figurer)
  ### 1.1 Spørgsmålet
  svaret i almindelig markdown; > **Usikker** ... markerer et usikkert svar

Quiz-format (tom linje mellem spørgsmål):
  Q: Spørgsmålet
  A: forkert svar
  R: rigtigt svar
  A: forkert svar
  F: forklaring (vises altid efter svar)
eller som talopgave:
  Q: Spørgsmålet
  N: 1150 ; 1 ; kr.        (facit ; tolerance ; enhed)
  L: fuld udregning (vises efter to forsøg eller når man giver op)
  F: kort forklaring
"""
import json, re, sys, html
from pathlib import Path
import markdown
from wordmat import blandet, html_formler

ROD = Path(__file__).resolve().parent          # noter/kilde
UD = ROD.parent                                # noter
FAG = {
    "drift": {"navn": "Driftsøkonomi", "farve": "#6b57c9", "farve_m": "#9a88f0", "fra": "m5-drift"},
    "forb": {"navn": "Forbrændingsmotoranlæg", "farve": "#c8501d", "farve_m": "#f08a5a", "fra": "m5-forb"},
    # js: et script ved siden af siderne, der tegner modeller skrevet som <div class="m" data-m="..."></div>
    "el1": {"navn": "Elektroteknik 1", "farve": "#1d6fa5", "farve_m": "#6db8ec", "fra": "m4-el1", "js": "modeller.js"},
    # wordmat: formler opstilles som i Word/WordMat (MathML), se wordmat.py
    # guide_formler: eksamensguiderne (<id>-eksamen) viser også emnets formelsamling
    # skjul: øvebokse (Forudsig først, Vis udregning, Prøv selv, Test dig selv, Huskekort, Mere til labøvelse) vises kun for admin
    "el2": {"navn": "Elektroteknik 2", "farve": "#8a5f00", "farve_m": "#f2bd3d", "fra": "m5-el2", "js": "modeller.js",
            "wordmat": True, "skjul": True, "guide_formler": True},
    "stud": {"navn": "Studiekompetence og metode", "farve": "#46627f", "farve_m": "#9fb6cf", "fra": "m4-stud", "js": "modeller.js"},
    "term": {"navn": "Grundlæggende termodynamik", "farve": "#b3361f", "farve_m": "#f0775a", "fra": "m4-term", "js": "modeller.js"},
}

def md(tekst, wm=False):
    if wm:   # hver linje i en formelboks: formlerne som MathML, etiketter og bemærkninger som tekst
        kode = lambda m: '<pre class="formel wm">' + "\n".join(blandet(l) for l in m.group(1).rstrip().split("\n")) + "</pre>"
    else:
        kode = lambda m: '<pre class="formel">' + html.escape(m.group(1).rstrip()) + "</pre>"
    tekst = re.sub(r"```[a-z]*\n(.*?)```", kode, tekst, flags=re.S)
    h = markdown.markdown(tekst, extensions=["tables", "md_in_html", "sane_lists", "attr_list"])
    return html_formler(h) if wm else h

KUN_ADMIN = ' class="mnr-kunadmin"'
def skjul(h):
    """Øvebokse skjules for alle andre end admin (klassen mnr-kunadmin, samme som "Skjul for andre end admin"
    i redigeringen på siden). Intet slettes: admin ser dem stadig."""
    h = re.sub(r"<details>(\s*<summary>(?:Forudsig først|Vis udregning|Prøv selv|Tjek din))", r"<details" + KUN_ADMIN + r">\1", h)
    h = h.replace('<div class="genkald">', '<div class="genkald mnr-kunadmin">')
    h = re.sub(r"<blockquote>(\s*<p><strong>Mere til labøvelse)", r"<blockquote" + KUN_ADMIN + r">\1", h)
    h = h.replace("<p>Svar højt, før du åbner.</p>", "<p" + KUN_ADMIN + ">Svar højt, før du åbner.</p>")
    # Gennemregnet eksempel: overskriften og opgaveteksten frem til "Vis udregning"
    def eks(m):
        return re.sub(r"<(h3|p)>", r"<\1" + KUN_ADMIN + ">", m.group(1)) + m.group(2)
    h = re.sub(r"(<h3>Gennemregnet eksempel.*?)(<details" + KUN_ADMIN + r">)", eks, h, flags=re.S)
    return h

def inline(tekst):
    h = markdown.markdown(tekst, extensions=["sane_lists"]).strip()
    return re.sub(r"^<p>(.*)</p>$", r"\1", h, flags=re.S)

def laes(fil):
    raa = fil.read_text(encoding="utf-8")
    top, krop = raa.split("\n---\n", 1)
    meta = dict(l.split(":", 1) for l in top.strip().strip("-").strip().splitlines() if ":" in l)
    meta = {k.strip(): v.strip() for k, v in meta.items()}
    dele = re.split(r"^# (Noter|Formler|Quiz|Kort)\s*$", krop, flags=re.M)
    d = {dele[i]: dele[i + 1].strip() for i in range(1, len(dele), 2)}
    return meta, d

def quiz(tekst):
    qs = []
    if not tekst.strip(): return qs
    for blok in re.split(r"\n\s*\n", tekst.strip()):
        q = {"valg": [], "rigtig": None}
        for linje in blok.strip().splitlines():
            if len(linje) < 2 or linje[1] != ":":
                key = "fortsat"
            else:
                key, val = linje[0], linje[2:].strip()
            if key == "Q": q["q"] = inline(val)
            elif key in "AR":
                if key == "R": q["rigtig"] = len(q["valg"])
                q["valg"].append(inline(val))
            elif key == "N":
                facit, tol, enhed = [x.strip() for x in (val.split(";") + ["", ""])[:3]]
                q["tal"] = float(facit.replace(",", ".")); q["tol"] = float((tol or "0").replace(",", ".")); q["enhed"] = enhed
            elif key == "L": q["losning"] = inline(val)
            elif key == "F": q["f"] = inline(val)
            else: raise SystemExit(f"Ukendt quizlinje: {linje!r}")
        if "tal" not in q and (q["rigtig"] is None or len(q["valg"]) < 2):
            raise SystemExit(f"Spørgsmål uden rigtigt svar: {blok[:80]}")
        if "tal" in q: q.pop("valg"); q.pop("rigtig")
        qs.append(q)
    return qs

SIDE = (ROD / "skabelon.html").read_text(encoding="utf-8")
KORTSIDE = (ROD / "kort.html").read_text(encoding="utf-8")

def kort(tekst, mappe):
    grupper = []
    for blok in re.split(r"^## ", tekst, flags=re.M)[1:]:
        hoved, *kortene = re.split(r"^### ", blok, flags=re.M)
        linjer = hoved.strip().splitlines()
        nr, titel = [x.strip() for x in linjer[0].split("·", 1)]
        sider = [int(x) for l in linjer[1:] if l.startswith("sider:") for x in l[6:].split(",") if x.strip()]
        g = {"nr": nr, "titel": titel, "sider": sider, "mappe": mappe, "kort": []}
        for k in kortene:
            forste, _, svar = k.partition("\n")
            knr, sp = forste.strip().split(" ", 1)
            if not svar.strip(): raise SystemExit(f"Kort uden svar: {knr}")
            g["kort"].append({"nr": knr, "q": inline(sp), "a": md(svar.strip())})
        grupper.append(g)
    return grupper

def kortside(fag, meta, grupper):
    f = FAG[fag]
    erstat = {
        "{{TITEL}}": html.escape(meta["navn"]), "{{FAG}}": f["navn"],
        "{{FARVE}}": f["farve"], "{{FARVE_M}}": f["farve_m"],
        "{{INTRO}}": html.escape(meta.get("intro", "")),
        "{{KORT}}": json.dumps(grupper, ensure_ascii=False).replace("</", "<\\/"),
        "{{NOGLE}}": f"mn-{fag}-{meta['id']}", "{{FAGFRA}}": f["fra"],
    }
    s = KORTSIDE
    for k, v in erstat.items(): s = s.replace(k, v)
    return s

def side(fag, meta, noter, formler, qs, samlet=False):
    f = FAG[fag]
    erstat = {
        "{{TITEL}}": html.escape(meta["navn"]),
        "{{FAG}}": f["navn"],
        "{{FARVE}}": f["farve"], "{{FARVE_M}}": f["farve_m"],
        "{{INTRO}}": html.escape(meta.get("intro", "")),
        "{{NOTER}}": noter, "{{FORMLER}}": formler,
        "{{QUIZ}}": json.dumps(qs, ensure_ascii=False).replace("</", "<\\/"),
        "{{NOGLE}}": f"mn-{fag}-{meta['id']}",
        "{{FAGFRA}}": f["fra"],
        "{{SAMLET}}": "1" if samlet else "",
        "{{EKSTRA}}": f'\n<script src="{f["js"]}"></script>' if f.get("js") and not samlet else "",
    }
    s = SIDE
    if f.get("guide_formler") and meta["id"].endswith("-eksamen"):
        s = s.replace('data-del="noter">Noter<', 'data-del="noter">Guide<')
    for k, v in erstat.items(): s = s.replace(k, v)
    return s

def main():
    alle_emner = {}
    for fag in FAG:
        kilde = sorted((ROD / fag).glob("*.md"))
        (UD / fag).mkdir(exist_ok=True)
        emner, samlet = [], []
        formler = {m["id"]: x["Formler"] for m, x in map(laes, kilde) if "Formler" in x}
        for fil in kilde:
            meta, d = laes(fil)
            if "Kort" in d:
                grupper = kort(d["Kort"], meta["id"])
                (UD / fag / f"{meta['id']}.html").write_text(kortside(fag, meta, grupper), encoding="utf-8")
                # kun spørgsmålene (uden svar) til eksamenstrækket på forsiden (#m5-eksamen)
                spm = [{"nr": g["nr"], "titel": g["titel"], "spm": [{"nr": k["nr"], "q": k["q"]} for k in g["kort"]]} for g in grupper]
                (UD / fag / f"{meta['id']}-spm.json").write_text(json.dumps(spm, ensure_ascii=False, indent=1), encoding="utf-8")
                n = sum(len(g["kort"]) for g in grupper)
                emner.append({k: meta.get(k) for k in ("id", "navn", "ikon", "intro")} | {"kort": n, "quiz": 0, "formler": False})
                print(f"{fag}/{meta['id']}: {n} kort")
                continue
            wm = FAG[fag].get("wordmat", False)
            qs = quiz(d.get("Quiz", ""))
            if wm: qs = [quiz_formler(q) for q in qs]
            for q in qs: q["emne"] = meta["navn"]
            # eksamensguiden <id>-eksamen får emnets formelsamling med som fanen Formler, så den kun skrives ét sted
            if FAG[fag].get("guide_formler") and meta["id"].endswith("-eksamen") and "Formler" not in d:
                d["Formler"] = formler.get(meta["id"][:-len("-eksamen")], "")
            noter = md(d.get("Noter", ""), wm)
            if FAG[fag].get("skjul"): noter = skjul(noter)
            (UD / fag / f"{meta['id']}.html").write_text(
                side(fag, meta, noter, md(d.get("Formler", ""), wm), qs), encoding="utf-8")
            emner.append({k: meta.get(k) for k in ("id", "navn", "ikon", "intro")} | {"quiz": len(qs), "formler": bool(d.get("Formler", "").strip())}
                          | ({"eksamen": False} if meta.get("eksamen", "").lower() == "nej" else {}))
            # eksamen: nej = ikke eksamensstof, så emnets spørgsmål kommer ikke med i den samlede quiz
            if meta.get("eksamen", "").lower() != "nej": samlet += qs
            print(f"{fag}/{meta['id']}: {len(qs)} spørgsmål")
        # samlet quiz for hele faget: blandet rækkefølge (interleaving), fast blanding så den er ens hver gang
        blandet = sorted(samlet, key=lambda q: hash_(q["q"]))
        meta = {"id": "quiz", "navn": f"Quiz for hele {FAG[fag]['navn']}",
                "intro": f"{len(blandet)} spørgsmål fra alle emner i blandet rækkefølge."}
        (UD / fag / "quiz.html").write_text(side(fag, meta, "", "", blandet, samlet=True), encoding="utf-8")
        alle_emner[fag] = emner
    (ROD / "emner.json").write_text(json.dumps(alle_emner, ensure_ascii=False, indent=1), encoding="utf-8")

def quiz_formler(q):
    for k in ("q", "f", "losning"):
        if q.get(k): q[k] = html_formler(q[k])
    if q.get("valg"): q["valg"] = [html_formler(v) for v in q["valg"]]
    return q

def hash_(s):
    h = 0
    for c in s: h = (h * 131 + ord(c)) % 1000003
    return h

if __name__ == "__main__":
    main()
    # Eksamenskortene til Elektroteknik 2 henter svarene fra el2/00b-laeringsmaal.md
    import eksamenskort_el2
    eksamenskort_el2.main()
    # Maskinmester-bottens viden (bot/kontekst/<fag>.md) bygges ud fra de samme kilder
    import runpy
    runpy.run_path(str(Path(__file__).resolve().parent.parent.parent / "bot" / "byg.py"), run_name="__main__")
    # Søgning, quizbank, flashcards og formelsamling (studie/data/) bygges med det samme, så de passer til noterne
    import subprocess
    studie = ROD.parent.parent / "studie" / "byg.py"
    if studie.exists():
        r = subprocess.run([sys.executable, str(studie)], cwd=str(studie.parent.parent))
        if r.returncode:
            print("Bemærk: studie/byg.py fejlede (kræver pip install beautifulsoup4). Noterne er bygget alligevel.")
