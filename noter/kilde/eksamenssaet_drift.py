"""
10 øve-eksamenssæt til M5 Driftsøkonomi, i samme form som den skriftlige prøve
(4 opgaver, 4 timer, vægt 15 / 35 / 15 / 35 %, løses i Excel).

Tallene er lavet her, og facit regnes af scriptet, så opgave og facit altid passer sammen.
Kør:  python3 noter/kilde/eksamenssaet_drift.py   ->  noter/drift/eksamenssaet.json
Forsiden (#m5-eksamen-drift) trækker et tilfældigt sæt.
"""
import json, math, random, re
from pathlib import Path

UD = Path(__file__).resolve().parent.parent / "drift" / "eksamenssaet.json"


# ---------- formatering ----------
def tal(x, d=0):
    s = f"{abs(x):,.{d}f}".replace(",", "X").replace(".", ",").replace("X", ".")
    return ("−" if x < 0 else "") + s

def kr(x, d=0): return f"{tal(x, d)} kr."
def pct(x, d=1): return f"{tal(x * 100, d)} %"

def tabel(hoved, rækker):
    h = "".join(f"<th>{c}</th>" for c in hoved)
    r = "".join("<tr>" + "".join(f"<td>{c}</td>" for c in rk) + "</tr>" for rk in rækker)
    return f"<table><thead><tr>{h}</tr></thead><tbody>{r}</tbody></table>"

def liste(punkter, tag="ol"):
    return f"<{tag}>" + "".join(f"<li>{p}</li>" for p in punkter) + f"</{tag}>"


# ---------- finansmatematik ----------
def annuitet(r, n): return r / (1 - (1 + r) ** -n)
def opsparing(r, n): return r / ((1 + r) ** n - 1)
def nv(r, rk): return sum(b / (1 + r) ** t for t, b in enumerate(rk))

def ia(rk):
    lo, hi = -0.99, 5.0
    for _ in range(200):
        m = (lo + hi) / 2
        if nv(m, rk) > 0: lo = m
        else: hi = m
    return (lo + hi) / 2


# ---------- opgavetyper ----------
def prisopt(R, firma, produkt, eksport=False):
    VE = R.choice([120, 150, 180, 200, 240, 260])
    b = R.choice([0.02, 0.025, 0.04, 0.05])
    a = VE + R.choice([400, 500, 600, 700, 800])
    KO = R.choice([800, 1200, 1500, 2000]) * 1000
    xs = (a - VE) / (2 * b)
    K = round(xs * R.choice([0.8, 1.3, 1.5]) / 100) * 100   # nogle gange er kapaciteten knap
    x = min(xs, K)
    p = a - b * x
    DB = (p - VE) * x
    tekst = (f"<p>{firma} er eneproducent af {produkt} og har et monopol på hjemmemarkedet. "
             f"Afsætningsfunktionen er p = {tal(a)} − {tal(b, 3)}·x, hvor p er prisen i kr. og x er antal stk. pr. år. "
             f"De variable enhedsomkostninger er {kr(VE)} pr. stk. og er proportionale. "
             f"De faste omkostninger er {kr(KO)} pr. år, og kapaciteten er {tal(K)} stk. pr. år.</p>")
    spm = ["Beregn den optimale afsætning og pris, og vis det grafisk med afsætningsfunktion, DOMS og DOMK.",
           "Beregn dækningsbidrag og resultat ved optimum.",
           "Forklar forskellen på fuldkommen og ufuldkommen konkurrence, og hvilken form " + firma + " står i."]
    knap = xs > K
    facit = [f"DOMS = {tal(a)} − {tal(2 * b, 3)}·x = DOMK = {tal(VE)} giver x = {tal(xs)} stk.",
             (f"Kapaciteten er {tal(K)} stk., så den er knap: x = {tal(K)} stk. og p = {kr(p, 2)}." if knap
              else f"Det er under kapaciteten. p* = ({tal(a)} + {tal(VE)}) / 2 = {kr(p, 2)}."),
             f"DB = ({tal(p, 2)} − {tal(VE)}) · {tal(x)} = {kr(DB)}. Resultat = DB − KO = {kr(DB - KO)}."]
    if eksport:
        pe = round((VE + (a - VE) * R.choice([0.35, 0.45])) / 10) * 10
        t = R.choice([20, 30, 40])
        netto = pe - t
        xh = (a - netto) / (2 * b)
        xh = min(xh, K)
        xe = K - xh
        ph = a - b * xh
        DB2 = (ph - VE) * xh + (netto - VE) * xe
        tekst += (f"<p>{firma} får tilbud om at eksportere ubegrænset til {kr(pe)} pr. stk. "
                  f"Transporten koster {kr(t)} pr. stk. Eksportmarkedet er adskilt fra hjemmemarkedet.</p>")
        spm.insert(2, "Beregn den optimale fordeling mellem hjemmemarked og eksport, prisen hjemme og det samlede dækningsbidrag. Er eksport en fordel?")
        facit.append(f"Eksport giver netto {kr(netto)} > VE, så hele kapaciteten bruges. "
                     f"Hjemme sælges til DOMS = {tal(netto)}: x_h = ({tal(a)} − {tal(netto)}) / {tal(2 * b, 3)} = {tal(xh)} stk. til p = {kr(ph, 2)}. "
                     f"Eksport = {tal(xe)} stk. Samlet DB = {kr(DB2)} mod {kr(DB)} uden eksport, altså {kr(DB2 - DB)} bedre.")
    facit.append("Monopol = ufuldkommen konkurrence: virksomheden fastsætter selv prisen og møder en faldende afsætningskurve. "
                 "Ved fuldkommen konkurrence er prisen givet af markedet (pristager), og DOMS = pris.")
    return "Prisoptimering", tekst, spm, facit


def elasticitet(R, firma, produkt):
    P1 = R.choice([400, 500, 800, 1200])
    dp = R.choice([-0.10, -0.08, 0.05, 0.10])
    P2 = P1 * (1 + dp)
    X1 = R.choice([8000, 10000, 12000, 20000])
    e = R.choice([-0.6, -1.5, -2.0, -0.8])
    X2 = round(X1 * (1 + e * dp))
    ep = ((X2 - X1) / X1) / ((P2 - P1) / P1)
    O1, O2 = P1 * X1, P2 * X2
    tekst = (f"<p>{firma} har ændret prisen på {produkt} fra {kr(P1)} til {kr(P2)}. "
             f"Afsætningen ændrede sig samtidig fra {tal(X1)} til {tal(X2)} stk. pr. år. Andre forhold er uændrede.</p>")
    spm = ["Beregn priselasticiteten, og forklar om efterspørgslen er elastisk eller uelastisk.",
           "Beregn omsætningen før og efter, og forklar sammenhængen med elasticiteten.",
           "Hvorfor laver man en følsomhedsberegning, når man bygger på en anslået elasticitet?"]
    facit = [f"e_p = (ΔX/X) / (ΔP/P) = ({tal(X2 - X1)}/{tal(X1)}) / ({tal(P2 - P1, 2)}/{tal(P1)}) = {tal(ep, 2)}.",
             ("|e| > 1: elastisk. Afsætningen reagerer mere end prisen." if abs(ep) > 1 else "|e| < 1: uelastisk. Afsætningen reagerer mindre end prisen."),
             f"Omsætning før {kr(O1)}, efter {kr(O2)} (ændring {kr(O2 - O1)}). "
             + ("Elastisk: pris og omsætning bevæger sig modsat." if abs(ep) > 1 else "Uelastisk: pris og omsætning bevæger sig samme vej."),
             "Følsomhedsberegning viser, hvor meget resultatet ændrer sig, hvis forudsætningen (her elasticiteten) er forkert, og om beslutningen holder."]
    return "Elasticitet", tekst, spm, facit


def indhylning(R, firma, emne):
    alt = []
    KO = R.choice([200, 300, 400]) * 1000
    VE = R.choice([300, 350, 400])
    for i in range(3):
        alt.append((chr(65 + i), KO, VE))
        KO += R.choice([250, 300, 400]) * 1000
        VE -= R.choice([60, 80, 100])
    # nedre indhyllingskurve
    def bedst(x): return min(alt, key=lambda a: a[1] + a[2] * x)
    skift, cur, x = [], bedst(0), 0
    navne = [cur[0]]
    while True:
        kand = [((b[1] - cur[1]) / (cur[2] - b[2]), b) for b in alt if b[2] < cur[2]]
        kand = [k for k in kand if k[0] > x]
        if not kand: break
        x, nxt = min(kand)
        skift.append((x, cur[0], nxt[0])); cur = nxt; navne.append(cur[0])
    tekst = (f"<p>{firma} skal vælge {emne}. Der er tre alternativer med disse årlige omkostninger:</p>"
             + tabel(["Alternativ", "Faste omk. pr. år", "Variable omk. pr. enhed"], [[a[0], kr(a[1]), kr(a[2])] for a in alt]))
    spm = ["Opstil totalomkostningsfunktionerne og tegn indhyllingskurven (punktdiagram med lige linjer).",
           "Beregn skæringspunkterne, og angiv hvilket alternativ der er billigst i hvert interval.",
           "Nævn to ikke-økonomiske forhold, der kan påvirke valget."]
    facit = ["TO = KO + VE·x for hvert alternativ: " + ", ".join(f"TO_{a[0]} = {tal(a[1])} + {tal(a[2])}·x" for a in alt) + "."]
    alle = [f"{p}/{q}: x = {tal((ap[1] - aq[1]) / (aq[2] - ap[2]))}" for i, ap in enumerate(alt) for aq in alt[i + 1:] for p, q in [(ap[0], aq[0])]]
    facit.append("Alle skæringer (x = ΔKO/ΔVE): " + "; ".join(alle) + ".")
    gr = [0] + [s[0] for s in skift]
    iv = [f"{navne[i]} fra {tal(gr[i])} til {tal(gr[i + 1])}" if i + 1 < len(gr) else f"{navne[i]} over {tal(gr[i])}" for i in range(len(navne))]
    facit.append("Indhyllingskurven: " + ", ".join(iv) + " enheder pr. år." + ("" if len(navne) == 3 else " Det udeladte alternativ er aldrig billigst."))
    facit.append("Fx driftssikkerhed, service og reservedele, miljø/CO₂, arbejdsmiljø, fleksibilitet og afhængighed af én leverandør.")
    return "Indhyllingskurver", tekst, spm, facit


def kapacitet(R, firma):
    prod = []
    for n in ["Alfa", "Beta", "Gamma"]:
        VE = R.choice([200, 300, 400, 500])
        p = VE + R.choice([150, 200, 300, 400])
        t = R.choice([0.5, 0.75, 1.0, 1.5, 2.0])
        mx = R.choice([2000, 3000, 4000, 5000])
        prod.append(dict(n=n, p=p, VE=VE, t=t, mx=mx))
    behov = sum(q["t"] * q["mx"] for q in prod)
    T = round(behov * R.choice([0.6, 0.7]) / 100) * 100
    KO = R.choice([800, 1000, 1200]) * 1000
    for q in prod: q["db"] = q["p"] - q["VE"]; q["dbt"] = q["db"] / q["t"]
    rang = sorted(prod, key=lambda q: -q["dbt"])
    rest, plan = T, []
    for q in rang:
        x = min(q["mx"], int(rest / q["t"])); rest -= x * q["t"]; plan.append((q, x))
    DB = sum(q["db"] * x for q, x in plan)
    marg = next((q for q, x in plan if x < q["mx"]), None)
    tekst = (f"<p>{firma} producerer tre produkter, der alle skal gennem samme maskine. Maskinen har {tal(T)} timer til rådighed pr. år.</p>"
             + tabel(["Produkt", "Salgspris", "VE", "Maskintimer pr. stk.", "Maks. afsætning"],
                     [[q["n"], kr(q["p"]), kr(q["VE"]), tal(q["t"], 2), tal(q["mx"]) + " stk."] for q in prod])
             + f"<p>De faste omkostninger er {kr(KO)} pr. år.</p>")
    spm = ["Vis at maskinkapaciteten er en knap faktor.",
           "Beregn DB pr. stk. og DB pr. maskintime, og opstil den optimale produktionsplan.",
           "Beregn samlet dækningsbidrag og resultat.",
           "Hvad vil " + firma + " højst betale for at leje 200 ekstra maskintimer?",
           "Forklar hvorfor man ikke bare prioriterer efter DB pr. stk."]
    facit = [f"Behov ved maks. afsætning = {tal(behov)} timer > {tal(T)} timer, så maskinen er knap.",
             "DB/time: " + ", ".join(f"{q['n']} {kr(q['dbt'], 2)}" for q in rang) + f". Rækkefølge: {', '.join(q['n'] for q in rang)}.",
             "Plan: " + ", ".join(f"{q['n']} {tal(x)} stk." for q, x in plan) + ".",
             f"Samlet DB = {kr(DB)}. Resultat = {kr(DB - KO)}."]
    if marg:
        facit.append(f"Den sidste time bruges på {marg['n']} med {kr(marg['dbt'], 2)} pr. time, så 200 ekstra timer er højst værd ca. {kr(200 * marg['dbt'])} (forudsat at der er afsætning nok).")
    facit.append("Det er DB pr. enhed af den knappe faktor, der skal maksimeres. Et produkt med højt DB pr. stk. kan bruge så mange timer, at det giver mindre i alt.")
    return "Kapacitetsstyring", tekst, spm, facit


def budget(R, firma):
    O = R.choice([18, 24, 30, 36, 42]) * 1_000_000
    DG = R.choice([0.35, 0.40, 0.45])
    VF = O * (1 - DG)
    KO = round(O * R.choice([0.22, 0.25, 0.28]) / 100_000) * 100_000
    A = R.choice([600, 800, 1000]) * 1000
    kt, st, lh = R.choice([30, 45, 60]), R.choice([30, 45]), R.choice([4, 6, 8])
    an_p = R.choice([6, 8, 10]) * 1_000_000
    lag_p = round(VF / lh * R.choice([0.9, 1.1]) / 10_000) * 10_000
    deb_p = round(O * kt / 360 * R.choice([0.9, 1.0]) / 10_000) * 10_000
    lik_p = R.choice([300, 500, 800]) * 1000
    gaeld_p = R.choice([4, 5, 6]) * 1_000_000
    kred_p = round(VF * st / 360 * 0.95 / 10_000) * 10_000
    ek_p = an_p + lag_p + deb_p + lik_p - gaeld_p - kred_p
    rente = R.choice([0.05, 0.06])
    afdrag = R.choice([400, 500]) * 1000
    inv = R.choice([1000, 1500, 2000]) * 1000
    udb = R.choice([500, 800, 1000]) * 1000
    renter = gaeld_p * rente
    RFR = O - VF - KO - A
    res = RFR - renter
    deb_u = O * kt / 360
    lag_u = VF / lh
    kob = VF + lag_u - lag_p
    kred_u = kob * st / 360
    ind = deb_p + O - deb_u
    ud_kob = kred_p + kob - kred_u
    lik_u = lik_p + ind - ud_kob - KO - renter - afdrag - inv - udb
    kk = max(0, -lik_u); lik_b = max(0, lik_u)
    an_u = an_p + inv - A
    ek_u = ek_p + res - udb
    akt = an_u + lag_u + deb_u + lik_b
    pas = ek_u + gaeld_p - afdrag + kred_u + kk
    assert abs(akt - pas) < 1, (akt, pas)
    tekst = (f"<p>{firma} skal lægge budget for næste år. Primobalancen er:</p>"
             + tabel(["Aktiver", "kr.", "Passiver", "kr."],
                     [["Anlæg", tal(an_p), "Egenkapital", tal(ek_p)], ["Varelager", tal(lag_p), "Langfristet gæld", tal(gaeld_p)],
                      ["Debitorer", tal(deb_p), "Kreditorer", tal(kred_p)], ["Likvid beholdning", tal(lik_p), "", ""],
                      ["<b>I alt</b>", f"<b>{tal(an_p + lag_p + deb_p + lik_p)}</b>", "<b>I alt</b>", f"<b>{tal(ek_p + gaeld_p + kred_p)}</b>"]])
             + "<p>Forudsætninger for året:</p>"
             + liste([f"Omsætning {kr(O)}, dækningsgrad {pct(DG, 0)}.",
                      f"Kontante faste omkostninger {kr(KO)}. Afskrivninger {kr(A)}.",
                      f"Kunderne får {kt} dages kredit. Leverandørerne giver {st} dages kredit.",
                      f"Lageromsætningshastigheden er {lh} (lager ultimo = vareforbrug / {lh}).",
                      f"Den langfristede gæld forrentes med {pct(rente, 0)} af primogælden, og der afdrages {kr(afdrag)}.",
                      f"Der investeres {kr(inv)} i nyt anlæg og udbetales {kr(udb)} i udbytte.",
                      "Underskud på likviditeten dækkes af en kassekredit. Der ses bort fra moms og skat. Regn med 360 dage."], "ul"))
    spm = ["Opstil resultatbudgettet.",
           "Opstil likviditetsbudgettet.",
           "Opstil den budgetterede ultimobalance, og kontrollér at den balancerer.",
           "Beregn overskudsgrad, aktivernes omsætningshastighed og afkastningsgrad (på ultimo-aktiver).",
           "Hvad er formålet med budgetkontrol, og hvad betyder det at virksomheden er i den aktive eller passive budgetfase?"]
    facit = [f"Resultat: DB {kr(O - VF)} − KO {kr(KO)} − afskr. {kr(A)} = RFR {kr(RFR)}. Renter {kr(renter)}. Resultat {kr(res)}.",
             f"Lager ult. {kr(lag_u)}, varekøb {kr(kob)}, debitorer ult. {kr(deb_u)}, kreditorer ult. {kr(kred_u)}.",
             f"Indbetalinger fra kunder {kr(ind)}. Udbetalinger til leverandører {kr(ud_kob)}.",
             f"Likvid ultimo = {kr(lik_u)}" + (f", altså et træk på kassekreditten på {kr(kk)}." if kk else "."),
             f"Balance ultimo: aktiver = passiver = {kr(akt)}. Egenkapital ultimo {kr(ek_u)}.",
             f"Overskudsgrad {pct(RFR / O)}, AOH {tal(O / akt, 2)}, afkastningsgrad {pct(RFR / akt)}.",
             "Budgetkontrol sammenligner realiseret med budget, finder afvigelser og årsager, så man kan handle. "
             "Passiv fase: man fremskriver ud fra kendte forudsætninger. Aktiv fase: man ændrer handlinger for at nå et bedre resultat (fx hvis likviditeten ikke slår til)."]
    return "Budget", tekst, spm, facit


def investering(R, firma, hvad):
    I0 = R.choice([1.2, 1.8, 2.4, 3.0, 4.5]) * 1_000_000
    n = R.choice([6, 8, 10, 12])
    S = round(I0 * R.choice([0.0, 0.05, 0.1]) / 10_000) * 10_000
    r = R.choice([0.06, 0.07, 0.08, 0.10])
    B = round(I0 * annuitet(r, n) * R.choice([0.9, 1.1, 1.25]) / 10_000) * 10_000
    rk = [-I0] + [B] * n
    rk[-1] += S
    KV = nv(r, rk)
    IA = ia(rk)
    KT = I0 * annuitet(r, n) - S * opsparing(r, n)
    q = R.choice([0.02, 0.03])
    tekst = (f"<p>{firma} overvejer at investere i {hvad}. Anskaffelsessummen er {kr(I0)}, levetiden {n} år og scrapværdien {kr(S)}. "
             f"Investeringen giver en årlig nettobesparelse på {kr(B)}, betalt ved årets udgang. Kalkulationsrenten er {pct(r, 0)} p.a.</p>")
    spm = ["Opstil betalingsrækken og beregn kapitalværdien. Er investeringen lønsom?",
           "Beregn den interne rente.",
           "Beregn den årlige kapitaltjeneste og den årlige merindtjening.",
           "Find den kritiske værdi for den årlige besparelse (Målsøgning).",
           f"Kalkulationsrenten er nominel. Med en forventet inflation på {pct(q, 0)}, hvad er realrenten? Hvad bør indgå, når kalkulationsrenten fastsættes?",
           "Hvilke ikke-økonomiske forhold kan påvirke beslutningen?"]
    facit = [f"KV = −{tal(I0)} + {tal(B)}·(1−1,{int(r*100):02d}^−{n})/{tal(r, 2)} + {tal(S)}·1,{int(r*100):02d}^−{n} = {kr(KV)}. "
             + ("Lønsom, fordi KV > 0." if KV > 0 else "Ikke lønsom, fordi KV < 0."),
             f"IA = {pct(IA, 2)} (" + ("over" if IA > r else "under") + f" kalkulationsrenten på {pct(r, 0)}).",
             f"Kapitaltjeneste = {kr(KT)} pr. år. Merindtjening = {tal(B)} − {tal(KT)} = {kr(B - KT)} pr. år.",
             f"Kritisk besparelse (KV = 0) = kapitaltjenesten = {kr(KT)} pr. år.",
             f"i_r = ({tal(r, 2)} − {tal(q, 2)}) / (1 + {tal(q, 2)}) = {pct((r - q) / (1 + q), 2)}. "
             "Kalkulationsrenten bør afspejle lånerenten / alternativt afkast, risikotillæg og eventuelt inflation.",
             "Fx arbejdsmiljø, miljø og CO₂ (ESG), driftssikkerhed, image, lovkrav og teknologisk forældelse."]
    return "Investering", tekst, spm, facit


def tco(R, firma, hvad, a_navn, b_navn):
    r = R.choice([0.06, 0.08])
    alt = []
    for navn, pris, kwh, vedl, n in [
        (a_navn, R.choice([400, 500, 600]) * 1000, R.choice([180, 220, 260]) * 1000, R.choice([20, 30]) * 1000, R.choice([8, 10])),
        (b_navn, R.choice([800, 900, 1000]) * 1000, R.choice([100, 120, 140]) * 1000, R.choice([35, 45]) * 1000, R.choice([12, 15]))]:
        alt.append(dict(navn=navn, pris=pris, kwh=kwh, vedl=vedl, n=n, S=round(pris * 0.1 / 1000) * 1000))
    elpris = R.choice([1.2, 1.5, 1.8])
    for a in alt:
        a["kt"] = a["pris"] * annuitet(r, a["n"]) - a["S"] * opsparing(r, a["n"])
        a["drift"] = a["kwh"] * elpris + a["vedl"]
        a["aar"] = a["kt"] + a["drift"]
    best = min(alt, key=lambda a: a["aar"])
    other = [a for a in alt if a is not best][0]
    # kritisk elpris: hvor de to er lige dyre
    kel = (best["kt"] + best["vedl"] - other["kt"] - other["vedl"]) / (other["kwh"] - best["kwh"]) if other["kwh"] != best["kwh"] else None
    tekst = (f"<p>{firma} skal købe {hvad} og vil vælge ud fra Total Cost of Ownership (TCO). Kalkulationsrenten er {pct(r, 0)} p.a., og el koster {kr(elpris, 2)} pr. kWh.</p>"
             + tabel(["", alt[0]["navn"], alt[1]["navn"]],
                     [["Anskaffelse", kr(alt[0]["pris"]), kr(alt[1]["pris"])],
                      ["Elforbrug pr. år", tal(alt[0]["kwh"]) + " kWh", tal(alt[1]["kwh"]) + " kWh"],
                      ["Vedligehold pr. år", kr(alt[0]["vedl"]), kr(alt[1]["vedl"])],
                      ["Levetid", f"{alt[0]['n']} år", f"{alt[1]['n']} år"],
                      ["Scrapværdi", kr(alt[0]["S"]), kr(alt[1]["S"])]]))
    spm = ["Forklar hvad TCO er, og hvorfor man ikke bare vælger den billigste i indkøb.",
           "Levetiderne er forskellige. Beregn derfor de årlige omkostninger (kapitaltjeneste + drift) for begge alternativer.",
           "Hvilket alternativ anbefales?",
           "Ved hvilken elpris er de to alternativer lige dyre?",
           "Nævn ikke-økonomiske forhold (fx ESG), der kan påvirke valget."]
    facit = ["TCO = alle omkostninger i hele levetiden: anskaffelse, energi, vedligehold, nedetid og bortskaffelse/scrap. Den billigste i indkøb er ofte dyrest i drift.",
             *[f"{a['navn']}: kapitaltjeneste {kr(a['kt'])} + drift {kr(a['drift'])} = {kr(a['aar'])} pr. år." for a in alt],
             f"Vælg {best['navn']}, som er {kr(other['aar'] - best['aar'])} billigere pr. år."]
    if kel and kel > 0:
        facit.append(f"Lige dyre ved elpris = {kr(kel, 2)} pr. kWh (sæt forskellen = 0 og løs for elprisen, fx med Målsøgning).")
    facit.append("Fx CO₂-udledning, støj, driftssikkerhed, leverandørens service, reservedele og fremtidige afgifter på energi.")
    return "TCO", tekst, spm, facit


def finansiering(R, firma, formaal):
    P = R.choice([1.0, 1.5, 2.0, 3.0]) * 1_000_000
    kurs = R.choice([96, 97, 98, 98.5])
    omk = R.choice([15, 20, 25, 30]) * 1000
    r = R.choice([0.04, 0.05, 0.06])
    n = R.choice([5, 8, 10])
    H = (P + omk) / (kurs / 100)
    Y = H * annuitet(r, n)
    lo, hi = 0.0, 0.5
    for _ in range(200):
        m = (lo + hi) / 2
        if P - Y * (1 - (1 + m) ** -n) / m > 0: hi = m
        else: lo = m
    eff = (lo + hi) / 2
    tekst = (f"<p>{firma} skal bruge et provenu på {kr(P)} til {formaal}. Banken tilbyder et annuitetslån med en nominel rente på {pct(r, 0)} p.a., "
             f"{n} årlige terminer og kurs {tal(kurs, 1)}. De faste låneomkostninger er {kr(omk)}, og de lægges oven i lånet.</p>")
    spm = ["Beregn lånets hovedstol.",
           "Beregn den årlige ydelse, og opstil en amortisationsplan for de første to år.",
           "Beregn den effektive rente før skat (RENTE).",
           "Forklar forskellen på egen- og fremmedfinansiering, og nævn en fordel og en ulempe ved hver."]
    r1 = H * r; a1 = Y - r1; r2 = (H - a1) * r; a2 = Y - r2
    facit = [f"Hovedstol = ({tal(P)} + {tal(omk)}) / {tal(kurs / 100, 3)} = {kr(H)}.",
             f"Ydelse = {kr(Y)} pr. år. År 1: rente {kr(r1)}, afdrag {kr(a1)}, restgæld {kr(H - a1)}. År 2: rente {kr(r2)}, afdrag {kr(a2)}, restgæld {kr(H - a1 - a2)}.",
             f"Effektiv rente = RENTE({n}; −{tal(Y)}; {tal(P)}) = {pct(eff, 2)}. Den er højere end den nominelle pga. kurstab og omkostninger.",
             "Egenfinansiering: ingen renter og afhængighed, men binder egen likviditet. Fremmedfinansiering: bevarer likviditet og kan give gearing, men koster renter og øger risikoen."]
    return "Finansiering", tekst, spm, facit


# ---------- de 10 sæt ----------
SAET = [
    # (firma til hver opgave, opgavetyper)
    ("NORDSKIB", [("prisopt", "NORDSKIB A/S", "en patenteret skrueaksel-tætning", False), ("budget", "NORDSKIB A/S"),
                  ("finansiering", "NORDSKIB A/S", "et nyt værksted"), ("investering", "NORDSKIB A/S", "et varmegenvindingsanlæg")]),
    ("HAVNEKRAFT", [("prisopt", "HAVNEKRAFT ApS", "landstrøm til krydstogtskibe", False), ("kapacitet", "HAVNEKRAFT ApS"),
                    ("elasticitet", "HAVNEKRAFT ApS", "landstrøm pr. anløb"), ("tco", "HAVNEKRAFT ApS", "en ny køleanlægskompressor", "Standard", "Frekvensstyret")]),
    ("MARIPUMP", [("prisopt", "MARIPUMP A/S", "en ballastvandspumpe", True), ("budget", "MARIPUMP A/S"),
                  ("elasticitet", "MARIPUMP A/S", "serviceaftaler"), ("investering", "MARIPUMP A/S", "en CNC-drejebænk")]),
    ("BØLGE", [("elasticitet", "BØLGE Composite A/S", "kompositpaneler til skibsdæk"), ("budget", "BØLGE Composite A/S"),
               ("finansiering", "BØLGE Composite A/S", "en ny formhal"), ("tco", "BØLGE Composite A/S", "en trykluftkompressor", "Fast hastighed", "VSD")]),
    ("KEDELSERVICE", [("elasticitet", "KEDELSERVICE ApS", "kedelinspektioner"), ("budget", "KEDELSERVICE ApS"),
                      ("finansiering", "KEDELSERVICE ApS", "en servicevogn med udstyr"), ("investering", "KEDELSERVICE ApS", "et nyt røggastestudstyr og en ny kedel")]),
    ("FJORDFÆRGEN", [("prisopt", "FJORDFÆRGEN A/S", "overfarter for lastbiler", False), ("kapacitet", "FJORDFÆRGEN A/S"),
                     ("finansiering", "FJORDFÆRGEN A/S", "en batteripakke"), ("tco", "FJORDFÆRGEN A/S", "nye fremdrivningsmotorer", "Diesel", "Hybrid")]),
    ("VINDSERVICE", [("prisopt", "VINDSERVICE Nord A/S", "et overvågningssystem til gearkasser", False), ("budget", "VINDSERVICE Nord A/S"),
                     ("elasticitet", "VINDSERVICE Nord A/S", "timeprisen for servicebesøg"), ("investering", "VINDSERVICE Nord A/S", "et nyt servicefartøj")]),
    ("SEPARATOR", [("prisopt", "SEPARATOR Teknik A/S", "en oliecentrifuge", True), ("kapacitet", "SEPARATOR Teknik A/S"),
                   ("elasticitet", "SEPARATOR Teknik A/S", "serviceeftersyn af centrifuger"), ("investering", "SEPARATOR Teknik A/S", "en robotsvejsecelle")]),
    ("FORSYNING", [("elasticitet", "Forsyning Syd A/S", "fjernvarme til erhverv"), ("budget", "Forsyning Syd A/S"),
                   ("finansiering", "Forsyning Syd A/S", "en varmepumpe"), ("tco", "Forsyning Syd A/S", "en cirkulationspumpe til fjernvarmen", "IE2-motor", "IE5-motor")]),
    ("REDERIET", [("prisopt", "REDERIET Østersø A/S", "befragtning af en specialbygget kranpram", False), ("kapacitet", "REDERIET Østersø A/S"),
                  ("finansiering", "REDERIET Østersø A/S", "en ny kranpram"), ("investering", "REDERIET Østersø A/S", "en scrubber")]),
]

# indhylning bruges ikke i sættene: indhyllingskurver er ikke eksamensstof (Martin, 8. dec 2026)
FN = dict(prisopt=prisopt, elasticitet=elasticitet, indhylning=indhylning, kapacitet=kapacitet,
          budget=budget, investering=investering, tco=tco, finansiering=finansiering)
VAEGT = [15, 35, 15, 35]


def main():
    ud = []
    for i, (navn, opg) in enumerate(SAET, 1):
        R = random.Random(1000 + i)
        opgaver = []
        for j, (typ, *arg) in enumerate(opg):
            emne, tekst, spm, facit = FN[typ](R, *arg)
            # vægt: de store opgaver (budget, kapacitet, investering, tco) får 35 %
            opgaver.append(dict(nr=j + 1, emne=emne, tekst=tekst, spm=spm, facit=facit))
        tunge = {"Budget", "Kapacitetsstyring", "Investering", "TCO"}
        v = [35 if o["emne"] in tunge else 15 for o in opgaver]
        if sum(v) != 100: v = VAEGT
        for o, w in zip(opgaver, v): o["vaegt"] = w
        ud.append(dict(nr=i, titel=f"Øvesæt {i} · {navn}", tid="4 timer",
                       intro="Skriftlig prøve. Hele besvarelsen laves i Excel med ét inputområde. Lærebog og egne noter er tilladt, AI og søgemaskiner er ikke.",
                       opgaver=opgaver))
    tekst = json.dumps(ud, ensure_ascii=False, indent=1)
    tekst = re.sub(r"(kr|stk)\.\.", r"\1.", tekst)   # "100 kr." sidst i en sætning
    UD.write_text(tekst, encoding="utf-8")
    print(f"{UD}: {len(ud)} sæt")


if __name__ == "__main__":
    main()
