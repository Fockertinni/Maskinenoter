#!/usr/bin/env python3
"""Eksamenskort til Elektroteknik 2 (Eksamensforberedelse på forsiden, #m5-eksamen-el2).

Kør:  python3 noter/kilde/eksamenskort_el2.py     (byg.py kører den også)

Hvert kort er en forsøgsopstilling med 6 spørgsmål, ligesom ved den praktiske prøve.
Kilden er dokumentet "Praktisk prøve i Stærkstrømslaboratoriet, Elektroteknik 2, M5":
  eksempel=True   spørgsmålene er dokumentets egne eksempler på eksamensspørgsmål
  eksempel=False  spørgsmålene er lavet ud fra dokumentets læringsmål
Svarene skrives ikke her. De hentes fra el2/00b-laeringsmaal.md ud fra overskriften, så de kun findes ét sted.
Scriptet fejler, hvis en overskrift ikke findes, eller hvis et læringsmål ikke er med på noget kort.
"""
import json, re
from pathlib import Path
from byg import md

ROD = Path(__file__).resolve().parent
KILDE = ROD / "el2" / "00b-laeringsmaal.md"
UD = ROD.parent / "el2" / "eksamenskort.json"

T, G, A = "Transformer: ", "Generator: ", "Asynkronmotor: "
# (lab, anker på siden med læringsmål, forsøgsopstilling, eksempel, [(spørgsmål, overskrift(er) med svaret)])
KORT = [
 (1, "lm-trefaset", "Symmetrisk last i stjerne og trekant", False, [
  ("Tilslut belastningen i stjernekobling.", "Tilslutte belastning i stjernekobling"),
  ("Tilslut belastningen i trekantkobling.", "Tilslutte belastning i trekantkobling"),
  ("Beregn strømme og spændinger.", "Beregne strømme og spændinger"),
  ("Vælg mellem 1-, 2- og 3-wattmetermetoden ud fra belastningen, og begrund valget.", "Vælge mellem 1-, 2- og 3-wattmetermetoden"),
  ("Mål spænding, strøm og modstand, og vurdér resultatet.", "Måle spænding, strøm og modstand og vurdere resultatet"),
  ("Læs typeskiltet, og vurdér, om komponenten kan benyttes i stjerne- eller trekantkobling.", "Læse typeskilte: stjerne eller trekant?")]),
 (1, "lm-trefaset", "Usymmetrisk last og forskudt stjernepunkt", False, [
  ("Beregn det forskudte stjernepunkt.", "Beregne det forskudte stjernepunkt"),
  ("Mål det forskudte stjernepunkt i forhold til forsyningens nulpunkt.", "Måle det forskudte stjernepunkt i forhold til forsyningens nulpunkt"),
  ("Demonstrér Kirchhoffs 1. lov ved måling med strømtang.", "Demonstrere Kirchhoffs 1. lov med strømtang"),
  ("Hvorfor er der en pil, som viser retning, på en strømtangs kæber?", "Hvorfor har strømtangen en pil på kæberne?"),
  ("Mål effekten, og forklar, hvorfor der bruges en lus over strømspolen ved indkobling.", "Måle effekt med 1, 2 og 3 wattmetre og bruge lus over strømspolen"),
  ("Hvor stor er måleusikkerheden ifølge databladet, og hvad betyder den for resultatet?", "Overveje måleusikkerhed ud fra databladet")]),
 (2, "lm-generator", "AC-generator, magnetiseringskarakteristik", False, [
  ("Optag magnetiseringskarakteristikken. Hvilken del af kurven er arbejdsområdet, og hvorfor er Φ-remanent vigtig?", "Optage magnetiseringskarakteristikken"),
  ("Hvad sker der, hvis strømretningen i magnetiseringskredsen vendes? Skitsér hysteresesløjfen.", "Hvad sker der, hvis strømmen i magnetiseringskredsen vendes?"),
  ("Vis og forklar generatorens ækvivalentdiagram.", G + "Vis og forklar ækvivalentdiagrammet"),
  ("Hvilke krav skal være opfyldt før indkobling i ø-drift?", "Krav før indkobling i ø-drift"),
  ("Mål gennemgang (virksom beskyttelsesleder), og vurdér resultatet.", "Måle gennemgang (virksom beskyttelsesleder)"),
  ("Generatoren giver ikke den spænding, du forventer. Hvordan fejlfinder du?", "Fejlfinde ved manglende spænding og uventede målinger")]),
 (2, "lm-generator", "AC-generator, belastningskarakteristik", False, [
  ("Optag belastningskarakteristikken, og forklar sammenhængen.", "Optage belastningskarakteristikken og forklare den"),
  ("Forklar sammenhængen mellem ækvivalentskema, vektordiagram, spændingsfald og ankerreaktion.", "Sammenhængen mellem ækvivalentskema, vektordiagram, spændingsfald og ankerreaktion"),
  ("Hvad er forskellen på sprednings- og ankerreaktans, og har de samme retning?", "Forskellen på sprednings- og ankerreaktans, og har de samme retning?"),
  ("Læs typeskiltene, og vurdér, om komponenterne kan klare spænding, strøm og effekt.", "Læse typeskilte: kan komponenten klare spænding, strøm og effekt?"),
  ("Gennemfør opstillingen, og kontrollér den mod tilslutningsdiagrammet.", "Gennemføre opstilling og kontrollere mod tilslutningsdiagrammet"),
  ("Hvilke tab optræder i en generator?", G + "Hvilke tab optræder i en generator?")]),
 (3, "lm-asynkron", "Asynkronmotor: direkte start, 1-wattmetermetode og tilsluttet fasekompensering", True, [
  ("Mål nødvendige data, og beregn motorens virkningsgrad.", A + "Mål de nødvendige data, og beregn virkningsgrad og cos φ"),
  ("Mål strømmen med tangamperemeter omkring hhv. én, to og tre faseledere, og forklar visningen.", A + "Mål med tang om én, to og tre faseledere, og forklar visningen"),
  ("Hvorfor giver 1-wattmeteret negativt udslag?", A + "Hvorfor giver 1-wattmeteret negativt udslag?"),
  ("Hvilken forudsætning ligger til grund for antagelsen, at I<sub>WL</sub> er konstant i motormodellen?", A + "Hvilken forudsætning ligger bag, at I_WL er konstant i motormodellen?"),
  ("Skitsér og diskutér konsekvensen af en tung start (strøm/tid).", A + "Hvad er konsekvensen af en tung start?"),
  ("Vis og forklar motorens Sankey-diagram.", "Forklare Sankey-diagrammet")]),
 (3, "lm-asynkron", "Asynkronmotor: direkte start, 2 wattmetre (W1, W2) og 1 wattmeter (W3)", True, [
  ("Beregn motorens virkningsgrad og cos φ på baggrund af måling.", A + "Mål de nødvendige data, og beregn virkningsgrad og cos φ"),
  ("Forklar, hvad der fastlægges ved måling med wattmeter W3.", A + "Hvad fastlægges med wattmeter W3?"),
  ("Bestem viklingsmodstanden på motor med åbent klemdæksel.", A + "Bestem viklingsmodstanden med åbent klemdæksel"),
  ("Diskutér fordele og ulemper ved Y/D-start.", A + "Fordele og ulemper ved Y/D-start"),
  ("Vis tilslutning af kondensatorbatteri i Y-kobling.", A + "Vis tilslutning af et kondensatorbatteri i Y-kobling"),
  ("Skitsér og forklar motorens ækvivalentdiagram.", A + "Skitsér og forklar ækvivalentdiagrammet")]),
 (3, "lm-asynkron", "Asynkronmotor: belastningsbænk, tab og fasekompensering", False, [
  ("Anvend belastningsbænken, og bestem motorens akseleffekt.", "Anvende belastningsbænk"),
  ("Hvorfor er motorens P₀ afhængig af DC-generatorens magnetiseringsstrøm uden belastning?", "Hvorfor afhænger motorens P₀ af DC-generatorens magnetiseringsstrøm uden belastning?"),
  ("Mål og beregn viklingsmodstanden ved Y- og D-kobling.", "Måle og beregne viklingsmodstanden ved Y- og D-kobling"),
  ("Beregn motorens tab efter den forenklede model.", "Motorens tab efter den forenklede model"),
  ("Beregn motorens tab efter den fulde model.", "Motorens tab efter den fulde model"),
  ("Beregn den ønskede fasekompensering, og eftervis den ved måling med kondensatorbatteri i Y- eller D-kobling.", "Beregne fasekompensering og eftervise den")]),
 (4, "lm-jord", "Overgangsmodstand til neutral jord: målingen", False, [
  ("Hvad har indflydelse på jordens specifikke modstand?", "Hvad påvirker jordens specifikke modstand?"),
  ("Måles der med DC eller AC? Forklar hvorfor.", "Måles der med DC eller AC?"),
  ("Hvordan spredes strømmen i jorden? Forklar potentialebjerg, skridt- og berøringsspænding.", "Strømmens spredning, potentialebjerg, skridt- og berøringsspænding"),
  ("Hvorfor måles der i forhold til neutral jord, og hvor mange målinger skal der til?", "Hvorfor måles der i forhold til neutral jord, og hvor mange målinger skal der til?"),
  ("Hvad er kriteriet for, at målingerne kan godkendes?", "Hvad er kriteriet for, at målingerne kan godkendes?"),
  ("Hvad skal gøres, hvis målingerne er meget forskellige?", "Hvad gør man, hvis målingerne er meget forskellige?")]),
 (4, "lm-jord", "Overgangsmodstand til neutral jord: målebroer og resultat", False, [
  ("Forklar målemetoden med Wheatstones målebro, og beregn ud fra oplyste målinger mellem elektroderne.", "Wheatstones målebro og beregning ud fra målinger mellem elektroder"),
  ("Forklar kompensationsmålebroen (M5 UV9, fig. 10.4.6).", "Kompensationsmålebroen (UV9, figur 10.4.6)"),
  ("Hvordan beregnes tolerancen på resultatet ud fra måleudstyrets usikkerhed?", "Beregne tolerancen på resultatet ud fra måleudstyrets usikkerhed"),
  ("Hvad er kriteriet for, at målingerne kan godkendes?", "Hvad er kriteriet for, at målingerne kan godkendes?"),
  ("Hvad skal gøres, hvis overgangsmodstanden er for stor?", "Hvad gør man, hvis overgangsmodstanden er for stor?"),
  ("Mål gennemgang (virksom beskyttelsesleder), og vurdér resultatet.", "Måle gennemgang (virksom beskyttelsesleder)")]),
 (5, "lm-trafo", "3-faset transformer, tomgangsforsøg", False, [
  ("Udfør tomgangsforsøget, og forklar, hvad du måler.", "Udføre tomgangsforsøg, kortslutningsforsøg og spændingsfaldsmålinger"),
  ("Hvordan afhænger tomgangstabet af spændingen?", "Hvordan afhænger tomgangstabet af spændingen?"),
  ("Beregn tværimpedansen.", "Beregne tværimpedansen"),
  ("Hvorfor ses der bort fra r₁ og x₁ ved tomgangsforsøget?", "Hvorfor ses der bort fra r₁ og x₁ ved tomgangsforsøget?"),
  ("Hvilken visning fås på wattmetrene i Aron-kobling ved tomgangs- og kortslutningsforsøg?", "Hvad viser wattmetrene i Aron-kobling ved tomgang og kortslutning?"),
  ("Hvordan beregnes transformerens virkningsgrad?", "Hvordan beregnes virkningsgraden?")]),
 (5, "lm-trafo", "3-faset transformer, kortslutningsforsøg", False, [
  ("Udfør kortslutningsforsøget, og forklar, hvad du måler.", "Udføre tomgangsforsøg, kortslutningsforsøg og spændingsfaldsmålinger"),
  ("Hvordan afhænger kobbertabet af belastningsgraden?", "Hvordan afhænger kobbertabet af belastningsgraden?"),
  ("Beregn og henfør impedanserne.", "Beregne og henføre impedanser"),
  ("Hvorfor ses der bort fra R<sub>Fe</sub> og X<sub>h</sub> ved belastning og kortslutning?", "Hvorfor ses der bort fra R_Fe og X_h ved belastning og kortslutning?"),
  ("Bestem spændingsfaldet efter definitionen og med den tilnærmede formel. Hvorfor bruger vi den tilnærmede?", ["Bestemme spændingsfald efter definitionen og den tilnærmede formel", "Beregne tilnærmet spændingsfald, og hvorfor vi bruger det"]),
  ("Hvilken metode bruges ved beregning på parallelkoblede transformere?", "Hvilken metode bruges til beregning af parallelkoblede transformere?")]),
 (6, "lm-ik", "3-faset transformer, Ik og koblingsciffer m.m. (eksempel 1)", True, [
  ("Bestem transformerens koblingsciffer.", "Bestemme og måle koblingscifferet"),
  ("Bestem/vis, hvordan parallelkobling med en anden transformer med kendt koblingsciffer er mulig.", ["Vælge korrekt sammenkobling med en transformer med andet koblingsciffer", "Vise sammenkobling af to transformere med forskellige koblingscifre"]),
  ("Hvorfor etableres der forbindelse mellem sekundær- og primærviklinger før måling (spm. 1)?", T + "Hvorfor forbindes sekundær- og primærviklingen før målingen?"),
  ("Hvad er fordelen ved en D/Y-koblet transformer?", "Hvilke fordele har D/Y-koblede transformere?"),
  ("Hvad skyldes inrush?", T + "Hvad skyldes inrush?"),
  ("Hvad er resultatet, hvis transformerjernet går i mætning?", T + "Hvad sker der, hvis jernet går i mætning?")]),
 (6, "lm-ik", "3-faset transformer, Ik og koblingsciffer m.m. (eksempel 2)", True, [
  ("Bestem transformerens koblingsciffer.", "Bestemme og måle koblingscifferet"),
  ("Bestem/vis, hvordan parallelkobling med en anden transformer med kendt koblingsciffer er mulig.", ["Vælge korrekt sammenkobling med en transformer med andet koblingsciffer", "Vise sammenkobling af to transformere med forskellige koblingscifre"]),
  ("Hvilke tab bestemmes ved tomgangsforsøg?", T + "Hvilke tab bestemmes ved tomgangsforsøget?"),
  ("Redegør for fejlen, der begås ved brug af den tilnærmede spændingsfaldsformel.", T + "Hvilken fejl begås med den tilnærmede spændingsfaldsformel?"),
  ("Hvad er forudsætningen for brug af tilnærmet-metoden (bog 3, side 64 øverst)?", T + "Hvad er forudsætningen for at bruge den tilnærmede metode?"),
  ("Hvad er ksi (ξ) for en strømtransformer?", T + "Hvad er ksi (ξ) for en strømtransformer?")]),
 (6, "lm-ik", "3-faset transformer, 1-, 2- og 3-faset kortslutning", False, [
  ("Bestem I<sub>k</sub> ved 1-, 2- og 3-faset kortslutning.", "Bestemme Ik ved 1-, 2- og 3-faset kortslutning"),
  ("Forklar kortslutningerne ud fra modellen med 3 enfasede i stjerne.", "Forklare kortslutningerne ud fra modellen med 3 enfasede i stjerne"),
  ("Forklar kortslutningerne ud fra modellen med D/Y-kobling.", "Forklare kortslutningerne ud fra D/Y-koblingen"),
  ("Vælg korrekt sammenkobling med en transformer med et andet koblingsciffer.", "Vælge korrekt sammenkobling med en transformer med andet koblingsciffer"),
  ("Vis sammenkobling af to transformere med forskellige koblingscifre.", "Vise sammenkobling af to transformere med forskellige koblingscifre"),
  ("Læs typeskiltet, og vurdér, om transformeren kan klare spænding, strøm og effekt.", "Læse typeskilte: kan komponenten klare spænding, strøm og effekt?")]),
 (7, "lm-parallel", "Generator, paralleldrift (eksempel 1)", True, [
  ("Vis/forklar indkobling af generatorsæt parallelt med elnettet.", ["Gennemføre synkronisering", "Krav før indkobling"]),
  ("Vis, hvordan P- og Q-effekt kan fordeles.", "Fordele P- og Q-effekt"),
  ("Redegør for nødvendigt udstyr, når en generator skal indkobles på net.", G + "Hvordan indkobles et generatorsæt parallelt med elnettet, og hvilket udstyr skal bruges?"),
  ("Vis ved hjælp af strøm- og spændingsdiagram, hvordan aktiv og reaktiv effekt kan fordeles.", G + "Vis med strøm- og spændingsdiagram, hvordan P og Q fordeles"),
  ("Hvad betyder AVR?", G + "Hvad betyder AVR?"),
  ("En generators laststatik S<sub>f</sub> er 6 %. I en given driftssituation er P = 0,75 · P<sub>N</sub> og f = f<sub>N</sub> = 60 Hz. Bestem frekvensen umiddelbart efter en spontan aflastning af generatoren. (Dokumentet skriver, at der aflastes til 0,75 · P<sub>N</sub>, hvilket må være en trykfejl. Regn med aflastning til 0 og til 0,25 · P<sub>N</sub>.)", G + "Beregn frekvensen efter aflastning med statik på 6 %")]),
 (7, "lm-parallel", "Generator, paralleldrift (eksempel 2)", True, [
  ("Vis/forklar indkobling af generatorsæt parallelt med elnettet.", ["Gennemføre synkronisering", "Krav før indkobling"]),
  ("Vis/forklar, hvordan magnetiseringen af generatoren indvirker på fordelingen af P og Q.", G + "Hvordan fordeles P og Q, og hvad gør magnetiseringen?"),
  ("Vis, hvordan generatorsæt frakobles elnettet.", "Aflaste og frakoble generatoren fra nettet"),
  ("Hvilke tab optræder i en generator?", G + "Hvilke tab optræder i en generator?"),
  ("Hvad menes med spændingsstatik?", "Redegøre for spændingsstatik"),
  ("Vis/forklar generatorens ækvivalentdiagram.", G + "Vis og forklar ækvivalentdiagrammet")]),
 (7, "lm-parallel", "Generator, synkronisering og statik", False, [
  ("Forklar kravene, som skal være opfyldt før indkobling.", "Krav før indkobling"),
  ("Hvorfor benyttes voltmeter, frekvensmeter, synkronoskop og fasefølgeviser?", "Hvorfor bruges voltmeter, frekvensmeter, synkronoskop og fasefølgeviser?"),
  ("Forklar formålet med AVR (automatisk spændingsregulering).", "Formålet med AVR"),
  ("Redegør for spændingsstatik.", "Redegøre for spændingsstatik"),
  ("Redegør for frekvensstatik.", "Redegøre for frekvensstatik"),
  ("Redegør for isokron drift.", "Redegøre for isokron drift")]),
 (8, "lm-fo", "Frekvensomformer: opbygning, strømoptag og THD", False, [
  ("Redegør for frekvensomformerens opbygning i 3 elementer.", "Frekvensomformerens opbygning i 3 elementer"),
  ("Forklar det ikke-lineære strømoptag og sammenhængen med lasten.", "Det ikke-lineære strømoptag og sammenhængen med lasten"),
  ("Mål og analysér THDu og THDi, og udfør beregninger.", "Måle og analysere THDu og THDi med beregning"),
  ("Vis, hvordan du betjener THD-meteret (Energy Power Analyzer).", "Betjene THD-meteret (Energy Power Analyzer)"),
  ("Karakterisér ikke-lineære belastninger.", "Karakterisere ikke-lineære belastninger"),
  ("Redegør for virkeeffekt og power faktor ved ikke-lineære belastninger.", "Virkeeffekt og power faktor ved ikke-lineære belastninger")]),
 (8, "lm-fo", "Frekvensomformer med AC-reluktansmotor: effekt og motor", False, [
  ("Mål og beregn optagen effekt for frekvensomformeren.", "Måle og beregne optagen effekt"),
  ("Beregn frekvensomformerens virkningsgrad.", "Beregne virkningsgraden"),
  ("Forklar forskellen på cos φ og PF (power factor).", "Forskellen på cos φ og PF"),
  ("Forklar reluktansmotorens princip.", "Reluktansmotorens princip"),
  ("Forklar SynRM-motorens princip og egenskaber.", "SynRM-motorens princip og egenskaber"),
  ("Forklar SynRM-motorens fordele og ulemper.", "SynRM-motorens fordele og ulemper")]),
]
# Dokumentets eksempelspørgsmål, som er dækket af et læringsmål med et længere svar
ERSTATTET = {T + "Hvordan bestemmes koblingscifferet, og hvordan parallelkobles med en anden transformer?", T + "Hvad er fordelen ved en D/Y-koblet transformer?",
             G + "Hvordan frakobles generatorsættet fra elnettet?", G + "Hvad menes med spændingsstatik?", A + "Vis og forklar Sankey-diagrammet"}


GRUPPE = {}   # læringsmål -> afsnittet, det står under


def svar():
    ud, gruppe = {}, ""
    for blok in re.split(r"^### ", KILDE.read_text(encoding="utf-8"), flags=re.M):
        nu, g = gruppe, re.findall(r"^## ([^{\n]+)", blok, flags=re.M)
        if g: gruppe = g[-1].strip()          # gælder fra den næste overskrift
        if blok.startswith("---") or not nu: continue
        navn, _, tekst = blok.partition("\n")
        tekst = re.split(r"^## ", tekst, flags=re.M)[0]
        tekst = re.sub(r"\]\(#", "](noter/el2/laeringsmaal.html#", tekst)
        if navn.strip() in ud: raise SystemExit(f"To svar med samme overskrift: {navn}")
        GRUPPE[navn.strip()] = nu
        ud[navn.strip()] = tekst.strip()
    return ud


def main():
    S, brugt, ud = svar(), set(), []
    for i, (lab, anker, titel, eksempel, spm) in enumerate(KORT, 1):
        if len(spm) != 6: raise SystemExit(f"{titel}: {len(spm)} spørgsmål, der skal være 6")
        rk = []
        for q, ref in spm:
            ref = [ref] if isinstance(ref, str) else ref
            for r in ref:
                if r not in S: raise SystemExit(f"{titel}: intet svar med overskriften {r!r}")
            brugt.update(ref)
            rk.append({"q": q, "lm": [[r, GRUPPE[r]] for r in ref], "a": "\n".join((f"<p><strong>{r}</strong></p>" if len(ref) > 1 else "") + md(S[r], True) for r in ref)})
        ud.append({"nr": str(i), "lab": lab, "anker": anker, "titel": titel, "eksempel": eksempel, "spm": rk})
    mangler = set(S) - brugt - ERSTATTET
    if mangler: raise SystemExit("Ikke med på noget kort: " + "; ".join(sorted(mangler)))
    UD.write_text(json.dumps(ud, ensure_ascii=False, indent=1), encoding="utf-8")
    print(f"{UD.name}: {len(ud)} kort, {sum(len(k['spm']) for k in ud)} spørgsmål, {len(brugt)} svar")


if __name__ == "__main__":
    main()
