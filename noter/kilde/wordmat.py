"""Omsætter formler skrevet som almindelig tekst (fx "P = √3 · U_L · I_L · cos φ") til MathML,
så de står opstillet som i Word/WordMat: brøker over hinanden, rødder med streg, sænket skrift.

Resultatet er <span class="mn-formel" data-latex="..."><math>...</math></span>, samme format som
"∑ Formel" i redigeringen på siden, så formlerne også kan rettes der.

Skrivemåde i kilden:
  U_L        sænket skrift (U_{L}),  P_Cu2, U_N'N, R_12
  W1, L1     stort bogstav + tal bliver også sænket (W₁)
  a / b      brøk; tæller og nævner er hele produktet på hver side (3 · E · U / X_s)
  √3, √(..)  kvadratrod
  x², x^2    hævet skrift
  ·          gangetegn
"""
import re, html

GRAESK = "αβγδεζηθικλμνξοπρστυφχψωΓΔΘΛΞΠΣΦΨΩ"
FUNK = {"sin", "cos", "tan", "arctan", "arcsin", "arccos", "ln", "log", "lg", "max", "min", "exp", "Re", "Im"}
REL = {"=": "=", "≈": "\\approx", "<": "<", ">": ">", "≤": "\\le", "≥": "\\ge", "→": "\\to", "⇒": "\\Rightarrow", "≠": "\\ne", "∝": "\\propto"}
LTX_GR = {"α": "alpha", "β": "beta", "γ": "gamma", "δ": "delta", "ε": "varepsilon", "ζ": "zeta", "η": "eta", "θ": "theta",
          "ι": "iota", "κ": "kappa", "λ": "lambda", "μ": "mu", "ν": "nu", "ξ": "xi", "π": "pi", "ρ": "rho", "σ": "sigma",
          "τ": "tau", "υ": "upsilon", "φ": "varphi", "χ": "chi", "ψ": "psi", "ω": "omega", "Γ": "Gamma", "Δ": "Delta",
          "Θ": "Theta", "Λ": "Lambda", "Ξ": "Xi", "Π": "Pi", "Σ": "Sigma", "Φ": "Phi", "Ψ": "Psi", "Ω": "Omega"}
ENHED = {"V", "A", "W", "Ω", "var", "VA", "kVA", "MVA", "kvar", "kV", "kW", "MW", "kWh", "Hz", "kHz", "H", "mH", "µF", "μF", "F",
         "s", "ms", "µs", "min", "mA", "kA", "Nm", "lx", "lm", "cd", "m", "mm", "km", "rpm", "K", "kΩ", "MΩ", "mΩ", "Wb", "T", "J", "kJ", "dB", "%"}
HAEV = {"²": "2", "³": "3", "¹": "1", "⁻": "-"}
BOGST = "A-Za-zµ" + GRAESK

TOK = re.compile(r"""
   (?P<tal>\d+(?:[.,]\d+)*)
 | (?P<sum>Σ(?![_A-Za-z]))
 | (?P<id>[a-z]?[A-Z]\d+(?![\d,.]\d)'?|[%s][A-Za-z]*(?:_(?:\{[^}]*\}|\d+(?:[A-Za-z]+(?![_\w]))?(?:,[a-zæøå]+)?|[A-Za-zæøåÆØÅ%s'*]+\d*(?:,[a-zæøå]+)?))?'?)
 | (?P<rod>√)
 | (?P<haev>[²³¹⁻]+|\^(?:\{[^}]*\}|\(?-?[\w.,]+\)?))
 | (?P<rel>[=≈<>≤≥→⇒≠∝])
 | (?P<plus>[+\-−±∓])
 | (?P<gange>[·×*])
 | (?P<div>/)
 | (?P<ven>[(\[{])
 | (?P<hoe>[)\]}])
 | (?P<enhed>[°%%Ω∠|'])
 | (?P<prik>\.\.\.|…)
 | (?P<komma>,)
 | (?P<mel>\s+)
""" % (BOGST, GRAESK), re.X)


def tokens(s):
    ud, i = [], 0
    while i < len(s):
        m = TOK.match(s, i)
        if not m:
            raise ValueError(f"kan ikke læse {s[i:]!r} i {s!r}")
        if m.lastgroup != "mel":
            ud.append((m.lastgroup, m.group()))
        i = m.end()
    return ud


def esc(t): return html.escape(t, quote=False)


# ---------- træ ----------
# knuder: ("raw", mml, ltx) ; ("row", [knuder]) ; ("frac", a, b) ; ("sqrt", a) ; ("sup", base, exp) ; ("paren", a, ven, hoe)

def mi(navn, normal=False):
    v = ' mathvariant="normal"' if normal and len(navn) == 1 else ""
    ltx = "\\" + LTX_GR[navn] + " " if navn in LTX_GR else navn
    if len(navn) > 1 and navn not in FUNK: ltx = "\\mathrm{" + navn + "}"
    elif navn in FUNK: ltx = "\\" + navn if navn in ("sin", "cos", "tan", "ln", "log", "max", "min", "exp", "arctan", "arcsin", "arccos") else "\\operatorname{" + navn + "}"
    elif normal: ltx = "\\mathrm{" + ltx + "}"
    return ("raw", f"<mi{v}>{esc(navn)}</mi>", ltx)


def ident(t):
    """U_L, P_Cu2, W1, φ, cos"""
    m = re.match(r"^(.*?)(?:_(\{[^}]*\}|.+))?$", t)
    hoved, sub = m.group(1), m.group(2)
    prim = ""
    if sub and sub.endswith("'") and sub.count("'") == 1 and not re.search(r"'.", sub):
        sub, prim = sub[:-1], "'"
    if not sub and hoved.endswith("'"):
        hoved, prim = hoved[:-1], "'"
    stjerne = ""
    if sub and sub.endswith("*"):
        sub, stjerne = sub[:-1], "*"
    if sub is None:
        m2 = re.match(r"^([A-Z])(\d+)$", hoved)              # W1 -> W_1
        if m2: hoved, sub = m2.group(1), m2.group(2)
    if sub: sub = sub.strip("{}")
    mj = re.fullmatch(r"([a-z])([A-Z]\d+)", hoved)        # jX1 -> j·X_1
    if mj and sub is None:
        return ("row", [mi(mj.group(1)), ident(mj.group(2) + prim)])
    if hoved in FUNK or len(hoved) == 1:
        base = mi(hoved)
    elif re.fullmatch(r"[A-Z]{2,}", hoved):                # THD, PF, RMS: ét ord, opret skrift
        base = ("raw", f"<mi>{esc(hoved)}</mi>", "\\mathrm{" + hoved + "}")
    else:                                                   # flere bogstaver uden _: fx "fL" -> f·L (implicit)
        dele = [mi(c) for c in hoved]
        base = dele[0] if len(dele) == 1 else ("row", dele)
        if sub is None and not prim:
            return base
        if len(dele) > 1:
            return ("row", dele[:-1] + [ident(hoved[-1] + ("_" + sub if sub else "") + prim)])
    if sub:
        subn = ("raw", f"<mi>{esc(sub)}</mi>" if not sub.isdigit() else f"<mn>{sub}</mn>",
                ("\\mathrm{" + sub + "}" if len(sub) > 1 and not sub.isdigit() else sub))
        if len(sub) > 1 and not sub.isdigit():
            subn = ("raw", f'<mi mathvariant="normal">{esc(sub)}</mi>' if "'" not in sub else
                    "<mrow>" + "".join(f"<mo>′</mo>" if c == "'" else f"<mi>{esc(c)}</mi>" for c in sub) + "</mrow>",
                    "\\mathrm{" + sub.replace("'", "'") + "}")
        base = ("sub", base, subn)
    if prim: base = ("row", [base, ("raw", "<mo>′</mo>", "'")])
    if stjerne: base = ("sup", base, ("raw", "<mo>*</mo>", "*"))
    return base


class P:
    def __init__(self, tok): self.t, self.i = tok, 0
    def kig(self, k=0): return self.t[self.i + k] if self.i + k < len(self.t) else (None, None)
    def tag(self): x = self.t[self.i]; self.i += 1; return x

    def udtryk(self):           # relationer
        dele = [self.sum_()]
        while self.kig()[0] in ("rel", "komma"):
            k, v = self.tag()
            if k == "komma": dele.append(("raw", "<mo separator=\"true\">,</mo><mspace width=\"0.5em\"/>", ",\\;"))
            else: dele.append(("raw", f"<mo>{esc(v)}</mo>", REL[v] + " "))
            if self.kig()[0] is None: break
            dele.append(self.sum_())
        return ("row", dele)

    def sum_(self):
        dele = []
        if self.kig()[0] == "plus":
            v = self.tag()[1]; dele.append(op(v))
        dele.append(self.brok())
        while self.kig()[0] == "plus":
            v = self.tag()[1]; dele.append(op(v)); dele.append(self.brok())
        return ("row", dele)

    def brok(self):
        return self.produkt()

    def _naeste_er_faktor(self):
        k = self.kig()[0]
        return k in ("tal", "id", "rod", "ven", "sum", "enhed", "prik") and not (k == "enhed" and self.kig()[1] == "|")

    def _kaede(self):
        """Faktorer skrevet lige efter hinanden uden gangetegn (2πfC, Σ Y_i) hører sammen i en nævner"""
        dele = [self.potens()]
        while self._naeste_er_faktor():
            dele.append(self.potens())
        return dele[0] if len(dele) == 1 else ("row", dele)

    def produkt(self):
        # a · b / c · d  =  (a · b)/c · d : tælleren er alt foran skråstregen i leddet,
        # nævneren er det næste udtryk (en parentes eller faktorer uden gangetegn imellem)
        dele = [self.potens()]
        while True:
            k = self.kig()[0]
            if k == "gange":
                self.tag(); dele.append(("raw", "<mo>·</mo>", "\\cdot ")); dele.append(self.potens())
            elif k == "div":
                self.tag()
                taeller = dele[0] if len(dele) == 1 else ("row", dele)
                dele = [("frac", afparen(taeller), afparen(self._kaede()))]
            elif self._naeste_er_faktor():
                dele.append(self.potens())
            else:
                break
        return dele[0] if len(dele) == 1 else ("row", dele)

    def potens(self):
        a = self.atom()
        while self.kig()[0] == "haev":
            v = self.tag()[1]
            if v.startswith("^"):
                e = v[1:].strip("{}")
                if e.startswith("(") and e.endswith(")"): e = e[1:-1]
                en = P(tokens(e)).udtryk()
            else:
                e = "".join(HAEV[c] for c in v)
                en = ("raw", f"<mn>{e}</mn>" if e.isdigit() else f"<mrow><mo>−</mo><mn>{e[1:]}</mn></mrow>", e)
            a = ("sup", a, en)
        return a

    def atom(self):
        k, v = self.tag() if self.kig()[0] else (None, None)
        if k == "tal":
            n = ("raw", f"<mn>{esc(v)}</mn>", v.replace(",", "{,}"))
            if self.kig()[0] == "id" and self.kig()[1] in ENHED and self.kig(1)[0] not in ("haev",):
                e = self.tag()[1]
                return ("row", [n, ("raw", f'<mspace width="0.2em"/><mi mathvariant="normal">{esc(e)}</mi>' if len(e) == 1
                                    else f'<mspace width="0.2em"/><mi>{esc(e)}</mi>', "\\,\\mathrm{" + e + "}")])
            return n
        if k == "id":
            n = ident(v)
            navn = v.split("_")[0]
            if navn in FUNK:                       # cos φ, sin(…), ln 2, cos³ α
                if self.kig()[0] == "haev":
                    v2 = self.tag()[1]
                    e = "".join(HAEV.get(c, c) for c in v2.lstrip("^").strip("{}()"))
                    n = ("sup", n, ("raw", f"<mn>{esc(e)}</mn>", e))
                arg = self.potens() if self.kig()[0] in ("id", "tal", "ven", "rod") else None
                mel = ("raw", "<mo>&#x2061;</mo>", " ") if arg and arg[0] == "paren" else ("raw", '<mo>&#x2061;</mo><mspace width="0.17em"/>', "\\,")
                foran = ("raw", '<mspace width="0.17em"/>', "\\,")
                return ("row", [foran, n, mel] + ([arg] if arg else []))
            return n
        if k == "rod":
            arg = self.potens_uden_haev()
            return ("sqrt", afparen(arg))
        if k == "sum":
            return ("raw", "<mo>∑</mo>", "\\sum ")
        if k == "prik":
            return ("raw", "<mo>…</mo>", "\\ldots ")
        if k == "ven":
            if self.kig()[0] == "hoe" and False: pass
            inde = self.udtryk()
            luk = self.tag()[1] if self.kig()[0] == "hoe" else ")"
            return ("paren", inde, v, luk)
        if k == "enhed":
            if v == "'": return ("raw", "<mo>′</mo>", "'")
            return ("raw", f'<mi mathvariant="normal">{esc(v)}</mi>' if v != "|" else "<mo>|</mo>",
                    {"°": "^{\\circ}", "%": "\\%", "Ω": "\\Omega", "∠": "\\angle ", "|": "|"}[v])
        if k == "plus":                            # fortegn: -3
            return ("row", [op(v), self.potens()])
        if k == "gange":
            return ("raw", "<mo>·</mo>", "\\cdot ")
        if k == "rel":
            return ("raw", f"<mo>{esc(v)}</mo>", REL[v])
        if k is None:
            return ("row", [])
        raise ValueError(f"uventet {v!r}")

    def potens_uden_haev(self):
        # √3 eller √(…) eller √x: roden tager kun det næste atom (hævet skrift hører til uden for roden)
        return self.atom()


def op(v):
    v = {"-": "−"}.get(v, v)
    return ("raw", f"<mo>{v}</mo>", {"−": "-", "±": "\\pm ", "∓": "\\mp "}.get(v, v))


def afparen(n):
    return n[1] if n[0] == "paren" and n[2] == "(" else n


def mml(n):
    k = n[0]
    if k == "raw": return n[1]
    if k == "row": return "<mrow>" + "".join(mml(x) for x in n[1]) + "</mrow>"
    if k == "frac": return f"<mfrac>{mml(n[1])}{mml(n[2])}</mfrac>"
    if k == "sqrt": return f"<msqrt>{mml(n[1])}</msqrt>"
    if k == "sup":
        if n[1][0] == "sub": return f"<msubsup>{mml(n[1][1])}{mml(n[1][2])}{mml(n[2])}</msubsup>"
        return f"<msup>{mml(n[1])}{mml(n[2])}</msup>"
    if k == "sub": return f"<msub>{mml(n[1])}{mml(n[2])}</msub>"
    if k == "paren":
        return f'<mrow><mo fence="true">{esc(n[2])}</mo>{mml(n[1])}<mo fence="true">{esc(n[3])}</mo></mrow>'
    raise ValueError(k)


def ltx(n):
    k = n[0]
    if k == "raw": return n[2]
    if k == "row": return "".join(ltx(x) for x in n[1])
    if k == "frac": return "\\frac{" + ltx(n[1]) + "}{" + ltx(n[2]) + "}"
    if k == "sqrt": return "\\sqrt{" + ltx(n[1]) + "}"
    if k == "sup": return "{" + ltx(n[1]) + "}^{" + ltx(n[2]) + "}"
    if k == "sub": return ltx(n[1]) + "_{" + ltx(n[2]) + "}"
    if k == "paren":
        v = {"{": "\\{", "}": "\\}"}
        return "\\left" + v.get(n[2], n[2]) + ltx(n[1]) + "\\right" + v.get(n[3], n[3])
    raise ValueError(k)


def formel(s, blok=False):
    """Én formel som tekst -> <span class="mn-formel">MathML</span>"""
    s = s.strip()
    p = P(tokens(s))
    træ = p.udtryk()
    while p.i < len(p.t):                      # rester (fx en ekstra slutparentes)
        træ = ("row", [træ, p.atom()])
    tag = "div" if blok else "span"
    disp = "block" if blok else "inline"
    return (f'<{tag} class="mn-formel" data-latex="{html.escape(ltx(træ))}" data-tekst="{html.escape(s)}">'
            f'<math xmlns="http://www.w3.org/1998/Math/MathML" display="{disp}">{mml(træ)}</math></{tag}>')


# ---------- Find formler i blandet tekst ----------
ORD = re.compile(r"[A-Za-zÆØÅæøåé][A-Za-zÆØÅæøåé\-]*\.?")

def er_ord(w):
    """Et dansk ord (tekst), ikke en størrelse/funktion"""
    r = w.rstrip(".")
    if r in FUNK: return False
    if "_" in w: return False
    if len(r) <= 2 and not re.search(r"[æøå]", r) and r not in ("og", "på", "i", "ved", "er", "af", "om", "en", "et"):
        return False
    if re.match(r"^[A-Z]\d*$", r): return False
    if r in ("osv", "fx", "pr", "ca", "kun", "med", "uden", "når", "hvor", "eller", "og", "som", "for", "til", "ved", "er"):
        return True
    return len(r) >= 3 or bool(re.search(r"[æøå]", r))


FORMEL_TEGN = re.compile(r"[=≈≤≥→·√²³/^_]")

def blandet(s):
    """Tekst som 'X_L = 2πfL, Q = U² / X_L' eller 'I_N = I_1 + I_2 (komplekst)':
    formel-dele bliver til MathML, ord bliver stående som tekst. Returnerer HTML."""
    ud = []
    for del_ in re.split(r"(\s{2,}|,\s+|;\s+|\s+og\s+|\s+eller\s+|\s*\((?![^)]*[_=·√²/])(?=[^)]*[a-zæøå]{3})[^)]*\)|\s+osv\.|^[^=:]{1,40}:\s+)", s):
        if not del_: continue
        if FORMEL_TEGN.search(del_) and not any(er_ord(w) for w in re.findall(r"[A-Za-zÆØÅæøåé_'\d]+\.?", del_) if not re.search(r"[_\d]", w) and len(w) > 1 and w not in FUNK and not re.match(r"^[A-Z][a-z]?\d*$", w)):
            try:
                lead = re.match(r"^\s*", del_).group()
                ud.append(lead + formel(del_))
                continue
            except ValueError:
                pass
        ud.append(prosa(del_))
    return "".join(ud)


if __name__ == "__main__":
    import sys
    for l in sys.argv[1:]:
        print(blandet(l))


# ---------- Formler midt i almindelig tekst ----------
OPS = set("=≈≤≥→⇒≠+−-±·×/√<>∝")
FUNK_RE = "|".join(sorted(FUNK, key=len, reverse=True))

def _ma(w):
    """Er ordet (uden tegnsætning) en del af en formel?"""
    if not w: return False
    if re.fullmatch(r"\d+/\d+", w): return False             # 400/230 V er en betegnelse, ikke en brøk
    if re.fullmatch(r"\(?[A-Za-z]{2,}\d*(/[A-Za-z]{2,}\d*)+\)?", w) and not re.search(r"[a-z][A-Z]|^[A-Z][a-z]?$", w): return False   # Yzn5/Yzn11
    if re.search(r"-[a-zæøå]{3,}", w): return False            # U/f-styring, du/dt-pulser, 400 V-net
    if "/" in w and all(d.strip("()²³.,") in ENHED | {"sr", "o", "lm", "cd"} for d in w.split("/")): return False   # lm/m², cd/m²
    if w in ENHED and w not in ("var", "min", "m", "s", "T", "K", "J"): return True
    if re.fullmatch(r"\(?(UF|MF)\)?", w): return True         # belysningsfaktorer i E_m = n · Φ · UF · MF / A
    if w in OPS or w in ("·", "=", "/", "+", "−", "-", "≈", "→"): return True
    if re.search(r"[_√²³^·=≈≤≥/]", w): return True
    if re.fullmatch(r"[%s]" % GRAESK, w): return True
    if re.fullmatch(r"(%s)" % FUNK_RE, w): return True
    if re.fullmatch(r"\(?[A-Za-z%s](\d+|')?\)?" % GRAESK, w): return True      # P, Q, I, W1, φ
    if re.fullmatch(r"\(?\d+(?:[.,]\d+)*[°%]?\)?", w): return True
    if re.fullmatch(r"\(?[a-z]?[A-Z]\d*'?\)?", w) and len(w.strip("()")) > 1: return True     # jX1, R2'
    if re.fullmatch(r"[A-Za-z]\([A-Za-z0-9_,]+\)", w): return True                          # f(n)
    if re.fullmatch(r"\(?[Δδ][A-Za-z](_\w+)?\)?", w): return True                           # ΔU, ΔP_Cu
    if re.search(r"\w[+−=]\w", w) and not re.search(r"[a-zæøå]{3}", w): return True
    if re.fullmatch(r"\(?\d*[πA-Za-z%s]{1,4}\)?" % GRAESK, w) and re.search(r"[π\d]", w): return True   # 2πfL
    return False

def _staerk(w):
    if w in ("·", "/", "+", "−", "-"): return False
    return (bool(re.search(r"[_√²³^·=≈≤≥/]", w)) or bool(re.search(r"\w[+−=]\w", w))) and not re.fullmatch(r"\d+(/\d+)+", w)

def prosa(s):
    """Finder formler i en linje almindelig tekst og laver dem om til MathML. s er ren tekst (ikke HTML)."""
    dele = re.split(r"(\s+)", s)
    ord_ = dele[0::2]
    n = len(ord_)
    ma = [(bool(re.fullmatch(r"[A-Z]{2,4}(_\w+)?", w)) and k + 1 < len(ord_) and ord_[k + 1] in ("=", "≈")) or (_ma(w.strip(".,:;!?")) if not (w.endswith(")") and "(" not in w and not _ma(w[:-1].strip(".,:;"))) else False) for k, w in enumerate(ord_)]
    for k in range(n - 1):        # "(230 V)" efter en formel er en bemærkning, ikke en del af formlen
        if re.fullmatch(r"\(\d+(?:[.,]\d+)*", ord_[k]) and re.fullmatch(r"[^\s()]+\)[.,:;]?", ord_[k + 1]) and ord_[k + 1].split(")")[0] in ENHED:
            ma[k] = ma[k + 1] = False
    erop = lambda w: w in OPS
    ertal = lambda w: bool(re.fullmatch(r"\(?\d+(?:[.,]\d+)*", w))
    erenh = lambda w: w.strip(".,:;()") in ENHED
    def kobl(j):        # må ord j+1 hænge sammen med ord j i samme formel?
        a, b = ord_[j], ord_[j + 1]
        if not ma[j + 1] or re.search(r"[.,:;!?]$", a.rstrip(")")): return False
        if a.endswith(")") and a.count(")") > a.count("(") and not erop(b): return False
        if b.startswith("(") and not erop(a) and a.strip("(") not in FUNK: return False
        if a.strip("(") in FUNK or b.strip("(") in FUNK: return True
        return (erop(a) or erop(b) or _staerk(b) or (ertal(a) and erenh(b))
                or (j + 2 < n and ma[j + 2] and erop(ord_[j + 2])) or b.startswith("(") and _staerk(b))
    ud, i = [], 0
    while i < n:
        if ma[i] and not erop(ord_[i].strip(".,:;")) and (_staerk(ord_[i]) or (i + 1 < n and kobl(i))) or (ma[i] and ord_[i] == "√"):
            j = i
            while j + 1 < n and kobl(j):
                j += 1
            # et operatortegn må ikke stå sidst/først alene
            while j > i and ord_[j] in OPS: j -= 1
            while i < j and ord_[i] in OPS and ord_[i] not in ("√", "−", "-"): 
                ud.append(esc(ord_[i]) + dele[2 * i + 1]); i += 1
            stykke = " ".join(ord_[i:j + 1])
            kun_skraa = any("/" in w for w in ord_[i:j + 1]) and not any(re.search(r"[_√²³^·=≈≤≥]", w) for w in ord_[i:j + 1]) and any(w.strip(".,;:()") in ENHED for w in ord_[i:j + 1])
            if kun_skraa: pass
            elif any(_staerk(w) for w in ord_[i:j + 1]) or (j > i and any(o in ord_[i:j + 1] for o in ("=", "≈", "+", "−", "·", "<", ">", "≤", "≥"))):
                m = re.match(r"^(.*?)([.,:;!?]*)$", stykke, re.S)
                kerne, sidst = m.groups()
                forst = ""
                bal = lambda x: x.count("(") == x.count(")")
                if kerne.startswith("(") and kerne.endswith(")") and bal(kerne[1:-1]):
                    forst, kerne, sidst = "(", kerne[1:-1], ")" + sidst
                if kerne.startswith("(") and not bal(kerne):
                    forst, kerne = forst + "(", kerne[1:]
                if kerne.endswith(")") and not bal(kerne):
                    kerne, sidst = kerne[:-1], ")" + sidst
                try:
                    if re.match(r"^[=≈<>≤≥→]", kerne): raise ValueError("starter med lighedstegn")
                    ud.append(esc(forst) + formel(kerne) + esc(sidst))
                except ValueError:
                    ud.append(esc(stykke))
            if kun_skraa or not (any(_staerk(w) for w in ord_[i:j + 1]) or (j > i and any(o in ord_[i:j + 1] for o in ("=", "≈", "+", "−", "·", "<", ">", "≤", "≥")))):
                ud.append(esc(stykke))
            if 2 * j + 1 < len(dele): ud.append(dele[2 * j + 1])
            i = j + 1
        else:
            ud.append(esc(ord_[i]))
            if 2 * i + 1 < len(dele): ud.append(dele[2 * i + 1])
            i += 1
    return "".join(ud)


SPRING = re.compile(r"<(pre|code|script|style|a|math)\b.*?</\1>|<(span|div) class=\"mn-formel\".*?</math></\2>|<div class=\"m\"[^>]*></div>", re.S)

def html_formler(h):
    """Kører prosa() på al tekst i et stykke HTML (ikke i <pre>, <code>, <a>, <script>, modeller og eksisterende formler)."""
    ud, pos = [], 0
    for m in SPRING.finditer(h):
        ud.append(_tekstdele(h[pos:m.start()])); ud.append(m.group()); pos = m.end()
    ud.append(_tekstdele(h[pos:]))
    return "".join(ud)

def _tekstdele(h):
    return re.sub(r"(?<=>)[^<]+|^[^<]+", lambda m: prosa(html.unescape(m.group())), h)
