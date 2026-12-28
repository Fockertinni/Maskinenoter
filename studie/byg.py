#!/usr/bin/env python3
"""Bygger datafilerne til studiefunktionerne i studie/data/ ud fra de færdige HTML-sider.

Kør fra repoets rod:  python3 studie/byg.py      (kræver: pip install beautifulsoup4)

Køres automatisk til sidst, når noter/kilde/byg.py bygger noterne. Ændrer du PA1-sider, labs
eller fag/emner i index.html uden at køre byg.py, så kør denne fil bagefter.

Laver:
  studie/data/fag.json      fagene (id, navn, semester), læst fra SEMESTRE i index.html
  studie/data/soeg.json     søgeindeks: ét afsnit pr. overskrift på alle note-, formel- og forståelsessider
  studie/data/quiz.json     alle quizspørgsmål pr. fag (til eksamenstilstand og "kun dem jeg svarede forkert på")
  studie/data/kort.json     flashcards pr. fag: formler (overskrift -> formelboks) og begreber (quizspørgsmål -> svar)
  studie/data/formler.json  formel-delene fra alle emner pr. fag, i fagets rækkefølge (til samlet formelsamling)

Mapperne noter/<fag>/ hører til faget med samme id i index.html. modeller/el2/ hører til el2.
"""
import copy, json, re, sys
from pathlib import Path
from bs4 import BeautifulSoup

ROD = Path(__file__).resolve().parent.parent
UD = ROD / "studie" / "data"
MAPPER = {"modeller/el2": "el2"}   # mapper hvis navn ikke er fagets id


def tekst(el):
    # formler (MathML fra noter/kilde/wordmat.py) søges på deres oprindelige tekst, fx "U_L = √3 · U_f"
    if el.select_one(".mn-formel[data-tekst]"):
        el = copy.copy(el)
    for f in el.select(".mn-formel[data-tekst]"):
        f.replace_with(f["data-tekst"])
    return re.sub(r"\s+", " ", el.get_text(" ", strip=True)).strip()


def laes_fag():
    """Fag og emne-rækkefølge fra SEMESTRE i index.html (kun det vi skal bruge)."""
    src = (ROD / "index.html").read_text(encoding="utf-8")
    start = src.index("const SEMESTRE")
    slut = src.index("const FRIGIVET")
    blok = src[start:slut]
    fag, orden, sem, emne, aktuel = {}, {}, None, None, None
    for linje in blok.splitlines():
        m = re.match(r"\s*\{ n: (\d+)", linje)
        if m:
            sem = int(m.group(1))
        m = re.match(r'\s{4}\{ id: "(\w+)", navn: "([^"]+)"', linje)
        if m and m.group(1) not in fag:
            fag[m.group(1)] = {"navn": m.group(2), "sem": sem, "hash": f"m{sem}-{m.group(1)}", "emner": []}
            aktuel = m.group(1)
            orden[aktuel] = []
            emne = None
        m = re.match(r'\s{8}\{ id: "(\w+)", navn: "([^"]+)"', linje)
        if m and fag:
            emne = {"id": m.group(1), "navn": m.group(2), "filer": []}
            fag[aktuel]["emner"].append(emne)
        # emnernes filer i den rækkefølge de står i, fx noter/el2/trefaset.html eller el2Lab(1, "trefaset")
        for u in re.findall(r'(?:noter|modeller)/[a-z0-9]+/[a-z0-9-]+\.html', linje):
            if fag and u not in orden[aktuel]:
                orden[aktuel].append(u)
            if emne is not None and u not in emne["filer"]:
                emne["filer"].append(u)
        for fn, a in re.findall(r'\b(el1|pa1|el2Lab|emne)\(([^)]*)\)', linje):
            args = [x.strip().strip('"') for x in a.split(",")]
            if fn == "el1":
                us = [f"noter/el1/{args[0]}.html", f"noter/el1/{args[0]}-eksamen.html"]
            elif fn == "pa1":
                us = [f"noter/pa1/{args[0]}.html"]
            elif fn == "el2Lab":
                us = [f"noter/el2/{args[1]}.html", f"noter/el2/{args[1]}-eksamen.html",
                      f"modeller/el2/lab{args[0]}-noter.html", f"modeller/el2/lab{args[0]}.html"]
            else:
                us = [f"noter/{args[0]}/{args[1]}.html"]
            for u in us:
                if fag and u not in orden[aktuel]:
                    orden[aktuel].append(u)
                if emne is not None and u not in emne["filer"]:
                    emne["filer"].append(u)
    return fag, orden


def fag_for(rel):
    mappe = rel.rsplit("/", 1)[0]
    return MAPPER.get(mappe, mappe.split("/")[-1])


def emnenavn(soup):
    t = soup.title.get_text() if soup.title else ""
    t = t.split(" · ")[0]
    return re.sub(r"^Alt du skal bruge til eksamen: ", "", t).strip()


def afsnit(sektion):
    """Del en sektion op ved h2/h3. Giver (overskrift, tekst)."""
    ud, h, buf = [], "", []
    def gem():
        x = " ".join(buf).strip()
        if x or h:
            ud.append((h, x))
    for el in sektion.find_all(recursive=False) if sektion else []:
        if el.name in ("h2", "h3"):
            gem(); h, buf = tekst(el), []
        elif el.name in ("script", "style", "nav", "button"):
            continue
        else:
            # artikler (PA1) har selv h2/h3 indeni
            indre = el.find(["h2", "h3"]) if el.name in ("article", "div", "section") else None
            if indre is not None and el.name == "article":
                gem(); h, buf = "", []
                for (hh, xx) in afsnit(el):
                    ud.append((hh, xx))
                continue
            buf.append(tekst(el))
    gem()
    return ud


def main():
    fag, orden = laes_fag()
    soeg, quiz, kort, formler = [], {}, {}, {}
    filer = sorted(list((ROD / "noter").glob("*/*.html")) + list((ROD / "modeller").glob("*/*-noter.html")))
    for p in filer:
        rel = p.relative_to(ROD).as_posix()
        if "/kilde/" in rel:
            continue
        f = fag_for(rel)
        soup = BeautifulSoup(p.read_text(encoding="utf-8"), "html.parser")
        emne = emnenavn(soup)
        if rel.startswith("modeller/"):
            n = re.search(r"lab(\d+)", rel).group(1)
            emne = f"Labøvelse {n}"
        navn = p.stem
        samlet = navn == "quiz"

        # --- søgeindeks ---
        # en eksamensguide gentager emnets formelsamling: den tælles kun med på selve emnesiden
        gentaget = navn.endswith("-eksamen") and (p.parent / (navn[:-len("-eksamen")] + ".html")).exists()
        if gentaget and soup.find(id="d-formler"):
            soup.find(id="d-formler").clear()

        dele = [("d-noter", "noter"), ("d-formler", "formler"), ("p-noter", "noter"), ("p-forstaa", "forstaa")]
        fundet = False
        for sid, vis in dele:
            s = soup.find(id=sid)
            if not s:
                continue
            fundet = True
            for h, x in afsnit(s):
                if len(x) < 15 and not h:
                    continue
                soeg.append({"u": rel, "v": vis, "f": f, "e": emne, "h": h[:120], "x": x[:900]})
        if not fundet and soup.body:   # fx kortsider (Eksamen 2026)
            for h in soup.body.find_all(["h2", "h3"]):
                x = []
                for sib in h.find_next_siblings():
                    if sib.name in ("h2", "h3"):
                        break
                    x.append(tekst(sib))
                soeg.append({"u": rel, "v": "", "f": f, "e": emne, "h": tekst(h)[:120], "x": " ".join(x)[:900]})

        # --- quiz (kun emnesider, ikke den samlede quiz, så intet kommer to gange) ---
        m = re.search(r"const QUIZ = (\[.*?\]);\n", p.read_text(encoding="utf-8"), re.S)
        if m and not samlet:
            try:
                qs = json.loads(m.group(1))
            except json.JSONDecodeError:
                qs = []
            for i, q in enumerate(qs):
                q = dict(q); q["u"] = rel; q["n"] = i; q["e"] = emne
                quiz.setdefault(f, []).append(q)
                if q.get("valg") and isinstance(q.get("rigtig"), int):
                    kort.setdefault(f, []).append({"id": f"{rel}#q{i}", "u": rel, "e": emne, "type": "begreb",
                        "a": q["q"], "b": q["valg"][q["rigtig"]] + (f'<p class="kf">{q["f"]}</p>' if q.get("f") else "")})

        # --- formler og flashcards fra formel-delen ---
        fs = soup.find(id="d-formler")
        # "Fra andre emner" er gentagelser, som allerede står under deres eget emne
        gentag = next((h for h in fs.find_all("h2") if tekst(h) == "Fra andre emner"), None) if fs else None
        if gentag:
            for el in gentag.find_next_siblings():
                el.decompose()
            gentag.decompose()
        if fs and tekst(fs) and navn != "formelsamling" and not samlet:
            formler.setdefault(f, []).append({"u": rel, "e": emne, "html": fs.decode_contents().strip()})
            h = ""
            for el in fs.find_all(recursive=False):
                if el.name in ("h2", "h3"):
                    h = tekst(el)
                elif el.name == "table" and tekst(el.find("th")) == "Formel":
                    kort.setdefault(f, []).append({"id": f"{rel}#f{h}", "u": rel, "e": emne, "type": "formel",
                        "a": h or emne, "b": str(el)})
                elif el.name == "pre":
                    kort.setdefault(f, []).append({"id": f"{rel}#f{h}", "u": rel, "e": emne, "type": "formel",
                        "a": h or emne, "b": f'<pre class="formel">{el.decode_contents()}</pre>'})

    # fagets rækkefølge som i index.html
    def sorter(liste):
        for f, xs in liste.items():
            o = orden.get(f, [])
            xs.sort(key=lambda x: (o.index(x["u"]) if x["u"] in o else 999))
    sorter(formler)

    UD.mkdir(parents=True, exist_ok=True)
    def skriv(navn, data):
        (UD / navn).write_text(json.dumps(data, ensure_ascii=False, separators=(",", ":")), encoding="utf-8")
    skriv("fag.json", fag)
    skriv("soeg.json", soeg)
    skriv("quiz.json", quiz)
    skriv("kort.json", kort)
    skriv("formler.json", formler)
    print(f"{len(soeg)} afsnit til søgning, {sum(map(len, quiz.values()))} quizspørgsmål, "
          f"{sum(map(len, kort.values()))} flashcards, {sum(map(len, formler.values()))} formel-dele")


if __name__ == "__main__":
    main()
