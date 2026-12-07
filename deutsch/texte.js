/* ===================== ÜBUNGSTEXTE =====================
   Eigene Übungstexte (Orte, Personen und Umfragen sind erfunden).
   Aufbau und Aufgaben nach: Lernbox „Einen Sachtext zusammenfassen“,
   Checkliste, Lernzielkontrolle „Sachtexte erschließen“, Buchseite
   „Eine Zeitungsnachricht erschließen“. */

/* Begriffe exakt wie im Buch (Aufgabe 4, Kasten A–J) */
const ZN_BEGRIFFE = {
  foto:            "ein Foto mit Angabe der Quelle/des Fotografen",
  zwischentitel:   "der Zwischentitel (fett gedruckt)",
  stichwort:       "das Stichwort (das Thema)",
  bildunterschrift:"die Bildunterschrift",
  schlagzeile:     "die Überschrift/die Schlagzeile",
  autor:           "die Autorenzeile (Name des Autors)",
  lead:            "der Lead/der Vorspann",
  zahl:            "eine interessante Zahl (als Blickfang)",
  ortsmarke:       "die Ortsmarke (Ort/Herkunft der Nachricht)",
  zitat:           "ein wichtiges Zitat (das Interesse weckt)"
};

const NACHRICHTEN = [
  {
    stichwort:"Umwelt:",
    schlagzeile:"Schüler sammeln zwei Tonnen Müll",
    lead:"Plastikflaschen, Dosen und sogar ein altes Fahrrad: Bei einer großen Putzaktion haben Schülerinnen und Schüler der Mittelschule Sonnenfeld am Freitag das Ufer der Lauter gereinigt.",
    autor:"Von Clara Wenzel",
    foto:{bild:"🗑️🌿🚲", quelle:"Foto: Max Lehner"},
    bildunterschrift:"Volle Säcke: Die Klasse 8b am Flussufer.",
    ortsmarke:"Sonnenfeld –",
    absatz1:"Mit Handschuhen, Greifzangen und Müllsäcken zogen am Freitagmorgen rund 300 Schülerinnen und Schüler los. Vier Stunden lang suchten sie das Ufer der Lauter auf einer Länge von drei Kilometern ab. Am Ende kamen zwei Tonnen Müll zusammen.",
    zwischentitel:"Von der Flasche bis zum Einkaufswagen",
    absatz2:"Am häufigsten fanden die Jugendlichen Plastikflaschen und Verpackungen. Doch es gab auch Überraschungen: Neben einem alten Fahrrad entdeckten sie zwei Autoreifen und einen Einkaufswagen. Die Gemeinde holte den Müll am Nachmittag mit einem Lastwagen ab.",
    zitat:{text:"„Viele werfen ihren Müll einfach weg. Wir wollen zeigen, dass jeder etwas tun kann.“", wer:"Jonas Berger", rolle:"Schülersprecher"},
    zahl:{zahl:"3 Kilometer", text:"Flussufer wurden bei der Aktion gereinigt."},
    quelle:"(Aus: Landkreis-Bote, 15.03.2025)"
  },
  {
    stichwort:"Verkehr:",
    schlagzeile:"Neue Fahrradstraße für den Schulweg",
    lead:"Die Bahnhofstraße in Sonnenfeld wird zur Fahrradstraße. Radfahrer haben dort ab Montag Vorrang. Die Stadt will so den Schulweg sicherer machen.",
    autor:"Von Tobias Kern",
    foto:{bild:"🚲🚸🛣️", quelle:"Foto: Lisa Brandt"},
    bildunterschrift:"Freie Fahrt: Ab Montag haben Radler Vorrang.",
    ortsmarke:"Sonnenfeld –",
    absatz1:"Jeden Morgen fahren rund 400 Kinder und Jugendliche mit dem Rad zur Schule. Viele von ihnen nutzen die Bahnhofstraße. Bisher war es dort oft eng und gefährlich, weil viele Autos durchfuhren.",
    zwischentitel:"Autos dürfen nur noch 30 fahren",
    absatz2:"Autos dürfen die Straße weiterhin benutzen, aber nur noch mit höchstens 30 Kilometern pro Stunde. Radfahrer dürfen nebeneinander fahren. Neue Schilder und rote Markierungen auf der Fahrbahn zeigen den Beginn der Fahrradstraße an.",
    zitat:{text:"„Wir wollen, dass Kinder sicher und gern mit dem Rad zur Schule fahren.“", wer:"Anna Huber", rolle:"Bürgermeisterin"},
    zahl:{zahl:"400", text:"Kinder und Jugendliche fahren täglich mit dem Rad zur Schule."},
    quelle:"(Aus: Landkreis-Bote, 02.06.2025)"
  }
];

/* Probe-Texte. f = 2 falsche Antworten, r = richtige Antwort */
const TEXTE = [
  {
    titel:"Handy, Tablet und Co. – So verbringen Jugendliche ihre Freizeit",
    autor:"Mia Krause",
    quelle:"(Aus: Schülerzeitung „Pausenhof“, Ausgabe 2/2025)",
    textsorte:"Bericht", zeitform:"Teils Vergangenheit (Präteritum)",
    abschnitte:[
      {p:["Wie verbringen Jugendliche heute ihre freie Zeit? Diese Frage stellte sich die Redaktion der Schülerzeitung „Pausenhof“. Im Oktober befragte sie deshalb 240 Schülerinnen und Schüler der Klassen 5 bis 9 an der Mittelschule Sonnenfeld. Die Ergebnisse zeigen: Das Smartphone spielt eine große Rolle, aber nicht die einzige."],
       ue:"Eine Umfrage an der Schule", f:["Sport ist am beliebtesten","Ein Brief an den Bürgermeister"]},
      {p:["Fast alle Befragten besitzen ein eigenes Smartphone. Nur 12 von 240 Jugendlichen gaben an, kein eigenes Handy zu haben. Im Durchschnitt verbringen die Schülerinnen und Schüler an einem Schultag etwa drei Stunden vor einem Bildschirm. Dazu zählen Handy, Tablet, Computer und Fernseher. Am Wochenende steigt dieser Wert auf fast fünf Stunden.",
          "Am häufigsten nutzen die Jugendlichen ihr Smartphone für Nachrichten an Freunde. Danach folgen Videos und Musik. Computerspiele stehen auf Platz drei. Auffällig ist, dass die Bildschirmzeit mit dem Alter zunimmt. Während Fünftklässler im Schnitt zwei Stunden am Tag vor dem Bildschirm sitzen, sind es in der 9. Klasse schon vier Stunden."],
       ue:"Viel Zeit vor dem Bildschirm", f:["Bücher sind wieder beliebt","Der neue Jugendtreff"]},
      {p:["Trotzdem ist der Bildschirm nicht alles. 68 Prozent der Befragten treiben regelmäßig Sport, am liebsten Fußball, Schwimmen oder Radfahren. Mehr als die Hälfte trifft sich mehrmals pro Woche mit Freunden draußen. Bücher lesen dagegen nur noch 18 Prozent regelmäßig.",
          "Viele Jugendliche wünschen sich mehr Angebote in ihrem Ort. Besonders oft genannt wurden ein Jugendtreff und eine Skateranlage. Die Schülerzeitung will die Ergebnisse deshalb im Dezember dem Bürgermeister vorstellen."],
       ue:"Sport, Freunde und Wünsche", f:["Smartphones für alle","Wie man eine Umfrage plant"]}
    ],
    worum:{r:"Der Text informiert über die Ergebnisse einer Umfrage zur Freizeit von Jugendlichen.",
           f:["Der Text erklärt, wie man ein Smartphone richtig benutzt.","Der Text erzählt von einem Streit in der Redaktion einer Schülerzeitung."]},
    einleitung:[
      {q:"Wer hat den Text geschrieben (Autor/Autorin)?", r:"Mia Krause", f:["Pausenhof","die Mittelschule Sonnenfeld"]},
      {q:"Um welche Textsorte handelt es sich?", r:"Bericht", f:["Interview","Märchen"]},
      {q:"Wo wurde der Text veröffentlicht (Quelle)?", r:"in der Schülerzeitung „Pausenhof“", f:["an der Mittelschule Sonnenfeld","beim Bürgermeister"]},
      {q:"Wann wurde der Text veröffentlicht?", r:"2025", f:["2024","im Dezember"]}
    ],
    einlSatz:"Der Bericht „Handy, Tablet und Co. – So verbringen Jugendliche ihre Freizeit“ von Mia Krause wurde 2025 in der Schülerzeitung „Pausenhof“ veröffentlicht. In dem Text geht es um das Freizeitverhalten von Jugendlichen.",
    fragen:[
      {q:"Wie viele Schülerinnen und Schüler wurden befragt?", r:"240", f:["12","68"]},
      {q:"Wofür nutzen die Jugendlichen ihr Smartphone am häufigsten?", r:"für Nachrichten an Freunde", f:["für Computerspiele","für Videos und Musik"]},
      {q:"Was wünschen sich viele Jugendliche in ihrem Ort?", r:"einen Jugendtreff und eine Skateranlage", f:["ein neues Schwimmbad","längere Pausen in der Schule"]}
    ],
    wf:[
      {s:"Alle befragten Jugendlichen besitzen ein eigenes Smartphone.", w:false, korr:"12 von 240 Jugendlichen haben kein eigenes Handy."},
      {s:"Am Wochenende ist die Bildschirmzeit höher als an Schultagen.", w:true},
      {s:"Ältere Schüler verbringen weniger Zeit vor dem Bildschirm als jüngere.", w:false, korr:"Die Bildschirmzeit nimmt mit dem Alter zu."},
      {s:"Mehr als die Hälfte trifft sich mehrmals pro Woche mit Freunden draußen.", w:true},
      {s:"Die Hälfte der Befragten liest regelmäßig Bücher.", w:false, korr:"Nur 18 Prozent lesen regelmäßig Bücher."}
    ],
    diagramm:{titel:"Bildschirmzeit an einem Schultag (Stunden)", daten:[["5. Kl.",2],["6. Kl.",2.5],["7. Kl.",3],["8. Kl.",3.5],["9. Kl.",4]],
      fragen:[
        {q:"In welcher Klasse ist die Bildschirmzeit am höchsten?", r:"in der 9. Klasse", f:["in der 5. Klasse","in der 7. Klasse"]},
        {q:"Wie viele Stunden verbringt die 7. Klasse an einem Schultag vor dem Bildschirm?", r:"3 Stunden", f:["2 Stunden","4 Stunden"]}
      ]},
    muster:{
      einleitung:"Der Bericht „Handy, Tablet und Co. – So verbringen Jugendliche ihre Freizeit“ von Mia Krause wurde 2025 in der Schülerzeitung „Pausenhof“ veröffentlicht. In dem Text geht es um das Freizeitverhalten von Jugendlichen.",
      hauptteil:["Zunächst wird erklärt, dass die Schülerzeitung 240 Schülerinnen und Schüler der Mittelschule Sonnenfeld zu ihrer Freizeit befragt.",
        "Danach zeigt der Text, dass fast alle ein eigenes Smartphone besitzen. An einem Schultag verbringen die Jugendlichen im Durchschnitt etwa drei Stunden vor einem Bildschirm, am Wochenende fast fünf Stunden. Am häufigsten schreiben sie Nachrichten an Freunde. Außerdem wird deutlich, dass die Bildschirmzeit mit dem Alter zunimmt.",
        "Darüber hinaus treiben 68 Prozent regelmäßig Sport, und mehr als die Hälfte trifft sich oft mit Freunden draußen. Bücher lesen dagegen nur wenige. Abschließend wird darauf hingewiesen, dass sich viele Jugendliche einen Jugendtreff und eine Skateranlage wünschen. Die Schülerzeitung will die Ergebnisse dem Bürgermeister vorstellen."],
      schluss:"Der Text macht deutlich, dass das Smartphone im Alltag von Jugendlichen sehr wichtig ist. Ich halte die Umfrage für sinnvoll, weil die Wünsche der Schüler so beim Bürgermeister ankommen."
    }
  },
  {
    titel:"Der Igel braucht Hilfe",
    autor:"Paul Lindner",
    quelle:"(Aus: Natur & Wir, Heft 10/2025)",
    textsorte:"Sachtext", zeitform:"Präsens",
    abschnitte:[
      {p:["Igel gehören zu den ältesten Säugetieren der Erde. Es gibt sie schon seit etwa 15 Millionen Jahren. Ein ausgewachsener Igel hat etwa 6 000 bis 8 000 Stacheln. Bei Gefahr rollt er sich zu einer Kugel zusammen. Igel sind nachtaktiv. Tagsüber schlafen sie in Hecken oder unter Laubhaufen. Nachts suchen sie nach Nahrung, vor allem nach Käfern, Raupen und Regenwürmern."],
       ue:"Ein Steckbrief des Igels", f:["Gefahren im Straßenverkehr","Igel als Haustiere"]},
      {p:["Im Herbst fressen sich Igel ein Fettpolster an. Von etwa November bis März halten sie Winterschlaf. Dabei sinkt ihre Körpertemperatur von etwa 35 Grad auf bis zu 5 Grad. Ihr Herz schlägt dann nur noch wenige Male pro Minute. So sparen sie Energie. Wird ein Igel im Winter oft gestört, verbraucht er zu viel von seinem Fettvorrat und kann sterben."],
       ue:"Der Winterschlaf", f:["Was Igel im Sommer fressen","Ein Besuch in der Igelstation"]},
      {p:["Seit 2024 steht der Igel auf der Roten Liste der Weltnaturschutzunion als „potenziell gefährdet“. Dafür gibt es mehrere Gründe. Viele Gärten sind heute sehr aufgeräumt. Es fehlen Hecken, Laubhaufen und wilde Ecken, in denen Igel Schutz und Futter finden. Außerdem werden jedes Jahr viele Igel im Straßenverkehr getötet. Eine weitere Gefahr sind Mähroboter, die nachts fahren. Igel flüchten nicht, sondern rollen sich ein und werden dabei oft schwer verletzt."],
       ue:"Warum Igel in Gefahr sind", f:["So baut man ein Igelhaus","Igel auf der ganzen Welt"]},
      {p:["Jeder kann Igeln helfen. Wer im Garten einen Laubhaufen liegen lässt, schenkt ihnen ein Winterquartier. Kleine Öffnungen in Zäunen ermöglichen es den Tieren, von Garten zu Garten zu wandern. Mähroboter sollten nur tagsüber fahren. Findet man im Herbst einen sehr kleinen oder verletzten Igel, sollte man sich an eine Igelstation oder einen Tierarzt wenden."],
       ue:"So kann man Igeln helfen", f:["Der Igel im Winterschlaf","Die Stacheln des Igels"]}
    ],
    worum:{r:"Der Text informiert über die Lebensweise des Igels und darüber, warum er Hilfe braucht.",
           f:["Der Text erzählt die Geschichte eines Igels, der in einem Garten wohnt.","Der Text erklärt, wie man einen Mähroboter richtig einstellt."]},
    einleitung:[
      {q:"Wer hat den Text geschrieben (Autor/Autorin)?", r:"Paul Lindner", f:["die Weltnaturschutzunion","ein Tierarzt"]},
      {q:"Um welche Textsorte handelt es sich?", r:"Sachtext", f:["Interview","Zeitungsnachricht"]},
      {q:"Wo wurde der Text veröffentlicht (Quelle)?", r:"in der Zeitschrift „Natur & Wir“", f:["auf der Roten Liste","in einer Igelstation"]},
      {q:"Wann wurde der Text veröffentlicht?", r:"2025", f:["2024","vor 15 Millionen Jahren"]}
    ],
    einlSatz:"Der Sachtext „Der Igel braucht Hilfe“ von Paul Lindner wurde 2025 in der Zeitschrift „Natur & Wir“ veröffentlicht. In dem Text geht es um die Lebensweise des Igels und die Gefahren, denen er heute ausgesetzt ist.",
    fragen:[
      {q:"Wovon ernähren sich Igel vor allem?", r:"von Käfern, Raupen und Regenwürmern", f:["von Obst und Nüssen","von Gras und Blättern"]},
      {q:"Was passiert mit dem Igel im Winterschlaf?", r:"Seine Körpertemperatur sinkt auf bis zu 5 Grad.", f:["Seine Körpertemperatur steigt.","Er sucht jede Nacht nach Futter."]},
      {q:"Warum sind Mähroboter für Igel gefährlich?", r:"Igel rollen sich ein, statt zu flüchten.", f:["Igel fressen das gemähte Gras.","Mähroboter sind zu laut für Igel."]}
    ],
    wf:[
      {s:"Igel sind tagaktiv.", w:false, korr:"Igel sind nachtaktiv. Tagsüber schlafen sie."},
      {s:"Igel halten von etwa November bis März Winterschlaf.", w:true},
      {s:"Sehr aufgeräumte Gärten sind gut für Igel.", w:false, korr:"In aufgeräumten Gärten fehlen Verstecke und Futter."},
      {s:"Ein Laubhaufen kann einem Igel als Winterquartier dienen.", w:true},
      {s:"Einen verletzten Igel sollte man selbst zu Hause gesund pflegen.", w:false, korr:"Man sollte sich an eine Igelstation oder einen Tierarzt wenden."}
    ],
    muster:{
      einleitung:"Der Sachtext „Der Igel braucht Hilfe“ von Paul Lindner wurde 2025 in der Zeitschrift „Natur & Wir“ veröffentlicht. In dem Text geht es um die Lebensweise des Igels und die Gefahren, denen er heute ausgesetzt ist.",
      hauptteil:["Zunächst erklärt der Autor, dass Igel zu den ältesten Säugetieren gehören und etwa 6 000 bis 8 000 Stacheln haben. Sie sind nachtaktiv und fressen vor allem Käfer, Raupen und Regenwürmer.",
        "Danach beschreibt er den Winterschlaf, der etwa von November bis März dauert. Dabei sinkt die Körpertemperatur stark, damit der Igel Energie spart. Wird er oft gestört, kann er sterben.",
        "Außerdem wird deutlich, dass der Igel seit 2024 als „potenziell gefährdet“ gilt. Gründe dafür sind aufgeräumte Gärten ohne Verstecke, der Straßenverkehr und Mähroboter, die nachts fahren.",
        "Abschließend weist der Autor darauf hin, dass jeder helfen kann, zum Beispiel mit Laubhaufen, Öffnungen in Zäunen und Mährobotern, die nur tagsüber fahren."],
      schluss:"Ich halte den Text für sehr informativ, weil er nicht nur die Probleme nennt, sondern auch zeigt, wie man Igeln helfen kann."
    }
  },
  {
    titel:"Ein Dorf rettet sein Freibad",
    autor:"Lukas Brandl",
    quelle:"(Aus: Landkreis-Bote, 28.06.2024)",
    textsorte:"Zeitungsartikel", zeitform:"Vergangenheit (Präteritum) – beim Zusammenfassen ins Präsens setzen!",
    abschnitte:[
      {p:["Im Frühjahr 2023 sah es schlecht aus für das Freibad in Sonnenfeld. Das Becken war über 50 Jahre alt und hatte Risse. Die Reparatur sollte rund 800 000 Euro kosten. Der Gemeinderat hatte dafür kein Geld und beschloss, das Bad zu schließen."],
       ue:"Das Freibad soll schließen", f:["Ein Fest im Freibad","Neue Schwimmkurse für Kinder"]},
      {p:["Viele Bürgerinnen und Bürger wollten das nicht hinnehmen. Sie gründeten den Verein „Rettet unser Freibad“. Schon nach wenigen Wochen hatte der Verein mehr als 400 Mitglieder. Die Mitglieder sammelten Spenden auf dem Dorffest, verkauften Kuchen und organisierten einen Spendenlauf. Auch viele Firmen aus der Umgebung unterstützten das Projekt."],
       ue:"Ein Verein sammelt Spenden", f:["Der Gemeinderat streitet","Das Becken bekommt Risse"]},
      {p:["Im Herbst halfen über 100 Freiwillige bei den Bauarbeiten. Sie strichen die Umkleiden, pflanzten Hecken und reparierten den Zaun. Die Arbeiten am Becken übernahm eine Fachfirma. Am Ende kamen 350 000 Euro an Spenden zusammen. Den Rest bezahlten die Gemeinde und ein Förderprogramm des Landes."],
       ue:"Gemeinsam wird renoviert", f:["Das Freibad bleibt geschlossen","Der erste Badetag"]},
      {p:["Im Juni 2024 öffnete das Freibad wieder. Schon am ersten Wochenende kamen mehr als 1 500 Badegäste. „Ohne die Hilfe so vieler Menschen hätten wir das nie geschafft“, sagte Bürgermeisterin Anna Huber. Der Verein kümmert sich heute auch um den Kiosk und bietet Schwimmkurse für Kinder an."],
       ue:"Die Wiedereröffnung", f:["Der Verein wird gegründet","Warum das Bad schließen sollte"]}
    ],
    worum:{r:"Der Text berichtet, wie die Menschen in einem Dorf ihr Freibad vor der Schließung retten.",
           f:["Der Text erklärt, wie man richtig schwimmen lernt.","Der Text berichtet über den Bau eines neuen Hallenbads in einer Großstadt."]},
    einleitung:[
      {q:"Wer hat den Text geschrieben (Autor/Autorin)?", r:"Lukas Brandl", f:["Anna Huber","der Verein „Rettet unser Freibad“"]},
      {q:"Um welche Textsorte handelt es sich?", r:"Zeitungsartikel", f:["Interview","Gedicht"]},
      {q:"Wo wurde der Text veröffentlicht (Quelle)?", r:"im „Landkreis-Boten“", f:["beim Gemeinderat","im Freibad Sonnenfeld"]},
      {q:"Wann wurde der Text veröffentlicht?", r:"2024", f:["2023","vor 50 Jahren"]}
    ],
    einlSatz:"Der Zeitungsartikel „Ein Dorf rettet sein Freibad“ von Lukas Brandl wurde 2024 im „Landkreis-Boten“ veröffentlicht. In dem Text geht es um die Rettung des Freibads in Sonnenfeld.",
    fragen:[
      {q:"Warum sollte das Freibad geschlossen werden?", r:"Die Reparatur des alten Beckens war zu teuer.", f:["Es kamen zu wenige Badegäste.","Das Wasser war verschmutzt."]},
      {q:"Wie viel Geld kam an Spenden zusammen?", r:"350 000 Euro", f:["800 000 Euro","1 500 Euro"]},
      {q:"Wer sagte: „Ohne die Hilfe so vieler Menschen hätten wir das nie geschafft“?", r:"Bürgermeisterin Anna Huber", f:["der Autor Lukas Brandl","eine Fachfirma"]}
    ],
    wf:[
      {s:"Der Verein hatte nach wenigen Wochen über 400 Mitglieder.", w:true},
      {s:"Die Freiwilligen reparierten das Becken selbst.", w:false, korr:"Die Arbeiten am Becken übernahm eine Fachfirma."},
      {s:"Die Spenden reichten für die ganze Reparatur.", w:false, korr:"Den Rest bezahlten die Gemeinde und ein Förderprogramm des Landes."},
      {s:"Das Freibad öffnete im Juni 2024 wieder.", w:true}
    ],
    muster:{
      einleitung:"Der Zeitungsartikel „Ein Dorf rettet sein Freibad“ von Lukas Brandl wurde 2024 im „Landkreis-Boten“ veröffentlicht. In dem Text geht es um die Rettung des Freibads in Sonnenfeld.",
      hauptteil:["Zunächst wird beschrieben, dass das Freibad in Sonnenfeld schließen soll, weil das alte Becken Risse hat und die Reparatur rund 800 000 Euro kostet.",
        "Danach gründen viele Bürgerinnen und Bürger den Verein „Rettet unser Freibad“, der schnell über 400 Mitglieder hat. Der Verein sammelt Spenden, zum Beispiel mit einem Kuchenverkauf und einem Spendenlauf.",
        "Außerdem helfen über 100 Freiwillige bei den Bauarbeiten, während eine Fachfirma das Becken repariert. Insgesamt kommen 350 000 Euro an Spenden zusammen, den Rest bezahlen die Gemeinde und das Land.",
        "Zum Schluss wird berichtet, dass das Freibad im Juni 2024 wieder öffnet und schon am ersten Wochenende über 1 500 Gäste kommen."],
      schluss:"Der Text macht deutlich, dass man gemeinsam viel erreichen kann. Ich finde es beeindruckend, wie viele Menschen mitgeholfen haben."
    }
  },
  {
    nachricht:0,  /* nutzt NACHRICHTEN[0] als Text */
    titel:"Schüler sammeln zwei Tonnen Müll",
    autor:"Clara Wenzel",
    quelle:"(Aus: Landkreis-Bote, 15.03.2025)",
    textsorte:"Zeitungsnachricht", zeitform:"Vergangenheit (Präteritum) – beim Zusammenfassen ins Präsens setzen!",
    abschnitte:[],
    worum:{r:"Der Text berichtet über eine Müllsammelaktion von Schülerinnen und Schülern an einem Fluss.",
           f:["Der Text erklärt, wie man Müll richtig trennt.","Der Text berichtet über einen Fahrraddiebstahl an einer Schule."]},
    einleitung:[
      {q:"Wer hat den Text geschrieben (Autor/Autorin)?", r:"Clara Wenzel", f:["Jonas Berger","Max Lehner"]},
      {q:"Um welche Textsorte handelt es sich?", r:"Zeitungsnachricht", f:["Interview","Reportage"]},
      {q:"Wo wurde der Text veröffentlicht (Quelle)?", r:"im „Landkreis-Boten“", f:["an der Mittelschule Sonnenfeld","an der Lauter"]},
      {q:"Wann wurde der Text veröffentlicht?", r:"2025", f:["2024","am Freitagmorgen"]}
    ],
    einlSatz:"Die Zeitungsnachricht „Schüler sammeln zwei Tonnen Müll“ von Clara Wenzel wurde 2025 im „Landkreis-Boten“ veröffentlicht. In dem Text geht es um eine Müllsammelaktion von Schülerinnen und Schülern.",
    fragen:[
      {q:"Wie viele Schülerinnen und Schüler machten mit?", r:"rund 300", f:["rund 30","rund 3 000"]},
      {q:"Was fanden die Jugendlichen am häufigsten?", r:"Plastikflaschen und Verpackungen", f:["Autoreifen","Einkaufswagen"]},
      {q:"Wer ist Jonas Berger?", r:"der Schülersprecher", f:["der Fotograf","der Autor der Nachricht"]}
    ],
    wf:[
      {s:"Die Schüler sammelten zwei Tonnen Müll.", w:true},
      {s:"Die Aktion dauerte den ganzen Tag.", w:false, korr:"Die Schüler suchten vier Stunden lang."},
      {s:"Die Gemeinde holte den Müll mit einem Lastwagen ab.", w:true},
      {s:"Die Schüler fanden nur Plastikmüll.", w:false, korr:"Sie fanden auch ein Fahrrad, zwei Autoreifen und einen Einkaufswagen."}
    ],
    muster:{
      einleitung:"Die Zeitungsnachricht „Schüler sammeln zwei Tonnen Müll“ von Clara Wenzel wurde 2025 im „Landkreis-Boten“ veröffentlicht. In dem Text geht es um eine Müllsammelaktion von Schülerinnen und Schülern.",
      hauptteil:["Zunächst wird berichtet, dass rund 300 Schülerinnen und Schüler der Mittelschule Sonnenfeld das Ufer der Lauter reinigen. In vier Stunden sammeln sie auf drei Kilometern zwei Tonnen Müll.",
        "Dabei finden sie vor allem Plastikflaschen und Verpackungen, aber auch ein altes Fahrrad, zwei Autoreifen und einen Einkaufswagen. Die Gemeinde holt den Müll am Nachmittag ab. Der Schülersprecher betont, dass jeder etwas gegen Müll tun kann."],
      schluss:"Ich halte die Aktion für ein gutes Vorbild, weil sie zeigt, dass auch Jugendliche viel für die Umwelt tun können."
    }
  }
];

/* Checkliste – Überprüfe deine Zusammenfassung! (wörtlich) */
const CHECKLISTE = [
  "… eine Einleitung geschrieben (mit Titel, Autor, Quelle, Textsorte, Erscheinungsjahr und Thema).",
  "… im Hauptteil die wichtigsten Inhalte des Textes wiedergegeben.",
  "… einen Schluss mit meiner Meinung geschrieben.",
  "… im Präsens geschrieben.",
  "… einen inhaltlich zusammenhängenden und verständlichen Text geschrieben.",
  "… abwechslungsreiche und eigene Wörter benutzt.",
  "… Einleitung, Hauptteil und Schluss durch Absätze getrennt."
];
