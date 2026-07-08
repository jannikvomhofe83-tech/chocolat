/**
 * Zentrales Content-Inventar — verifiziert gegen chocolat-manufaktur.de (Crawl 07/2026).
 * Corona-bedingte Hinweise wurden bewusst NICHT übernommen.
 */

export const kontakt = {
  name: 'Chocolat Manufaktur & Laden',
  inhaber: 'Olaf & Inge Minet',
  strasse: 'Neustadt 442',
  ort: '84028 Landshut',
  telefon: '0871 31 985-26',
  telefonHref: 'tel:+498713198526',
  fax: '0871 31 985-27',
  email: 'kontakt@chocolat-manufaktur.de',
  maps: 'https://www.google.com/maps/search/?api=1&query=Chocolat+Manufaktur+Neustadt+442+84028+Landshut',
}

export const oeffnungszeiten = [
  { tag: 'Montag', zeit: 'geschlossen (saisonal)', hinweis: 'telefonisch erreichbar' },
  { tag: 'Dienstag – Freitag', zeit: '9.00 – 18.00 Uhr' },
  { tag: 'Samstag', zeit: '9.00 – 16.00 Uhr' },
  { tag: 'Sonntagseis', zeit: '13.00 – 17.00 Uhr', hinweis: 'wenn es warm ist!' },
]

export const usps = [
  {
    icon: 'glas',
    titel: 'Gläserne Manufaktur',
    text: 'Schauen Sie uns bei Pralinen- und Eisherstellung direkt über die Schulter.',
  },
  {
    icon: 'kakao',
    titel: 'Edelkakao',
    text: 'Ausschließlich Edelkakao aus Belgien und der Schweiz — ohne künstliche Zusätze.',
  },
  {
    icon: 'hand',
    titel: '100 % Handarbeit',
    text: 'Über 70 Sorten hauseigene Pralinen, täglich frisch von Hand gefertigt.',
  },
  {
    icon: 'blatt',
    titel: 'Bio-Kakao Mata Atlântica',
    text: 'Seit 2020 Bio-Kakao aus Brasilien — ein Beitrag zum Erhalt des Regenwaldes.',
  },
]

export const kategorien = [
  {
    slug: '/manufaktur',
    titel: 'Pralinen & Schokolade',
    text: 'Über 70 Sorten, handgeschöpfte Tafeln, Florentiner & Bruchschokolade',
    bild: 'praline-04',
  },
  {
    slug: '/eis',
    titel: 'Eis',
    text: 'Täglich wechselnde Sorten, frisch vom Wochenmarkt',
    bild: 'eis-banner-2',
  },
  {
    slug: '/desserts',
    titel: 'Desserts & Catering',
    text: 'Mousse au chocolat, Hochzeitstorten & süßes Catering',
    bild: 'dessert-2',
  },
  {
    slug: '/kurse',
    titel: 'Kurse & Events',
    text: 'Pralinen-, Eis- und Süßspeisenkurse in der Manufaktur',
    bild: 'kurs-2',
  },
  {
    slug: '/geschenke',
    titel: 'Geschenke & Firmenkunden',
    text: 'Geschenksets, Tischkarten & individuelle Beschriftungen',
    bild: 'laden-quer-3',
  },
  {
    slug: '/gutscheine',
    titel: 'Gutscheine',
    text: 'Schenken Sie Freude am Genuss — 3 Jahre gültig',
    bild: 'gutschein-banner-1',
  },
]

/** Signature-Feature: Gewürzpralinen mit eigener Aroma-Farbwelt */
export const aromen = [
  {
    id: 'chili',
    name: 'Chili',
    claim: 'Feurige Tiefe',
    text: 'Dunkle Ganache trifft auf die feine Schärfe roter Chili — ein Spiel aus Wärme und Süße, das lange nachklingt.',
    bild: 'praline-01',
    bg: '#4a1512',
    accent: '#e2574c',
  },
  {
    id: 'safran',
    name: 'Safran',
    claim: 'Goldene Eleganz',
    text: 'Das kostbarste Gewürz der Welt, eingebettet in cremige belgische Schokolade — dezent blumig, edel, unverwechselbar.',
    bild: 'praline-06',
    bg: '#3d2e0e',
    accent: '#e8b64c',
  },
  {
    id: 'balsamico',
    name: 'Balsamico',
    claim: 'Dunkle Versuchung',
    text: 'Gereifter Balsamico verleiht der Praline eine fruchtig-herbe Note — überraschend, tiefgründig, elegant.',
    bild: 'praline-03',
    bg: '#2b1430',
    accent: '#b07cc6',
  },
  {
    id: 'kardamom',
    name: 'Kardamom',
    claim: 'Warme Würze',
    text: 'Orientalische Würze trifft auf zarten Schmelz — eine aromatische Reise in jeder einzelnen Praline.',
    bild: 'praline-09',
    bg: '#1f2e1a',
    accent: '#8fb877',
  },
]

export const eissorten = [
  'Kaktusfeige',
  'Rote Beete & Ingwer',
  'Erdbeer-Basilikum',
  'Honigmelone & Rosmarin',
  'Sauerkirsche mit Chilischärfe',
  'Orange-Rosmarin',
  'Pfefferminze-Stracciatella',
  'Quark-Sesam-Karamell',
  'Waldbeere & Buttermilch',
  'Blutorange',
  'Rosenblüte',
  'Grüner Apfel',
  'Pina Colada',
  'Wassermelone',
  'Tiramisu',
  'Schmand',
]

export const eisformate = [
  'im kleinen Becher',
  'im großen 550-ml-Becher',
  'in der Waffel',
  'im XXL-Transportbehälter',
  'als Steckerleis',
  'als kleine Törtchen',
  'als große Torte',
  'als Eis-Burger',
]

export const kurse = [
  {
    id: 'suessspeisen',
    titel: 'Süßspeisen-Grundkurs',
    preis: '79 €',
    einheit: 'pro Person',
    dauer: 'ca. 2,5 Stunden',
    text: 'Grundkurs zur Herstellung von Desserts mit Schokolade: Tricks und Kniffe der klassischen Süßspeisenküche — von Mousse au chocolat über Panna cotta bis Creme Caramel.',
    bild: 'dessert-1',
  },
  {
    id: 'pralinen',
    titel: 'Pralinenkurs',
    preis: '99 €',
    einheit: 'pro Person',
    dauer: 'ca. 4 Stunden',
    text: 'Sie erlernen die Herstellung verschiedener Trüffel und Pralinen — Nougat, Marzipan und die typische Ganache. Alle Rezepte gelingen auch in der normalen Küche.',
    bild: 'kurs-2',
  },
  {
    id: 'eis',
    titel: 'Speiseeiskurs',
    preis: '89 €',
    einheit: 'pro Person',
    dauer: 'ca. 4 Stunden',
    text: 'Alles rund um die Eisherstellung an haushaltsüblichen Maschinen — inklusive veganer Eisproduktion, Eispralinen, Eisdesserts und Eis am Stiel.',
    bild: 'eis-becher-1',
  },
  {
    id: 'kindergeburtstag',
    titel: 'Kindergeburtstag',
    preis: '25 €',
    einheit: 'pro Kind',
    dauer: 'ca. 2 Stunden · Mo–Fr 15.00–16.45 Uhr',
    text: '5 bis 8 Kinder (8–14 Jahre) verbringen schokoladige Stunden in der Manufaktur: Sahne-Nougat-Trüffel, Mousse au chocolat und viel Wissenswertes. Inkl. Rezeptmappe, 150 g Trüffel und einer Schüssel Mousse.',
    bild: 'kurs-4',
  },
]

export const kursInfos = [
  'Kurstermine samstags, Beginn 9.00 Uhr (Kindergeburtstage Mo–Fr nachmittags)',
  'Maximal 10 Personen pro Kurs — persönlich und mit viel Praxis',
  'Inklusive Rezeptmappe und der süßen Leckereien, die Sie selbst herstellen',
  'Kostproben natürlich inklusive — Fotoapparat gern mitbringen!',
]

export const proof = [
  {
    titel: 'Gold: „Schönstes Süßwarengeschäft Deutschlands 2015“',
    quelle: 'SWEETS GLOBAL NETWORK · Branchenpreis „Süßer Stern“',
    text: 'Der internationale Süßwarenhandelsverband prämierte Chocolat Manufaktur & Laden mit Gold.',
    bild: 'auszeichnung-suesser-stern-1',
  },
  {
    titel: 'Eigene Kuvertüre aus dem Or Noir Atelier, Paris',
    quelle: 'Cacao Barry · Or Noir',
    text: 'Olaf und Inge Minet komponierten in Paris ihre eigene Schokoladen-Rezeptur — einzigartig im Geschmacksprofil.',
    bild: 'paris-atelier-3',
  },
  {
    titel: 'Promospot bei Niederbayern TV',
    quelle: 'Niederbayern TV',
    text: 'Eine schöne Zusammenarbeit mit unserem Heimatsender — die Manufaktur im Bewegtbild.',
    bild: 'manufaktur-banner-3',
  },
]

export const geschenke = {
  intro:
    'Inge Minet und Team packen mit Begeisterung die schönsten Schokoladen-Geschenksets — vom kleinen Mitbringsel bis zum individuellen Firmengeschenk.',
  leistungen: [
    { titel: 'Geschenksets', text: 'Liebevoll verpackte Schokoladen-Überraschungen für jeden Anlass.' },
    { titel: 'Firmengeschenke', text: 'Repräsentative Präsente für Kunden, Partner und Mitarbeiter — auf Wunsch mit Logo.' },
    { titel: 'Tischkarten & Gastgeschenke', text: 'Süße Details für Hochzeiten und Feiern — inklusive Betthüpferl.' },
    { titel: 'Individuelle Beschriftungen', text: 'Tafeln und Kuchen beschriften wir nach Ihren ausgefallenen Wünschen.' },
  ],
  gutschein: {
    titel: 'Gutscheine — Freude am Genuss',
    punkte: [
      'Für Eiskreationen, Manufaktur-Produkte und internationale Spezialitäten',
      'Auch als kleine Eisgutscheine — z. B. als Dankeschön für Ihre Kunden',
      '3 Jahre gültig · keine Barauszahlung',
      'Erhältlich telefonisch oder direkt im Laden',
    ],
  },
}

export const laden = {
  claim: 'Zentrum des süßen Verlangens',
  beratung:
    'Bei einer ausführlichen Schokoladenberatung hören Sie erstaunliche Geschichten über den Kakao, lassen sich genüssliche Anekdoten auf der Zunge zergehen — und gehen mit einem völlig neuen Schokoladengefühl aus der Tür. Und kommen wieder.',
  sortiment: ['Internationale Schokoladen', 'Schokoladenfondue', 'Trinkschokolade', 'Zutaten & Werkzeuge zur eigenen Pralinenherstellung'],
  zimtschnecken: 'Freitag ist Zimtschnecken-Tag — wir bitten um Vorbestellung!',
}

export const story = {
  glaesern: {
    titel: 'Die gläserne Manufaktur',
    text: 'In unserer professionell eingerichteten Schokoladen-Manufaktur arbeiten wir kontinuierlich an neuen Kreationen — und lassen uns dabei über die Schulter schauen. Ganz bewusst, weil wir wissen: Danach gibt es kein Zurück mehr. Die gläserne Manufaktur ist unser Symbol für feinste Handarbeit, Offenheit und Wertigkeit.',
  },
  kakao: {
    titel: 'Vom Regenwald in die Neustadt',
    text: 'Seit 2020 beziehen wir unseren Kakao in Bio-Qualität aus der Mata Atlântica in Brasilien. Nach einer aufregenden Reise zu den Ursprüngen haben wir die Weichen gestellt — und leisten mit jedem Stück Schokolade einen Beitrag zum Erhalt des brasilianischen Regenwaldes.',
  },
  milch: {
    titel: 'Frische Milch aus der Region',
    text: 'Seit Juli 2016 verarbeiten wir ausschließlich frische Milch der Familie Steckenbiller aus Salzdorf bei Landshut — wöchentlich geliefert, in bester Qualität.',
  },
}

export const saeulen = [
  {
    titel: 'Handarbeit',
    text: 'Jede Praline entsteht in Handarbeit hinter Glas — über 70 Sorten, täglich frisch, ohne Kompromisse.',
    icon: 'hand',
  },
  {
    titel: 'Beste Rohstoffe',
    text: 'Edelkakao aus Belgien und der Schweiz, Früchte vom Wochenmarkt, Milch vom Hof Steckenbiller — keine künstlichen Aromen, keine Konservierungsstoffe.',
    icon: 'kakao',
  },
  {
    titel: 'Nachhaltigkeit',
    text: 'Bio-Kakao aus der Mata Atlântica, regionale Partner und Engagement für Landshut — Genuss mit Verantwortung.',
    icon: 'blatt',
  },
]

export const zahlen = [
  { wert: 70, suffix: '+', label: 'Pralinensorten aus eigener Herstellung' },
  { wert: 100, suffix: ' %', label: 'Handarbeit hinter Glas' },
  { wert: 2020, suffix: '', label: 'Bio-Kakao aus der Mata Atlântica', noGroup: true },
  { wert: 10, suffix: '', label: 'Teilnehmer maximal pro Kurs' },
]
