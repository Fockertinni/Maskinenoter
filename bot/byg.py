#!/usr/bin/env python3
"""Bygger Maskinmester-bottens viden: én tekstfil pr. fag i bot/kontekst/<fag>.md.

Kør:  python3 bot/byg.py      (kun Pythons standardbibliotek)
Køres også automatisk til sidst i noter/kilde/byg.py.

Botten (supabase/functions/maskinmester-botten) henter filen fra hjemmesiden,
fx https://maskinenoter.dk/bot/kontekst/el2.md, og svarer kun ud fra den.
Kilder:
  noter/kilde/<fag>/*.md   afsnittene "# Noter", "# Formler" og "# Kort" (quizzen springes over)
  noter/pa1/*.html          teksten fra PA1-siderne (de har ingen markdown-kilde)
"""
import json
import re
from html.parser import HTMLParser
from pathlib import Path

ROD = Path(__file__).resolve().parent.parent
UD = ROD / "bot" / "kontekst"

FAG = {
    "el1": "M4 Elektroteknik 1",
    "term": "M4 Grundlæggende termodynamik",
    "stud": "M4 Studiekompetence og metode",
    "el2": "M5 Elektroteknik 2",
    "pa1": "M5 Procesanalyse og automation 1",
    "forb": "M5 Forbrændingsmotoranlæg",
    "drift": "M5 Driftsøkonomi",
}
BEHOLD = {"noter", "formler", "kort"}


def fra_markdown(fil: Path) -> str:
    tekst = fil.read_text(encoding="utf-8")
    top, _, krop = tekst.partition("\n---\n")
    felter = dict(re.findall(r"^(\w+):\s*(.*)$", top, re.M))
    dele, med = [], False
    for linje in krop.splitlines():
        m = re.match(r"^# (\w+)\s*$", linje)
        if m:
            med = m.group(1).lower() in BEHOLD
            if med:
                dele.append("### " + m.group(1))
            continue
        if linje == "## Fra andre emner":   # gentagelser, som allerede står under deres eget emne
            med = False
        if med:
            dele.append(linje)
    navn = felter.get("navn", fil.stem)
    sti = f"noter/{fil.parent.name}/{felter.get('id', fil.stem)}.html"
    hoved = f"## Emne: {navn}\nSide: {sti}\n"
    if felter.get("intro"):
        hoved += felter["intro"] + "\n"
    return hoved + "\n" + "\n".join(dele).strip() + "\n"


class Tekst(HTMLParser):
    SKIP = {"script", "style", "svg", "head", "nav", "button"}
    BLOK = {"p", "div", "li", "tr", "h1", "h2", "h3", "h4", "section", "br", "table", "pre"}

    def __init__(self):
        super().__init__()
        self.ud, self.skip = [], 0

    def handle_starttag(self, tag, attrs):
        if tag in self.SKIP:
            self.skip += 1
        elif tag in self.BLOK:
            self.ud.append("\n")
        if tag in ("h2", "h3") and not self.skip:
            self.ud.append("#### ")

    def handle_endtag(self, tag):
        if tag in self.SKIP and self.skip:
            self.skip -= 1
        elif tag in self.BLOK or tag in ("td", "th"):
            self.ud.append("\n" if tag in self.BLOK else " | ")

    def handle_data(self, data):
        if not self.skip:
            self.ud.append(data)

    def tekst(self):
        t = "".join(self.ud)
        t = re.sub(r"[ \t]+", " ", t)
        t = re.sub(r"\n\s*\n+", "\n\n", t)
        return t.strip()


def fra_html(fil: Path) -> str:
    rå = fil.read_text(encoding="utf-8")
    titel = re.search(r"<title>(.*?)</title>", rå, re.S)
    p = Tekst()
    p.feed(rå)
    navn = (titel.group(1).split("·")[0].strip() if titel else fil.stem)
    return f"## Emne: {navn}\nSide: noter/{fil.parent.name}/{fil.name}\n\n{p.tekst()}\n"


def eksamenskort() -> str:
    """Forsøgsopstillingerne til censor (studie/emnetraek?fag=el2). Modelsvarene står allerede i Læringsmål med svar,
    så her er kun overskrifterne. Edge Function'en slår dem op (proeveSpoergsmaal)."""
    ud = ["## Emne: Eksamenskort", "Side: studie/emnetraek/index.html?fag=el2", ""]
    for k in json.loads((ROD / "noter/el2/eksamenskort.json").read_text(encoding="utf-8")):
        ud.append(f"## {k['nr']} · {k['titel']}\nForsøgsopstilling i lab {k['lab']}.")
        for i, s in enumerate(k["spm"], 1):
            ud.append(f"### {k['nr']}.{i} {re.sub('<[^>]+>', '', s['q'])}\nModelsvar: " + " | ".join(l[0] for l in s["lm"]))
    return "\n".join(ud) + "\n"


def byg():
    UD.mkdir(parents=True, exist_ok=True)
    for fag, titel in FAG.items():
        kilde = ROD / "noter" / "kilde" / fag
        if kilde.is_dir():
            dele = [fra_markdown(f) for f in sorted(kilde.glob("*.md"))]
        else:
            dele = [fra_html(f) for f in sorted((ROD / "noter" / fag).glob("*.html")) if f.name != "quiz.html"]
        if not dele:
            continue
        if fag == "el2":
            dele.append(eksamenskort())
        tekst = f"# {titel}\nNoter til faget, fra Maskinenoter.dk.\n\n" + "\n\n".join(dele)
        (UD / f"{fag}.md").write_text(tekst, encoding="utf-8")
        print(f"bot/kontekst/{fag}.md  {len(tekst) // 1000} kB  ({len(dele)} emner)")


if __name__ == "__main__":
    byg()
