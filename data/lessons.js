// Contenu des leçons — Zo gezegd 2.2 (Threshold 2). Une entrée par chapitre.
// Vocabulaire tiré du livre ; exemples, exercices et fiches rédigés pour l'app.
// Format :
//   vocab     : { nl, fr, article?: "de"|"het", ex?: "phrase d'exemple" }
//   phrases   : { nl, fr }                                   -> traduction + remise en ordre
//   trous     : { phrase: "Ik ___ ...", reponse, indice?, explication? }
//   qcm       : { question, options: [...], reponse, explication? }
//   grammaire : { titre, texte }                             -> fiches (HTML simple)
//   (fiche)   : cours?: "AAAA-MM-JJ" = le jeudi où la fiche a été vue en classe : ceux qui ont manqué ce cours
//               ont alors un bouton « La fiche de grammaire » sur la carte « Rattrape le cours ». À mettre sur chaque nouvelle fiche.

window.LESSONS = [
  // ───────────────────────────── Chapitre 1 ─────────────────────────────
  {
    id: "zg22-h1",
    titre: "1 · Gelukkige momenten",
    chapitre: "Zo gezegd 2.2 — p. 11-44",
    date: "2026-12-11",
    vocab: [
      { nl: "aankoop", fr: "l'achat", article: "de", ex: "De aankoop van een huis is een grote stap." },
      { nl: "diploma", fr: "le diplôme", article: "het", ex: "Ze heeft vorig jaar haar diploma behaald." },
      { nl: "geboorte", fr: "la naissance", article: "de", ex: "De geboorte van mijn zoon was een mooi moment." },
      { nl: "komst", fr: "l'arrivée, la venue", article: "de", ex: "Na mijn komst naar België ben ik Nederlands gaan leren." },
      { nl: "moment", fr: "le moment", article: "het" },
      { nl: "rijbewijs", fr: "le permis de conduire", article: "het", ex: "Hij heeft zijn rijbewijs nog niet." },
      { nl: "schooldag", fr: "le jour d'école", article: "de" },
      { nl: "trouwdag", fr: "le jour du mariage, l'anniversaire de mariage", article: "de" },
      { nl: "huwelijk", fr: "le mariage (union)", article: "het" },
      { nl: "verhuis", fr: "le déménagement", article: "de", ex: "De verhuis naar Gent was veel werk." },
      { nl: "gebeurtenis", fr: "l'événement", article: "de" },
      { nl: "wens", fr: "le souhait", article: "de" },
      { nl: "mening", fr: "l'opinion, l'avis", article: "de", ex: "Wat is jouw mening?" },
      { nl: "argument", fr: "l'argument", article: "het" },
      { nl: "stelling", fr: "l'affirmation (à débattre)", article: "de" },
      { nl: "weer", fr: "le temps (météo)", article: "het", ex: "Het weer is vandaag aangenaam." },
      { nl: "buitenland", fr: "l'étranger (pays)", article: "het", ex: "Ik heb drie jaar in het buitenland gewerkt." },
      { nl: "blijven", fr: "rester", ex: "Ik wil in België blijven." },
      { nl: "behalen", fr: "obtenir (un diplôme, un permis)", ex: "Hij heeft zijn rijbewijs behaald." },
      { nl: "trouwen", fr: "se marier", ex: "Wij zijn in 2020 getrouwd." },
      { nl: "scheiden", fr: "divorcer, se séparer" },
      { nl: "verhuizen", fr: "déménager", ex: "Ze zijn naar Leuven verhuisd." },
      { nl: "verjaren", fr: "avoir son anniversaire", ex: "Mijn zus verjaart volgende week." },
      { nl: "geboren worden", fr: "naître", ex: "Ik ben in Lyon geboren." },
      { nl: "vertrekken", fr: "partir" },
      { nl: "aankomen", fr: "arriver" },
      { nl: "instappen", fr: "monter (dans un véhicule)" },
      { nl: "uitstappen", fr: "descendre (d'un véhicule)" },
      { nl: "overstappen", fr: "changer (de train, de bus)", ex: "In Brussel-Zuid stap ik over op de trein naar Luik." },
      { nl: "belangrijk", fr: "important" },
      { nl: "gelukkig", fr: "heureux ; heureusement (adverbe)" },
      { nl: "aangenaam", fr: "agréable" },
      { nl: "afwisselend", fr: "varié, changeant" },
      { nl: "zenuwachtig", fr: "nerveux" },
      { nl: "fier", fr: "fier" },
      { nl: "verliefd", fr: "amoureux" },
      { nl: "vroeger", fr: "autrefois, avant", ex: "Vroeger woonde ik in Frankrijk." },
      { nl: "toen", fr: "quand (au passé), à ce moment-là", ex: "Toen ik klein was, speelde ik veel buiten." },
      { nl: "terwijl", fr: "pendant que ; alors que" }
    ],
    phrases: [
      { nl: "Het is me gelijk.", fr: "Ça m'est égal." },
      { nl: "Dat klopt.", fr: "C'est exact." },
      { nl: "Daar ben ik het mee eens.", fr: "Je suis d'accord avec ça.", alt: ["Ik ben het daarmee eens.", "Daar ga ik mee akkoord.", "Ik ga daarmee akkoord.", "Ik ben het ermee eens."] },
      { nl: "Daar ga ik niet mee akkoord.", fr: "Je ne suis pas d'accord avec ça.", alt: ["Ik ga daar niet mee akkoord.", "Daar ben ik het niet mee eens.", "Ik ben het daar niet mee eens."] },
      { nl: "Wat vind jij daarvan?", fr: "Qu'est-ce que tu en penses ?", alt: ["Wat vind je daarvan?"] },
      { nl: "Kunt u dat herhalen, alstublieft?", fr: "Pouvez-vous répéter, s'il vous plaît ?", alt: ["Kunt u dat alstublieft herhalen?"] },
      { nl: "Wanneer heb je je rijbewijs behaald?", fr: "Quand as-tu obtenu ton permis ?", alt: ["Wanneer heb jij je rijbewijs behaald?", "Wanneer heb je je rijbewijs gehaald?"] },
      { nl: "In 2021 ben ik alleen gaan wonen.", fr: "En 2021, je suis allé vivre seul.", alt: ["Ik ben in 2021 alleen gaan wonen."] },
      { nl: "Ik woon graag in België, omdat ik hier veel vrienden heb.", fr: "J'aime vivre en Belgique parce que j'ai beaucoup d'amis ici.", alt: ["Omdat ik hier veel vrienden heb, woon ik graag in België."] },
      { nl: "Ik zou graag in een andere stad willen wonen.", fr: "J'aimerais bien habiter dans une autre ville.", alt: ["Ik zou graag in een andere stad wonen."] },
      { nl: "Toen ik naar België kwam, sprak ik geen Nederlands.", fr: "Quand je suis arrivé en Belgique, je ne parlais pas néerlandais.", alt: ["Ik sprak geen Nederlands toen ik naar België kwam."] },
      { nl: "Ik ben met de trein naar Antwerpen gegaan.", fr: "Je suis allé à Anvers en train.", alt: ["Ik ben naar Antwerpen gegaan met de trein."] },
      { nl: "We hebben de hele namiddag in het park gewandeld.", fr: "Nous nous sommes promenés tout l'après-midi dans le parc.", alt: ["We hebben in het park de hele namiddag gewandeld."] }
    ],
    trous: [
      { phrase: "Vroeger ___ ik in Namen.", reponse: "woonde", indice: "wonen · imperfectum", explication: "woon + de : le « n » n'est pas dans 't kofschip → -de." },
      { phrase: "Toen ik student was, ___ ik in een restaurant.", reponse: "werkte", indice: "werken · imperfectum", explication: "werk + te : le « k » est dans 't kofschip → -te." },
      { phrase: "Op het feest ___ we de hele avond.", reponse: "dansten", indice: "dansen · imperfectum", explication: "dans + te(n) : « s » est dans 't kofschip ; pluriel → -ten." },
      { phrase: "Toen ik naar België kwam, ___ ik 25 jaar.", reponse: "was", indice: "zijn · imperfectum", explication: "Irrégulier : zijn → was / waren." },
      { phrase: "Vroeger ___ wij geen auto.", reponse: "hadden", indice: "hebben · imperfectum", explication: "Irrégulier : hebben → had / hadden." },
      { phrase: "Toen hij jong was, ___ hij elke zomer naar zee.", reponse: "ging", indice: "gaan · imperfectum", explication: "Irrégulier : gaan → ging / gingen." },
      { phrase: "Mijn ouders ___ in 1995 getrouwd.", reponse: "zijn", indice: "hebben of zijn ?", explication: "trouwen se conjugue avec zijn au perfectum." },
      { phrase: "Ik ___ mijn diploma in 2018 behaald.", reponse: "heb", indice: "hebben of zijn ?", explication: "La plupart des verbes prennent hebben." },
      { phrase: "Mijn dochter ___ gisteren tien jaar geworden.", reponse: "is", indice: "hebben of zijn ?", explication: "worden → toujours zijn." },
      { phrase: "Wij ___ vorig jaar naar Gent verhuisd.", reponse: "zijn", indice: "hebben of zijn ?", explication: "verhuizen → zijn." },
      { phrase: "Ik woon graag in Brussel, omdat mijn familie hier ___.", reponse: "woont", indice: "wonen", explication: "Après omdat, le verbe conjugué va à la fin." },
      { phrase: "Ik leer Nederlands, omdat ik in Vlaanderen ___.", reponse: "wil werken", alt: ["werken wil"], indice: "willen + werken", explication: "Avec un infinitif, les deux verbes vont tout à la fin : wil werken (le plus courant) ou werken wil." },
      { phrase: "Ik ___ graag in Spanje willen wonen.", reponse: "zou", indice: "exprimer un souhait", explication: "zou + (graag) willen + infinitif = un souhait." },
      { phrase: "Zij ___ in België blijven, want ze heeft hier werk.", reponse: "wil", indice: "willen · presens", explication: "ik wil · jij wil(t) · hij/zij wil · wij/jullie/zij willen." }
    ],
    qcm: [
      { question: "Ik ___ twee uur in het bos gefietst.", options: ["heb", "ben"], reponse: "heb", explication: "Verbe de mouvement sans direction → hebben." },
      { question: "Ik ___ van mijn werk naar huis gefietst.", options: ["heb", "ben"], reponse: "ben", explication: "Direction (de A vers B) → zijn." },
      { question: "Ze ___ met het vliegtuig naar Marokko gevlogen.", options: ["heeft", "is"], reponse: "is", explication: "Direction (naar Marokko) → zijn." },
      { question: "Hij ___ vorige zondag een uur gezwommen.", options: ["heeft", "is"], reponse: "heeft", explication: "Pas de direction (une durée) → hebben." },
      { question: "Imperfectum de « werken » (ik) ?", options: ["werkte", "werkde"], reponse: "werkte", explication: "« k » est dans 't kofschip → -te." },
      { question: "Imperfectum de « wandelen » (ik) ?", options: ["wandelte", "wandelde"], reponse: "wandelde", explication: "« l » n'est pas dans 't kofschip → -de." },
      { question: "Imperfectum de « spreken » (wij) ?", options: ["spraken", "spreekten", "spraakten"], reponse: "spraken", explication: "Irrégulier : spreken → sprak / spraken." },
      { question: "Ik woon hier graag, omdat …", options: ["het hier rustig is", "het is hier rustig"], reponse: "het hier rustig is", explication: "omdat → verbe à la fin." },
      { question: "Tu n'as pas de préférence. Tu dis :", options: ["Het is me gelijk.", "Dat klopt.", "Daar ben ik het mee eens."], reponse: "Het is me gelijk." },
      { question: "Tu n'es pas d'accord. Tu dis :", options: ["Daar ga ik niet mee akkoord.", "Dat vind ik ook!", "Akkoord!"], reponse: "Daar ga ik niet mee akkoord." },
      { question: "Quelle phrase exprime un souhait ?", options: ["Ik zou graag in Italië willen wonen.", "Ik woonde in Italië.", "Ik ben in Italië gaan wonen."], reponse: "Ik zou graag in Italië willen wonen." }
    ],
    grammaire: [
      {
        titre: "L'imperfectum (imparfait / passé simple)",
        texte: `<b>Quand ?</b> Pour raconter le passé, décrire comment c'était avant. Presque toujours après <i>vroeger</i>, <i>toen</i>, <i>terwijl</i>.<br><br>
        <b>Verbes réguliers</b> : radical (= forme <i>ik</i> du présent) + <b>-te(n)</b> ou <b>-de(n)</b>.<br>
        Si la dernière lettre du radical est dans <b>'t kofschip</b> (t, k, f, s, ch, p) → <b>-te</b>, sinon → <b>-de</b>.<br>
        ⚠️ Si l'infinitif a un <b>v</b> ou un <b>z</b> à la place du f ou du s du radical, c'est <b>-de</b> : leven → leef<b>de</b>, verhuizen → verhuis<b>de</b>, reizen → reis<b>de</b>.<br>
        werken → ik werk<b>te</b>, wij werk<b>ten</b> · dansen → dans<b>te</b> · wonen → woon<b>de</b> · wandelen → wandel<b>de</b><br><br>
        <b>Irréguliers à connaître</b> : gaan → ging/gingen · hebben → had/hadden · zijn → was/waren · spreken → sprak/spraken · komen → kwam/kwamen · moeten → moest/moesten.<br>
        <span class="muted">Liste complète dans le livre, p. 205-208.</span>`
      },
      {
        titre: "Le perfectum : hebben ou zijn ?",
        texte: `1. La plupart des verbes → <b>hebben</b> : <i>Ik heb mijn diploma behaald.</i><br>
        2. Certains verbes → toujours <b>zijn</b> : zijn, worden, blijven, gaan, komen, geboren worden, trouwen, scheiden, verhuizen (sans complément d'objet), vertrekken, aankomen, sterven…<br>
        3. Verbes de mouvement (fietsen, lopen, rijden, varen, vliegen, wandelen, zwemmen) :<br>
        &nbsp;&nbsp;• sans direction → <b>hebben</b> : <i>Ik heb een uur gewandeld.</i><br>
        &nbsp;&nbsp;• avec une direction (naar…, van A naar B) → <b>zijn</b> : <i>Ik ben naar huis gewandeld.</i>`
      },
      {
        titre: "omdat : le verbe à la fin",
        texte: `Après <b>omdat</b> (parce que), le verbe conjugué part <b>à la fin</b> de la phrase.<br>
        <i>Ik woon hier graag. Ik heb hier veel vrienden.</i> → <i>Ik woon hier graag, omdat ik hier veel vrienden <b>heb</b>.</i><br><br>
        Avec un participe : le verbe conjugué en dernier → <i>…, omdat ze hier verliefd geworden <b>is</b>.</i> (On entend aussi <i>verliefd <b>is</b> geworden</i> : les deux sont corrects.)<br>
        Avec un infinitif : verbe conjugué + infinitif à la fin → <i>…, omdat hij Spaans <b>wil leren</b>.</i>`
      },
      {
        titre: "willen + infinitif · zou (graag) willen",
        texte: `<b>willen</b> : ik wil · jij/u wil(t) · hij/zij wil · wij/jullie/zij willen.<br>
        <i>Ik wil in België blijven.</i><br><br>
        Pour un <b>souhait</b> plus poli : <b>zou + (graag) willen + infinitif</b>.<br>
        <i>Ik zou (graag) in Spanje willen wonen.</i> · <i>Zou je in een ander land willen wonen?</i>`
      },
      {
        titre: "Donner son avis",
        texte: `<b>D'accord</b> : Dat vind ik ook! · Akkoord! · Daar ga ik mee akkoord. · Daar ben ik het mee eens.<br>
        <b>Pas d'accord</b> : Dat vind ik niet! · Niet akkoord! · Daar ga ik niet mee akkoord. · Daar ben ik het niet mee eens.<br>
        <b>Argumenter</b> : Ik vind het weer goed, omdat het afwisselend is.<br>
        <b>Demander l'avis</b> : Wat vind jij? · Vind jij dat ook?<br>
        <b>Pas de préférence</b> : Het is me gelijk (waar ik woon).`
      },
      {
        titre: "Prononciation : intonation et voyelles",
        texte: `• Dans une <b>question</b>, la voix <b>monte</b> à la fin. Dans une phrase informative, elle descend ou reste plate.<br>
        • 1 voyelle + 2 consonnes identiques (sma<b>ll</b>e) → voyelle <b>courte</b> ; 1 voyelle + 1 consonne (bre<b>d</b>e) → voyelle <b>longue</b>.<br>
        • Chaque mot a un accent fixe : di<b>plo</b>ma, ge<b>boor</b>te, mo<b>ment</b>, be<b>lang</b>rijk, ge<b>luk</b>kig.`
      }
    ]
  },

  // ───────────────────────────── Chapitre 2 ─────────────────────────────
  {
    id: "zg22-h2",
    titre: "2 · Sorry dat ik te laat ben!",
    chapitre: "Zo gezegd 2.2 — p. 45-70",
    date: "2026-12-11",
    vocab: [
      { nl: "staking", fr: "la grève", article: "de", ex: "Morgen is er een staking bij de NMBS." },
      { nl: "vertraging", fr: "le retard", article: "de", ex: "Mijn trein had twintig minuten vertraging." },
      { nl: "band", fr: "le pneu", article: "de", ex: "Mijn fiets heeft een lekke band." },
      { nl: "file", fr: "l'embouteillage", article: "de", ex: "Ik stond een uur in de file." },
      { nl: "leesbril", fr: "les lunettes de lecture", article: "de" },
      { nl: "bril", fr: "les lunettes", article: "de" },
      { nl: "ongeval", fr: "l'accident", article: "het", ex: "Er is een ongeval gebeurd op de autosnelweg." },
      { nl: "panne", fr: "la panne", article: "de", ex: "Mijn auto had panne." },
      { nl: "excuus", fr: "l'excuse", article: "het" },
      { nl: "advies", fr: "le conseil", article: "het" },
      { nl: "openbaar vervoer", fr: "les transports en commun", article: "het" },
      { nl: "sleutel", fr: "la clé", article: "de" },
      { nl: "bericht", fr: "le message", article: "het", ex: "Ik stuur een bericht naar mijn baas." },
      { nl: "afspraak", fr: "le rendez-vous", article: "de" },
      { nl: "werknemer", fr: "l'employé, le travailleur", article: "de" },
      { nl: "bedrijf", fr: "l'entreprise", article: "het" },
      { nl: "babysit", fr: "le ou la baby-sitter", article: "de" },
      { nl: "zich overslapen", fr: "ne pas se réveiller à temps", ex: "Ik heb me overslapen." },
      { nl: "gebeuren", fr: "se passer, arriver", ex: "Wat is er gebeurd?" },
      { nl: "vergeten", fr: "oublier", ex: "Ik heb mijn bril vergeten." },
      { nl: "missen", fr: "rater, manquer", ex: "Ik heb de bus gemist." },
      { nl: "opstaan", fr: "se lever", ex: "Ik sta elke dag om zes uur op." },
      { nl: "zich verontschuldigen", fr: "s'excuser" },
      { nl: "dringend", fr: "urgent", ex: "Ik moest dringend naar het toilet." },
      { nl: "flexibel", fr: "flexible" },
      { nl: "laat", fr: "tard" },
      { nl: "vroeg", fr: "tôt" },
      { nl: "lek", fr: "crevé, percé" },
      { nl: "normaal", fr: "normal" },
      { nl: "vervelend", fr: "embêtant, pénible", ex: "Te laat komen is vervelend." },
      { nl: "stipt", fr: "ponctuel" },
      { nl: "druk", fr: "chargé, occupé", ex: "Ik heb het druk deze week." },
      { nl: "eerst", fr: "d'abord" },
      { nl: "daarna", fr: "après ça, ensuite" },
      { nl: "uiteindelijk", fr: "finalement" }
    ],
    phrases: [
      { nl: "Sorry dat ik te laat ben.", fr: "Désolé d'être en retard." },
      { nl: "Hoe komt het?", fr: "Comment ça se fait ?" },
      { nl: "Wat is er gebeurd?", fr: "Qu'est-ce qui s'est passé ?" },
      { nl: "Dat is vervelend!", fr: "C'est embêtant !" },
      { nl: "Dat kan gebeuren.", fr: "Ça peut arriver." },
      { nl: "Niets aan te doen.", fr: "On n'y peut rien." },
      { nl: "Ik heb het druk.", fr: "J'ai beaucoup à faire." },
      { nl: "Ik stond een half uur in de file.", fr: "J'étais coincé une demi-heure dans les bouchons." },
      { nl: "Mijn bus had panne.", fr: "Mon bus est tombé en panne." },
      { nl: "Je zou vroeger kunnen opstaan.", fr: "Tu pourrais te lever plus tôt." },
      { nl: "Ik wilde de trein nemen, maar er was een staking.", fr: "Je voulais prendre le train, mais il y avait une grève.", alt: ["Ik wou de trein nemen, maar er was een staking."] },
      { nl: "Eerst vond ik mijn sleutels niet.", fr: "D'abord, je ne trouvais pas mes clés.", alt: ["Ik vond mijn sleutels eerst niet.", "Ik vond eerst mijn sleutels niet."] },
      { nl: "Ik ben te laat, omdat ik de bus gemist heb.", fr: "Je suis en retard parce que j'ai raté le bus.", alt: ["Ik ben te laat, omdat ik de bus heb gemist."] }
    ],
    trous: [
      { phrase: "Ik ___ me vanmorgen overslapen.", reponse: "heb", indice: "perfectum", explication: "zich overslapen → hebben : ik heb me overslapen." },
      { phrase: "Mijn trein ___ vertraging.", reponse: "had", indice: "hebben · imperfectum", explication: "hebben → had / hadden." },
      { phrase: "Ik ___ dringend naar de dokter.", reponse: "moest", indice: "moeten · imperfectum", explication: "moeten → moest / moesten." },
      { phrase: "Je ___ een bus vroeger kunnen nemen.", reponse: "zou", indice: "donner un conseil", explication: "zou + kunnen + infinitif = un conseil." },
      { phrase: "Wat is er ___?", reponse: "gebeurd", indice: "gebeuren · participe", explication: "ge + gebeur + d → gebeurd (on n'ajoute pas un 2e « ge »)." },
      { phrase: "Ik heb de bus ___.", reponse: "gemist", indice: "missen · participe", explication: "ge + mis + t → gemist." },
      { phrase: "Ze is te laat, omdat ze haar sleutels niet ___.", reponse: "vond", indice: "vinden · imperfectum", explication: "omdat → verbe à la fin ; vinden → vond." },
      { phrase: "Hij is te laat, omdat zijn fiets een lekke band ___.", reponse: "had", indice: "hebben · imperfectum", explication: "omdat → verbe à la fin." },
      { phrase: "Eerst wilde ik de bus nemen, ___ de bus kwam niet.", reponse: "maar", indice: "maar of omdat ?", explication: "maar = opposition ; l'ordre des mots ne change pas." },
      { phrase: "___ ging ik te voet. (finalement)", reponse: "Uiteindelijk", indice: "eerst · dan · daarna · uiteindelijk", explication: "Mot en tête de phrase → inversion : ging ik." },
      { phrase: "Normaal ben ik stipt, maar gisteren ___ ik in de file.", reponse: "stond", indice: "staan · imperfectum", explication: "staan → stond / stonden." }
    ],
    qcm: [
      { question: "Mina wilde fietsen, ___ ze had een lekke band.", options: ["maar", "omdat"], reponse: "maar", explication: "« ze had » : ordre normal → maar." },
      { question: "Igor is moe, ___ hij slecht geslapen heeft.", options: ["maar", "omdat"], reponse: "omdat", explication: "Verbe à la fin (geslapen heeft) → omdat." },
      { question: "Ik ben te laat, omdat …", options: ["ik de trein gemist heb", "ik heb de trein gemist"], reponse: "ik de trein gemist heb", explication: "omdat → verbe conjugué à la fin." },
      { question: "Ze neemt een bus vroeger, omdat …", options: ["ze niet te laat wil komen", "ze wil niet te laat komen"], reponse: "ze niet te laat wil komen", explication: "Avec un infinitif : verbe conjugué + infinitif à la fin." },
      { question: "Un collègue : « Sorry, mijn trein had vertraging. » Tu réponds :", options: ["Dat kan gebeuren.", "Het is me gelijk.", "Dat klopt niet."], reponse: "Dat kan gebeuren." },
      { question: "Pour donner un conseil :", options: ["Je zou vroeger kunnen opstaan.", "Je zou vroeger opstaan kunnen.", "Je kunt vroeger opgestaan."], reponse: "Je zou vroeger kunnen opstaan.", explication: "zou … kunnen + infinitif à la fin." },
      { question: "Eerst ___ ik mijn sleutels niet.", options: ["vond", "vindde", "vinde"], reponse: "vond", explication: "vinden est irrégulier : vond / vonden." },
      { question: "Daarna ___ de bus niet.", options: ["kwam", "komde", "komte"], reponse: "kwam", explication: "komen est irrégulier : kwam / kwamen." },
      { question: "Il y avait une grève dans les transports en commun :", options: ["Er was een staking bij het openbaar vervoer.", "Er was een file bij het openbaar vervoer.", "Er was een panne bij de staking."], reponse: "Er was een staking bij het openbaar vervoer." }
    ],
    grammaire: [
      {
        titre: "maar ou omdat ?",
        texte: `<b>maar</b> (mais, opposition) : l'ordre des mots <b>ne change pas</b>.<br>
        <i>Mia wilde de bus nemen, maar de bus <b>kwam</b> niet.</i><br><br>
        <b>omdat</b> (parce que) : le verbe conjugué part <b>à la fin</b>.<br>
        <i>Ze is te laat, omdat ze haar sleutels niet <b>vond</b>.</i><br>
        <i>Ze is te laat, omdat ze de bus gemist <b>heeft</b>.</i><br>
        <i>…, omdat ze niet te laat <b>wil komen</b>.</i>`
      },
      {
        titre: "Donner un conseil : zou + kunnen + infinitif",
        texte: `<i>Je <b>zou</b> een bus vroeger <b>kunnen nemen</b>.</i><br>
        <i>Je <b>zou</b> vroeger <b>kunnen opstaan</b>.</i><br>
        <i>U <b>zou</b> een afspraak na het werk <b>kunnen maken</b>.</i>`
      },
      {
        titre: "S'excuser et réagir",
        texte: `<b>S'excuser</b> : Sorry dat ik te laat ben.<br>
        <b>Demander pourquoi</b> : Hoe komt het? · Wat is er gebeurd?<br>
        <b>Donner une excuse</b> (imperfectum) : Mijn trein had vertraging. · Ik stond in de file. · Ik moest naar de dokter. · Mijn fiets had een lekke band.<br>
        <b>Réagir</b> : Dat is vervelend! · Dat kan gebeuren. · Niets aan te doen.`
      },
      {
        titre: "Raconter dans l'ordre : eerst, dan, daarna, uiteindelijk",
        texte: `Ces mots se placent souvent en tête de phrase → <b>inversion</b> (verbe avant le sujet).<br>
        <i><b>Eerst</b> wilde Mia de bus nemen, maar de bus kwam niet.</i><br>
        <i><b>Dan</b> zocht ze haar sleutels.</i> · <i><b>Daarna</b> had haar auto panne.</i><br>
        <i><b>Uiteindelijk</b> ging ze te voet.</i>`
      },
      {
        titre: "Rappel imperfectum : verbes de l'excuse",
        texte: `hebben → had · zijn → was · moeten → moest · staan → stond · vinden → vond · komen → kwam · willen → wilde · kunnen → kon<br>
        <i>Ik had panne. · Ik moest dringend weg. · Ik vond mijn bril niet. · De bus kwam niet.</i>`
      }
    ]
  },

  // ───────────────────────────── Chapitre 3 (début) ─────────────────────────────
  {
    id: "zg22-h3",
    titre: "3 · Ik voel me niet goed! · Klachten",
    chapitre: "Zo gezegd 2.2 — p. 71-75",
    date: "2026-12-11",
    vocab: [
      { nl: "klacht", fr: "la plainte, le symptôme", article: "de" },
      { nl: "apotheek", fr: "la pharmacie", article: "de" },
      { nl: "vermoeidheid", fr: "la fatigue", article: "de" },
      { nl: "hoofdpijn", fr: "le mal de tête", article: "de" },
      { nl: "maagpijn", fr: "le mal à l'estomac", article: "de" },
      { nl: "spierpijn", fr: "les courbatures", article: "de" },
      { nl: "verstopte neus", fr: "le nez bouché", article: "de" },
      { nl: "diarree", fr: "la diarrhée", article: "de" },
      { nl: "verstopping", fr: "la constipation", article: "de" },
      { nl: "jeuk", fr: "les démangeaisons", article: "de" },
      { nl: "allergie", fr: "l'allergie", article: "de" },
      { nl: "duizeligheid", fr: "le vertige", article: "de" },
      { nl: "misselijkheid", fr: "la nausée", article: "de" },
      { nl: "slapeloosheid", fr: "l'insomnie", article: "de" },
      { nl: "verkoudheid", fr: "le rhume", article: "de" },
      { nl: "overgeven", fr: "vomir", ex: "Ik moet overgeven." },
      { nl: "hoesten", fr: "tousser" },
      { nl: "niezen", fr: "éternuer" },
      { nl: "duizelig", fr: "pris de vertige" },
      { nl: "misselijk", fr: "nauséeux, avoir mal au cœur" },
      { nl: "verkouden", fr: "enrhumé" },
      { nl: "moe", fr: "fatigué" },
      { nl: "krampen", fr: "les crampes", article: "de", ex: "Ik heb buikpijn en krampen." },
      { nl: "helft", fr: "la moitié", article: "de", ex: "De helft van de cursisten zoekt eerst online informatie.", cours: "2026-12-10" },
      { nl: "enkele", fr: "quelques", ex: "Enkele cursisten gaan meteen naar de dokter.", cours: "2026-12-10" },
      { nl: "de meeste", fr: "la plupart (des)", ex: "De meeste mensen nemen iets in tegen hoofdpijn.", cours: "2026-12-10" },
      { nl: "niemand", fr: "personne (ne…)", ex: "Niemand gaat naar de dokter voor een beetje jeuk.", cours: "2026-12-10" },
      { nl: "iedereen", fr: "tout le monde", ex: "Iedereen heeft wel eens last van zijn rug.", cours: "2026-12-10" },
      { nl: "conclusie", fr: "la conclusion", article: "de", ex: "Wat is jouw conclusie?", cours: "2026-12-10" }
    ],
    phrases: [
      { nl: "Wat scheelt er?", fr: "Qu'est-ce qui ne va pas ?" },
      { nl: "Ik voel me niet goed.", fr: "Je ne me sens pas bien." },
      { nl: "Ik heb last van mijn rug.", fr: "J'ai des problèmes de dos." },
      { nl: "Ik heb pijn aan mijn knie.", fr: "J'ai mal au genou.", alt: ["Ik heb pijn in mijn knie."] },
      { nl: "Ik ben verkouden.", fr: "Je suis enrhumé." },
      { nl: "Ik kan niet slapen.", fr: "Je n'arrive pas à dormir." },
      { nl: "Ik moet de hele tijd niezen.", fr: "Je n'arrête pas d'éternuer." },
      { nl: "Als ik koorts heb, blijf ik in bed.", fr: "Quand j'ai de la fièvre, je reste au lit.", alt: ["Ik blijf in bed als ik koorts heb.", "Als ik koorts heb, dan blijf ik in bed."], cours: "2026-12-10" },
      { nl: "Wat doe jij als je keelpijn hebt?", fr: "Que fais-tu quand tu as mal à la gorge ?", alt: ["Wat doe je als je keelpijn hebt?"], cours: "2026-12-10" },
      { nl: "Als ik last heb van mijn rug, ga ik naar de kine.", fr: "Quand j'ai mal au dos, je vais chez le kiné.", alt: ["Als ik last van mijn rug heb, ga ik naar de kine.", "Ik ga naar de kine als ik last heb van mijn rug.", "Als ik rugpijn heb, ga ik naar de kine."], cours: "2026-12-10" },
      { nl: "Bijna niemand gaat naar de dokter als hij moet niezen.", fr: "Presque personne ne va chez le médecin quand il éternue.", alt: ["Bijna niemand gaat naar de dokter als hij niest."], cours: "2026-12-10" },
      { nl: "Je zou iets kunnen innemen.", fr: "Tu pourrais prendre quelque chose (un médicament).", cours: "2026-12-10" }
    ],
    trous: [
      { phrase: "Ik heb ___ van een allergie.", reponse: "last", indice: "last hebben van", explication: "last hebben van = souffrir de, être gêné par." },
      { phrase: "Ik heb pijn ___ mijn rug.", reponse: "aan", alt: ["in"], indice: "préposition", explication: "pijn hebben aan (ou in) + partie du corps." },
      { phrase: "Ik heb een verkoudheid. Ik ben ___.", reponse: "verkouden", indice: "adjectif" },
      { phrase: "Ik heb last van misselijkheid. Ik ben ___.", reponse: "misselijk", indice: "adjectif" },
      { phrase: "Als ik hoofdpijn heb, ___ ik een pijnstiller.", reponse: "neem", indice: "nemen · après « als … , »", explication: "Après la partie avec als, la phrase principale commence par le verbe : … neem ik.", cours: "2026-12-10" },
      { phrase: "Als ik niet kan slapen, ___ ik online informatie.", reponse: "zoek", indice: "zoeken · inversion", explication: "Als ik niet kan slapen, zoek ik… (verbe d'abord, puis le sujet).", cours: "2026-12-10" },
      { phrase: "Als ik koorts ___, ga ik naar de dokter.", reponse: "heb", indice: "hebben · dans la partie avec als", explication: "Dans la partie avec als, le verbe va à la fin : als ik koorts heb.", cours: "2026-12-10" },
      { phrase: "Niemand ___ naar de dokter voor een beetje jeuk.", reponse: "gaat", indice: "gaan · niemand", explication: "niemand et iedereen se conjuguent au singulier.", cours: "2026-12-10" },
      { phrase: "De meeste cursisten ___ iets in tegen hoofdpijn.", reponse: "nemen", indice: "innemen · de meeste", explication: "de meeste cursisten = pluriel : ze nemen iets in.", cours: "2026-12-10" },
      { phrase: "Je ___ naar de dokter kunnen gaan.", reponse: "zou", indice: "conseil poli", explication: "Je zou … kunnen + infinitif = tu pourrais…", cours: "2026-12-10" }
    ],
    qcm: [
      { question: "« Ik heb last van duizeligheid » =", options: ["Ik ben duizelig.", "Ik ben misselijk.", "Ik ben moe."], reponse: "Ik ben duizelig." },
      { question: "Tu n'arrives pas à dormir. Tu as …", options: ["slapeloosheid", "vermoeidheid", "verstopping"], reponse: "slapeloosheid" },
      { question: "Ik moet ___ : j'ai envie de vomir.", options: ["overgeven", "hoesten", "niezen"], reponse: "overgeven" },
      { question: "« Als ik moe ben, … »", options: ["ga ik vroeg slapen.", "ik ga vroeg slapen.", "ik vroeg ga slapen."], reponse: "ga ik vroeg slapen.", explication: "Après une partie avec als, le verbe vient tout de suite : ga ik.", cours: "2026-12-10" },
      { question: "« Tout le monde » :", options: ["iedereen", "niemand", "enkele"], reponse: "iedereen", cours: "2026-12-10" },
      { question: "« La plupart des participants » :", options: ["de meeste cursisten", "de helft van de cursisten", "enkele cursisten"], reponse: "de meeste cursisten", cours: "2026-12-10" },
      { question: "Iedereen ___ iets in als hij hoofdpijn heeft.", options: ["neemt", "nemen"], reponse: "neemt", explication: "iedereen = singulier, comme niemand.", cours: "2026-12-10" }
    ],
    grammaire: [
      {
        titre: "Dire ce qui ne va pas",
        texte: `<b>Demander</b> : Wat scheelt er? — <b>Répondre</b> : Ik voel me niet goed.<br>
        • <b>Ik moet</b> + infinitif (besoin physique, « j'ai envie de ») : Ik moet hoesten / niezen / overgeven.<br>
        • <b>Ik heb</b> + nom : Ik heb hoofdpijn / jeuk / een verstopte neus.<br>
        • <b>Ik heb pijn aan</b> + partie du corps : Ik heb pijn aan mijn rug.<br>
        • <b>Ik heb last van</b> + nom : Ik heb last van mijn maag / van een allergie.<br>
        • Nom → adjectif : duizeligheid → <b>Ik ben duizelig</b> · misselijkheid → misselijk · verkoudheid → verkouden · vermoeidheid → vermoeid (= moe).`
      },
      {
        titre: "Als … , (dan) + verbe : « quand / si »",
        texte: `Dans la partie avec <b>als</b>, le verbe va <b>à la fin</b>. La phrase principale qui suit commence par le <b>verbe</b>, puis le sujet :<br>
        • Als ik hoofdpijn <b>heb</b>, <b>neem ik</b> iets in.<br>
        • Als ik last heb van jeuk, (dan) <b>zoek ik</b> online informatie.<br>
        • <b>dan</b> est facultatif : Als ik moet overgeven, (dan) ga ik naar de dokter.<br>
        • Dans l'autre ordre, rien ne bouge : Ik ga naar de dokter <b>als ik moet overgeven</b>.`
      },
      {
        titre: "Combien de personnes ? niemand … iedereen",
        texte: `Du moins au plus : <b>niemand</b> (personne) · <b>enkele</b> cursisten (quelques) · <b>bijna de helft</b> (presque la moitié) · <b>de helft</b> (la moitié) · <b>meer dan de helft</b> (plus de la moitié) · <b>de meeste</b> cursisten (la plupart) · <b>iedereen</b> (tout le monde).<br>
        • <b>niemand</b>, <b>iedereen</b>, <b>de helft van</b> … → verbe au <b>singulier</b> : Iedereen neemt iets in. · De helft van de cursisten zoekt online informatie.<br>
        • <b>enkele</b>, <b>de meeste</b> + nom pluriel → verbe au <b>pluriel</b> : De meeste cursisten nemen iets in.<br>
        • Conseiller : <b>Neem</b> iets in! · Je <b>kan</b> iets innemen. · Je <b>zou</b> iets <b>kunnen</b> innemen (plus poli).`
      }
    ]
  },

  // ───────────────────────────── Chapitre 3 (suite) ─────────────────────────────
  {
    id: "zg22-h3b",
    titre: "3 · De huisapotheek · Naar de apotheek",
    chapitre: "Zo gezegd 2.2 — p. 76-79",
    date: "2026-12-10",
    cours: "2026-12-10",   // vu au cours de ce jeudi-là (sert à « Prépare ton cours »)
    vocab: [
      { nl: "huisapotheek", fr: "la pharmacie de la maison (armoire à pharmacie)", article: "de", ex: "Onze huisapotheek hangt in de keuken." },
      { nl: "medicijn", fr: "le médicament (= het geneesmiddel)", article: "het", ex: "Ik neem geen medicijnen zonder de dokter te vragen." },
      { nl: "apotheker", fr: "le pharmacien", article: "de", ex: "Vraag het maar aan de apotheker." },
      { nl: "opruimen", fr: "ranger", ex: "Ik ruim de kast met medicijnen op." },
      { nl: "weggooien", fr: "jeter (à la poubelle)", ex: "Gooi oude medicijnen niet zomaar weg." },
      { nl: "bewaren", fr: "conserver, garder", ex: "Bewaar je medicijnen niet in de badkamer: het is daar te vochtig." },
      { nl: "vervallen", fr: "périmé", ex: "Deze siroop is al lang vervallen." },
      { nl: "vuilnisbak", fr: "la poubelle", article: "de", ex: "Lege doosjes mogen in de vuilnisbak." },
      { nl: "koelkast", fr: "le frigo", article: "de", ex: "Sommige oogdruppels bewaar je in de koelkast." },
      { nl: "volhouden", fr: "tenir (dans la durée), persévérer", ex: "Ik hoop dat ik dat nieuwe systeem kan volhouden." },
      { nl: "tablet", fr: "le comprimé", article: "de", ex: "Neem één tablet met een glas water." },
      { nl: "smelttablet", fr: "le comprimé qui fond sur la langue", article: "de" },
      { nl: "bruistablet", fr: "le comprimé effervescent", article: "de", ex: "Los de bruistablet op in een glas water." },
      { nl: "zuigtablet", fr: "la pastille (à sucer)", article: "de", ex: "Tegen keelpijn neem ik een zuigtablet." },
      { nl: "zetpil", fr: "le suppositoire", article: "de", ex: "Voor kleine kinderen is een zetpil soms gemakkelijker." },
      { nl: "siroop", fr: "le sirop", article: "de", ex: "Neem drie keer per dag een eetlepel siroop." },
      { nl: "oogdruppels", fr: "les gouttes pour les yeux", article: "de", ex: "Doe 's avonds een druppel in elk oog." },
      { nl: "neusspray", fr: "le spray nasal", article: "de" },
      { nl: "spray", fr: "le spray", article: "de" },
      { nl: "gel", fr: "le gel", article: "de" },
      { nl: "eetlepel", fr: "la cuillère à soupe", article: "de" },
      { nl: "etiket", fr: "l'étiquette", article: "het", ex: "Op het etiket staat hoeveel je mag innemen." },
      { nl: "kleven", fr: "coller", ex: "De apotheker kleeft een etiket op de doos." },
      { nl: "neusgat", fr: "la narine", article: "het", ex: "Spuit één keer in elk neusgat." },
      { nl: "gemakkelijk", fr: "facile, pratique", ex: "Een spray is gemakkelijker dan een zalf." },
      { nl: "gepast", fr: "adapté, approprié", ex: "De apotheker geeft je een gepast medicijn." }
    ],
    phrases: [
      { nl: "Hebt u iets tegen keelpijn?", fr: "Avez-vous quelque chose contre le mal de gorge ?" },
      { nl: "Hebt u liever een siroop of zuigtabletten?", fr: "Vous préférez un sirop ou des pastilles ?" },
      { nl: "Geef maar een siroop.", fr: "Donnez-moi plutôt un sirop.", alt: ["Geef me maar een siroop."] },
      { nl: "Neem om de zes uur een tablet.", fr: "Prends un comprimé toutes les six heures.", alt: ["Neem een tablet om de zes uur."] },
      { nl: "Twee keer per dag een druppel in elk oog.", fr: "Deux fois par jour, une goutte dans chaque œil.", alt: ["Tweemaal per dag een druppel in elk oog."] },
      { nl: "Breng vervallen medicijnen naar de apotheek.", fr: "Rapporte les médicaments périmés à la pharmacie.", alt: ["Breng vervallen medicijnen terug naar de apotheek."] },
      { nl: "Mijn zoontje heeft koorts. Wat kan ik hem geven?", fr: "Mon petit garçon a de la fièvre. Que puis-je lui donner ?" }
    ],
    trous: [
      { phrase: "Hebt u iets ___ hoofdpijn?", reponse: "tegen", indice: "contre", explication: "iets tegen hoofdpijn / jeuk / keelpijn = quelque chose contre…" },
      { phrase: "Neem ___ de vier uur een tablet.", reponse: "om", indice: "toutes les quatre heures", explication: "om de vier uur = toutes les quatre heures." },
      { phrase: "Je mag drie ___ per dag een eetlepel innemen.", reponse: "keer", alt: ["maal"], indice: "fois", explication: "drie keer per dag = driemaal per dag." },
      { phrase: "Ze ruimt de kast met medicijnen ___.", reponse: "op", indice: "opruimen · séparable", explication: "opruimen : ik ruim … op." },
      { phrase: "Gooi vervallen medicijnen niet ___: breng ze naar de apotheek.", reponse: "weg", indice: "weggooien · séparable", explication: "weggooien : gooi … weg." },
      { phrase: "Een tablet die je in water oplost, is een ___.", reponse: "bruistablet", indice: "effervescent" },
      { phrase: "Een spray is ___ dan een gel.", reponse: "gemakkelijker", indice: "gemakkelijk · comparatif", explication: "gemakkelijk → gemakkelijker (plus facile)." }
    ],
    qcm: [
      { question: "Une pastille à sucer :", options: ["de zuigtablet", "de zetpil", "de bruistablet"], reponse: "de zuigtablet" },
      { question: "« Toutes les six heures » :", options: ["om de zes uur", "elke zes uren", "na zes uur"], reponse: "om de zes uur", explication: "om de + nombre + uur. Uur reste au singulier après un nombre." },
      { question: "Waar bewaar je medicijnen het best?", options: ["Op een koele, droge plaats.", "In de badkamer.", "Naast de oven."], reponse: "Op een koele, droge plaats." },
      { question: "« vervallen » medicijnen :", options: ["des médicaments périmés", "des médicaments tombés", "des médicaments rangés"], reponse: "des médicaments périmés" },
      { question: "Que fais-tu des médicaments périmés ?", options: ["Ik breng ze naar de apotheek.", "Ik gooi ze in de vuilnisbak.", "Ik bewaar ze."], reponse: "Ik breng ze naar de apotheek." },
      { question: "« Hebt u iets tegen jeuk? » : à la fin de la question, la voix…", options: ["monte", "descend", "reste plate"], reponse: "monte", explication: "Vraagintonatie : dans une question, la voix monte à la fin." }
    ],
    grammaire: [
      {
        titre: "À la pharmacie : demander et lire la dose",
        texte: `<b>Le client</b> : Hebt u iets <b>tegen</b> hoofdpijn / jeuk? · Mijn dochter heeft koorts. Wat kan ik haar geven?<br>
        <b>Le pharmacien</b> : Hebt u <b>het liefst</b> (= liever) bruistabletten of gewone tabletten? — <b>Le client</b> : Geef <b>maar</b> gewone tabletten. (<i>maar</i> adoucit : « donnez-moi plutôt… »)<br>
        <b>La dose</b> : <b>om de</b> vier uur (toutes les 4 h) · drie <b>keer</b> per dag (= <b>driemaal</b>) · <b>eenmaal</b> per dag, 's morgens · een eetlepel · een druppel in elk oog · twee keer in elk neusgat.<br>
        <b>Vraagintonatie</b> : dans une question, la voix <b>monte</b> à la fin : Hebt u iets tegen jeuk? ↗`
      },
      {
        titre: "Les formes de médicaments (toutes avec de)",
        texte: `de <b>tablet</b> (comprimé) · de <b>smelttablet</b> (fond sur la langue) · de <b>bruistablet</b> (effervescent, dans l'eau) · de <b>zuigtablet</b> (pastille à sucer) · de <b>zetpil</b> (suppositoire) · de <b>siroop</b> (sirop) · de <b>(oog)druppels</b> (gouttes) · de <b>neusspray</b> (spray nasal) · de <b>spray</b> · de <b>gel</b>.<br>
        Pluriels : tabletten, zetpillen, siropen, druppels, sprays, gels.<br>
        À ranger dans la huisapotheek : <b>op een koele, droge plaats</b>, pas dans la salle de bain. Vervallen? → <b>naar de apotheek</b>.`
      }
    ]
  }
];
