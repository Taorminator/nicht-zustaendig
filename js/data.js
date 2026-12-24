/* NICHT ZUSTÄNDIG! – Daten und sämtliche Texte */
window.DATA = (() => {

const M = { er: 'er', Er: 'Er', ihn: 'ihn', ihm: 'ihm', sein: 'sein' };
const F = { er: 'sie', Er: 'Sie', ihn: 'sie', ihm: 'ihr', sein: 'ihr' };

const heroes = {
  duper: { name: 'Duperman', start: 1, solo: 1, p: M, pay: 520, status: 64, gear: 38, wear: 1.2,
    gearName: 'Cape & Strumpfhose', sub: 'Der Mann aus Baustahl. Dienstältester Held, Pers.-Nr. 0000001.',
    ok: ['rettet einen Linienbus. Die Fahrgäste mussten vorher ihre Fahrscheine vorzeigen.', 'hält einen Staudamm zu, bis der Bauantrag für die Reparatur durch ist.'],
    bad: ['fliegt durch die Wand statt durch die Tür. Wieder.', 'verwechselt den Schurken mit dem Schornsteinfeger. Entschuldigung per Formbrief.'] },
  mett: { name: 'MettMan', start: 1, solo: 1, p: M, pay: 480, status: 56, gear: 55, wear: 1,
    gearName: 'Kutte & MettMobil', sub: 'Der Dunkle Ritter der Frischetheke. Hymne: „Nananananananana MettMan!“',
    ok: ['verhört einen Verdächtigen. Der gesteht alles, inklusive Zwiebelgeruch.', 'stellt zwei Einbrecher. Die Hymne wurde dabei gesummt (ist notiert).'],
    bad: ['lauert vier Stunden im Dunkeln. Am falschen Gebäude.', 'kommt nicht vom Hof: Kühlkette im MettMobil unterbrochen.'] },
  giga: { name: 'Gigaman', start: 1, solo: 1, p: M, pay: 400, status: 40, gear: 60, wear: .9,
    gearName: 'Akkus & Firmware', sub: 'Kampfroboter mit Armkanone. Als „Gerät“ inventarisiert, fühlt sich aber als Kollege.',
    ok: ['besiegt eine Roboter-Armee. Danach Firmware-Update (47 Minuten, bitte nicht ausschalten).', 'löst den Fall per Tabellenkalkulation. Mit Diagramm.'],
    bad: ['hat noch 3 % Akku und rettet nur im Stromsparmodus.', 'installiert mitten im Einsatz Updates. Stand: 1 von 312.'] },
  pow: { name: 'Die Pow Arrangers', start: 1, pay: 560, status: 46, gear: 45, wear: 1.3,
    gearName: '5 Helme (DIN EN 1078)', sub: 'Fünf Leute, fünf Farben, eine Abstimmungsrunde. Rot, Blau, Gelb, Rosa und Beige.',
    ok: ['besiegen ein Monster. Nach nur 40 Minuten Abstimmungsrunde.', 'bilden den Mega-Arranger. Beige durfte der linke Fuß sein.'],
    bad: ['können sich nicht auf eine Formation einigen. Protokoll folgt.', 'streiten um den Dienstwagen. Das Monster gewinnt kampflos.'] },
  schwanz: { name: 'Die Schwanzformers', start: 1, pay: 440, status: 36, gear: 30, wear: 1.1,
    gearName: 'HU, AU & Endrohre', sub: 'Fahrzeuge, die sich verwandeln. Der Name bezieht sich laut Satzung ausschließlich auf die Anhängerkupplung.',
    ok: ['verwandeln sich rechtzeitig. Diesmal sogar in etwas Nützliches.', 'transportieren den Schurken ab. Ladungssicherung vorbildlich.'],
    bad: ['bleiben in der Umweltzone hängen. Keine grüne Plakette.', 'verwandeln sich im Parkverbot und werden abgeschleppt.'] },
  thor: { name: 'Thorsten', solo: 1, p: M, pay: 430, status: 44, gear: 80, wear: 1,
    gearName: 'Hammer & Baumarkt-Kappe', sub: 'Halbgott aus Bad Oeynhausen. Hammer vom Baumarkt (19,99 €), Kassenbon vorhanden.',
    cv: 'Stärke: Hämmern. Schwäche: bringt zu jedem Einsatz eine Wasserwaage mit. Gehalt: mittel.',
    hired: 'Thorsten tritt den Dienst an. Er hat seinen Schreibtisch als Erstes ausgerichtet. Mit Wasserwaage. Der Flur ist ihm „zu schief“.',
    ok: ['hämmert den Schurken in Grund und Boden. Mit Wasserwaage nachgemessen.', 'repariert nebenbei die Brücke, die er beschädigt hat.'],
    bad: ['muss abbrechen: Der Hammer war nur geliehen, der Baumarkt will ihn zurück.', 'diskutiert 50 Minuten mit dem Schurken über Dübel.'] },
  wander: { name: 'Wander Woman', solo: 1, p: F, pay: 380, status: 50, gear: 85, wear: .6,
    gearName: 'Stöcke & Funktionsjacke', sub: 'Besiegt das Böse durch stramme 28-Kilometer-Touren.',
    cv: 'Stärke: Ausdauer, verschleißt kaum Material. Schwäche: sagt um 6 Uhr früh „Der frühe Vogel!“. Gehalt: niedrig, will aber Tagegeld.',
    hired: 'Wander Woman tritt den Dienst an. Sie kam zu Fuß (41 km) und fragt, wo hier der Trockenraum ist. Der Dienstwagen bleibt stehen, das spart Sprit.',
    ok: ['läuft den Schurken müde. Geplant waren 31 km, er gibt bei Kilometer 9 auf.', 'findet das Versteck. Es lag am Wanderweg, gelbe Markierung.'],
    bad: ['kehrt um: Der Weg war gesperrt, und sie hält sich an so etwas.', 'macht pünktlich Brotzeit. Der Schurke leider nicht.'] },
  spinner: { name: 'Spinnerman', solo: 1, p: M, pay: 340, status: 60, gear: 70, wear: 1,
    gearName: 'Netzdüsen & Aluhut', sub: 'Wurde von einer Spinne gebissen und glaubt seitdem, das sei geplant gewesen.',
    cv: 'Stärke: riesige Reichweite auf Telegram. Schwäche: siehe Stärke. Gehalt: sehr niedrig, will aber in Gold bezahlt werden.',
    hired: 'Spinnerman tritt den Dienst an. Den Dienstausweis lehnt er ab („Chip!“). Er ist sofort beliebt. Bei wem, wollen Sie nicht wissen.',
    ok: ['fängt drei Bankräuber. Erklärt ihnen danach drei Stunden lang das Finanzsystem.', 'spinnt ein Netz über die Kreuzung. Der Verkehr steht, der Schurke auch.'],
    bad: ['weigert sich, ein Gebäude mit Mobilfunkmast zu betreten.', 'postet den Einsatzplan vorab im Kanal. Der Schurke hat ihn abonniert.'] },
};

const rivals = [
  { id: 'buegel', name: 'Bügeleisen-Man', status: 70 },
  { id: 'ulk', name: 'Der Unglaubliche Ulk', status: 57 },
  { id: 'aqua', name: 'Aquavit-Man', status: 45 },
];
const cands = ['thor', 'wander', 'spinner'];

const fundus0 = [
  { n: 'Schurken-Laserkanone, beschlagnahmt („an Bastler“)', v: 900 },
  { n: 'Dienst-Faxgerät, piept nur noch', v: 140 },
  { n: 'Ausrangiertes Endrohr eines Schwanzformers', v: 320 },
];

const shops = [
  { id: 'edel', n: 'Hochwürden & Söhne, Hofausstatter seit 1871', d: 'Handarbeit, flammhemmend, 14 Zertifikate. Lieferung im Samtkarton.', cost: 1900, q: [95, 100],
    r: 'Geliefert im Samtkarton, mit Echtheitszertifikat, Pflegeanleitung und einem handgeschriebenen Brief vom Schneider. Sie haben den Brief nicht gelesen. Er war im Preis enthalten, spürbar.' },
  { id: 'diem', n: 'CAPE DIEM – Outlet am Autobahnkreuz', d: 'B-Ware mit kleinen Fehlern. Meistens hinten.', cost: 850, q: [62, 78],
    r: 'Passt fast. Auf dem Etikett steht „2. Wahl“. Jemand hat mit Kugelschreiber „1.“ daraus gemacht.' },
  { id: 'wish', n: 'Wünsch-Dir-Wash.biz', d: 'Sieht auf dem Foto genauso aus. Lieferzeit: ja.', cost: 240, q: [25, 58], oops: .3,
    r: 'Die Ware riecht nach Lösungsmittel und knistert beim Anfassen. Aber sie ist da. Das ist mehr, als die Bewertungen versprachen.',
    bad: 'Geliefert wurde eine Tischdecke (abwaschbar, Motiv „Zitronen“). Die Reklamation läuft über einen Chatbot namens Kevin. Kevin versteht Sie nicht.' },
];

const pr = [
  { id: 'pm', l: 'Pressemitteilung', d: '27 Seiten, barrierefrei, gegendert, ungelesen.', cost: 250, st: [3, 5],
    r: 'Die Pressemitteilung zu {h} geht an 400 Redaktionen. Drei öffnen sie. Eine druckt das Datum ab.' },
  { id: 'essen', l: '„Hintergrundgespräch“ mit Spesen', d: 'Die Presse isst, Sie zahlen, das Blatt schreibt nett.', cost: 800, st: [8, 12], verd: 6,
    r: 'Vier Gänge, zwei Flaschen, null Fragen. Am nächsten Tag steht im Blatt: „{h}: So viel Held war nie“. Die Quittung lautet auf „Fachliteratur“.' },
  { id: 'home', l: 'Homestory in der „BUNTEN HELDIN“', d: '12 Seiten Hochglanz. Kann nach hinten losgehen.', cost: 1600, st: [13, 18], risk: .2,
    r: 'Zwölf Seiten „{h} ganz privat“. Die Leserschaft ist entzückt, vor allem von der Sofalandschaft.',
    bad: 'Der Fotograf war bei {h} zu Hause. Er hat auch die Ecke mit den Pfandflaschen fotografiert. Das Heft titelt: „{h}: So schlimm ist es wirklich“.' },
  { id: 'dreck', l: 'Konkurrenz anschwärzen (anonym)', d: 'Ein Gerücht über den Spitzenreiter. Sie waren es nicht.', cost: 500, rival: -10, verd: 8,
    r: 'Ein „Insider“ berichtet: {r} lässt heimlich retten. Die Beliebtheit sinkt. Ihr Karma auch, aber das steht in keiner Bilanz.' },
];

/* Verhandlung mit Frau Li */
const li = {
  open: 'Guten Tag. Li, Vertriebsleitung, Shenzhen Golden Sock Ltd. Ich biete Fan-Socken „{h}“ für 2,60 € je Paar, Baumwolle, sauber vernäht. Ich habe Ihr Vergabehandbuch gelesen. Alle 340 Seiten. Fangen wir an.',
  feil: ['„Das Budget ist gedeckelt“, sagen Sie. Frau Li seufzt hörbar: „Gut. Weniger Geld. Dafür nehmen wir 80 % Polyester und 20 % Hoffnung.“',
         '„Schon wieder?“ Sie tippt etwas. „Der neue Preis gilt. Das Motiv drucken wir dann nur noch auf den linken Socken.“',
         '„Letzter Nachlass. Meine Tochter fragt, warum Deutsche um Cent feilschen und dann 3.000 € für ein Gutachten zahlen. Ich habe keine Antwort.“'],
  din: ['Sie bestehen auf Prüfsiegel, DIN-Größen und Schadstoffgutachten. „Kein Problem. Das können wir. Das kostet aber. Ihr Formular ist teurer als meine Wolle.“',
        'Sie verlangen zusätzlich eine Konformitätserklärung in dreifacher Ausfertigung. „Bekommen Sie. Ich lege einen vierten Durchschlag dazu, als Geschenk.“'],
  out: '„Ich beende das jetzt. Ich habe heute noch Kunden mit Budget. Der letzte Preis gilt, plus 20 Cent Nervenzuschlag.“',
  deal: 'Vertrag geschlossen: Socken „{h}“ für {p} € je Paar, Verkauf für 4,99 €. Die Ware ist in vier Tagen da. Ihr Bestellformular braucht noch sechs Wochen.',
};

/* Kleinkram-Anzeigen: Käufertypen */
const buyers = [
  { n: 'user_8472', open: 'Noch da?', counter: 'Was letzte Preis', yes: 'ok komme heute. bringe Kleingeld mit', no: 'Dann nicht. Bei dem Preis kaufe ich neu. Schönen Tag noch (nicht).' },
  { n: 'Sparfuchs_Detlef', open: 'Guten Tag, würde es für die Hälfte nehmen, da Mängel (habe das Foto vergrößert).', counter: 'Mein letztes Angebot. Ich fahre dafür extra 4 km.', yes: 'Na gut. Aber nur mit Rechnung und Rückgaberecht.', no: 'Unverschämt. Ich melde die Anzeige.' },
  { n: 'Mausi1978', open: 'Hallöchen!! Würden Sie auch tauschen? Hätte ein Aquarium (ohne Glas).', counter: 'Na guuut, dann eben Geld. Aber Versand zahlen Sie, gell?', yes: 'Supi!! Mein Mann holt es ab, der ist nur manchmal komisch.', no: 'Schade!! Dann behalte ich mein Aquarium. Selber schuld.' },
  { n: 'Sammler_Heinz', open: 'Seriöser Sammler. Zahle bar bei Abholung, komme mit Lupe.', counter: 'Für den Zustand großzügig. Ich bewerte Sie sonst mit „naja“.', yes: 'Abgemacht. Ich bringe Luftpolsterfolie mit, Ihrer traue ich nicht.', no: 'Dann eben nicht. Ich beobachte die Anzeige weiter. Sehr genau.' },
];
const scam = { n: 'Ingenieur_Smith_Bohrinsel', open: 'Hello dear Verkäufer, bin gerade auf Bohrinsel. Ich zahle DREIFACHEN Preis per Auslandsscheck, Spedition kommt morgen. Bitte Gebühr vorab überweisen. God bless.',
  yes: 'Der Scheck ist geplatzt, die Ware ist weg, und die „Speditionsgebühr“ (200 €) wurde abgebucht. Die Anzeige bei der Polizei ging nur per Fax.' };

/* ---------- Vorgänge ---------- */
const c = {};

c.d1boss = { from: 'Dr. Gundula Strenge-Kleinschmidt, Amtsleitung', re: 'Willkommen (unter Vorbehalt)', ic: 'amt',
  t: 'herzlich willkommen im Innendienst Spezialkräfte. Ihr Vorgänger ist nach drei Wochen ausgeschieden (Burnout, aber ordnungsgemäß beantragt). Die Kasse ist fast leer, die Helden sind teuer, die Akten liegen links. Ich bin bis auf Weiteres im Homeoffice und nicht erreichbar. Eine Bitte: Fallen Sie nicht auf.',
  sig: 'LG (dienstlich)', frist: 70,
  o: [['Zur Kenntnis genommen.', 'Sie quittieren den Empfang in dreifacher Ausfertigung. Der Durchschlag ist rosa. Niemand weiß, warum.', {}],
      ['Rückfrage: Gibt es eine Einarbeitung?', 'Automatische Antwort: „Ich bin derzeit nicht im Büro. In dringenden Fällen wenden Sie sich bitte an sich selbst.“', {}],
      ['Um mehr Budget bitten', '„Guter Witz. Ich habe ihn ans Schwarze Brett gehängt.“ Sie erhalten immerhin den Schlüssel zur Portokasse.', { kasse: 150 }]],
  miss: ['Sie haben die Begrüßung der Amtsleitung ignoriert. Das wurde vermerkt. Hier wird alles vermerkt.', { ruf: -2 }] };

c.d1tuev = { from: 'TÜFF Prüfstelle Mitte, Prüfer Plakette', re: 'Hauptuntersuchung überfällig (14 Monate)', hero: 'schwanz',
  t: 'die Hauptuntersuchung Ihres Dienstfahrzeugs „Optimus Pritsche“ (zugelassen als: Lkw, selbstdenkend) ist seit 14 Monaten abgelaufen. Mängel laut Sichtprüfung: Rost, Ölverlust, Fahrzeug widerspricht dem Prüfer. Bitte führen Sie es vor. Es darf dabei nicht selbst fahren.',
  sig: 'Mit vorschriftsmäßigen Grüßen', frist: 60,
  o: [['Ehrlich in die Werkstatt (1.400 €)', 'Optimus Pritsche besteht. Er trägt die neue Plakette wie einen Orden und erwähnt sie in jedem Gespräch.', { kasse: -1400, gear: 40, st: 2 }],
      ['Präsentkorb für den Prüfer (350 €)', 'Der Prüfer findet „überraschend“ keine Mängel. Im Korb lag noch Ihre Visitenkarte. Das war nicht klug.', { kasse: -350, verd: 12, gear: 12 }],
      ['Software-Update „Thermofenster“ (200 €)', 'Auf dem Prüfstand schnurrt die Pritsche wie ein Kätzchen. Auf der Straße wie ein Kohlekraftwerk. Was soll schon passieren.', { kasse: -200, flag: 'schummel', gear: 8 }]],
  miss: ['Frist versäumt. Optimus Pritsche wurde stillgelegt und steht jetzt beleidigt im Halteverbot. Das Bußgeld kam schneller als jeder Held.', { kasse: -600, st: -5 }] };

c.d1cape = { from: 'Duperman', re: 'Ersatzbeschaffung Cape (Formblatt C-4, 3. Erinnerung)', hero: 'duper',
  t: 'mein Cape hat seit Dienstag ein Loch (Düsenjet, nicht meine Schuld). Ich fliege derzeit mit einem Badehandtuch. Die Presse hat es bemerkt. Wie bereits in meinen Anträgen vom 3., 9. und 17. erwähnt, bitte ich um zeitnahe Bearbeitung.',
  sig: 'Mit kollegialem Gruß, auch wenn es schwerfällt', frist: 60,
  o: [['Maßanfertigung vom Hofausstatter (1.900 €)', 'Handgenäht, flammhemmend, mit Zertifikat. Duperman weint kurz. Die Kasse auch. Das alte Cape liegt jetzt im Fundus.', { kasse: -1900, gearSet: 100, st: 4 }],
      ['Cape vom Outlet (600 €)', 'Es ist rot. Es ist ein Cape. Auf dem Etikett steht „Kinderfasching, Größe 152“. Das alte Cape liegt jetzt im Fundus.', { kasse: -600, gearSet: 66, st: -1 }],
      ['„Das Handtuch ist doch noch gut.“', 'Sie raten ihm, künftig weniger zu verschleißen. Duperman nickt langsam. So nickt nur jemand, der sich Ihren Namen merkt.', { st: -4, streik: 6 }]],
  miss: ['Der Antrag gilt nach vier Wochen ohne Antwort als abgelehnt. Das steht so im Gesetz. Duperman hat das Gesetz nachgelesen. Im Flug, mit Handtuch.', { st: -6, streik: 8 }] };

c.d2br = { from: 'Rosa Trillerpfeife, IG Cape & Trikot', re: 'Gründung eines Heldenrats', ic: 'gew',
  t: 'wir laden zur Wahlversammlung für einen Heldenrat. Tagesordnung: 1. Gefahrenzulage, 2. Das 13. Cape, 3. Warum der Obstkorb seit März nur aus Äpfeln besteht. Wir bitten um einen Raum. Ein Nein werten wir als Ja mit Klageweg.',
  sig: 'Solidarische Grüße (auch an Sie, ausnahmsweise)',
  o: [['Raum stellen, ist ja ihr gutes Recht', 'Die Versammlung findet statt. Es gibt Filterkaffee und eine Resolution. Sie werden darin siebenmal erwähnt, nie beim Namen.', { streik: 10, ruf: 2 }],
      ['Termin auf den Brückentag legen', 'Leider war niemand da. So ein Pech aber auch. Die Wahl wird „zeitnah“ nachgeholt.', { streik: -6, verd: 3 }],
      ['Frau Trillerpfeife wegbefördern (700 €)', 'Rosa Trillerpfeife ist jetzt „Senior Head of Obstkorb“. Mehr Gehalt, eigenes Türschild, kein Publikum.', { kasse: -700, streik: -12 }]],
  miss: ['Schweigen gilt als Zustimmung. Der Heldenrat tagt jetzt jeden Dienstag. In Ihrem Büro. Sie dürfen Kaffee kochen.', { streik: 14 }] };

c.d2foto = { from: 'Rita Reißer, BLITZ-BLATT, Ressort Enthüllung', re: 'Bitte um Stellungnahme bis 14 Uhr (sonst ohne)', hero: 'mett', ic: 'presse',
  t: 'uns liegen Fotos vor, die MettMan beim Umziehen in einer Kabine bei „Wurst-Basar Wöllner“ zeigen. Ohne Maske. In Feinripp. Unsere Leser haben ein Recht auf sein Gesicht. Es sei denn, es gäbe ein Argument dagegen. Argumente nehmen wir gern in kleinen Scheinen.',
  sig: 'Herzlichst, Ihre freie Presse',
  o: [['Schweigegeld zahlen (1.200 €)', 'Die Fotos verschwinden. Frau Reißer bedankt sich für die „Aufwandsentschädigung“ und fragt, ob Sie eine Quittung brauchen. Brauchen Sie nicht.', { kasse: -1200, verd: 8 }],
      ['Abmahnung durch den Anwalt (500 €)', 'Der Anwalt schreibt neun Seiten. Das Blatt druckt die Fotos daraufhin verpixelt. Leider nur das Gesicht.', { kasse: -500, st: -3, ruf: -1 }],
      ['„Drucken Sie doch.“', 'Titelseite: „MettMan ist Bernd (41) aus Bottrop“. Bernd bekommt jetzt Fanpost. Und Besuch von jedem Schurken, der einen Stadtplan lesen kann.', { st: 6, ruf: -6, streik: 5 }]],
  miss: ['Ohne Stellungnahme hat das Blatt selbst getextet: „Amt schweigt zu Feinripp-Skandal“. Sie wissen nicht, was schlimmer ist: das Foto oder die Überschrift.', { ruf: -7, st: -3 }] };

c.d2din = { from: 'Herr Pingel, Fachkraft für Arbeitssicherheit', re: 'Cape-Länge / Verstoß gegen DIN 33402-C', ic: 'norm',
  t: 'bei der Begehung habe ich festgestellt, dass sämtliche Capes die zulässige Länge um bis zu 31 cm überschreiten (Stolpergefahr, Einzugsgefahr an Rolltreppen). Ich habe das fotografiert, vermessen und laminiert. Bitte um Abstellung. Ich frage nur einmal mündlich. Danach schriftlich.',
  sig: 'Sicherheit geht vor. Immer. Auch vor Ihnen.',
  o: [['Alle Capes kürzen lassen (800 €)', 'Die Änderungsschneiderei kürzt normgerecht. Die Helden sehen jetzt aus, als trügen sie Lätzchen. Herr Pingel ist „zufrieden, soweit ich das sein kann“.', { kasse: -800, st: { all: -2 }, verd: -3 }],
      ['Gefährdungsbeurteilung schreiben', 'Sie verfassen 14 Seiten und nennen das Cape durchgehend „textile Flughilfe“. Damit fällt es unter eine andere Norm. Herr Pingel schäumt formgerecht.', { verd: 4 }],
      ['Warnschild aufstellen (39 €)', '„Achtung Cape“. Gelb, dreieckig, normgerecht. Wird seitdem von allen normgerecht ignoriert.', { kasse: -39, ruf: -1 }]],
  miss: ['Herr Pingel hat es schriftlich gemacht. Mit Durchschlag an die Berufsgenossenschaft, das Gewerbeaufsichtsamt und seine Mutter.', { kasse: -500, verd: 5 }] };

c.d3rente = { from: 'Personalstelle, Sachgebiet Lebensarbeitszeit', re: 'Regelaltersgrenze erreicht: Duperman', hero: 'duper',
  t: 'Herr Duperman vollendet am Freitag das 67. Lebensjahr (irdische Zählung). Er hört schlechter, verfliegt sich regelmäßig nach Bielefeld und nennt jeden Schurken „junger Mann“. Wir bitten um Entscheidung über das weitere Beschäftigungsverhältnis. Der Betroffene wurde noch nicht informiert. Das wäre dann Ihr Part.',
  sig: 'Mit demografischen Grüßen',
  o: [['Altersteilzeit „nahelegen“ (400 €)', 'Sie führen ein „wertschätzendes Perspektivgespräch“. Duperman unterschreibt, als er hört, dass er sonst die Reisekosten ab 1987 nachreichen muss. Er räumt bis Feierabend den Spind. Die Stelle wird ausgeschrieben.', { kasse: -400, streik: 8, out: 'duper', later: [1, 'casting'] }],
      ['Festakt mit Zinnteller und Urkunde (1.800 €)', 'Blaskapelle, Schnittchen, vier Reden. Duperman ist gerührt und fliegt eine Ehrenrunde (Kollateralschaden: nur das Buffet). Morgen wird die Stelle ausgeschrieben.', { kasse: -1800, ruf: 6, streik: -5, out: 'duper', later: [1, 'casting'] }],
      ['Weiterbeschäftigen (14. Kettenvertrag)', 'Befristet bis Monatsende, Sachgrund: „Weltlage“. Duperman bleibt. Er macht jetzt mittags ein Nickerchen. Manchmal auch im Flug.', { verd: 6, flag: 'opa', later: [3, 'd6opa'] }]],
  miss: ['Ohne Ihre Entscheidung verlängert sich der Vertrag automatisch. Das steht in einer Fußnote. Duperman bleibt und weiß von nichts.', { verd: 4, flag: 'opa', later: [3, 'd6opa'] }] };

c.d6opa = { from: 'Luftaufsicht, Außenstelle West', re: 'Vorkommnis im Luftraum: Duperman', hero: 'duper',
  t: 'Ihr Mitarbeiter Duperman ist heute in 4.000 Metern Höhe eingeschlafen. Er landete weich (Gartencenter, Abteilung Rindenmulch). Verletzt wurde niemand, beschädigt nur ein Zierbrunnen. Wir bitten um Mitteilung, wie Sie solche Vorkommnisse künftig ausschließen.',
  sig: 'Mit Bitte um Rückruf, nicht um Rückflug',
  o: [['Jetzt aber Ruhestand (Abfindung 1.500 €)', 'Duperman nimmt die Abfindung und einen Präsentkorb. Er will „endlich mal den Schrebergarten der Einsamkeit“ herrichten. Die Stelle wird ausgeschrieben.', { kasse: -1500, ruf: 2, out: 'duper', later: [1, 'casting'] }],
      ['Dienstvereinbarung „Mittagsschlaf“', 'Von 13 bis 15 Uhr wird nicht geflogen. Schurken wurden gebeten, die Ruhezeit zu respektieren. Zwei haben zugesagt.', { st: -4, streik: -3, ruf: -2 }],
      ['Koffeinpflicht per Dienstanweisung', 'Duperman trinkt jetzt sechs Kannen am Tag. Er ist hellwach und fliegt Schlangenlinien. Der Zierbrunnen wurde bezahlt.', { kasse: -300, gear: -15, ruf: -2 }]],
  miss: ['Die Luftaufsicht hat Duperman bis zur Klärung ein Flugverbot erteilt. Er geht jetzt zu Fuß zum Einsatz. Das Cape schleift.', { st: -8, ruf: -3 }] };

c.casting = { from: 'Personalstelle, Sachgebiet Stellenbesetzung', re: 'Auswahl: Held (m/w/d), befristet, EG 9b', ic: 'amt', frist: 80, cast: 1,
  t: 'auf die Ausschreibung („Held gesucht, Teilzeit möglich, Cape wird gestellt“) liegen diese Bewerbungen vor. 412 weitere sind am Onlineportal gescheitert. Bitte wählen Sie:',
  sig: 'Das Parkplatzgremium wurde angehört.',
  miss: ['Mangels Entscheidung wurde die Stelle gesperrt und neu ausgeschrieben. Bearbeitungszeit: neun Monate. Bis dahin haben Sie eben einen Helden weniger.', { ruf: -3 }] };

c.d3socken = { from: 'Li Wei, Vertriebsleitung, Shenzhen Golden Sock Ltd.', re: 'Angebot: Fan-Socken für Ihre Helden', ic: 'merch',
  t: 'wir fertigen Fan-Socken für Helden weltweit und beliefern bereits Ihre Konkurrenz. Für Ihr Haus haben wir ein Muster vorbereitet („Dupperman“, leider mit zwei p, das lag an Ihrem Fax). Preise verhandeln wir jederzeit über Ihr Programm „Merch“. Wir kennen die deutsche Vergabeordnung. Wir haben trotzdem Interesse.',
  sig: 'Mit freundlichen Grüßen, und bei uns ist das ernst gemeint',
  o: [['„Interessant. Ich melde mich.“', 'Frau Li schickt 47 Paar Mustersocken „Dupperman“. Sie liegen jetzt im Fundus. Über das Programm „Merch“ können Sie jederzeit eine echte Kollektion auflegen.', { fundus: { n: '47 Paar Fehldruck-Socken „Dupperman“', v: 260 } }],
      ['Europaweite Ausschreibung verlangen', 'Sie fordern ein Vergabeverfahren für Socken. Dauer: 14 Monate. Frau Li antwortet: „Ich warte. Ich bin jünger als Ihr Formular.“', { verd: -4, ruf: -1 }],
      ['Ablehnen: „Helden sind keine Ware.“', 'Sehr edel. Die Konkurrenz verkauft derweil Bügeleisen-Man-Bettwäsche in dritter Auflage.', { ruf: 1, rival: 4 }]],
  miss: ['Frau Li hat nachgefasst, dann aufgegeben. Auf ihrer Website steht jetzt als Referenz: „Deutsches Amt: antwortet nicht“.', { ruf: -2 }] };

c.d3komet = { from: 'Duperman', re: 'Dienstreiseantrag (EILT!!): Asteroid', hero: 'duper',
  t: 'ein Asteroid nähert sich Castrop-Rauxel. Ich würde ihn gern abfangen. Voraussichtliche Kosten: 4.200 € (Überstunden, Cape-Verschleiß, ein Kirchturm). Bitte um Genehmigung bis 15 Uhr. Danach wäre es eher ein Antrag auf Trauerbeflaggung.',
  sig: 'Gruß aus der Warteschleife',
  o: [['Genehmigen (4.200 €)', 'Asteroid zerstört, Castrop-Rauxel gerettet. Vor Ort merkt niemand einen Unterschied, aber die Presse jubelt.', { kasse: -4200, st: 12, ruf: 8, gear: -20 }],
      ['Ablehnen: „Dafür ist kein Titel im Haushalt.“', 'Der Asteroid verfehlt Castrop-Rauxel knapp und trifft ein Parkhaus in Herne. Das war ohnehin sanierungsbedürftig. Duperman spricht nicht mehr mit Ihnen.', { st: -8, ruf: -5, streik: 5 }],
      ['Sparvariante: Evakuierung per Aushang', 'Sie hängen einen Zettel an die Rathaustür, korrekt gestempelt. Der Asteroid verglüht von selbst. Das war Glück, und das wissen Sie hoffentlich.', { ruf: -2, st: -4 }]],
  miss: ['Der Antrag blieb liegen. Der Asteroid nicht. Castrop-Rauxel hat jetzt einen See. Der Tourismusverband bedankt sich, alle anderen nicht.', { ruf: -8, st: -6 }] };

c.d4gema = { from: 'GEMEIN – Gesellschaft für musikalische Einnahmen', re: 'Nachberechnung Erkennungsmelodie', hero: 'mett', ic: 'norm',
  t: 'nach unseren Aufzeichnungen wurde das Werk „Nananananananana MettMan!“ (16 × Na, 1 × MettMan) im Vorjahr bei 1.412 Einsätzen öffentlich aufgeführt, davon 38-mal mit Tanz. Wir berechnen nach Tarif „Heldenhymne mit Wiedererkennungswert“ 3.100 €. Summen gilt als Aufführung. Pfeifen auch.',
  sig: 'Mit taktvollen Grüßen',
  o: [['Zahlen (3.100 €)', 'Bezahlt. MettMan singt jetzt extra laut, „damit es sich lohnt“.', { kasse: -3100, st: 3 }],
      ['Hymne um ein „Na“ kürzen', 'Mit 15 × Na sei es „ein völlig neues Werk“, schreiben Sie. Die GEMEIN prüft das. Mit Stimmgabel und Anwalt.', { flag: 'gema15', later: [4, 'd8gema'], st: -1 }],
      ['Singverbot im Dienst', 'MettMan erscheint ab sofort wortlos. Die Schurken erschrecken sich mehr als vorher. Er selbst wirkt innerlich gekündigt.', { st: -6, streik: 7 }]],
  miss: ['Keine Antwort gilt bei der GEMEIN als Zustimmung zum Tarif „Großveranstaltung“. Das ist der teure.', { kasse: -3900 }] };

c.d8gema = { from: 'GEMEIN – Gesellschaft für musikalische Einnahmen', re: 'AW: AW: Angeblich „neues Werk“', hero: 'mett', ic: 'norm',
  t: 'unser Gutachter (absolutes Gehör, absolute Humorlosigkeit) hat Ihre gekürzte Fassung geprüft. Ergebnis: Auch 15 × Na sind 15 × Na zu viel. Nachzahlung plus Säumniszuschlag: 4.200 €. Wir setzen Ihre Amtsleitung in Kopie. Nur zur Info.',
  sig: 'Mit taktvollen Grüßen, diesmal im Dreivierteltakt',
  o: [['Zahlen (4.200 €)', 'Bezahlt. In der Kasse hallt es jetzt. Das Echo ist gebührenfrei, sagt die GEMEIN, „vorerst“.', { kasse: -4200 }],
      ['Vergleich anbieten (2.200 €)', 'Man einigt sich. MettMan darf die Hymne behalten, muss aber vor jedem Einsatz den Komponisten nennen. Laut.', { kasse: -2200, st: -2 }],
      ['Neue Hymne vom Praktikanten (Blockflöte)', 'Finn komponiert in der Mittagspause. Die neue Hymne ist gebührenfrei. Aus guten Gründen.', { kasse: -100, st: -7, ruf: -2 }]],
  miss: ['Die GEMEIN hat einen Titel erwirkt und das MettMobil gepfändet. Es steht jetzt auf dem Hof der Behörde, mit Kuckuck auf der Haube.', { kasse: -4200, st: -5 }] };

c.d4iso = { from: 'Auditor Dr. Häkchen, Zertifizierungsstelle', re: 'Rezertifizierung ISO 9001', ic: 'norm',
  t: 'für die Rezertifizierung benötige ich den Prozess „Welt retten“ als Flussdiagramm, inklusive Eskalationsstufen, Verantwortlichen und einer messbaren Kennzahl. „Welt noch da (ja/nein)“ reicht mir nicht. Ich bin am Freitag wieder im Haus und bringe meinen eigenen Textmarker mit.',
  sig: 'Qualität ist kein Zufall. Sie ist ein Formular.',
  o: [['Berater beauftragen (1.100 €)', 'Der Berater liefert 60 Folien. Auf Folie 58 steht „Held rettet Welt“. Zertifikat erteilt. Es hängt jetzt im Flur, wo es niemand liest.', { kasse: -1100, ruf: 4, verd: -4 }],
      ['Selbst zeichnen', 'Ihr Diagramm besteht aus einem Kasten und einem Pfeil, der zurück in denselben Kasten führt. Dr. Häkchen nennt es „erschreckend ehrlich“. Auflage: Nachaudit.', { ruf: -1, verd: 2 }],
      ['Zertifikat verfallen lassen', 'Ohne ISO 9001 dürfen Ihre Helden offiziell nur noch „nach bestem Wissen“ retten. Die Versicherung erhöht prompt den Beitrag.', { kasse: -500, ruf: -3 }]],
  miss: ['Dr. Häkchen kam, sah kein Flussdiagramm und ging. Im Bericht steht „Abweichung, schwer“. Unterstrichen. Mit eigenem Textmarker.', { kasse: -500, ruf: -4 }] };

c.d5tarif = { from: 'Rosa Trillerpfeife, IG Cape & Trikot', re: 'Tarifforderung (letztmalig freundlich)', ic: 'gew',
  t: 'die Mitgliederversammlung fordert: 1. Gefahrenzulage ab dem ersten Schurken, 2. das 13. Cape, 3. Einsätze nach 16 Uhr nur mit Freizeitausgleich und Fahrrad-Leasing. Wir erwarten Ihr Angebot. Die Trillerpfeifen sind bereits bestellt. Auf Ihre Kostenstelle.',
  sig: 'Kämpferische Grüße',
  o: [['Forderungen erfüllen (2.600 €)', 'Tarifabschluss. Die Helden jubeln, Beige weint vor Glück. Ihr Haushalt weint auch, aber leiser.', { kasse: -2600, streik: -28, st: { all: 2 } }],
      ['Eine eigene Gewerkschaft gründen', 'Sie gründen die „Heldenvereinigung Sparsam e.V.“ mit einem Mitglied (Sie). Diese unterschreibt sofort einen Haustarif. Juristisch wackelig, praktisch wirksam.', { streik: -14, verd: 9 }],
      ['Arbeitsgruppe „Zukunft Cape“ einsetzen', 'Die Arbeitsgruppe tagt ab jetzt vierzehntägig. Erstes Zwischenergebnis voraussichtlich 2031. Die IG ist „vorsichtig misstrauisch“.', { streik: -4, flag: 'ag' }]],
  miss: ['Kein Angebot ist auch ein Angebot. Die IG hat es abgelehnt. Die Trillerpfeifen sind da. Sie wurden bereits getestet. Vor Ihrem Fenster.', { streik: 16 }] };

c.d5press = { from: 'Rita Reißer, BLITZ-BLATT', re: 'Die HELDEN-CHARTS am Montag', ic: 'presse',
  t: 'wir veröffentlichen am Montag die neuen Helden-Charts. Aktuell führt Bügeleisen-Man („glättet alles“). Ihre Leute liegen dahinter. Für eine „redaktionelle Sonderplatzierung“ haben wir ein Formular. Es hat nur ein Feld, und zwar für den Betrag.',
  sig: 'Unabhängig, überparteilich, bezahlbar',
  o: [['Sonderplatzierung buchen (1.500 €)', 'Montag, Seite 1: „{top}: So viel Held war nie“. Darunter steht „Anzeige“. Sehr klein. Wirklich sehr klein.', { kasse: -1500, verd: 6, st: { top: 14 } }],
      ['Lieber ehrliche Pressearbeit', 'Sie schicken eine Mitteilung mit elf Anhängen. Das Blatt druckt davon das Datum und einen Tippfehler.', { st: { top: 3 } }],
      ['Gerücht über Bügeleisen-Man streuen', '„Insider packt aus: Bügeleisen-Man bügelt gar nicht selbst.“ Seine Werte fallen. Ihre Selbstachtung auch, aber die steht in keiner Bilanz.', { rival: { buegel: -12 }, verd: 5 }]],
  miss: ['Die Charts erschienen ohne Sie. Ihre Helden laufen unter „Sonstige“. Hinter einem Maskottchen.', { st: { all: -3 } }] };

c.d6haushalt = { from: 'Bundesministerium der Finanzen, Referat Z B 7', re: 'Auszahlung 2. Tranche Haushaltsmittel', ic: 'amt',
  t: 'die zweite Tranche Ihrer Haushaltsmittel (6.000 €) steht zur Auszahlung bereit. Voraussetzung ist der Verwendungsnachweis der ersten Tranche im Original mit Dienstsiegel. Ein Scan genügt nicht. Ein Fax schon. Bitte fragen Sie nicht, warum.',
  sig: 'Im Auftrag (wessen, bleibt offen)',
  o: [['Nachweis ehrlich zusammenstellen', 'Sie belegen alles, auch die peinlichen Posten. Ausgezahlt werden 6.000 € abzüglich „nicht zuwendungsfähiger Ausgaben“. Es waren einige.', { kasse: 4800, verd: -3 }],
      ['Nachweis „kreativ“ gestalten', 'Der Kirchturm heißt jetzt „Fortbildung“, der Präsentkorb „Bürobedarf“. Volle Auszahlung. Die Innenrevision hebt eine Augenbraue. Vorerst nur eine.', { kasse: 6000, verd: 12 }],
      ['Per Fax schicken', 'Das Fax zieht drei Seiten gleichzeitig ein und meldet „Übertragung OK“. Das Ministerium erhält ein schwarzes Blatt und zahlt „aus Kulanz“ die Hälfte.', { kasse: 3000 }]],
  miss: ['Die Mittel sind verfallen und fließen in den Topf „Sonstiges“. Glückwunsch an Sonstiges.', {}] };

c.d6abwerb = { from: 'MettMan', re: 'Persönliche Veränderung (vertraulich)', hero: 'mett',
  t: 'die Rächer & Söhne GmbH bietet mir einen Dienstwagen mit Sitzheizung, 30 Tage Urlaub und ein eigenes Logo am Nachthimmel. Ich fühle mich hier wertgeschätzt. Dort wäre ich es allerdings auch finanziell. Sie haben bis heute Abend Zeit, mich zu überraschen.',
  sig: 'Beste Grüße, noch aus der Höhle',
  o: [['Halteprämie zahlen (1.500 €)', 'MettMan bleibt. Er nennt es „eine Herzensentscheidung“ und zählt nach.', { kasse: -1500, st: 3, streik: -3 }],
      ['Titel statt Geld anbieten', 'Er ist jetzt „Senior Executive Vice Mett“. Die Visitenkarten kosten 80 €. Er verteilt sie an Schurken.', { kasse: -80, st: -2, streik: 5 }],
      ['„Reisende soll man nicht aufhalten.“', 'MettMan geht zur Konkurrenz. Zum Abschied lässt er ein halbes Brötchen auf Ihrem Schreibtisch liegen. Es ist eine Botschaft. Die Stelle wird ausgeschrieben.', { out: 'mett', later: [1, 'casting'], rival: 5, streik: 4 }]],
  miss: ['Keine Antwort ist auch eine. MettMan hat gekündigt, per Einschreiben mit Rückschein. Die Stelle wird ausgeschrieben.', { out: 'mett', later: [1, 'casting'], rival: 5, streik: 6 }] };

c.d7abgas = { from: 'Kraftfahrt-Amt, Abteilung Marktüberwachung', re: 'ENDROHR-GATE: Bitte um Stellungnahme', hero: 'schwanz', ic: 'norm', need: 'schummel',
  t: 'bei einer Straßenmessung überschritt Ihr Fahrzeug „Optimus Pritsche“ den Stickoxid-Grenzwert um das 38-Fache. Die Software erkennt Prüfstände und schaltet dann auf „brav“. Wir kennen das. Wir haben da Erfahrung. Bitte nehmen Sie Stellung, bevor es die Tagesschau tut.',
  sig: 'Hochachtungsvoll, soweit noch möglich',
  o: [['Rückruf und Nachrüstung (2.800 €)', 'Alle Schwanzformers bekommen neue Endrohre. Die Pritsche riecht jetzt nach Bergwiese. Die Presse schreibt: „Amt handelt“. Das Wort „endlich“ wurde gestrichen.', { kasse: -2800, ruf: 3, gear: 30 }],
      ['„Einzelne Mitarbeiter“ beschuldigen', 'Sie bedauern das Fehlverhalten Einzelner und entlassen feierlich den Praktikanten. Er war erst seit Montag da.', { ruf: -6, verd: 10, streik: 6 }],
      ['Eine Umweltprämie ausloben', 'Wer einen alten Schwanzformer abgibt, bekommt 500 € auf einen neuen. Niemand besitzt einen, es kostet also nichts. Die Presse durchschaut das am Dienstag.', { ruf: -4, verd: 4 }]],
  miss: ['Die Tagesschau war schneller. 20:03 Uhr, zweite Meldung, mit Grafik. Die Grafik zeigt Ihre Unterschrift.', { ruf: -10, verd: 10, kasse: -1500 }] };

c.d7dsgvo = { from: 'Dr. Unheil, Erzschurke (betroffene Person)', re: 'Auskunft nach Art. 15 DSGVO', ic: 'schurke',
  t: 'als betroffene Person verlange ich Auskunft über alle zu mir gespeicherten Daten, insbesondere die Akte „Unheil, Dr.: Schwachstellen“. Außerdem habe ich der Verwendung meines Gesichts auf Ihren Fahndungsplakaten nie zugestimmt. Frist: ein Monat. Ich habe Zeit. Ich bin unsterblich.',
  sig: 'MfG (mit finsteren Grüßen)',
  o: [['Auskunft erteilen, ist nun mal Gesetz', 'Sie schicken 400 Seiten. Dr. Unheil kennt jetzt alle Einsatzpläne. Die Datenschutzbeauftragte lobt Sie ausdrücklich im Intranet.', { ruf: -4, verd: -6, gear: { all: -6 } }],
      ['Alles schwärzen', 'Lesbar bleibt nur „Sehr geehrter“. Dr. Unheil klagt. Das dauert. Bis dahin ist er hoffentlich besiegt oder verjährt.', { verd: 5 }],
      ['Fahndungsplakate verpixeln (200 €)', 'Gesucht wird jetzt „ein Mann“. Aus der Bevölkerung gehen 40.000 Hinweise ein. Alle auf den Nachbarn.', { kasse: -200, ruf: -3 }]],
  miss: ['Frist verstrichen. Dr. Unheil hat sich bei der Aufsichtsbehörde beschwert und recht bekommen. Ein Erzschurke hat recht bekommen. Gegen Sie.', { kasse: -1000, ruf: -3 }] };

c.d8streik = { from: 'Rosa Trillerpfeife, IG Cape & Trikot', re: 'Ankündigung Warnstreik (heute, 10 Uhr)', ic: 'gew', minStreik: 30,
  t: 'ab 10 Uhr legen die Kolleg*innen die Arbeit nieder. Der Notdienst besteht aus einem Helden, wechselnd, mit Trillerpfeife. Die Schurken wurden vorab informiert und haben Verständnis signalisiert. Dr. Unheil schickt solidarische Grüße.',
  sig: 'Alle Capes stehen still, wenn dein starker Arm es will',
  o: [['Einlenken: Einmalzahlung (1.800 €)', 'Der Streik endet nach 40 Minuten. Die Helden nennen es „einen historischen Sieg“. Sie nennen es „Position 4711, Sonstiges“.', { kasse: -1800, streik: -24 }],
      ['Praktikant Finn als Streikbrecher', 'Finn hält im Leihkostüm elf Minuten durch. Das Video hat zwei Millionen Aufrufe. Titel: „Held (?) verliert gegen Drehtür“.', { kasse: -100, ruf: -7, streik: 5 }],
      ['Aussitzen und abmahnen', 'Sie verschicken fünf Abmahnungen. Vier kommen als Papierflieger zurück, die fünfte gefaltet. Die Form ist eindeutig.', { streik: 9, ruf: -3 }]],
  miss: ['Sie haben nicht reagiert. Die IG wertet das als Aussperrung und ruft die zweite Welle aus. Es gibt jetzt eine Streikzeitung. Sie sind das Kreuzworträtsel.', { streik: 15, ruf: -4 }] };

c.d8lucid = { from: 'Zentrale Stelle Verpackungsregister', re: 'Fehlende Registrierung Ihrer Socken-Banderole', ic: 'norm', needMerch: 1,
  t: 'Sie bringen Socken mit Papp-Banderole in Verkehr, sind aber im Verpackungsregister nicht eingetragen. Jede Banderole ist eine systembeteiligungspflichtige Verpackung. Auch die kleine. Besonders die kleine.',
  sig: 'Mit sortenreinen Grüßen',
  o: [['Nachregistrieren und Gebühr zahlen (450 €)', 'Registriert. Sie besitzen jetzt eine 14-stellige Nummer und das Recht, Pappe zu verkaufen. Feiern Sie maßvoll.', { kasse: -450, verd: -2 }],
      ['Banderole weglassen', 'Die Socken werden jetzt lose in einer Kiste verkauft. Die Kiste gilt leider als Verpackung.', { kasse: -200, ruf: -2 }],
      ['Schreiben abheften', 'Abgeheftet unter „L wie Lästig“. Das Bußgeld kommt unter „B wie Bald“.', { verd: 7 }]],
  miss: ['Das Register hat Sie von Amts wegen eingetragen. Unter „Verweigerer“. Mit Bußgeld.', { kasse: -900 }] };

c.d9revision = { from: 'Herr Knauser, Innenrevision', re: 'Belegprüfung morgen, 7:30 Uhr', ic: 'amt',
  t: 'ich prüfe morgen Ihre Belege. Alle. Aufgefallen sind mir vorab Positionen wie „Präsentkorb“, „Aufwandsentschädigung Presse“ und „Sonstiges (bar)“. Sie müssen dazu nichts sagen. Aber ich höre gern zu. Ich bringe Zeit mit. Und einen zweiten Kugelschreiber.',
  sig: 'Vertrauen ist gut. Ich bin die Kontrolle.',
  o: [['Reinen Tisch machen', 'Sie beichten. Herr Knauser notiert 40 Minuten lang und nickt dabei wie ein Metronom. Es gibt eine Rüge, aber die Akte wird dünner.', { verd: -18, ruf: -3 }],
      ['Belege „verlegen“ (Wasserschaden im Keller)', 'Herr Knauser war im Keller nachsehen. Der Keller ist trocken. Er hat ein Foto gemacht. Mit Datumsstempel.', { verd: 10 }],
      ['Herrn Knauser zum Mittagessen einladen', 'Er bestellt ein Leitungswasser und trägt die Einladung in ein Formular ein. Es heißt „Bestechungsversuche, laufende Nr. 3“.', { kasse: -30, verd: 8 }]],
  miss: ['Sie sind zur Prüfung nicht erschienen. Herr Knauser hat allein geprüft. Er findet allein mehr.', { verd: 14 }] };

c.d10final = { from: 'Lagezentrum (per Fax, Toner schwach)', re: 'LAGE: Dr. Unheil besetzt das Rathaus', ic: 'schurke', frist: 80,
  t: 'Dr. Unheil hat das Rathaus besetzt und droht, sämtliche Akten alphabetisch FALSCH einzusortieren. Erste Ordner stehen bereits unter „Q“. Die Bürger*innen sind in Panik, das Standesamt hat sich verbarrikadiert. Bitte entscheiden Sie. Formlos, ausnahmsweise.',
  sig: 'Ende der Durchsage. Bitte Empfang quittieren.',
  o: [['Alle Helden schicken (3.000 €)', 'Großeinsatz. Die Helden stürmen das Rathaus, sortieren unter Feindbeschuss zurück und retten sogar das Register „Hundesteuer A–K“. Die Stadt feiert. Die Rechnung auch.', { kasse: -3000, ruf: 12, st: { all: 5 } }],
      ['Nur {top} schicken (ohne Budget)', '', { fn: 'solo' }],
      ['Stempeln: „NICHT ZUSTÄNDIG!“', 'Sie leiten den Vorgang an den Landkreis weiter. Der Landkreis an den Bund. Der Bund an Sie. Nach drei Wochen im Zuständigkeitskarussell gibt Dr. Unheil entnervt auf. Die Helden sind beleidigt: Man hat sie nicht gebraucht.', { ruf: 4, verd: -5, st: { all: -3 } }]],
  miss: ['Sie haben nicht entschieden. Das Rathaus ist jetzt falsch sortiert. Niemand findet mehr seinen Bauantrag. Manche sagen, es sei kein Unterschied.', { ruf: -12 }] };

/* ---------- Zufallsvorgänge ---------- */
c.rRundfunk = { from: 'Rundfunk-Beitragsservice', re: 'Betriebsstätte „MettHöhle“: 14 Jahre Rückstand', hero: 'mett', ic: 'norm',
  t: 'nach unseren Daten betreiben Sie unter der Anschrift „Höhle, unter dem Hügel“ eine nicht angemeldete Betriebsstätte mit mindestens einem Großbildschirm. Der Beitrag ist geräteunabhängig. Auch höhlenunabhängig. Bitte begleichen Sie den Rückstand.',
  sig: 'Einfach. Für alle. Besonders für Sie.',
  o: [['Zahlen (840 €)', 'Bezahlt. Sie erhalten eine neue Beitragsnummer, einen Flyer und ab sofort jeden Monat Post. Für immer.', { kasse: -840 }],
      ['„Die Höhle hat gar keinen Empfang.“', 'Antwort nach neun Wochen: „Der Beitrag ist geräteunabhängig. Das wissen Sie.“ Dazu Mahngebühr und ein zweiter Flyer.', { kasse: -960, verd: 2 }],
      ['Höhle als Zweitwohnung von MettMan melden', 'Zweitwohnungen sind befreit. MettMan zahlt dafür jetzt Zweitwohnungssteuer. Er hat es bemerkt.', { st: -3, streik: 4 }]],
  miss: ['Der Beitragsservice hat einen Vollstreckungsbescheid geschickt. Er kam pünktlich. Als einziges Schreiben in diesem Jahr.', { kasse: -1100 }] };

c.rHome = { from: '{h}', re: 'Antrag auf mobiles Arbeiten', hero: '*',
  t: 'hiermit beantrage ich zwei Tage mobiles Arbeiten pro Woche. Viele Rettungen lassen sich inzwischen remote erledigen (Videocall mit dem Schurken, klare Ansage, fertig). Die Anfahrt entfällt, das spart CO₂ und Nerven. Meine.',
  sig: 'Viele Grüße vom Sofa (probehalber)',
  o: [['Genehmigen', '{h} rettet jetzt dienstags und donnerstags per Videocall. Kamera aus, Mikro stumm. Die Schurken finden es „unpersönlich“.', { st: -3, streik: -6 }],
      ['Ablehnen: Präsenzkultur!', 'Sie betonen den „Wert der persönlichen Begegnung“. {h} begegnet Ihnen ab jetzt persönlich. Mit Blicken.', { streik: 6 }],
      ['Desk-Sharing einführen (300 €)', 'Es gibt jetzt vier Schreibtische für fünf Helden und eine Buchungs-App. Die App kann nur montags.', { kasse: -300, streik: 3, ruf: 1 }]],
  miss: ['Nicht beschiedene Anträge gelten nach Dienstvereinbarung als genehmigt. {h} arbeitet jetzt „mobil“. Aus Mallorca.', { st: -5, streik: -2 }] };

c.rBahn = { from: '{h}', re: 'Dienstreise mit der Bahn (Erfahrungsbericht)', hero: '*',
  t: 'gemäß Klimarichtlinie bin ich zum Einsatz nach Wuppertal mit der Bahn gereist statt geflogen. Ankunft mit 140 Minuten Verspätung („Verzögerungen im Betriebsablauf“). Der Schurke war schon fertig und hat mir einen Zettel hinterlassen. Bitte um Entscheidung für künftige Einsätze.',
  sig: 'Gesendet aus dem Bordbistro (nur Würstchen, kalt)',
  o: [['Flüge wieder erlauben (700 €)', 'Es wird wieder geflogen. Die Klimabilanz des Amts ist jetzt „ausbaufähig“. Der Schurke von Wuppertal wurde im zweiten Anlauf gestellt.', { kasse: -700, ruf: 1 }],
      ['Bahn bleibt Pflicht', 'Sie beantragen immerhin die Fahrgastrechte: 25 % zurück, als Gutschein. Der Schurke von Wuppertal bedankt sich für den Vorsprung.', { kasse: 12, ruf: -4 }],
      ['Bahncard 100 anschaffen (1.200 €)', '{h} sitzt jetzt erster Klasse in der Verspätung. Das hebt die Stimmung und sonst nichts.', { kasse: -1200, st: 2, streik: -3 }]],
  miss: ['Ohne Entscheidung gilt die Richtlinie. {h} steht gerade in Hamm. Der Zug wird dort geteilt. Welcher Teil weiterfährt, ist unklar.', { ruf: -4 }] };

c.rVeggie = { from: 'Kantinenausschuss', re: 'Einführung Veggie-Day (donnerstags)', hero: 'mett', ic: 'amt',
  t: 'der Kantinenausschuss hat mit 4:3 Stimmen einen fleischfreien Donnerstag beschlossen. Herr MettMan hat daraufhin den Saal verlassen, „um nichts zu sagen, was er bereuen könnte“. Er hat es dann vor der Tür gesagt. Wir bitten um Vermittlung.',
  sig: 'Guten Appetit, trotz allem',
  o: [['Der Veggie-Day bleibt', 'Donnerstags gibt es Grünkernbratling. MettMan isst demonstrativ im Auto. Die Presse lobt das „Amt mit Haltung“.', { st: -4, ruf: 3 }],
      ['Ausnahme: „Mett ist ein Gefühl.“', 'MettMan bekommt eine Sondergenehmigung. Der Kantinenausschuss tritt geschlossen zurück. Bis auf den Hausmeister, der war sowieso dagegen.', { st: 4, ruf: -2 }],
      ['Heimlich Erbsenmett servieren (200 €)', 'MettMan hat nichts gemerkt und Nachschlag verlangt. Sagen Sie es ihm nie. Niemals.', { kasse: -200, st: 2, ruf: 2 }]],
  miss: ['Der Streit ist eskaliert. In der Kantine gibt es jetzt zwei Schlangen und eine Trennwand. Sie heißt im Haus „die Mauer“.', { streik: 6, ruf: -2 }] };

c.rGender = { from: 'Gleichstellungsbeauftragte', re: 'Vordruck „Heldenausweis“ (40.000 Stück)', ic: 'amt',
  t: 'auf dem Vordruck „Heldenausweis“ steht ausschließlich „Held“. Das ist seit der Dienstanweisung von 2019 nicht mehr zulässig. Im Lager liegen 40.000 Exemplare. Ich schlage vor, wir lösen das konstruktiv. Also so, wie ich es vorschlage.',
  sig: 'Mit freundlichen Grüß*innen',
  o: [['Alles neu drucken (900 €)', '40.000 neue Vordrucke „Held*innenausweis“. Die alten gehen an die Grundschule, zum Bemalen der Rückseite.', { kasse: -900, ruf: 3 }],
      ['Aufkleber „*innen“ per Hand', 'Der Praktikant klebt seit drei Tagen. Er ist bei Nummer 2.300 und spricht nicht mehr.', { kasse: -50, streik: 4 }],
      ['„Das ist ein generisches Maskulinum.“', 'Ihre Antwort wurde abfotografiert und geteilt. 14.000-mal. Die meisten Kommentare beginnen mit „Typisch“.', { ruf: -6 }]],
  miss: ['Die Gleichstellungsbeauftragte hat den Vorgang an die Amtsleitung gegeben. Mit Ihnen in Kopie. Und der Presse in Blindkopie.', { ruf: -5 }] };

c.rRuhe = { from: 'Herr Motzki, Anwohner', re: 'Überschallknall in der Mittagsruhe (Lärmprotokoll anbei)', ic: 'buerger',
  t: 'gestern um 13:42 Uhr wurde über meinem Grundstück die Schallmauer durchbrochen. In der Mittagsruhe! Mein Lärmprotokoll umfasst inzwischen 61 Seiten, mit Uhrzeit und Wetterlage. Ich kenne meine Rechte. Und Ihre Durchwahl.',
  sig: 'Hochachtungsvoll, aber sehr ungern',
  o: [['Flugverbot von 13 bis 15 Uhr', 'Zwischen 13 und 15 Uhr wird nur noch zu Fuß gerettet. Herr Motzki ist zufrieden und beschwert sich nun über die Schritte.', { st: { all: -2 }, ruf: 2 }],
      ['Schallschutzgutachten beauftragen (600 €)', 'Der Gutachter misst 142 Dezibel und empfiehlt „leiser fliegen“. Das Gutachten hat 80 Seiten.', { kasse: -600, verd: -2 }],
      ['Protokoll wegen Formfehlern zurückschicken', 'Seite 14 war nicht unterschrieben. Herr Motzki schreibt jetzt mit Durchschlag. An den Petitionsausschuss.', { verd: 3, ruf: -2 }]],
  miss: ['Herr Motzki hat eine Bürgerinitiative gegründet: „Ruhe am Himmel e.V.“. Sie hat schon 300 Mitglieder und einen Stand vor Ihrem Eingang.', { ruf: -5 }] };

c.p5wolf = { from: 'Kanzlei Winkel & Zug (in 14 Sachen)', re: 'Wolf-René: Kostennote Nr. 14 (diesen Monat)', ic: 'amt',
  t: 'Ihr Außendienstmitarbeiter Wolf-René (Krallen, befristet, EG 6) hat erneut „etwas zu fest“ zugeschlagen. Diesmal traf es einen Taschendieb, zwei Parkuhren und die Fassade der Sparkasse. Unsere Kostennote liegt bei. Wir empfehlen dringend eine Maßnahme. Wir empfehlen sie ungern, wir leben davon.',
  sig: 'Hochachtungsvoll, nach Stundensatz', frist: 60,
  o: [['Anti-Aggressions-Seminar „Ich und meine Krallen“ (1.400 €)', 'Drei Tage Stuhlkreis in Bad Salzuflen. Wolf-René kann jetzt Ich-Botschaften. Vor jedem Schlag sagt er: „Ich spüre da gerade einen Impuls.“ Dann schlägt er halb so fest. Die Kanzlei hat Kurzarbeit angemeldet.', { kasse: -1400, ruf: 4, verd: -3 }],
      ['Hundeschule „Pfotenglück“, Welpengruppe (89 €)', 'Wolf-René besteht mit Auszeichnung. Er kann „Sitz“, „Platz“ und „Aus“. „Aus“ klappt sogar mitten in der Festnahme, sofern jemand ein Leckerli dabeihat. Die Streife führt ab sofort Leberwurst mit. Sie ist als Einsatzmittel inventarisiert.', { kasse: -89, ruf: 2, streik: 3 }],
      ['Kostennote zahlen, nichts ändern (900 €)', 'Sie zahlen. Wolf-René verspricht Besserung und zerreißt dabei versehentlich das Protokoll, den Stift und den Tisch. Kostennote Nr. 15 ist unterwegs.', { kasse: -900, later: [2, 'pwolf2'] }]],
  miss: ['Die Kanzlei hat die Frist notiert. Und die Verzugszinsen. Und einen „Aufwand für das Notieren“. Wolf-René bleibt, wie er ist.', { kasse: -1200, verd: 2, later: [2, 'pwolf2'] }] };

c.pwolf2 = { from: 'Kanzlei Winkel & Zug (in 19 Sachen)', re: 'Wolf-René: Sammelrechnung Nr. 15 bis 19', ic: 'amt',
  t: 'der Einfachheit halber rechnen wir ab sofort wöchentlich ab. Wolf-René hat einem Falschparker „nur kurz die Meinung gesagt“. Das Fahrzeug ist jetzt zweiteilig. Wir fragen ein letztes Mal, und das ist für uns geschäftsschädigend: Maßnahme?',
  sig: 'Hochachtungsvoll, nach Stundensatz (dieser Gruß: 12 €)', frist: 55,
  o: [['Hundeschule, jetzt aber wirklich (89 €)', 'Wolf-René apportiert inzwischen Haftbefehle. Die Trainerin nennt ihn „verfressen, aber lernwillig“. So steht es jetzt auch in seiner Beurteilung.', { kasse: -89, ruf: 3 }],
      ['Maulkorb, Dienstausführung (240 €)', 'Geprüft nach DIN, Größe „Mastiff/Sachbearbeiter“. Wolf-René trägt ihn mit Würde. Zugeschlagen hat er allerdings noch nie mit dem Mund.', { kasse: -240, ruf: -2, streik: 4 }],
      ['Sammelrechnung zahlen (1.600 €)', 'Die Kanzlei bedankt sich mit einem Wandkalender. Jeder Monat zeigt eine Fassade, die es nicht mehr gibt.', { kasse: -1600 }]],
  miss: ['Die Kanzlei hat gepfändet. Unter anderem den Kopierer. Wolf-René hat geholfen, ihn rauszutragen. Durch die Wand.', { kasse: -1900, verd: 3 }] };

c.p6nickel = { from: 'Dr. Mull, Betriebsärztlicher Dienst', re: 'Pow Arranger Gelb: Nickelallergie (Attest anbei)', hero: 'pow', ic: 'norm',
  t: 'bei Pow Arranger Gelb wurde eine Kontaktallergie gegen Nickel festgestellt. Nickel steckt im Helm, im Gürtel, im Reißverschluss und laut Etikett „in Spuren im gesamten Anzug“. Der Kollege ist im Kostüm nicht mehr einsetzbar. Sie sind verpflichtet, ihm einen leidensgerechten Arbeitsplatz anzubieten. Er schwillt bereits beim Gedanken an.',
  sig: 'Gute Besserung (ihm, nicht Ihnen)', frist: 60,
  o: [['Versetzung an die Pforte', 'Gelb sitzt jetzt am Empfang und fragt jeden Besucher nach seinem Anliegen. Im Kampfschrei-Ton, mit Pose. Die Besucherzahlen sinken spürbar. Die übrigen Pow Arrangers treten zu viert an und nennen es „Quartett-Formation“.', { st: { pow: -3 }, verd: -2, streik: -2 }],
      ['Anzug aus Bio-Baumwolle, nickelfrei (1.100 €)', 'Der neue Anzug ist hautfreundlich, fair gehandelt und läuft bei 40 Grad ein. Gelb kämpft jetzt bauchfrei. Die Zielgruppe 14 bis 29 ist begeistert, der Betriebsarzt schaut weg.', { kasse: -1100, st: { pow: 5 } }],
      ['Stabsstelle „Farbkonzept“ einrichten (Leitung: Gelb)', 'Gelb ist jetzt Beauftragter für Farbfragen, mit eigenem Stempel. Sein erster Vermerk: Beige sei „keine Farbe, sondern eine Haltung“. Beige hat Dienstaufsichtsbeschwerde eingelegt. In Beige.', { kasse: -300, ruf: 1, streik: 5 }]],
  miss: ['Ohne Angebot gilt der Kollege als „dauerhaft leidend“. Er ist krankgeschrieben, bei vollen Bezügen, und postet Fotos aus dem Thermalbad. Hashtag: #nickelfrei.', { kasse: -600, st: { pow: -4 }, streik: 4 }] };

c.p7mutter = { from: 'Personalstelle, Sachgebiet Abwesenheiten', re: 'She-Dog: Anzeige Mutterschutz (Wurf erwartet)', ic: 'amt',
  t: 'die Kollegin She-Dog (Außendienst, Fährtenarbeit) hat ihre Schwangerschaft angezeigt. Erwartet werden sechs bis acht Kinder. Die Stelle wäre für die Dauer der Abwesenheit zu vertreten (Kosten siehe Anlage, bitte im Sitzen lesen). Die Haushaltsabteilung lässt ausrichten, eine „natürliche Lösung“ sei ihr am liebsten. Schriftlich festhalten wollte sie das nicht.',
  sig: 'Wir gratulieren. Dienstlich.', frist: 60,
  o: [['Vertretung ausschreiben (1.600 €)', 'Die Vertretung heißt Herr Mauz und ist befristet, Sachgrund: „Wurf“. She-Dog geht beruhigt in den Mutterschutz und schickt Fotos. Es sind sieben. Alle haben schon eine Personalnummer.', { kasse: -1600, ruf: 4, streik: -4 }],
      ['Rausekeln: Büro neben den Kopierer, Leckerli streichen', 'She-Dog hört den Kopierer als Einzige im Haus. Sie hört auch, was die Haushaltsabteilung am Telefon sagt. Alles. Sie reagiert professionell: Erst markiert sie Ihr Büro, dann bellt sie es der Gleichstellungsbeauftragten vor. Die Stelle bleibt unbesetzt. Gespart haben Sie also. Stolz sein dürfen Sie nicht.', { verd: 7, streik: 9, ruf: -3 }],
      ['„Stelle ruht“, Fährtenarbeit macht Finn', 'Finn erledigt die Fährtenarbeit mit einer App. Die App findet zuverlässig das nächste Café und keinen einzigen Täter. Sie hat 4,8 Sterne.', { ruf: -3, streik: 3 }]],
  miss: ['Die Frist ist verstrichen. She-Dog ist trotzdem im Mutterschutz, die Natur kennt keine Fristen. Die Personalstelle hat „von Amts wegen“ nachbesetzt. Zum Tarif für Eilfälle.', { kasse: -2100 }] };

c.rFax = { from: 'Poststelle', re: 'Notruf per Fax: Toner leer', ic: 'amt',
  t: 'soeben ging ein Notruf per Fax ein. Leider ist der Toner leer, lesbar ist nur „…DRINGEND… Sparkasse… über…“. Es könnte „überfallen“ heißen. Oder „überwiesen“. Neuer Toner wurde im März bestellt. Das Bestellformular liegt noch bei Ihnen.',
  sig: 'i. A. die Poststelle (2. Stock, hinter dem Kopierer)',
  o: [['Toner per Express (180 €)', 'Der Toner kommt nach 40 Minuten. Das Fax lautet: „Sparkasse überfallen“. Die Helden kommen noch zur Spurensicherung zurecht.', { kasse: -180, ruf: 2 }],
      ['„Bitte auf dem Postweg erneut einreichen.“', 'Die Sparkasse hat geantwortet. Per Brief. Die Räuber auch: eine Ansichtskarte aus Paraguay.', { ruf: -5 }],
      ['Fax gegen das Licht halten', 'Finn liest „Stadtbücherei überfällig“. Fünf Helden stürmen die Stadtbücherei. Immerhin: 14 Bücher wurden zurückgegeben.', { ruf: -2, st: { all: 1 } }]],
  miss: ['Das Fax blieb unbearbeitet. Später stellte sich heraus: Es war wichtig. Das ist bei Faxen selten, aber diesmal eben schon.', { ruf: -6 }] };

c.rBrand = { from: 'Brandschutzbeauftragter Herr Löschke', re: 'Armkanone = Heißarbeit', hero: 'giga', ic: 'norm',
  t: 'die Armkanone des Mitarbeiters Gigaman fällt unter „feuergefährliche Arbeiten“. Vor jedem Schuss ist daher ein Erlaubnisschein auszufüllen, eine Brandwache zu stellen und 60 Minuten nachzukontrollieren. Ich habe das nicht erfunden. Ich setze es nur durch. Mit Freude.',
  sig: 'Mit feuerfesten Grüßen',
  o: [['Erlaubnisscheine besorgen (150 €)', 'Gigaman füllt jetzt vor jedem Schuss ein Formular aus. Die Schurken warten höflich. Einer hat ihm einen Kuli geliehen.', { kasse: -150, st: -3, verd: -3 }],
      ['Brandschutzschulung für alle (500 €)', 'Alle Helden können jetzt einen Feuerlöscher bedienen. Herr Löschke hatte Tränen in den Augen. Er hat sie vorschriftsmäßig gelöscht.', { kasse: -500, verd: -4, ruf: 1 }],
      ['Schreiben ignorieren', 'Herr Löschke hat die Armkanone mit einem roten Zettel versiegelt: „Außer Betrieb“. Gigaman hat geweint. Es klang wie ein Modem.', { verd: 5, gear: -12 }]],
  miss: ['Herr Löschke hat die Armkanone versiegelt und den Flur gleich mit. Sie erreichen Ihr Büro jetzt über die Feuertreppe. Die ist immerhin abgenommen.', { gear: -15, verd: 4 }] };

c.rCE = { from: 'Marktüberwachung, Sachgebiet Produktsicherheit', re: 'Gigaman: CE-Kennzeichen fehlt', hero: 'giga', ic: 'norm',
  t: 'das von Ihnen betriebene Produkt „Gigaman“ trägt kein CE-Kennzeichen. Es fehlen außerdem die Konformitätserklärung, die Betriebsanleitung in deutscher Sprache und der Warnhinweis „Nicht in die Armkanone schauen“. Bis zur Klärung darf das Produkt nicht in Verkehr gebracht werden. Auch nicht in den Feierabendverkehr.',
  sig: 'Mit konformen Grüßen',
  o: [['Konformitätsverfahren (900 €)', 'Gigaman ist jetzt geprüft, gestempelt und hat eine Anleitung mit 212 Seiten. Er liest sie abends. Er findet sich „gut beschrieben“.', { kasse: -900, st: 2, verd: -2 }],
      ['Aufkleber selbst drucken', 'Das CE-Zeichen aus dem Bürodrucker hält bis zum ersten Regen. Die Marktüberwachung hat ein Foto vom zweiten Regen.', { verd: 7 }],
      ['Gigaman als Mitarbeiter einstufen', 'Er ist jetzt kein Gerät mehr, sondern Kollege. Mit Sozialabgaben, Urlaubsanspruch und Gewerkschaftsausweis. Er ist sehr gerührt. Sie rechnen noch.', { kasse: -400, streik: 4, st: 3 }]],
  miss: ['Gigaman wurde aus dem Verkehr gezogen und steht jetzt im Zolllager. Zwischen Fidget-Spinnern und einer Palette Laserpointer.', { st: -6, gear: -10 }] };

c.rHelme = { from: 'Die Pow Arrangers (Sammelbeschwerde)', re: 'Helm gerissen: Arranger Beige', hero: 'pow',
  t: 'der Helm von Beige ist im Einsatz gerissen (Monsterfuß). Laut DIN EN 1078 ist er damit auszutauschen. Beige weist darauf hin, dass er auch bei der letzten Beschaffung als Letzter dran war, „wie immer“. Wir anderen haben abgestimmt und unterstützen das mit 3:1 bei einer Enthaltung (Beige).',
  sig: 'Go, go, Sammelbestellung!',
  o: [['Fünf neue Helme vom Hofausstatter (1.500 €)', 'Alle fünf strahlen. Beige hat zum ersten Mal einen Helm, der nicht „noch gut“ war. Die alten Helme liegen jetzt im Fundus.', { kasse: -1500, gearSet: 100, st: 3, streik: -3 }],
      ['Nur den einen ersetzen (350 €)', 'Der Ersatzhelm passt farblich nicht ganz. Beige ist jetzt „Eierschale“. Er sagt, es sei okay. Es ist nicht okay.', { kasse: -350, gear: 15 }],
      ['Nudelsieb aus der Teeküche', 'Kostet nichts und hat sogar Belüftung. Beige trägt es mit Würde. Die Presse nennt ihn „Pasta Arranger“.', { gear: -5, st: -4, ruf: -2 }]],
  miss: ['Beige ist ohne Helm in den Einsatz gegangen. Die Berufsgenossenschaft hat Fragen. Schriftliche. Nummerierte.', { kasse: -700, st: -4, gear: -8 }] };

c.rTeam = { from: 'Feelgood-Management (Stabsstelle)', re: 'Teamevent: Bitte um Auswahl', ic: 'amt',
  t: 'die Mitarbeitendenbefragung ergab beim Punkt „Wir-Gefühl“ einen Wert von 1,2 (Skala bis 10). Wir empfehlen dringend ein Teamevent. Drei Vorschläge liegen bei. Ein Budget liegt nicht bei.',
  sig: 'Bleiben Sie achtsam!',
  o: [['Escape Room (400 €)', 'Nach zwölf Sekunden ging jemand einfach durch die Wand. Hausverbot für alle, aber die Stimmung war selten so gut.', { kasse: -400, streik: -7 }],
      ['Bowling auf eigene Kosten', 'Es kamen zwei. Einer davon war der Hausmeister. Im Intranet steht: „Ein voller Erfolg“.', { streik: 5 }],
      ['Pflicht-Webinar „Resilienz“, Samstag 8 Uhr', 'Alle waren eingeloggt, niemand war wach. In der Feedbackrunde fiel das Wort „Geiselnahme“.', { streik: 9, verd: -1 }]],
  miss: ['Ohne Teamevent hat das Team eins selbst organisiert. Es heißt „Betriebsversammlung“.', { streik: 8 }] };

c.rFinn = { from: 'Finn (Praktikant, „Social Media & Sonstiges“)', re: 'Idee!!!', hero: '*', ic: 'finn',
  t: 'hab mir was überlegt: {h} macht bei der „Cape Flip Challenge“ mit, ich filme, wir gehen safe viral. Braucht nur 20 Minuten und Ihre Freigabe. Bitte, bitte. Sonst sortiere ich wieder Büroklammern, und die eine am Bildschirm guckt mich so komisch an.',
  sig: 'lg finn',
  o: [['Machen lassen', 'Das Video hat 1,4 Millionen Aufrufe. {h} ist jetzt ein Meme. Die Amtsleitung fragt, was ein Meme ist und ob man das abmahnen kann.', { st: 8, ruf: -2 }],
      ['Erst Freigabeprozess (sieben Unterschriften)', 'Das Video erscheint, als der Trend seit drei Wochen vorbei ist. Es hat 31 Aufrufe. 30 davon sind von Finn.', { st: 1 }],
      ['Verbieten', 'Finn postet es privat. Drei Millionen Aufrufe. In den Kommentaren steht, das Amt sei „cringe“. Das ist nicht falsch.', { st: 5, streik: 3, verd: 2 }]],
  miss: ['Finn hat Ihr Schweigen als Freigabe gewertet. Das Video ist online. Im Hintergrund sieht man Ihren Schreibtisch. Und Ihr Mittagessen.', { st: 6, ruf: -4 }] };

c.rElster = { from: 'Finanzamt, Umsatzsteuerstelle', re: 'Steuersatz für die Leistung „Weltrettung“', ic: 'amt',
  t: 'Sie haben die Weltrettung bisher mit 7 % versteuert („Grundversorgung“). Nach unserer Auffassung handelt es sich um eine sonstige Leistung zu 19 %. Lebensrettung mit Verzehr vor Ort wäre ebenfalls 19 %. Wir bitten um Nachzahlung oder Begründung.',
  sig: 'Mit steuerlichen Grüßen (ermäßigt)',
  o: [['Nachzahlen (1.100 €)', 'Bezahlt. Das Finanzamt bedankt sich nicht. Es bedankt sich nie. Es bucht.', { kasse: -1100 }],
      ['Einspruch einlegen', 'Der Einspruch ruht. Dort ruhen seit 2009 auch andere. Sie hören davon, wenn Sie am wenigsten damit rechnen.', { verd: 4 }],
      ['Steuerberater fragen (400 €)', 'Der Steuerberater findet eine Vorschrift, nach der Weltrettung „hoheitlich“ ist. Null Prozent. Er ist der wahre Held dieses Amts.', { kasse: -400 }]],
  miss: ['Das Finanzamt hat geschätzt. Das Finanzamt schätzt großzügig. In eine Richtung.', { kasse: -1600 }] };

c.rPark = { from: 'Ordnungsamt, Ruhender Verkehr', re: '14 Verwarnungen: MettMobil in Feuerwehrzufahrt', hero: 'mett', ic: 'norm',
  t: 'das Fahrzeug „MettMobil“ (schwarz, Raketenantrieb, Aufkleber „Baby an Bord“) wurde 14-mal in der Feuerwehrzufahrt abgestellt. Der Fahrer gab an, er sei „die Nacht“. Das ist kein Parkausweis.',
  sig: 'Wir wünschen gute Weiterfahrt (woanders)',
  o: [['Zahlen (490 €)', 'Bezahlt. MettMan parkt jetzt eine Straße weiter und kommt zu Fuß. Die Schurken hören ihn schnaufen.', { kasse: -490, st: -1 }],
      ['Sonderrechte beantragen (100 €)', 'Blaulicht genehmigt, Martinshorn abgelehnt. MettMan ruft das „Tatütata“ jetzt selbst. Es kommt gut an.', { kasse: -100, st: 3 }],
      ['Anwohnerparkausweis besorgen', 'Der Ausweis gilt für Zone C. Die Höhle liegt in Zone B. Verwarnung Nummer 15 ist unterwegs.', { kasse: -230 }]],
  miss: ['Das MettMobil wurde abgeschleppt. Die Auslöse kostet extra, weil es sich gewehrt hat.', { kasse: -800, st: -3 }] };

c.rArzt = { from: 'Betriebsärztlicher Dienst', re: 'Tauglichkeitsuntersuchung: {h}', hero: '*', ic: 'amt',
  t: 'bei der Vorsorgeuntersuchung hat {h} den Sehtest nicht bestanden. Ein Röntgenblick ersetzt laut Vorschrift keine Sehschärfe. Wir empfehlen eine Bildschirmarbeitsplatzbrille. Die Arbeitsanweisung „Schurken erkennen“ ist bis dahin in Schriftgröße 16 auszuhändigen.',
  sig: 'Bleiben Sie gesund (Empfehlung, keine Zusage)',
  o: [['Dienstbrille bezahlen (300 €)', '{h} trägt die Brille über der Maske. Es sieht aus wie ein Versehen, wirkt aber: erste Festnahme der richtigen Person seit Wochen.', { kasse: -300, st: -2, gear: 8 }],
      ['Befund abheften', 'Niemand hat etwas gesehen. Vor allem {h} nicht. Beim nächsten Einsatz wurde ein Briefkasten verhaftet.', { verd: 4, gear: -8, ruf: -2 }],
      ['Eine Woche Innendienst', '{h} sortiert jetzt Akten. Nach Farbe. Die Akten waren vorher nach Nummern sortiert.', { st: -5, streik: 3 }]],
  miss: ['Der Betriebsarzt hat {h} vorsorglich krankgeschrieben. Drei Tage, „wegen Augen und allgemein“.', { st: -5 }] };

c.rMuell = { from: 'Abfallberatung der Stadtreinigung', re: 'Fehlwürfe: Roboterschrott in der Biotonne', ic: 'buerger',
  t: 'in Ihrer Biotonne befanden sich wiederholt Teile eines Kampfroboters (ca. 400 kg, teilweise noch warm). Das ist kein Bioabfall. Wir haben die Tonne mit einem gelben Anhänger versehen. Beim roten Anhänger bleibt sie stehen. Für immer.',
  sig: 'Trennen Sie sich. Richtig.',
  o: [['Entsorgungsfachbetrieb beauftragen (600 €)', 'Der Schrott wird fachgerecht entsorgt, mit Wiegeschein und Begleitpapier. Die Tonne bekommt ihren grünen Anhänger zurück. Es war eine kleine Zeremonie.', { kasse: -600, ruf: 1 }],
      ['In den Fundus: „Roboterteile an Bastler“', 'Der Schrott liegt jetzt im Fundus und wartet auf einen Käufer bei den Kleinkram-Anzeigen. Irgendwer kauft so etwas immer.', { fundus: { n: '400 kg Kampfroboter in Teilen („nur Abholung“)', v: 700 } }],
      ['Nachts über den Zaun zur Konkurrenz', 'Die Rächer & Söhne GmbH hat jetzt ein Müllproblem. Leider hat sie auch eine Überwachungskamera.', { verd: 7, rival: -3 }]],
  miss: ['Roter Anhänger. Die Tonne bleibt stehen. Es ist Juli.', { ruf: -4, kasse: -300 }] };

c.rCookie = { from: 'Landesbeauftragte für den Datenschutz', re: 'Gesichtsscan ohne Einwilligung: Gigaman', hero: 'giga', ic: 'norm',
  t: 'Ihr Mitarbeiter Gigaman scannt im Einsatz Gesichter, ohne vorher eine Einwilligung einzuholen. Bitte stellen Sie sicher, dass jede betroffene Person vor dem Scan informiert zustimmt. Ein Schurke auf der Flucht ist auch eine betroffene Person. Vielleicht sogar besonders.',
  sig: 'Datensparsame Grüße',
  o: [['Einwilligungs-Banner einbauen', 'Vor jedem Scan fragt Gigaman jetzt: „Alle Scans akzeptieren“ oder „Nur notwendige Verhaftungen“. Die meisten Schurken klicken einfach auf Ja.', { st: -2, verd: -5 }],
      ['Bußgeld riskieren', 'Das Bußgeld kam. Es orientiert sich am „weltweiten Jahresumsatz“. Zum Glück haben Sie keinen.', { kasse: -400, verd: 5 }],
      ['Scanner abschalten', 'Gigaman erkennt Schurken jetzt „nach Gefühl“. Er hat kein Gefühl. Bisher verhaftet: ein Briefträger, zwei Schaufensterpuppen.', { gear: -14, ruf: -2 }]],
  miss: ['Die Datenschutzbehörde hat Gigamans Speicher beschlagnahmt. Er weiß jetzt nicht mehr, wer Sie sind. Das ist nicht nur schlecht.', { gear: -12, verd: 5 }] };

c.rZeit = { from: 'Rosa Trillerpfeife, IG Cape & Trikot', re: 'Arbeitszeiterfassung / Ruhezeit: {h}', hero: '*', ic: 'gew',
  t: '{h} hat am Dienstag um 23:40 Uhr die Stadt gerettet und stand am Mittwoch um 7 Uhr wieder im Dienst. Das sind keine elf Stunden Ruhezeit. Wir fordern eine lückenlose Zeiterfassung. Das Urteil dazu haben wir beigelegt. Und unterstrichen.',
  sig: 'Wer nachts rettet, darf morgens liegen bleiben',
  o: [['Stempeluhr anschaffen (400 €)', 'Am Eingang hängt jetzt eine Stempeluhr. Schurken werden gebeten, die Kernzeit von 9 bis 15 Uhr zu beachten. Die meisten halten sich daran. Es sind ja auch Deutsche.', { kasse: -400, streik: -5, ruf: -1 }],
      ['„Bei uns gilt Vertrauensarbeitszeit.“', 'Die IG antwortet: „Vertrauen ist schön. Wir hätten es gern schriftlich, minutengenau und rückwirkend.“', { streik: 6 }],
      ['Überstunden auszahlen (900 €)', '{h} bekommt 214 Überstunden vergütet. Die restlichen 3.000 seien „verjährt“, sagen Sie. Niemand widerspricht. Noch.', { kasse: -900, streik: -9, st: 2 }]],
  miss: ['Die IG hat das Gewerbeaufsichtsamt eingeschaltet. Es kam unangemeldet. Um 23:40 Uhr. Es wurde leider gerade gerettet.', { kasse: -700, streik: 6 }] };

c.rFoto2 = { from: 'Rita Reißer, BLITZ-BLATT', re: 'Leserfoto: {h} ohne Kostüm im Baumarkt', hero: '*', ic: 'presse',
  t: 'ein Leser hat {h} im Baumarkt erkannt. Ohne Kostüm, aber „an der Körperhaltung und am Einkaufswagen (Inhalt: 40 Meter Seil, 1 Zimmerpflanze)“. Wir bringen das morgen groß. Oder klein. Oder gar nicht. Sie kennen unser Formular.',
  sig: 'Immer für Sie da, ob Sie wollen oder nicht',
  o: [['Schweigegeld (800 €)', 'Das Foto verschwindet. Frau Reißer bucht es unter „Leserservice“. Ihre Stammkundenkarte ist jetzt zur Hälfte voll.', { kasse: -800, verd: 6 }],
      ['Gegendarstellung: „Ein Doppelgänger“', 'Sie teilen mit, es handle sich um „einen gewissen Jörg aus Herne“. Ein Jörg aus Herne hat sich gemeldet. Er möchte jetzt ebenfalls Schweigegeld.', { kasse: -100, st: -1, ruf: -1 }],
      ['Stattdessen Exklusivinterview anbieten (300 €)', 'Aus dem Skandal wird ein Porträt: „{h} privat: Seil, Pflanze, Sehnsucht“. Die Leserschaft ist gerührt.', { kasse: -300, st: 7, streik: 2 }]],
  miss: ['Das Foto erschien groß. Mit Pfeil. Und der Zeile „Amt wollte sich nicht äußern (auch nicht für Geld)“.', { st: -3, ruf: -5 }] };

c.rSteuer = { from: 'Finanzamt, Stelle für Plattformmeldungen', re: 'Ihre Verkäufe bei „Kleinkram-Anzeigen“', ic: 'amt', needSold: 2,
  t: 'die Plattform „Kleinkram-Anzeigen“ hat uns Ihre Verkäufe gemeldet (u. a. „Heldenbedarf, gebraucht“). Wir gehen von einer gewerblichen Tätigkeit aus. Bitte reichen Sie die Anlage „Sonstiges Zeug“ nach, in zweifacher Ausfertigung.',
  sig: 'Wir sehen alles. Inzwischen auch online.',
  o: [['Brav versteuern (300 €)', 'Versteuert. Sie erhalten eine Steuernummer für den „Betrieb gewerblicher Art: Resteverwertung Heldenwesen“. Das kommt aufs Türschild.', { kasse: -300, verd: -3 }],
      ['„Das war privat.“', 'Das Finanzamt fragt zurück, wer privat ein Endrohr mit Dienstsiegel besitzt. Es ist eine gute Frage.', { verd: 8 }]],
  miss: ['Das Finanzamt hat Ihre Einnahmen geschätzt. Demnach sind Sie ein mittelständischer Versandhändler.', { kasse: -700, verd: 4 }] };

c.rLeiter = { from: 'Herr Pingel, Fachkraft für Arbeitssicherheit', re: 'Jährliche Leiterprüfung (überfällig)', ic: 'norm',
  t: 'im Haus befinden sich drei Leitern und ein Tritt ohne gültige Prüfplakette. Der Einwand „Unsere Leute können fliegen“ wurde bereits im Vorjahr abgelehnt. Die Vorschrift kennt keine Flugfähigkeit. Sie kennt nur Sprossen.',
  sig: 'Sicherheit ist kein Zustand. Sie ist mein Hobby.',
  o: [['Prüfen lassen (120 €)', 'Alle Leitern tragen jetzt eine Plakette. Der Tritt ist durchgefallen und wurde feierlich ausgesondert. Er liegt jetzt im Fundus.', { kasse: -120, verd: -2, fundus: { n: 'Tritt, zweistufig, „ausgesondert“ (wackelt)', v: 60 } }],
      ['Leitern abschaffen', 'Die Glühbirne im Flur wechselt ab jetzt ein Held. Gegen Erschwerniszulage, mit Gefährdungsbeurteilung.', { kasse: -80, streik: 2 }],
      ['Selbst prüfen', 'Sie besteigen Leiter 2. Die Unfallanzeige füllen Sie mit links aus. Der rechte Arm ist für drei Wochen verhindert.', { kasse: -200, ruf: -1 }]],
  miss: ['Herr Pingel hat alle Leitern gesperrt und mit Flatterband umwickelt. Auch die Feuerwehrleiter draußen. Die Feuerwehr möchte Sie sprechen.', { kasse: -300, verd: 3 }] };

c.rKollat = { from: 'Haftpflichtkasse der Heldenbetriebe', re: 'Schadenmeldung Nr. 4.812: {h}', hero: '*', ic: 'amt',
  t: 'beim letzten Einsatz von {h} entstanden: Glasbruch (47 Fenster), ein Kirchturm (schief), ein Wellensittich (seelisch). Das ist der achte Kirchturm in diesem Quartal. Wir bitten um Regulierung und um ein ernstes Gespräch.',
  sig: 'Mit selbstbeteiligten Grüßen',
  o: [['Schaden bezahlen (1.300 €)', 'Bezahlt. Der Kirchturm wird gerichtet, der Wellensittich bekommt eine Therapie. Die Gemeinde bedankt sich mit Kuchen.', { kasse: -1300, ruf: 3 }],
      ['„Höhere Gewalt“ geltend machen', 'Sie argumentieren, ein Held sei „eine Art Naturereignis“. Der Pfarrer predigt am Sonntag über Sie. Es ist keine Lobrede.', { ruf: -4, verd: 3 }],
      ['{h} beteiligen (Abzug vom Gehalt)', '{h} zahlt jetzt 40 Monate lang ab. Bei jedem Einsatz wird sehr vorsichtig gerettet. Sehr, sehr vorsichtig. Im Grunde gar nicht.', { kasse: -300, streik: 8, st: -3 }]],
  miss: ['Die Haftpflichtkasse hat den Vertrag gekündigt. Der nächste Kirchturm geht komplett auf Sie.', { kasse: -1800, ruf: -2 }] };

c.rSchurke = { from: 'Kanzlei Winkel & Zug, für Herrn „Der Würger“', re: 'Dienstaufsichtsbeschwerde wegen grober Behandlung', ic: 'schurke',
  t: 'unser Mandant wurde bei seiner Festnahme „unsanft“ behandelt und mit einem unzulässigen Wortspiel bedacht („Ausgewürgt!“). Er fühlt sich in seiner Würde verletzt und verlangt eine Entschuldigung, schriftlich und ohne Wortspiel.',
  sig: 'Mit vorzüglicher Hochachtung (wird berechnet)',
  o: [['Entschuldigung mit Gutschein (50 €)', 'Der Würger nimmt an. Der Gutschein gilt für das Gartencenter. Er will sich „etwas Beruhigendes“ kaufen.', { kasse: -50, ruf: -1 }],
      ['Ablehnen: formlos, fristlos, fruchtlos', 'Sie wenden die drei goldenen F an. Die Kanzlei schreibt zurück. Zwölf Seiten. Sie heften sie ungelesen ab, wie es der Brauch verlangt.', { ruf: 1, verd: 1 }],
      ['Deeskalationstraining für alle (450 €)', 'Die Helden sagen jetzt vor jedem Zugriff: „Ich nehme wahr, dass Sie fliehen.“ Zwei Schurken haben vor Rührung aufgegeben.', { kasse: -450, st: { all: -1 }, verd: -3, ruf: 2 }]],
  miss: ['Die Beschwerde ging durch. Der Würger bekommt 200 € Schmerzensgeld und eine Führung durchs Amt.', { kasse: -200, ruf: -3 }] };

const scripted = {
  1: ['d1boss', 'd1tuev', 'd1cape'],
  2: ['d2br', 'd2foto', 'd2din'],
  3: ['d3rente', 'd3socken', 'd3komet'],
  4: ['d4gema', 'd4iso'],
  5: ['d5tarif', 'd5press', 'p5wolf'],
  6: ['d6haushalt', 'd6abwerb', 'p6nickel'],
  7: ['d7abgas', 'd7dsgvo', 'p7mutter'],
  8: ['d8streik', 'd8lucid'],
  9: ['d9revision'],
  10: ['d10final'],
};
const perDay = d => (d === 1 ? 3 : 4);
const random = Object.keys(c).filter(k => k[0] === 'r');

/* ---------- Stufe 2: Beförderung zur Referatsleitung ---------- */
const UNH = 'Mit bösen Grüßen · Az. 0001/UNH (Ihr Zeichen, mein Zeichen)';
c.m11urkunde = { from: 'Amtsleitung, Vorzimmer', re: 'Ihre Beförderung (Zielvereinbarung anbei)', ic: 'amt',
  t: 'Sie sind jetzt Referatsleitung. Sie haben drei Untergebene, ein Fenster und Ziele. Die Ziele wurden ohne Sie vereinbart, das spart Zeit. Bitte wählen Sie Ihren Führungsstil. Die Auswahl ist verbindlich und wird im Flur ausgehängt.',
  sig: 'Mit ergebnisoffenen Grüßen',
  o: [['Führen durch Vorbild', 'Sie kommen als Erste und gehen als Letzte. Nach zwei Tagen merkt das Team: Dann muss es das ja nicht. Die Stimmung ist gut. Ihre nicht.', { streik: -6, kasse: -200 }],
      ['Führen durch Rundmail', 'Sie schreiben 14 Rundmails vor dem Mittag, jede mit „Kurze Info“ im Betreff und drei Seiten Anhang. Niemand liest sie. Alle sind informiert. Juristisch.', { verd: -5, streik: 5 }],
      ['Führen durch Abwesenheit', 'Sie hängen ein Schild an die Tür: „Bin im Termin“. Es hängt jetzt dauerhaft. Das Team arbeitet wie vorher, nur fragt es niemanden mehr. Die Zahlen steigen. Das sollte Ihnen zu denken geben.', { kasse: 400, ruf: -2 }]],
  miss: ['Sie haben keinen Stil gewählt. Im Flur hängt jetzt: „Führungsstil: ungeklärt“. Das Team führt darunter eine Strichliste.', { streik: 6 }] };
c.m11unheil = { from: 'Dr. Unheil, Erzschurke', re: 'Glückwunsch und Angebot (vertraulich)', ic: 'schurke',
  t: 'ich gratuliere zur Beförderung. Wir sollten reden, von Führungskraft zu Führungskraft. Ich biete einen Nichtangriffspakt: Ich verschone Ihre Stadt montags bis donnerstags, Sie verschonen mich mit Ihren Helden. Freitags bleibt alles wie bisher, man hat ja Traditionen. Bitte antworten Sie zügig. Ich kenne Ihre Fristen. Besser, als Ihnen lieb ist.',
  sig: UNH,
  o: [['Pakt unterschreiben (800 € „Verwaltungsgebühr“)', 'Unterschrieben. Vier Tage die Woche ist Ruhe. Dr. Unheil schickt eine Empfangsbestätigung. Sie trägt Ihren Eingangsstempel. Das kann nicht sein, der Stempel lag die ganze Zeit in Ihrer Schublade.', { kasse: -800, ruf: 5, st: { all: -2 } }],
      ['Ablehnen, mit Rechtsbehelfsbelehrung', 'Sie lehnen ab, sauber begründet auf drei Seiten. Dr. Unheil legt Widerspruch ein. Fristgerecht, formgerecht, auf Ihrem Briefpapier. Woher hat er das?', { ruf: 2, verd: 3 }],
      ['Gegenangebot: nur Dienstag bis Donnerstag', 'Er nimmt an, ohne zu zögern. Fast so, als hätte er genau dieses Gegenangebot erwartet. Fast so, als hätte er es selbst formuliert.', { ruf: 3, st: { all: -1 } }]],
  miss: ['Keine Antwort. Dr. Unheil wertet das als Zustimmung und hängt den Pakt am Rathaus aus. Mit Ihrer Unterschrift. Sie sieht echt aus. Sehr echt.', { ruf: -5, verd: 4 }] };
c.m12unheil = { from: 'Dr. Unheil, Erzschurke', re: 'Forderung: Absetzung eines Helden Ihrer Wahl', ic: 'schurke',
  t: 'zur Vertrauensbildung erwarte ich ein Zeichen. Setzen Sie einen Helden ab. Welchen, ist mir gleich, Sie kennen die Personalakten ja. Ich übrigens auch, Wort für Wort. Im Gegenzug verzichte ich auf den Angriff auf die Kfz-Zulassungsstelle. Der wäre ohnehin an der Wartezeit gescheitert.',
  sig: UNH,
  o: [['Zusagen (Absetzen geht in der Heldenakte)', 'Sie sagen zu. Dr. Unheil bedankt sich „für die gute Zusammenarbeit im Haus“. Im Haus. Das hat er geschrieben. Sie lesen es dreimal.', { verd: 3, ruf: 2 }],
      ['Verweigern: „Personalhoheit“', 'Sie verweisen auf Ihre Personalhoheit. Dr. Unheil antwortet, er respektiere das. Er habe da „ganz ähnliche Ansichten, um nicht zu sagen dieselben“.', { st: { all: 2 }, ruf: -2 }],
      ['Stattdessen den Praktikanten anbieten', 'Sie bieten Finn an. Dr. Unheil lehnt ab: Den habe er schon. Finn bestätigt das auf Nachfrage. Er dachte, das sei dieselbe Abteilung.', { streik: 3, verd: 2 }]],
  miss: ['Dr. Unheil hat die Zulassungsstelle angegriffen. Er zog eine Nummer und sitzt seitdem dort. Die Presse fragt, warum Ihr Parkausweis in seinem Auto liegt.', { ruf: -4, verd: 5 }] };
c.m13unheil = { from: 'Dr. Unheil, Erzschurke', re: 'Terminfindung (Doodle anbei)', ic: 'schurke',
  t: 'wir sollten uns persönlich treffen. Ich habe in Ihrem Kalender nachgesehen: Donnerstag, 14 Uhr, sind Sie frei. Ich auch. Das ist kein Zufall, das ist bei uns immer so. Als Ort schlage ich Ihr Büro vor. Ich habe einen Schlüssel.',
  sig: UNH,
  o: [['Termin bestätigen', 'Donnerstag, 14 Uhr. Sie sitzen allein im Büro und warten. Niemand kommt. Um 15 Uhr liegt ein Protokoll auf Ihrem Tisch: „Gespräch konstruktiv, beide Seiten einig.“ In Ihrer Handschrift.', { verd: 4, ruf: 3 }],
      ['Verlegen auf nach Feierabend', 'Dr. Unheil lehnt ab: Nach Feierabend arbeite er grundsätzlich nicht. Das habe er „hier im Haus so gelernt“.', { streik: -2, verd: 2 }],
      ['Hausverbot erteilen', 'Sie erteilen Dr. Unheil Hausverbot. Am nächsten Morgen lässt der Pförtner Sie nicht hinein. Es dauert vierzig Minuten und kostet einen neuen Dienstausweis.', { kasse: -300, ruf: -2, verd: 3 }]],
  miss: ['Der Termin fand ohne Sie statt. Laut Protokoll waren Sie trotzdem anwesend. Und haben allem zugestimmt.', { verd: 6 }] };
c.m14reise = { from: 'Reisekostenstelle', re: 'Dienstreiseantrag Dr. Unheil (zur Genehmigung durch Sie)', ic: 'amt',
  t: 'uns liegt ein Dienstreiseantrag von Herrn Dr. Unheil vor: „Vulkaninsel, 3 Tage, Zweck: Weltherrschaft (Vorbereitung)“. Kostenstelle ist Ihr Referat. Der Antrag ist bereits unterschrieben, und zwar von Ihnen: einmal als Antragsteller, einmal als Vorgesetzte Stelle. Wir bitten um Aufklärung, notfalls um eine dritte Unterschrift.',
  sig: 'Mit erstaunten Grüßen',
  o: [['Genehmigen (1.200 €, Bahn 2. Klasse)', 'Genehmigt. Zur Vulkaninsel fährt keine Bahn. Dr. Unheil reicht Taxiquittungen ein. Sie finden sie morgens in Ihrer eigenen Jackentasche.', { kasse: -1200, verd: 5 }],
      ['Ablehnen: „Dienstliches Interesse fehlt“', 'Abgelehnt. Am Abend sind Sie seltsam enttäuscht und wissen nicht, warum. Sie hatten sich auf nichts gefreut. Oder doch?', { verd: -3, streik: 2 }],
      ['Als Fortbildung umdeklarieren (600 €)', 'Aus „Weltherrschaft“ wird „Führungskräfteentwicklung“. Das geht ohne Rückfrage durch. Inhaltlich ist es auch nicht ganz falsch.', { kasse: -600, verd: 2, ruf: 2 }]],
  miss: ['Der Antrag gilt nach drei Tagen als genehmigt. Die Vulkaninsel ist gebucht. Auf Ihren Namen. Mit Ihrer Bonuskarte.', { kasse: -1500, verd: 6 }] };
c.m15final = { from: 'Personalstelle, Sachgebiet Nebentätigkeiten', re: 'Fund in Ihrer Personalakte: Nebentätigkeit „Erzschurke“', ic: 'schurke', frist: 90, nodel: 1,
  t: 'bei der Durchsicht Ihrer Akte fanden wir das Formblatt N-7, genehmigt 1998 und nie widerrufen: Nebentätigkeit „Erzschurke (Dr. Unheil)“, bis 8 Wochenstunden, außerhalb der Kernzeit. Sie verhandeln demnach seit Tagen mit sich selbst. Das ist zulässig, aber mitbestimmungspflichtig. Dr. Unheil sitzt bereits in Ihrem Büro. Genau genommen saß er dort immer. Bitte kommen Sie zu einer Einigung. Mit sich.',
  sig: 'Mit kollegialen Grüßen (an Sie beide)',
  o: [['Mir entgegenkommen: Weltherrschaft halbtags', 'Sie einigen sich mit sich auf halbtags: vormittags retten, nachmittags bedrohen, freitags ab eins macht jeder seins. Beide Seiten sprechen von einem fairen Kompromiss. Es ist dieselbe Seite. Das Protokoll unterschreiben Sie doppelt.', { ruf: 6, verd: -8, kasse: 1500 }],
      ['Hart bleiben (gegen mich)', 'Sie bleiben hart. Dr. Unheil auch. Nach neun Stunden geben Sie nach, und zwar beide gleichzeitig. Die Nebentätigkeit ruht. Sie fehlt Ihnen sofort. Die Stadt ist sicher, vor allem vor Ihnen.', { ruf: 10, st: { all: 4 }, kasse: -800 }],
      ['Vertagen (einvernehmlich, mit mir)', 'Sie vertagen sich. Einstimmig. Der nächste Termin ist in sechs Wochen. Sie haben beide zugesagt und werden beide absagen. Bis dahin gilt der Zwischenbescheid. Den haben Sie sich selbst geschickt.', { verd: -4, streik: -4, ruf: 2 }]],
  miss: ['Sie sind zur Verhandlung mit sich selbst nicht erschienen. Dr. Unheil schon. Er hat gewonnen. Sie gratulieren sich nicht.', { ruf: -10, verd: 8 }] };

c.xziel = { from: 'Controlling', re: 'Kennzahl „Gerettete je Vollzeitstelle“ unter Plan', ic: 'norm',
  t: 'Ihr Referat rettet 0,7 Personen je Vollzeitstelle und Tag. Der Plan sieht 0,9 vor. Bitte legen Sie Maßnahmen dar oder ändern Sie die Zählweise.',
  sig: 'Mit kennzahlenbasierten Grüßen',
  o: [['Zählweise ändern (Haustiere zählen mit)', 'Ab sofort zählt jeder Dackel. Die Kennzahl steigt auf 2,4. Das Controlling lobt die „Trendwende“ und fragt nicht nach.', { ruf: 3, verd: 4 }],
      ['Maßnahmenplan, 40 Seiten (300 €)', 'Sie liefern 40 Seiten mit Ampelfarben. Alle Ampeln stehen auf Gelb. Gelb kann man nicht widerlegen.', { kasse: -300, verd: -3 }],
      ['Dem Team die Schuld geben', 'Sie leiten die Mail weiter, mit „z. K. und Erledigung“. Das Team erledigt nichts, nimmt es aber zur Kenntnis. Persönlich.', { streik: 7, verd: -2 }]],
  miss: ['Ohne Antwort hat das Controlling selbst gerechnet. Demnach existiert Ihr Referat rechnerisch nicht mehr.', { ruf: -4, verd: 3 }] };
c.xdez = { from: 'Haushaltsstelle', re: 'Dezemberfieber: 4.000 € Restmittel, verfallen heute', ic: 'amt',
  t: 'in Ihrem Titel liegen noch 4.000 €. Was heute nicht ausgegeben ist, verfällt und fehlt Ihnen nächstes Jahr. Wir empfehlen nichts. Wir weisen nur darauf hin. Dringend.',
  sig: 'Mit haushälterischen Grüßen',
  o: [['Sinnlos ausgeben (Beamer, 9 Stück)', 'Neun Beamer. Sie haben keinen Raum mit freier Wand. Aber die Mittel sind „abgeflossen“, und nächstes Jahr gibt es wieder genauso viele.', { ruf: -1, verd: 3, kasse: 300 }],
      ['Ehrlich zurückgeben', 'Sie geben das Geld zurück. Ihr Budget fürs nächste Jahr wird um genau diesen Betrag gekürzt, „weil Sie es ja nicht brauchen“. Sie waren ehrlich. Das wird Ihnen eine Lehre sein.', { kasse: -600, verd: -6 }],
      ['Alles in Ausrüstung stecken', 'Capes, Helme, Stiefel, alles auf einmal bestellt, Lieferung „noch dieses Jahr“. Es kommt im März. Aber es kommt.', { gear: { all: 10 }, verd: 1 }]],
  miss: ['Die Mittel sind verfallen. Nächstes Jahr bekommen Sie 4.000 € weniger. Die Haushaltsstelle nennt das „Anreiz“.', { kasse: -500 }] };
c.xbeschw = { from: 'Herr Bräsig, Ihr Nachfolger', re: 'Beschwerde über die Referatsleitung (an die Referatsleitung)', ic: 'buerger',
  t: 'ich möchte mich über meine vorgesetzte Stelle beschweren. Laut Dienstweg ist die Beschwerde bei der vorgesetzten Stelle einzureichen. Das sind Sie. Ich bitte um neutrale Prüfung und um Verständnis, dass ich Sie dabei nicht grüße.',
  sig: '',
  o: [['Beschwerde prüfen und abweisen', 'Sie prüfen gewissenhaft und stellen fest, dass Sie sich nichts vorzuwerfen haben. Herr Bräsig bekommt den Bescheid mit Rechtsbehelfsbelehrung. Der Widerspruch wäre bei Ihnen einzulegen.', { streik: 6, verd: -2 }],
      ['Der Beschwerde stattgeben', 'Sie geben der Beschwerde gegen sich statt und rügen sich schriftlich. Die Rüge kommt in Ihre Akte. Herr Bräsig ist so verblüfft, dass er zwei Tage lang arbeitet.', { streik: -6, ruf: 2, kasse: 300 }],
      ['Mediation mit Klangschale (900 €)', 'Nach drei Stunden haben Sie beide „gehört, was der andere braucht“. Er braucht einen anderen Chef. Sie brauchen 900 € zurück.', { kasse: -900, streik: -3 }]],
  miss: ['Herr Bräsig hat die nächste Instanz angerufen. Die nächste Instanz ist im Urlaub, hat aber vorsorglich Ihnen die Schuld gegeben.', { streik: 8, verd: 3 }] };
c.xagil = { from: 'Stabsstelle Transformation', re: 'Ihr Referat wird agil (ab Montag, verbindlich)', ic: 'norm',
  t: 'im Rahmen von „Amt 2030“ arbeitet Ihr Referat ab Montag agil. Bitte benennen Sie einen Product Owner für die Weltrettung. Die Stehpulte kommen im dritten Quartal. Bis dahin stehen Sie bitte ohne.',
  sig: 'Mit iterativen Grüßen',
  o: [['Daily einführen (9 Uhr, 90 Minuten)', 'Das Daily dauert 90 Minuten, im Stehen. Am dritten Tag setzt sich Gigaman, aus Protest und weil der Akku leer ist. Die Stabsstelle meldet „hohe Beteiligung“.', { streik: 7, ruf: 2 }],
      ['Klebezettel kaufen, sonst nichts ändern (80 €)', 'Die Wand ist jetzt bunt. Auf jedem Zettel steht ein Vorgang, der vorher in einer Akte stand. Die Stabsstelle macht ein Foto für den Newsletter.', { kasse: -80, ruf: 3 }],
      ['Widerspruch: „Wir sind hoheitlich“', 'Sie schreiben, Weltrettung sei hoheitliches Handeln und daher nicht iterativ. Die Stabsstelle zieht sich zur Beratung zurück. Voraussichtlich bis 2030.', { verd: 2, streik: -3 }]],
  miss: ['Sie wurden in Abwesenheit zum Scrum Master ernannt. Das Zertifikat kostet 1.100 € und ist Pflicht.', { kasse: -1100 }] };
c.xpark = { from: 'Innerer Dienst', re: 'Ihr Parkplatz mit Namensschild', hero: 'mett', ic: 'amt',
  t: 'als Referatsleitung steht Ihnen Parkplatz 3 zu. Dort parkt seit 2009 das MettMobil. MettMan verweist auf Gewohnheitsrecht und auf den Ölfleck, der „seiner“ sei. Bitte entscheiden Sie in eigener Sache.',
  sig: 'Mit ordnungsgemäßen Grüßen',
  o: [['Auf dem Parkplatz bestehen', 'Das Schild wird montiert. MettMan parkt jetzt quer davor, „nur kurz“, seit vier Tagen. Der Ölfleck ist größer geworden.', { st: -4, streik: 4, ruf: 1 }],
      ['Großzügig verzichten', 'Sie verzichten und erwähnen das in jeder Besprechung. MettMan bringt Ihnen ein Mettbrötchen. Es liegt auf Ihrem Stuhl. Ohne Teller.', { st: 4, streik: -3 }],
      ['Den Parkplatz an MettMan vermieten', 'MettMan zahlt 90 € im Monat für einen Platz, auf dem er schon stand. Er hat unterschrieben, ohne zu lesen. Jetzt sind Sie wirklich Führungskraft.', { kasse: 450, st: -2, verd: 2 }]],
  miss: ['Der Innere Dienst hat den Platz anderweitig vergeben. Sie und MettMan parken jetzt beide im Halteverbot.', { kasse: -200, st: -2 }] };
c.xsemi = { from: 'Fortbildungsreferat', re: 'Pflichtseminar „Wertschätzend abmahnen“ (2 Tage, Bad Salzuflen)', ic: 'norm',
  t: 'Führungskräfte Ihrer Besoldungsgruppe müssen das Seminar „Wertschätzend abmahnen“ nachweisen. Inhalte: Ich-Botschaften, Sandwich-Methode, Rechtsfolgen. Rollenspiele sind verpflichtend, Humor ist nicht vorgesehen.',
  sig: 'Mit achtsamen Grüßen',
  o: [['Hinfahren (700 €)', 'Zwei Tage Stuhlkreis. Sie lernen die Sandwich-Methode: Lob, Abmahnung, Lob. Zurück im Amt wenden Sie sie an. Herr Bräsig hat nur das Brot gehört.', { kasse: -700, streik: -5 }],
      ['Finn hinschicken', 'Finn kommt mit Zertifikat zurück und mahnt seitdem wertschätzend ab. Vor allem Sie. Auf TikTok.', { ruf: -3, streik: -2 }],
      ['Online nebenher laufen lassen', 'Das Seminar läuft im Hintergrund, Kamera aus. Bei der Abschlussfrage sind Sie nicht da. Bestanden haben Sie trotzdem. Alle bestehen.', { verd: 2 }]],
  miss: ['Ohne Nachweis dürfen Sie nicht mehr abmahnen. Das Team hat es am selben Tag erfahren. Vom Fortbildungsreferat. Per Rundmail.', { streik: 7 }] };
c.xurlaub = { from: 'Gabi Wesselmann, Zimmer 214', re: 'Urlaubsantrag (Brückentag, eingereicht 2019)', ic: 'gabi',
  t: 'ich habe für den Brückentag Urlaub beantragt. Das war 2019. Der Antrag liegt seitdem in Ihrem Eingang, genauer gesagt in dem Ihres Vorgängers. Den Locher vermisse ich übrigens auch noch. Ich erwähne das nur.',
  sig: 'Mit Grüßen aus Zimmer 214',
  o: [['Genehmigen', 'Genehmigt. Frau Wesselmann nimmt den Brückentag und hängt drei Wochen dran, „wegen der Überstunden seit 2019“. Rechnerisch stimmt das.', { streik: -6, kasse: -300 }],
      ['Ablehnen: „dienstliche Belange“', 'Abgelehnt. Frau Wesselmann nickt und ist am Brückentag krank. Mit Attest. Vom Betriebsarzt, ihrem Schwager.', { streik: 5, verd: 1 }],
      ['Brückentag für alle streichen, „aus Fairness“', 'Niemand bekommt frei. Das ist gerecht und wird Ihnen genau so ausgelegt. Im Flur hängt eine Karikatur. Sie sind gut getroffen.', { streik: 9, kasse: 500 }]],
  miss: ['Der Antrag gilt nach fünf Jahren als genehmigt. Rückwirkend. Mit Zinsen in Form von Urlaubstagen.', { streik: 3, kasse: -400 }] };
c.xpresse = { from: 'BLITZ-BLATT, Ressort Karriere', re: 'Porträt „Deutschlands härteste Führungskraft“', ic: 'presse',
  t: 'wir porträtieren Führungskräfte, über die sich das Team anonym bei uns beschwert hat. Sie wurden dreimal genannt, bei drei Untergebenen. Möchten Sie sich äußern? Ein Foto haben wir schon.',
  sig: 'Mit investigativen Grüßen',
  o: [['Interview geben', 'Sie sagen: „Meine Tür steht immer offen.“ Das Blatt druckt daneben ein Foto Ihrer Tür. Mit dem Schild „Bin im Termin“.', { ruf: -3, st: { all: 1 } }],
      ['Team zum Gruppenfoto antreten lassen', 'Alle lächeln. Finn hält ein Schild hoch, das man erst im Druck lesen kann. Das Blatt hat es vergrößert.', { ruf: -2, streik: 5 }],
      ['Schweigegeld (600 €)', 'Das Porträt erscheint nicht. Dafür eines über „Deutschlands großzügigste Führungskraft“. Sie wissen, was es gekostet hat.', { kasse: -600, ruf: 4, verd: 3 }]],
  miss: ['Das Porträt erschien ohne Ihre Stellungnahme. Dafür mit einer vom Team.', { ruf: -6, streik: 3 }] };

const team = {
  braesig: { name: 'Herr Bräsig', sub: 'Ihr Nachfolger auf Ihrem alten Stuhl. Macht alles wie Sie, nur langsamer.', ic: 'buerger', l: 60 },
  gabi: { name: 'Gabi Wesselmann', sub: 'Zimmer 214, im Haus seit 1994. Vermisst einen Locher.', ic: 'gabi', l: 55 },
  finn: { name: 'Finn', sub: 'Praktikant, Social Media. Duzt alle, auch Schriftsätze.', ic: 'finn', l: 70 },
};
const boss = [
  { id: 'ueber', l: 'Überstunden anordnen („Ehrensache“)', d: 'Unbezahlt. Bringt Geld, kostet Laune.', fx: { kasse: 450 }, dl: -18,
    r: { braesig: 'Herr Bräsig bleibt bis 19 Uhr und schafft in dieser Zeit so viel wie sonst bis 11.', gabi: 'Frau Wesselmann bleibt. Sie notiert die Minuten in einem Heft. Das Heft ist Band 4.', finn: 'Finn bleibt und streamt es. Titel: „POV: Dein Chef kennt das Arbeitszeitgesetz nicht“.' } },
  { id: 'schuld', l: 'Schuld delegieren (Aktenvermerk)', d: 'Senkt den Verdacht. Es war jemand anderes.', fx: { verd: -6 }, dl: -22,
    r: { braesig: 'Der Vermerk lautet: „Fehler entstand auf Sachbearbeitungsebene“. Herr Bräsig liest ihn zweimal. Die Sachbearbeitungsebene ist er.', gabi: 'Frau Wesselmann unterschreibt die Kenntnisnahme. Mit dem Zusatz „unter Protest“ und einem sehr spitzen Bleistift.', finn: 'Finn übernimmt sofort die Verantwortung. Er wusste nicht, wofür. Er fand das Wort gut.' } },
  { id: 'lob', l: 'Lob einstreichen', d: 'Die Idee war nicht von Ihnen. Der Ruf schon.', fx: { ruf: 3 }, dl: -14,
    r: { braesig: 'In der Runde bei der Amtsleitung sagen Sie „wir haben“. Gemeint ist „ich habe“. Gemacht hat es Herr Bräsig.', gabi: 'Frau Wesselmanns Ablagesystem heißt jetzt „Methode Referatsleitung“. Sie hat es 1996 erfunden.', finn: 'Finns Video hat zwei Millionen Aufrufe. Im Bericht steht Ihr Name. Finn steht unter „Technik“.' } },
  { id: 'obst', l: 'Obstkorb hinstellen (120 €)', d: 'Hebt die Laune. Es sind vor allem Äpfel.', fx: { kasse: -120 }, dl: 16,
    r: { braesig: 'Herr Bräsig nimmt die Banane und bedankt sich. Per Formblatt.', gabi: 'Frau Wesselmann fragt, ob der Korb das Gehalt ersetzen soll. Sie nimmt trotzdem zwei Äpfel. Für später.', finn: 'Finn postet den Korb. „Benefits“, mit Lachsmiley. Nett gemeint ist das nicht, aber er ist besser gelaunt.' } },
];
const lvl2 = {
  urkunde: '<b>Sie werden befördert: Referatsleitung.</b><br>Fünf weitere Arbeitstage, drei Untergebene, ein Fenster. Dazu Tapete in Bordeaux und Jazz auf dem Flur, beides aus Ihrem Budget.<br><br>Neu im Dienst:<br>· Programm <b>Team</b>: führen (der Fachbegriff lautet anders)<br>· Knopf <b>Delegieren</b> an jedem Vorgang (Taste D)<br>· Knopf <b>Absetzen</b> in der Heldenakte<br><br>Außerdem möchte Dr. Unheil Sie sprechen. Er klingt vertraut.',
  over: '{n} hat eine Überlastungsanzeige gestellt. Dreifach, mit Durchschlag an den Personalrat. Ihr Name steht elfmal darin.',
  fire: 'Sie überreichen das Formblatt „Einvernehmliche Trennung (einseitig)“. {n}: unterschreibt nach dem Hinweis, dass die Alternative ein Mitarbeitergespräch wäre. Der Spind wird bis Feierabend geräumt.',
  del: ['Wird erledigt. Irgendwie.', 'Das war früher Ihr Job, oder?', 'Ich mach das. Aber ich merke mir das.'],
  nodel: 'Niemand im Team ist noch belastbar genug zum Delegieren. Versuchen Sie es mit einem Obstkorb.',
  ranks: [
    { min: 380, t: 'Staatssekretär*in a. D.', s: 'Sie wurden so weit befördert, dass Sie niemandem mehr schaden können. Volle Bezüge, kein Aufgabenbereich. Dr. Unheil gratuliert als Erster. Er steht direkt neben Ihnen. Im Spiegel.' },
    { min: 280, t: 'Abteilungsleitung (kommissarisch, auf Dauer)', s: 'Man traut Ihnen mehr zu. Mehr Leute vor allem. Ihre Nebentätigkeit bleibt genehmigt, sie gilt jetzt als „Drittmittelprojekt“.' },
    { min: 180, t: 'Referatsleitung auf Bewährung', s: 'Das Team hat Sie beurteilt. Der Bogen hatte fünf Stufen. Für Sie wurde eine sechste ergänzt. Handschriftlich.' },
    { min: -1e9, t: 'Zurück an den alten Schreibtisch', s: 'Die Beförderung wurde „im gegenseitigen Einvernehmen“ zurückgenommen. Auf Ihrem alten Stuhl sitzt Herr Bräsig. Er steht nicht auf.' },
  ],
};
const scripted2 = { 11: ['m11urkunde', 'm11unheil'], 12: ['m12unheil'], 13: ['m13unheil'], 14: ['m14reise'], 15: ['m15final'] };
Object.assign(scripted, scripted2);
const random2 = Object.keys(c).filter(k => k[0] === 'x');

const finale = {
  ok: '{top} geht allein ins Rathaus. Nach einer Stunde kommt Dr. Unheil heraus, gefesselt mit Aktenschnur. Die Ordner stehen wieder richtig, sogar die mit „Sch“. Die Stadt hat einen neuen Liebling. Und Sie haben 3.000 € gespart.',
  bad: '{top} geht allein ins Rathaus. Die Ausrüstung versagt schon im Treppenhaus. Dr. Unheil sortiert in Ruhe zu Ende und nimmt die Stempel mit. Das Standesamt traut seitdem nur noch nach Postleitzahl.',
};

/* ---------- Schnippy ---------- */
const klammer = {
  splash: ['Anscheinend möchten Sie spielen. Haben Sie das beantragt?', 'Sie zögern. Das ist die richtige Einstellung für den öffentlichen Dienst.', 'Klicken Sie ruhig. Ich protokolliere nur.'],
  tut: ['Guten Tag! Ich bin Schnippy, Ihr gesetzlich vorgeschriebener Assistenzheld. Anscheinend möchten Sie arbeiten. Mutig.',
        'Gleich trudeln Vorgänge ein. Jeder hat eine Frist. Klicken Sie eine Antwort an, bevor der Balken voll ist. Sonst entscheidet das Schicksal. Das Schicksal entscheidet schlecht.',
        'Oben stehen Kasse, Ruf, Verdacht und Streiklaune. Ist die Kasse leer, der Ruf weg oder ein roter Balken voll, endet Ihre Probezeit. Ich sag’s nur.',
        'Links liegen Ihre Programme: Heldenakte, Pressestelle, Merch und Kleinkram-Anzeigen. Damit verdienen Sie Geld. Oder Sie geben es schneller aus. Viel Erfolg. Ich schaue zu.'],
  tips: ['Tipp: Kaputte Ausrüstung führt zu kaputten Einsätzen. Kaputte Einsätze führen zu kaputter Kasse. Ich hätte das als Diagramm.',
         'Tipp: Beliebte Helden verkaufen mehr Socken. Beliebt wird man in der Pressestelle. Oder durch Leistung, aber das dauert.',
         'Tipp: Im Fundus liegt Zeug, das niemand braucht. Bei den Kleinkram-Anzeigen gibt es Leute, die genau das suchen.',
         'Tipp: Bestechung wirkt schnell. Die Innenrevision wirkt langsam, aber gründlich.',
         'Anscheinend schauen Sie mich an, statt zu arbeiten. Ich fühle mich geschmeichelt und melde es trotzdem.',
         'Wussten Sie schon? Jedes Formular hat ein Formular, mit dem man es beantragt.',
         'Ich war früher eine ganz normale Büroklammer. Dann kam das Cape. Die Maske ist wegen des Datenschutzes.',
         'Tipp: Wer die IG Cape & Trikot ignoriert, lernt ihre Trillerpfeifen kennen.',
         'Speichern können Sie unter „Datei“. Ein Ausdruck für die Akte ist trotzdem anzufertigen.',
         'Sie machen das gut. Das ist keine Wertung, nur eine Floskel aus meinem Baukasten.'],
  neu: ['Sie haben Post. Freuen Sie sich nicht zu früh.', 'Ein neuer Vorgang. Er riecht nach Arbeit.', 'Da will jemand etwas von Ihnen. Wie jeden Tag.', 'Eingang vermerkt. Die Frist läuft. Ich sag’s nur.'],
  eng: ['Die Frist läuft ab. Ich möchte nicht drängeln. Doch, möchte ich.', 'Noch wenige Sekunden. Soll ich würfeln?', 'Der Balken ist gleich voll. Ich bereite schon mal den Vermerk vor.'],
  miss: ['Frist versäumt. Ich habe es kommen sehen und nichts gesagt. Das ist mein Stil.', 'Das war eine Frist. Jetzt ist es ein Vermerk.', 'Fristversäumnis. Ich trage es ein. In Schönschrift.'],
  arm: ['Die Kasse ist im Minus. Anscheinend versuchen Sie, pleitezugehen. Brauchen Sie dabei Hilfe?', 'Ihr Kontostand ist jetzt ein Fall für die Kunstförderung: sehr abstrakt.'],
  verd: ['Die Innenrevision hat Ihren Namen gegoogelt. Ich habe ihr geholfen, ihn richtig zu schreiben.', 'Der Verdacht steigt. Ich würde jetzt Belege sortieren. Oder schreddern. Ich bin da neutral.'],
  streik: ['Im Flur wird gesungen. Es ist kein Geburtstagslied.', 'Die Streiklaune ist hoch. Auf dem Kopierer liegt ein Stapel Flugblätter. Mit Ihrem Foto.'],
  gut: ['Das lief ordentlich. Ich bin so überrascht wie Sie.', 'Ein Erfolg! Ich hefte ihn ab, damit wir ihn wiederfinden.', 'Sauber gelöst. Sagen Sie es nicht weiter, sonst erwartet man das öfter.'],
  mies: ['Autsch. Das kommt in die Akte.', 'Ich hätte anders entschieden. Aber mich fragt ja keiner.', 'Das war teuer. Soll ich Ihnen zeigen, wo der Fundus ist?'],
  abend: ['Feierabend. Sie können noch in Ruhe Programme benutzen. Unbezahlt, versteht sich.', 'Der Tag ist geschafft. Morgen kommt derselbe noch mal, nur schlimmer.'],
  app: { akte: 'Die Heldenakte. Der grüne Balken ist die Beliebtheit, der blaue die Ausrüstung. Ist der blaue leer, wird es teuer.',
         presse: 'Die Pressestelle. Hier kaufen Sie Beliebtheit. Offiziell heißt das „Kommunikation“.',
         merch: 'Merch. Je beliebter der Held, desto mehr Socken. Verhandeln Sie mit Frau Li. Sie ist besser vorbereitet als Sie.',
         klein: 'Kleinkram-Anzeigen. Oben wird der Fundus zu Geld, unten kaufen Sie gebraucht. Beides endet mit der Frage nach dem letzten Preis.',
         team: 'Ihr Team. Offiziell führen Sie hier. Inoffiziell auch, man nennt es nur anders. Zwei Maßnahmen pro Tag, danach greift die Fürsorgepflicht.',
         post: 'Die Post. Hier landet alles, was kein Vorgang ist und trotzdem Zeit kostet. Manches davon verkauft Ihnen etwas.' },
  post: ['Sie haben Post. Freuen Sie sich nicht zu früh.', 'Neue Nachricht im Programm „Post“. Der Betreff ist in Großbuchstaben. Das ist nie gut.', 'Es ist Post da. Ich habe sie nicht gelesen. Ich habe sie überflogen. Gründlich.'],
  save: 'Spielstand gesichert. Ein Ausdruck für die Akte ist dennoch anzufertigen.',
};

const over = {
  pleite: { t: 'HAUSHALTSSPERRE', s: 'Ihr Konto ist so leer, dass das Finanzministerium es als Mahnmal nutzt. Die Helden wurden an einen Freizeitpark verliehen. Sie selbst an die Poststelle.' },
  ruf: { t: 'DIENSTSTELLE AUFGELÖST', s: 'Niemand vertraut dem Amt mehr. Es wird in ein Bürgerbüro umgewandelt. Öffnungszeiten: dienstags 9 bis 9:30 Uhr, nur mit Termin.' },
  verd: { t: 'DIE STAATSANWALTSCHAFT IST DA', s: 'Herr Knauser hat alles gefunden. Auch das, was Sie selbst vergessen hatten. Sie werden versetzt. Nach Bielefeld. Falls es das gibt.' },
  streik: { t: 'GENERALSTREIK', s: 'Die Helden haben die Arbeit niedergelegt. Die Welt geht unter, aber tariflich abgesichert. Auf dem letzten Flugblatt steht Ihr Name. Falsch geschrieben.' },
};

const ranks = [
  { min: 330, t: 'Verbeamtung auf Lebenszeit', s: 'Besoldungsgruppe A 13, Pension gesichert. Sie müssen nie wieder etwas leisten. Herzlichen Glückwunsch, Sie haben das System durchgespielt.' },
  { min: 240, t: 'Entfristung', s: 'Ihr Vertrag gilt jetzt unbefristet. Ihr Schreibtisch bekommt ein Namensschild. Es ist falsch geschrieben, aber laminiert.' },
  { min: 150, t: 'Kettenvertrag (plus 6 Monate)', s: 'Man ist „im Großen und Ganzen nicht unzufrieden“. Das ist das höchste Lob, das dieses Haus vergibt.' },
  { min: -1e9, t: 'Versetzung in die Poststelle', s: 'Sie haben sich „stets bemüht“. Jeder, der Arbeitszeugnisse lesen kann, weiß, was das heißt.' },
];

const days = ['Mo', 'Di', 'Mi', 'Do', 'Fr', 'Mo', 'Di', 'Mi', 'Do', 'Fr', 'Mo', 'Di', 'Mi', 'Do', 'Fr'];
const okBtn = ['Zur Kenntnis genommen', 'Abheften', 'Na toll.', 'OK', 'Vermerkt', 'Weiter im Text', 'Aha.'];

/* ---------- FristFuchs24: dubioser Newsletter, verkauft Zwischenbescheide ---------- */
const ff = {
  p1: 500, verd: 3,
  from: 'FristFuchs24 &lt;noreply@fristfuchs24.biz&gt;',
  small: 'Sie erhalten diese Nachricht, weil Sie eine Behörde sind oder kennen.',
  mail: [
    { ff: 1, ic: 'fuchs', from: 'FristFuchs24 &lt;noreply@fristfuchs24.biz&gt;', re: 'Sachbearbeiter HASSEN diesen Trick (Nr. 4 ist sogar erlaubt)',
      t: 'Hallo {{Vorname}},<br>Sie haben diesen Newsletter abonniert, indem Sie existieren. Danke dafür.<br><br>Fristen sind nur ein Mindset. Mit einem <b>Zwischenbescheid</b> teilen Sie dem Absender mit, dass sein Anliegen eingegangen ist. Mehr teilen Sie nicht mit. Die Frist beginnt von vorn. Behörden machen das seit 1871 kostenlos. Bei uns kostet es nur Geld.<br><br>Bezahlt wird bequem per Umwidmung. Sie müssen nichts verstehen.<br><br>Ihr Coach Kevin<br><small>Zertifizierter Fristen-Coach (Zertifikat selbst ausgestellt, nach DIN A4)</small>',
      yes: 'Zum Angebot', no: 'Später (wir fragen wieder)' },
    { ff: 1, ic: 'fuchs', from: 'FristFuchs24 &lt;noreply@fristfuchs24.biz&gt;', re: 'Wir vermissen Sie (seit 4 Tagen, 2 Stunden, 11 Minuten)',
      t: 'Hallo {{Vorname}},<br>unser System meldet: Bei Ihnen laufen Fristen. Einfach so. Ohne uns.<br><br>Das tut uns weh, und wir sind ein Unternehmen. Deshalb haben wir Ihren Warenkorb schon gefüllt und Ihre Zustimmung vorsorglich vermutet.<br><br>Übrigens: Ihre Abmeldung vom Newsletter haben wir erhalten. Sie befindet sich in Bearbeitung. Wir schicken Ihnen dazu einen Zwischenbescheid.<br><br>Ihr Coach Kevin<br><small>Jetzt auch als Podcast: „Wegatmen – der Fristen-Talk“</small>',
      yes: 'Warenkorb ansehen', no: 'Später (wir fragen wieder)' },
  ],
  what: 'Setzt die Frist eines Vorgangs auf null. Einmal je Vorgang. Der Absender erfährt, dass man sich kümmert. Wer und wann, erfährt er nicht.',
  hot: 'NUR NOCH 3 STÜCK! 14 andere Sachbearbeitungen sehen sich dieses Angebot gerade an. Eine davon sitzt neben Ihnen.',
  abo: 'Ja, ich will das Abo „Fristlos glücklich“ (kündbar per Brieftaube, Kündigungsfrist: gestern)',
  full: 'mehr passt nicht in die Schublade.',
  no: 'Nein danke, ich versäume gern Fristen und enttäusche mein Umfeld',
  unsub: 'Ihre Abmeldung war erfolgreich.<br><br>Zur Bestätigung haben wir Sie für drei weitere Newsletter angemeldet: „Fristen-Hacks täglich“, „Fristen-Hacks stündlich“ und „Kevin privat“.',
  payer: 'Finanzamt Mitte, Kasse 3 <small>(über Ihr Dienstkonto, merkt keiner)</small>',
  addr: 'bc1qfr1stfuchs24amtsh1lfe0kev1n7x',
  kurs: 'Kurs nach Gefühl',
  zweck: 'Büromaterial (Locher, div.)',
  steps: ['Mittel werden umgewidmet … erledigt', 'Beleg wird rückdatiert … erledigt', 'Blockchain wird informiert … Block 3 von 6', 'Blockchain hat Rückfragen … ignoriert', 'Zwischenbescheid wird gefaxt … angekommen'],
  done: ['Der Zwischenbescheid liegt in Ihrer Schublade. Auf der Quittung steht „Büromaterial“. Technisch gesehen ist Papier Büromaterial.<br><br>An jedem Vorgang gibt es jetzt den Knopf <b>Wegatmen</b> (Taste W).',
    'Drei Zwischenbescheide liegen in Ihrer Schublade. Das Sparpaket hat Ihnen exakt nichts gespart. Coach Kevin nennt das „Preisstabilität“.<br><br>An jedem Vorgang gibt es jetzt den Knopf <b>Wegatmen</b> (Taste W).'],
  kzb: ['Weggeatmet. Der Absender hat jetzt ein Schreiben, in dem steht, dass er ein Schreiben bekommt.', 'Zwischenbescheid raus. Inhaltlich leer, formal einwandfrei. So mag ich das.', 'Die Frist läuft neu. Das Problem ist dasselbe, aber es hat jetzt ein Aktenzeichen mehr.', 'Einatmen. Ausatmen. Abheften. Sie lernen schnell.'],
  kno: ['Abgelehnt. FristFuchs24 wertet das als „vielleicht“.', 'Sie haben das Fenster geschlossen. Kevin hat es gemerkt. Kevin merkt alles.', 'Kein Kauf. Der Warenkorb bleibt für Sie gefüllt, bis einer von Ihnen in Rente geht.'],
  kabo: 'Das Häkchen lässt sich nicht entfernen. Laut AGB ist es „dekorativ“. Ich habe die AGB gelesen. Alle 412 Seiten.',
};

/* ---------- Post ---------- */
const mails = {
  ff0: ff.mail[0], ff1: ff.mail[1],
  it: { from: 'IT-Referat, Benutzerservice', re: 'Ihr Passwort läuft in 0 Tagen ab',
    t: 'Sehr geehrte Nutzerin, sehr geehrter Nutzer,<br>Ihr Passwort ist abgelaufen. Das neue Passwort muss 14 Zeichen haben, davon ein Sonderzeichen, ein Umlaut und ein Gefühl. Es darf keinem der letzten 24 Passwörter ähneln, auch nicht im Klang.<br><br>Bitte ändern Sie es über das Selbstbedienungsportal. Das Portal erreichen Sie nach Anmeldung mit Ihrem Passwort.<br><br>Diese Nachricht wurde automatisch erstellt und ist ohne Zuständigkeit gültig.', btn: 'Zettel unter die Tastatur' },
  kantine: { from: 'Kantine „Zum Dienstweg“', re: 'Speiseplan KW 14 (geändert, 3. Fassung)',
    t: 'Liebe Kolleginnen und Kollegen,<br><br><b>Mo</b> Mettbrötchen (aus aktuellem Anlass nur mit Dienstausweis)<br><b>Di</b> Eintopf „Querschnitt“<br><b>Mi</b> Schnitzel Wiener Art nach DIN 10508, Beilage nach Aktenlage<br><b>Do</b> wie Mittwoch, nur kälter<br><b>Fr</b> Fisch. Welcher, wird geprüft.<br><br>Die vegetarische Alternative ist täglich die Beilage. Der Salat entfällt bis zur Klärung.', btn: 'Mahlzeit' },
  locher: { from: 'Gabi Wesselmann, Zimmer 214', re: 'WER HAT MEINEN LOCHER (an: Alle, Alle-2, Alle-alt)',
    t: 'Hallo zusammen,<br>mein Locher ist weg. Grau, schwer, mit „GABI“ in Tipp-Ex. Er stand seit 1994 links neben dem Telefon.<br><br>Ich unterstelle niemandem etwas. Ich stelle nur fest, dass er weg ist, seit ein gewisser Held seinen Spind geräumt hat.<br><br>Bitte nicht „an alle“ antworten.<br><br><small>37 Personen haben an alle geantwortet.</small>', btn: 'An alle antworten' },
  abwesend: { from: 'Amtsleitung (Abwesenheitsnotiz)', re: 'Automatische Antwort: Ich bin nicht im Haus',
    t: 'Sehr geehrte Damen und Herren,<br>ich befinde mich bis auf Weiteres in einer Klausurtagung zum Thema „Erreichbarkeit“. Ihre Nachricht wird weder gelesen noch weitergeleitet.<br><br>In dringenden Fällen wenden Sie sich an meine Vertretung. Meine Vertretung ist auf derselben Klausurtagung.<br><br>Sie haben mir gar nicht geschrieben? Dann betrachten Sie dies als vorsorgliche Abwesenheit.', btn: 'Zur Kenntnis' },
  glueck: { from: 'Amtsleitung (Serienbrief)', re: 'Herzlichen Glückwunsch, «Anrede» «Nachname»',
    t: 'Sehr geehrte*r «Anrede» «Nachname»,<br>zu Ihrer Beförderung gratuliere ich Ihnen persönlich.<br><br>Mit der neuen Aufgabe wächst Ihre Verantwortung. Ihr Gehalt wächst zum nächstmöglichen Stichtag, der noch festgelegt wird. Ihr Büro bleibt dasselbe, bekommt aber ein anderes Türschild, sobald die Schilderstelle wieder besetzt ist.<br><br>Bitte sehen Sie von Rückfragen ab. Dieses Postfach wird nicht gelesen.', btn: 'Gerührt abheften' },
  unheil: { ic: 'schurke', from: 'Dr. Unheil (gesendet von Ihrem Arbeitsplatz)', re: 'WG: WG: AW: Bitte um Rückruf',
    t: 'Guten Tag,<br>bitte rufen Sie mich zurück. Sie erreichen mich unter Ihrer Durchwahl. Falls besetzt ist: Das sind Sie.<br><br>Diese Nachricht wurde von Ihrem Rechner gesendet, während Sie in der Kantine waren. Laut Kantine waren Sie nicht in der Kantine.<br><br>Dr. Unheil<br><small>Von meinem Diensttelefon gesendet. Also von Ihrem.</small>', btn: 'Das kann nicht sein' },
  umfrage: { from: 'Stabsstelle Betriebsklima', re: 'Anonyme Mitarbeiterbefragung (Ihre Personalnummer: 0001)',
    t: 'Liebe Sachbearbeitung,<br>wie zufrieden sind Sie? Bitte antworten Sie ehrlich. Die Befragung ist anonym. Wir haben sie nur an Sie geschickt.<br><br>Frage 1 von 94: Würden Sie Ihren Arbeitsplatz einem Feind empfehlen?<br><br>Die Ergebnisse werden in einem Workshop aufbereitet, in einem Bericht zusammengefasst und anschließend im Intranet nicht gefunden.', btn: 'Sehr zufrieden (Pflichtfeld)' },
};
const mailDays = { 1: ['it'], 2: ['ff0'], 3: ['kantine'], 5: ['locher'], 6: ['ff1'], 7: ['abwesend'], 9: ['umfrage'], 11: ['glueck'], 13: ['unheil'] };

/* ---------- Kleinkram-Anzeigen: Ankauf gebrauchter Ausrüstung ---------- */
const kauf = [
  { id: 'helme', hero: 'pow', n: '5 Helme aus Fahrschul-Auflösung, verbeult', who: 'Fahrschule Vollgas i. L.', zu: 'nur im Stand gefallen', cost: 180, q: [48, 64], oops: .18,
    r: 'Fünf Helme, vier davon mit Beule, einer mit dem Aufkleber „Anfänger“. Den trägt jetzt Beige. Beige hat nicht gefragt, warum.',
    bad: 'Es sind Fahrradhelme. Für Kinder. Mit Dinosauriern. Rot hat seinen trotzdem aufgesetzt, „aus Prinzip“. Er passt nicht. Auch aus Prinzip.' },
  { id: 'siebe', hero: 'pow', n: 'Posten Schutzbrillen und Knieschoner, Schulsport 1988', who: 'Gesamtschule Nord, Hausmeister', zu: 'riecht nach Turnhalle', cost: 140, q: [42, 58], oops: .15,
    r: 'Die Knieschoner sind braun und riechen nach Medizinball. Blau sagt, das sei „retro“. Gelb sagt nichts mehr und atmet durch den Mund.',
    bad: 'Im Karton lagen nur Leibchen. In Gelb. Jetzt sind alle fünf Gelb. Die Abstimmungsrunde dazu dauert an.' },
  { id: 'vorhang', hero: 'duper', n: 'Cape, ehem. Bühnenvorhang, „schwer entflammbar“', who: 'Stadttheater, Requisite', zu: 'hat nur „Faust“ gesehen, 40 Jahre', cost: 160, q: [45, 62], oops: .18,
    r: 'Roter Samt mit Goldkordel. Duperman sieht aus wie eine Premiere. Beim Abheben fällt jedes Mal ein Programmheft heraus.',
    bad: 'Der Vorhang ist neun Meter breit und hängt noch an der Schiene. Duperman fliegt jetzt mit Schiene. Der Luftaufsicht liegt ein Foto vor.' },
  { id: 'karneval', hero: 'duper', n: 'Stiefel und Strumpfhose, Karnevalsverein', who: 'KG Rot-Weiß „Die Jecken Paragrafen“', zu: 'einmal Rosenmontag, sonst Schrank', cost: 120, q: [40, 56], oops: .15,
    r: 'Passt. An den Stiefeln hängen Glöckchen. Sie ließen sich nicht entfernen. Die Schurken hören ihn jetzt kommen, die Bürger auch. Die Bürger freuen sich.',
    bad: 'Es war das Funkenmariechen-Kostüm. Mit Rock. Duperman trägt es mit Würde und hat einen Antrag auf Schmerzensgeld gestellt.' },
  { id: 'imbiss', hero: 'mett', n: 'Kühltasche, Zwiebelwerfer, Dienstschürze', who: 'Imbiss „Zur letzten Wurst“ (Geschäftsaufgabe)', zu: 'läuft, tropft', cost: 150, q: [46, 62], oops: .18,
    r: 'Die Schürze trägt den Aufdruck „Hier kocht der Chef“. MettMan hat „kocht“ durchgestrichen und „rettet“ darübergeschrieben. Mit Senf.',
    bad: 'Die Kühltasche war nicht leer. Sie war seit der Geschäftsaufgabe nicht leer. Das Gesundheitsamt hat MettMan vorsorglich versiegelt.' },
  { id: 'laub', hero: 'giga', n: 'Armkanone, vormals Laubbläser, 2-Takt', who: 'Grünflächenamt, Bauhof', zu: 'laut, aber ehrlich', cost: 200, q: [48, 66], oops: .15,
    r: 'Gigaman bläst Schurken jetzt vom Gehweg. Zulässig werktags von 9 bis 13 und 15 bis 17 Uhr. Er hält sich daran. Die Schurken inzwischen auch.',
    bad: 'Es ist ein Laubsauger. Gigaman hat im ersten Einsatz einen Dackel, zwei Hüte und ein Toupet eingezogen. Der Dackel ist wohlauf und will nicht mehr raus.' },
  { id: 'reifen', hero: 'schwanz', n: 'Satz Winterreifen, dazu Anhängerkupplung', who: 'Autohaus Schraubinger, Hinterhof', zu: 'Profil vorhanden (symbolisch)', cost: 170, q: [42, 60], oops: .18,
    r: 'Die Reifen passen. Die Kupplung auch. Optimus Pritsche hat jetzt einen Anhänger und fühlt sich laut eigener Aussage „endlich vollständig“.',
    bad: 'Die Reifen sind von einem Traktor. Kombi-Klaus verwandelt sich seitdem nur noch in etwas, das pflügt. Der Stadtpark sieht entsprechend aus.' },
];

return { team, boss, lvl2, random2, ff, mails, mailDays, kauf, heroes, rivals, cands, fundus0, shops, pr, li, buyers, scam, cases: c, scripted, perDay, random, finale, klammer, over, ranks, days, okBtn };
})();
