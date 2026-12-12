// Leçons tirées des notes de cours (septembre → décembre 2026).
// Exemples, exercices et fiches rédigés pour l'app ; le néerlandais des notes a été corrigé.
window.LESSONS = window.LESSONS || [];
window.LESSONS.push(
  // ───────────────────────── Cours · Société ─────────────────────────
  {
    id: "cours-societe", groupe: "Cours",
    titre: "Société, actualité & débat",
    chapitre: "Notes de cours · actualité, opinion",
    vocab: [
      { nl: "regering", fr: "gouvernement", article: "de" },
      { nl: "overheid", fr: "pouvoirs publics, État", article: "de" },
      { nl: "beslissen", fr: "décider", ex: "De regering heeft beslist om de huurprijzen te bevriezen." },
      { nl: "eis", fr: "exigence, condition", article: "de", ex: "De vakbond stelt eisen." },
      { nl: "inzamelen", fr: "collecter (de l'argent, des objets)", ex: "We zamelen geld in voor het goede doel." },
      { nl: "huizencrisis", fr: "crise du logement (on dit aussi : de wooncrisis)", article: "de" },
      { nl: "huur", fr: "loyer", article: "de" },
      { nl: "huurder", fr: "locataire", article: "de" },
      { nl: "betogen", fr: "manifester", ex: "Duizenden mensen betoogden in Brussel." },
      { nl: "vrede", fr: "paix", article: "de" },
      { nl: "oorlog", fr: "guerre", article: "de" },
      { nl: "misdaad", fr: "crime", article: "de" },
      { nl: "dader", fr: "auteur (d'un crime)", article: "de" },
      { nl: "straf", fr: "punition, peine", article: "de" },
      { nl: "recht", fr: "droit", article: "het", ex: "Iedereen heeft recht op een woning." },
      { nl: "macht", fr: "pouvoir", article: "de" },
      { nl: "vervuiling", fr: "pollution", article: "de" },
      { nl: "vernielen", fr: "détruire" },
      { nl: "oorzaak", fr: "cause", article: "de", ex: "Wat is de oorzaak van het probleem?" },
      { nl: "aanpakken", fr: "s'attaquer à (un problème)", ex: "De regering moet de vervuiling aanpakken." },
      { nl: "beschermen", fr: "protéger" },
      { nl: "milieu", fr: "environnement", article: "het" },
      { nl: "schade", fr: "dégâts", article: "de" },
      { nl: "ernstig", fr: "grave, sérieux" },
      { nl: "soort", fr: "espèce", article: "de" },
      { nl: "uitsterven", fr: "disparaître (espèce), s'éteindre" },
      { nl: "klimaatverandering", fr: "changement climatique", article: "de" },
      { nl: "wereldkampioenschap", fr: "coupe du monde (WK)", article: "het" },
      { nl: "ploeg", fr: "équipe (Belgique)", article: "de" },
      { nl: "winnen", fr: "gagner", ex: "Wie heeft de wedstrijd gewonnen?" },
      { nl: "verliezen", fr: "perdre" },
      { nl: "brug", fr: "pont", article: "de" },
      { nl: "gemeente", fr: "commune", article: "de" },
      { nl: "onderzoek", fr: "enquête, recherche", article: "het" },
      { nl: "wetenschapper", fr: "scientifique", article: "de" },
      { nl: "geloven in", fr: "croire en", ex: "Ik geloof in een betere toekomst." },
      { nl: "gelijk hebben", fr: "avoir raison", ex: "Je hebt gelijk!" },
      { nl: "gelijk krijgen", fr: "se voir donner raison" },
      { nl: "min of meer", fr: "plus ou moins" },
      { nl: "in het algemeen", fr: "en général" },
      { nl: "gevaarlijk", fr: "dangereux" },
      { nl: "veilig", fr: "sûr, en sécurité" }
    ],
    phrases: [
      { nl: "Dat hangt ervan af.", fr: "Ça dépend." },
      { nl: "Ik ga daarmee akkoord.", fr: "Je suis d'accord avec ça." },
      { nl: "Ik ben het er niet mee eens.", fr: "Je ne suis pas d'accord." },
      { nl: "Je hebt gelijk.", fr: "Tu as raison." },
      { nl: "In het algemeen vind ik dat een goed idee.", fr: "En général, je trouve que c'est une bonne idée." },
      { nl: "De huurprijzen zijn veel te hoog.", fr: "Les loyers sont beaucoup trop élevés." },
      { nl: "We zien mensen betogen.", fr: "On voit des gens manifester." },
      { nl: "De mens moet de natuur beschermen.", fr: "L'homme doit protéger la nature." }
    ],
    trous: [
      { phrase: "Dat hangt ___ af.", reponse: "ervan", indice: "er + van", explication: "afhangen van + une chose → ervan : Dat hangt ervan af." },
      { phrase: "Ik ben het ___ eens.", reponse: "ermee", indice: "er + met", explication: "het eens zijn met + une chose → ermee." },
      { phrase: "Vorig jaar ___ duizenden mensen in Brussel.", reponse: "betoogden", indice: "betogen · OVT", explication: "betoog + den : le « g » n'est pas dans 't kofschip → -de(n)." },
      { phrase: "De Rode Duivels ___ de match met 2-0.", reponse: "wonnen", indice: "winnen · OVT", explication: "winnen est irrégulier : won / wonnen." }
    ],
    qcm: [
      { question: "Ik ga ___ akkoord.", options: ["daarmee", "met dat"], reponse: "daarmee", explication: "met + dat (une chose) → daarmee. « met dat » est oral, à éviter à l'écrit." },
      { question: "___ jouw hulp is het gelukt!", options: ["Dankzij", "Vanwege"], reponse: "Dankzij", explication: "dankzij = grâce à (positif)." },
      { question: "De trein had vertraging ___ een staking.", options: ["door", "dankzij"], reponse: "door", explication: "door = à cause de, par (neutre)." },
      { question: "« Ça dépend » se dit :", options: ["Dat hangt ervan af.", "Het is me gelijk.", "Dat klopt."], reponse: "Dat hangt ervan af." },
      { question: "« Tu as raison » :", options: ["Je hebt gelijk.", "Je bent gelijk.", "Je krijgt gelijk."], reponse: "Je hebt gelijk.", explication: "gelijk hebben = avoir raison ; gelijk krijgen = se voir donner raison." }
    ],
    grammaire: [
      {
        titre: "Exprimer la cause : door, vanwege, dankzij",
        texte: `<b>door</b> = à cause de, par (neutre) : <i>De trein had vertraging door een ongeval.</i><br>
        <b>vanwege</b> = en raison de (souvent négatif) : <i>De match is afgelast vanwege de sneeuw.</i><br>
        <b>dankzij</b> = grâce à (positif) : <i>Dankzij jou heb ik mijn examen gehaald.</i>`
      },
      {
        titre: "er / daar + préposition",
        texte: `Avec une <b>chose</b>, on ne dit pas « met dat » ou « van het » : on dit <b>er/daar/hier + préposition</b>.<br>
        <i>Ik ga daarmee akkoord.</i> · <i>Ik ben het ermee eens.</i> · <i>Dat hangt ervan af.</i> · <i>Ik geloof erin.</i><br>
        <span class="muted">daar insiste plus que er : Daar ben ik het mee eens!</span>`
      }
    ]
  },

  // ───────────────────────── Cours · Travail ─────────────────────────
  {
    id: "cours-travail", groupe: "Cours",
    titre: "Travail, études & métiers",
    chapitre: "Notes de cours · le monde du travail",
    vocab: [
      { nl: "afstuderen", fr: "terminer ses études", ex: "Ze is vorig jaar afgestudeerd." },
      { nl: "verpleger", fr: "infirmier", article: "de" },
      { nl: "verpleegster", fr: "infirmière", article: "de" },
      { nl: "opvoeder", fr: "éducateur", article: "de" },
      { nl: "tandarts", fr: "dentiste", article: "de" },
      { nl: "medewerker", fr: "collaborateur", article: "de" },
      { nl: "bediende", fr: "employé (Belgique)", article: "de" },
      { nl: "arbeider", fr: "ouvrier", article: "de" },
      { nl: "loodgieter", fr: "plombier", article: "de" },
      { nl: "leerling", fr: "élève", article: "de" },
      { nl: "student", fr: "étudiant", article: "de" },
      { nl: "werf", fr: "chantier", article: "de" },
      { nl: "firmawagen", fr: "voiture de société (Belgique)", article: "de" },
      { nl: "voordeel", fr: "avantage", article: "het" },
      { nl: "nadeel", fr: "inconvénient", article: "het" },
      { nl: "een examen afleggen", fr: "passer un examen" },
      { nl: "opleiding", fr: "formation", article: "de" },
      { nl: "ervaring", fr: "expérience", article: "de" },
      { nl: "klant", fr: "client", article: "de" },
      { nl: "firma", fr: "firme, entreprise", article: "de" },
      { nl: "lezing", fr: "conférence", article: "de" },
      { nl: "uitnodigen", fr: "inviter" },
      { nl: "meebrengen", fr: "apporter (avec soi)" },
      { nl: "oppassen", fr: "faire attention ; garder (des enfants)" },
      { nl: "verplicht", fr: "obligatoire" },
      { nl: "vlot", fr: "couramment, aisément", ex: "Ze spreekt vlot Nederlands." },
      { nl: "traag", fr: "lent" }
    ],
    phrases: [
      { nl: "Een groot voordeel is dat ik thuis kan werken.", fr: "Un grand avantage, c'est que je peux travailler à la maison." },
      { nl: "Het nadeel is dat ik vaak in de file sta.", fr: "L'inconvénient, c'est que je suis souvent dans les bouchons." },
      { nl: "Hij werkt als bediende bij een bank.", fr: "Il travaille comme employé dans une banque." },
      { nl: "Ik heb veel ervaring met kinderen.", fr: "J'ai beaucoup d'expérience avec les enfants." },
      { nl: "Ze volgt een opleiding tot verpleegster.", fr: "Elle suit une formation d'infirmière." }
    ],
    trous: [
      { phrase: "Een ___ van thuiswerk is dat je minder in de file staat.", reponse: "voordeel", indice: "avantage" },
      { phrase: "Vroeger ___ hij als arbeider op een werf.", reponse: "werkte", indice: "werken · OVT", explication: "werk + te : « k » est dans 't kofschip." },
      { phrase: "Ze ___ in 2020 af.", reponse: "studeerde", indice: "afstuderen · OVT (elle)", explication: "Verbe séparable : studeerde … af." }
    ],
    qcm: [
      { question: "Un élève (à l'école) :", options: ["de leerling", "de student"], reponse: "de leerling", explication: "de student = étudiant (enseignement supérieur)." },
      { question: "« Il a terminé ses études » :", options: ["Hij is afgestudeerd.", "Hij heeft afgestudeerd."], reponse: "Hij is afgestudeerd.", explication: "afstuderen (changement d'état) → zijn." },
      { question: "« Je suis occupé » :", options: ["Ik heb het druk.", "Ik ben druk.", "Ik heb de druk."], reponse: "Ik heb het druk.", explication: "Expression figée : het druk hebben." }
    ]
  },

  // ───────────────────────── Cours · Nature ─────────────────────────
  {
    id: "cours-nature", groupe: "Cours",
    titre: "Météo, nature & animaux",
    chapitre: "Notes de cours · textes sur les animaux",
    vocab: [
      { nl: "bui", fr: "averse", article: "de" },
      { nl: "weerbericht", fr: "bulletin météo", article: "het" },
      { nl: "weersvoorspelling", fr: "prévisions météo", article: "de" },
      { nl: "waaien", fr: "venter", ex: "Het waait hard vandaag." },
      { nl: "wolk", fr: "nuage", article: "de" },
      { nl: "hitte", fr: "forte chaleur", article: "de" },
      { nl: "hittegolf", fr: "canicule", article: "de" },
      { nl: "onweer", fr: "orage", article: "het" },
      { nl: "vriezen", fr: "geler", ex: "Het vriest vannacht." },
      { nl: "kletsnat", fr: "trempé" },
      { nl: "zand", fr: "sable", article: "het" },
      { nl: "grot", fr: "grotte", article: "de" },
      { nl: "vulkaan", fr: "volcan", article: "de" },
      { nl: "gletsjer", fr: "glacier", article: "de" },
      { nl: "aarde", fr: "Terre", article: "de" },
      { nl: "schemering", fr: "crépuscule", article: "de" },
      { nl: "klimaat", fr: "climat", article: "het" },
      { nl: "opwarmen", fr: "se réchauffer" },
      { nl: "aap", fr: "singe", article: "de" },
      { nl: "arend", fr: "aigle", article: "de" },
      { nl: "beer", fr: "ours", article: "de" },
      { nl: "vogel", fr: "oiseau", article: "de" },
      { nl: "veer", fr: "plume", article: "de" },
      { nl: "poot", fr: "patte", article: "de", ex: "Een hond heeft vier poten." },
      { nl: "prooi", fr: "proie", article: "de" },
      { nl: "jagen op", fr: "chasser", ex: "De beer jaagt op vis." },
      { nl: "jager", fr: "chasseur", article: "de" },
      { nl: "moeras", fr: "marécage", article: "het" },
      { nl: "regenwoud", fr: "forêt tropicale", article: "het" },
      { nl: "bomen kappen", fr: "abattre des arbres" },
      { nl: "gevaar", fr: "danger", article: "het" },
      { nl: "wild", fr: "sauvage", ex: "Wilde dieren moeten vechten om te overleven." },
      { nl: "overleven", fr: "survivre" },
      { nl: "drijven", fr: "flotter" },
      { nl: "duiken", fr: "plonger" },
      { nl: "zich verstoppen", fr: "se cacher" },
      { nl: "zich haasten", fr: "se dépêcher" },
      { nl: "gat", fr: "trou", article: "het" },
      { nl: "ijs", fr: "glace", article: "het" },
      { nl: "grappig", fr: "drôle" },
      { nl: "wedstrijd", fr: "concours, match", article: "de" },
      { nl: "winnaar", fr: "gagnant", article: "de" },
      { nl: "prachtig", fr: "magnifique" }
    ],
    phrases: [
      { nl: "Er is kans op onweer.", fr: "Il y a un risque d'orage." },
      { nl: "Smeer je in, het is heel warm!", fr: "Mets de la crème, il fait très chaud !" },
      { nl: "Laat me met rust!", fr: "Laisse-moi tranquille !" },
      { nl: "Hij lijkt op zijn vader.", fr: "Il ressemble à son père." },
      { nl: "Het lijkt alsof de beer aan fitness doet.", fr: "On dirait que l'ours fait du fitness." },
      { nl: "Alleen de sterksten overleven.", fr: "Seuls les plus forts survivent." },
      { nl: "Hij ziet er triest uit.", fr: "Il a l'air triste." }
    ],
    trous: [
      { phrase: "Het ___ vandaag. (vriezen)", reponse: "vriest", indice: "présent", explication: "Verbes de météo avec « het » : het vriest, het waait, het regent." },
      { phrase: "De arend ___ in een gat in het ijs.", reponse: "dook", indice: "duiken · OVT", explication: "duiken est irrégulier : dook / doken." },
      { phrase: "Gisteren ___ het de hele dag.", reponse: "regende", indice: "regenen · OVT", explication: "regen + de : « n » n'est pas dans 't kofschip." }
    ],
    qcm: [
      { question: "Un orage :", options: ["het onweer", "de storm", "de bui"], reponse: "het onweer", explication: "de storm = la tempête ; de bui = l'averse." },
      { question: "« Il ressemble à son père » :", options: ["Hij lijkt op zijn vader.", "Hij lijkt als zijn vader."], reponse: "Hij lijkt op zijn vader.", explication: "lijken op + nom = ressembler à." },
      { question: "« Il a l'air triste » :", options: ["Hij ziet er triest uit.", "Hij kijkt triest uit."], reponse: "Hij ziet er triest uit.", explication: "eruitzien : verbe séparable (ziet … er … uit)." }
    ]
  },

  // ───────────────────────── Cours · Quotidien ─────────────────────────
  {
    id: "cours-quotidien", groupe: "Cours",
    titre: "Quotidien, fêtes & transports",
    chapitre: "Notes de cours · vie de tous les jours",
    vocab: [
      { nl: "kleedje", fr: "robe (Belgique)", article: "het" },
      { nl: "blouse", fr: "chemisier", article: "de" },
      { nl: "sjaal", fr: "écharpe", article: "de" },
      { nl: "kapsel", fr: "coiffure", article: "het" },
      { nl: "aantrekken", fr: "mettre (un vêtement)", ex: "Trek je jas aan, het is koud!" },
      { nl: "zich verkleden", fr: "se déguiser", ex: "Ze heeft zich als heks verkleed." },
      { nl: "vieren", fr: "fêter, célébrer" },
      { nl: "heks", fr: "sorcière", article: "de" },
      { nl: "versieren", fr: "décorer" },
      { nl: "deelnemen aan", fr: "participer à" },
      { nl: "toneelstuk", fr: "pièce de théâtre", article: "het" },
      { nl: "voorbereiden", fr: "préparer", ex: "Ik bereid de les voor." },
      { nl: "luchthaven", fr: "aéroport", article: "de" },
      { nl: "haven", fr: "port", article: "de" },
      { nl: "vervoermiddel", fr: "moyen de transport", article: "het" },
      { nl: "zwartrijden", fr: "voyager sans billet" },
      { nl: "oversteken", fr: "traverser" },
      { nl: "stappen", fr: "marcher (Belgique)" },
      { nl: "strijken", fr: "repasser (le linge)" },
      { nl: "wasmachine", fr: "machine à laver", article: "de" },
      { nl: "vies", fr: "sale" },
      { nl: "poetsen", fr: "nettoyer, faire le ménage (Belgique)" },
      { nl: "herstellen", fr: "réparer" },
      { nl: "uitglijden", fr: "glisser" },
      { nl: "zich vervelen", fr: "s'ennuyer" },
      { nl: "wakker worden", fr: "se réveiller" },
      { nl: "boodschappen doen", fr: "faire les courses" },
      { nl: "uitrusten", fr: "se reposer" },
      { nl: "terugkomen", fr: "revenir" },
      { nl: "buur", fr: "voisin (Belgique)", article: "de" },
      { nl: "bang zijn voor", fr: "avoir peur de" },
      { nl: "verleidelijk", fr: "tentant" },
      { nl: "opvallend", fr: "voyant, frappant" },
      { nl: "spannend", fr: "palpitant" }
    ],
    phrases: [
      { nl: "Ik ben mijn sleutels kwijt.", fr: "J'ai perdu mes clés." },
      { nl: "Een geluk bij een ongeluk.", fr: "Une chance dans le malheur." },
      { nl: "Ik verveel me nooit.", fr: "Je ne m'ennuie jamais." },
      { nl: "Wat een moeilijke ochtend!", fr: "Quelle matinée difficile !" },
      { nl: "Hij kwam stipt op tijd.", fr: "Il est arrivé pile à l'heure." },
      { nl: "Hij doet alsof hij slaapt.", fr: "Il fait semblant de dormir." },
      { nl: "Steek de straat veilig over.", fr: "Traverse la rue prudemment." }
    ],
    trous: [
      { phrase: "Gisteren ___ ik me de hele dag.", reponse: "verveelde", indice: "zich vervelen · OVT", explication: "verveel + de : « l » n'est pas dans 't kofschip." },
      { phrase: "Trek je jas ___!", reponse: "aan", indice: "aantrekken", explication: "Verbe séparable : la particule va à la fin." },
      { phrase: "Wij nemen ___ het feest deel.", reponse: "aan", indice: "deelnemen aan" },
      { phrase: "Ik ___ op het ijs uit. (uitglijden · OVT)", reponse: "gleed", indice: "glijden est irrégulier", explication: "glijden → gleed / gleden : ik gleed uit." }
    ],
    qcm: [
      { question: "« J'ai perdu mes clés » :", options: ["Ik ben mijn sleutels kwijt.", "Mijn sleutels zijn verdwenen geweest."], reponse: "Ik ben mijn sleutels kwijt.", explication: "iets kwijt zijn = avoir perdu quelque chose (la personne est le sujet)." },
      { question: "« Une chance dans le malheur » :", options: ["Een geluk bij een ongeluk.", "Een ongeluk bij een geluk."], reponse: "Een geluk bij een ongeluk." },
      { question: "« Elle s'est déguisée » :", options: ["Ze heeft zich verkleed.", "Ze is zich verkleed."], reponse: "Ze heeft zich verkleed.", explication: "Les verbes réfléchis prennent (presque toujours) hebben." }
    ]
  },

  // ───────────────────────── Cours · Santé ─────────────────────────
  {
    id: "cours-sante", groupe: "Cours",
    titre: "Santé (compléments)",
    chapitre: "Notes de cours · chez le médecin",
    vocab: [
      { nl: "koorts", fr: "fièvre", article: "de" },
      { nl: "keelpijn", fr: "mal de gorge", article: "de" },
      { nl: "rugpijn", fr: "mal de dos", article: "de" },
      { nl: "buikpijn", fr: "mal de ventre", article: "de" },
      { nl: "maag", fr: "estomac", article: "de" },
      { nl: "geneesmiddel", fr: "médicament", article: "het" },
      { nl: "voorschrijven", fr: "prescrire", ex: "De dokter schrijft een siroop voor." },
      { nl: "voorschrift", fr: "ordonnance", article: "het" },
      { nl: "kine", fr: "kiné (Belgique)", article: "de" },
      { nl: "ziekenhuis", fr: "hôpital", article: "het" },
      { nl: "bloed", fr: "sang", article: "het" },
      { nl: "zwanger", fr: "enceinte" },
      { nl: "dutje", fr: "petite sieste", article: "het" }
    ],
    phrases: [
      { nl: "Ik ga langs de dokter.", fr: "Je passe chez le médecin." },
      { nl: "Ik heb koorts en keelpijn.", fr: "J'ai de la fièvre et mal à la gorge." },
      { nl: "Ik heb pijn aan mijn nek.", fr: "J'ai mal à la nuque." }
    ],
    trous: [
      { phrase: "Hij is ziek: hij ___ over.", reponse: "geeft", indice: "overgeven · présent", explication: "overgeven est séparable : hij geeft over." },
      { phrase: "Gisteren ___ ze de hele nacht over.", reponse: "gaf", indice: "overgeven · OVT (elle)", explication: "geven → gaf / gaven." }
    ],
    qcm: [
      { question: "« J'ai mal à la gorge » :", options: ["Ik heb keelpijn.", "Ik heb kijlpijn.", "Ik heb keel pijn."], reponse: "Ik heb keelpijn.", explication: "de keel (la gorge) + de pijn → keelpijn, en un mot." }
    ]
  },

  // ───────────────────────── Grammaire · Ordre des mots ─────────────────────────
  {
    id: "gram-zinsbouw", groupe: "Grammaire",
    titre: "Ordre des mots",
    chapitre: "Inversion, subordonnée, en/maar/want/of",
    phrases: [
      { nl: "Vandaag doe ik boodschappen op de markt.", fr: "Aujourd'hui, je fais les courses au marché." },
      { nl: "Gisteren ben ik met mijn buur naar zee gegaan.", fr: "Hier, je suis allé à la mer avec mon voisin." },
      { nl: "Als het regent, blijf ik thuis.", fr: "Quand il pleut, je reste à la maison." },
      { nl: "Ik denk dat hij morgen terugkomt.", fr: "Je pense qu'il revient demain." },
      { nl: "Ze zegt dat ze niet kan komen.", fr: "Elle dit qu'elle ne peut pas venir." },
      { nl: "Toen ik geen auto had, nam ik de bus.", fr: "Quand je n'avais pas de voiture, je prenais le bus." },
      { nl: "De sleutels die je zocht, liggen op tafel.", fr: "Les clés que tu cherchais sont sur la table." }
    ],
    trous: [
      { phrase: "Iedere avond zet ik om acht uur de tv ___.", reponse: "aan", indice: "aanzetten", explication: "La particule séparable va à la fin de la phrase principale." },
      { phrase: "Ik weet niet of hij morgen ___.", reponse: "komt", indice: "komen", explication: "of (si) introduit une subordonnée : verbe à la fin." }
    ],
    qcm: [
      { question: "In de winter ___ vissen in het ijs.", options: ["zoekt hij", "hij zoekt"], reponse: "zoekt hij", explication: "Un complément en tête → verbe en 2e position, puis le sujet." },
      { question: "Jammer genoeg …", options: ["heeft de vogel deze keer geen vis gevonden.", "deze keer heeft de vogel geen vis gevonden."], reponse: "heeft de vogel deze keer geen vis gevonden.", explication: "Un seul élément avant le verbe conjugué." },
      { question: "Ik blijf thuis, ___ ik ben ziek.", options: ["want", "omdat"], reponse: "want", explication: "want (car) : ordre normal, pas d'inversion." },
      { question: "Ik blijf thuis, ___ ik ziek ben.", options: ["omdat", "want"], reponse: "omdat", explication: "omdat (parce que) : verbe à la fin." },
      { question: "Morgen ___ naar Gent.", options: ["ga ik", "ik ga"], reponse: "ga ik", explication: "Inversion après un complément de temps en tête." },
      { question: "Als het mooi weer is, …", options: ["gaan we naar zee.", "we gaan naar zee."], reponse: "gaan we naar zee.", explication: "La subordonnée compte comme 1re position → inversion." },
      { question: "Hij zegt dat hij morgen …", options: ["terugkomt.", "komt terug."], reponse: "terugkomt.", explication: "Dans la subordonnée, le verbe séparable se recolle à la fin." },
      { question: "Ze is ___ naar zee vertrokken.", options: ["om 9 uur met Jos", "met Jos om 9 uur"], reponse: "om 9 uur met Jos", explication: "Ordre habituel des compléments : Temps – Manière – Lieu." }
    ],
    grammaire: [
      {
        titre: "La phrase principale : le verbe en 2e position",
        texte: `<b>Sujet – verbe conjugué – compléments – fin (infinitif, participe, particule)</b><br>
        <i>Ze <b>is</b> om 9 uur met Jos naar zee <b>vertrokken</b>.</i> · <i>We <b>rusten</b> vanavond <b>uit</b>.</i><br><br>
        Si la phrase commence par autre chose que le sujet → <b>inversion</b> : verbe puis sujet.<br>
        <i>Vandaag <b>doet mijn vader</b> de boodschappen.</i> · <i>Als het mooi weer is, <b>gaan we</b> naar zee.</i><br>
        ⚠️ Un seul élément avant le verbe : <i>Jammer genoeg <b>heeft</b> de vogel deze keer…</i><br><br>
        Ordre des compléments : <b>Temps – Manière – Lieu</b> (om 9 uur – met Jos – naar zee).`
      },
      {
        titre: "en, maar, want, of : pas d'inversion",
        texte: `Ces quatre mots relient deux phrases sans changer l'ordre des mots. Ici, <b>of</b> = « ou » (quand <b>of</b> veut dire « si », le verbe va à la fin : <i>Ik weet niet of hij komt.</i>)<br>
        <i>Ik wil naar Amerika, <b>maar ik ben</b> bang voor het vliegtuig.</i><br>
        <i>Ik blijf thuis, <b>want ik ben</b> ziek.</i>`
      },
      {
        titre: "La subordonnée : le verbe à la fin",
        texte: `Après <b>dat, omdat, als, toen, of (= si), die…</b> : conjonction – sujet – compléments – <b>verbe(s) à la fin</b>.<br>
        <i>…dat ze vandaag naar zee <b>moet gaan</b>.</i> (modal en premier)<br>
        <i>…omdat hij de hele dag <b>gestudeerd heeft</b> / <b>heeft gestudeerd</b>.</i> (les deux sont possibles)<br>
        <i>…als ik 's avonds laat <b>terugkom</b>.</i> (le verbe séparable se recolle)`
      }
    ]
  },

  // ───────────────────────── Grammaire · OVT ─────────────────────────
  {
    id: "gram-ovt", groupe: "Grammaire",
    titre: "Imparfait (OVT) : verbes réguliers",
    chapitre: "'t kofschip, v/z, verbes séparables",
    trous: [
      { phrase: "Ik ___ de rekening.", reponse: "betaalde", indice: "betalen · OVT", explication: "betaal + de : « l » n'est pas dans 't kofschip." },
      { phrase: "We ___ een half uur op de bus.", reponse: "wachtten", indice: "wachten · OVT", explication: "wacht + ten : « t » est dans 't kofschip → double t." },
      { phrase: "Mijn opa ___ in Gent.", reponse: "leefde", indice: "leven · OVT", explication: "Infinitif en v → -de, mais on écrit f : leefde." },
      { phrase: "Vroeger ___ we veel.", reponse: "reisden", indice: "reizen · OVT", explication: "Infinitif en z → -den, mais on écrit s : reisden." },
      { phrase: "In 2019 ___ ze naar Luik.", reponse: "verhuisde", indice: "verhuizen · OVT (elle)", explication: "z → s à l'écrit, mais -de car z n'est pas dans 't kofschip." },
      { phrase: "We ___ een leuk restaurant.", reponse: "ontdekten", indice: "ontdekken · OVT", explication: "ontdek + ten (pas « ontdeekten » : la voyelle reste courte)." },
      { phrase: "We ___ urenlang.", reponse: "praatten", indice: "praten · OVT", explication: "praat + ten → deux t." },
      { phrase: "Hij ___ niet op de vraag.", reponse: "antwoordde", indice: "antwoorden · OVT", explication: "antwoord + de → deux d." },
      { phrase: "Niemand ___ hem.", reponse: "geloofde", indice: "geloven · OVT", explication: "v → f à l'écrit, mais -de : geloofde." },
      { phrase: "Ik stapte in Gent ___.", reponse: "uit", indice: "uitstappen", explication: "Verbe séparable : la particule part à la fin." },
      { phrase: "Haar oom belde de dokter ___.", reponse: "op", indice: "opbellen", explication: "opbellen → belde … op." },
      { phrase: "De reis ___ 280 euro per persoon.", reponse: "kostte", indice: "kosten · OVT", explication: "kost + te → deux t." }
    ],
    qcm: [
      { question: "OVT de « leven » (ik) :", options: ["leefde", "leefte", "leevde"], reponse: "leefde", explication: "Infinitif en v → -de ; on écrit f." },
      { question: "OVT de « reizen » (ik) :", options: ["reisde", "reiste", "reizde"], reponse: "reisde", explication: "Infinitif en z → -de ; on écrit s." },
      { question: "OVT de « bellen » (ik) :", options: ["belde", "bellde", "belte"], reponse: "belde", explication: "Radical bel + de." },
      { question: "OVT de « komen » (wij) :", options: ["kwamen", "komden", "kwammen"], reponse: "kwamen", explication: "komen est irrégulier : kwam / kwamen." },
      { question: "OVT de « fietsen » (ik) :", options: ["fietste", "fietsde"], reponse: "fietste", explication: "« s » est dans 't kofschip → -te." }
    ],
    grammaire: [
      {
        titre: "Former l'OVT des verbes réguliers",
        texte: `1. Radical = forme <i>ik</i> du présent : betalen → <b>betaal</b>, bellen → <b>bel</b>, praten → <b>praat</b>.<br>
        2. Dernière lettre dans <b>'t kofschip</b> (t, k, f, s, ch, p) → <b>-te / -ten</b> ; sinon → <b>-de / -den</b>.<br>
        3. <b>v / z</b> : on regarde l'infinitif (v, z → -de), mais on écrit <b>f / s</b> : leven → leef<b>de</b>, reizen → reis<b>de</b>.<br>
        4. Radical en t ou d : on ajoute quand même → <b>tt / dd</b> : wachtte, praatte, antwoordde.<br>
        5. Verbes séparables : la particule se sépare comme au présent : <i>ik stapte uit, ik studeerde af</i>.`
      }
    ]
  },

  // ───────────────────────── Grammaire · Verbes et petits mots ─────────────────────────
  {
    id: "gram-verbes-sep", groupe: "Grammaire",
    titre: "Préfixes, réfléchis & wanneer/toen/als",
    chapitre: "Verbes séparables ou non, petits mots",
    qcm: [
      { question: "Participe passé de « betekenen » :", options: ["betekend", "gebetekend"], reponse: "betekend", explication: "be- est inséparable : pas de ge-." },
      { question: "Participe passé de « ontdekken » :", options: ["ontdekt", "geontdekt"], reponse: "ontdekt", explication: "ont- est inséparable : pas de ge-." },
      { question: "Participe passé de « veranderen » :", options: ["veranderd", "geveranderd"], reponse: "veranderd", explication: "ver- est inséparable." },
      { question: "Participe passé de « deelnemen » :", options: ["deelgenomen", "gedeelnemen"], reponse: "deelgenomen", explication: "Verbe séparable : ge- entre la particule et le verbe." },
      { question: "Participe passé de « overgeven » :", options: ["overgegeven", "geovergeven"], reponse: "overgegeven" },
      { question: "« Je prépare la leçon » :", options: ["Ik bereid de les voor.", "Ik voorbereid de les."], reponse: "Ik bereid de les voor.", explication: "voorbereiden est séparable : bereid … voor." },
      { question: "Wanneer was je zenuwachtig? — ___ ik trouwde.", options: ["Toen", "Als", "Wanneer"], reponse: "Toen", explication: "toen = un moment unique dans le passé." },
      { question: "« Quand il pleut, je reste à la maison » :", options: ["Als het regent, blijf ik thuis.", "Toen het regent, blijf ik thuis."], reponse: "Als het regent, blijf ik thuis.", explication: "als = présent, futur ou habitude." },
      { question: "« Je me suis caché » :", options: ["Ik heb me verstopt.", "Ik ben me verstopt."], reponse: "Ik heb me verstopt.", explication: "Verbe réfléchi → hebben." }
    ],
    trous: [
      { phrase: "Ik verveel ___ nooit.", reponse: "me", indice: "zich vervelen", explication: "ik … me · jij … je · hij … zich · wij … ons." },
      { phrase: "Wij haasten ___ naar het station.", reponse: "ons", indice: "zich haasten" }
    ],
    grammaire: [
      {
        titre: "Préfixes inséparables : be-, ge-, ver-, ont-, her-, er-",
        texte: `Truc mnémotechnique : « <b>Bé</b>atrice, <b>Gé</b>rard et <b>Vé</b>ronique <b>ont</b> <b>hé</b>rité d'<b>Er</b>nest ».<br>
        • Le verbe ne se sépare jamais : <i>Wat betekent dat?</i><br>
        • L'accent est sur la syllabe après le préfixe : be<b>te</b>kenen, ver<b>an</b>deren, ont<b>dek</b>ken.<br>
        • Participe <b>sans ge-</b> : betekend, veranderd, ontdekt, herhaald, beslist.`
      },
      {
        titre: "Verbes séparables",
        texte: `aantrekken, opstaan, voorbereiden, deelnemen, overgeven, oversteken, afhangen…<br>
        • Infinitif en un mot, accent sur la particule (<b>o</b>vergeven).<br>
        • Présent / OVT : la particule va à la fin : <i>Hij geeft over. Ik bereid de les voor.</i><br>
        • Participe : <b>ge</b> au milieu : overgegeven, deelgenomen, opgestaan.<br>
        ⚠️ Pas de <b>ge</b> si le verbe de base a déjà un préfixe (be-, ver-, ont-…) : voorbereiden → voorbereid.`
      },
      {
        titre: "wanneer, toen, als",
        texte: `<b>Wanneer…?</b> = quand ? (question)<br>
        <b>toen</b> = quand, lorsque : un moment ou une période <b>unique</b> dans le passé → <i>Toen ik trouwde, was ik zenuwachtig.</i> · <i>Toen ik klein was…</i><br>
        Pour une <b>habitude</b> dans le passé → <b>als</b> / <b>wanneer</b> : <i>Als het regende, bleven we thuis.</i><br>
        <b>als</b> = quand (présent, futur, habitude) ou si → <i>Als het regent, blijf ik thuis.</i>`
      },
      {
        titre: "Verbes réfléchis",
        texte: `zich vervelen, zich haasten, zich verstoppen, zich verkleden, zich overslapen / zich verslapen…<br>
        ik verveel <b>me</b> · jij verveelt <b>je</b> · hij verveelt <b>zich</b> · wij vervelen <b>ons</b> · jullie vervelen <b>je</b> · zij vervelen <b>zich</b><br>
        Au perfectum → <b>hebben</b> : <i>Ik heb me overslapen.</i><br>
        <span class="muted">zich overslapen = forme belge (celle du livre) ; on entend aussi zich verslapen, surtout aux Pays-Bas.</span>`
      }
    ]
  },

  // ───────────────────────── Pièges fréquents ─────────────────────────
  {
    id: "pieges", groupe: "Pièges",
    titre: "Pièges fréquents",
    chapitre: "Les erreurs typiques des francophones",
    qcm: [
      { question: "« parce que » :", options: ["omdat", "sinds"], reponse: "omdat", explication: "sinds = depuis (le temps). Faux ami avec l'anglais « since »." },
      { question: "« pendant quatre ans » :", options: ["vier jaar lang", "tijdens vier jaren"], reponse: "vier jaar lang", explication: "Durée → … lang ; et jaar reste au singulier après un nombre. tijdens + événement (tijdens de vakantie)." },
      { question: "« être en forme » :", options: ["in goede vorm zijn", "in goede form zijn"], reponse: "in goede vorm zijn", explication: "« form » n'existe pas : de vorm." },
      { question: "« faire du fitness » :", options: ["aan fitness doen", "fitness maken"], reponse: "aan fitness doen", explication: "aan sport doen, aan fitness doen." },
      { question: "___ argument", options: ["het", "de"], reponse: "het", explication: "het argument (comme het moment, het diploma)." },
      { question: "___ werf (le chantier)", options: ["de", "het"], reponse: "de" },
      { question: "« L'homme doit protéger la nature » :", options: ["De mens moet de natuur beschermen.", "Mens moet de natuur beschermen."], reponse: "De mens moet de natuur beschermen.", explication: "de mens = l'être humain : l'article est obligatoire." },
      { question: "Hij is ziek: hij ___ over.", options: ["geeft", "heeft"], reponse: "geeft", explication: "overgeven → hij geeft over." },
      { question: "« verkouden » veut dire :", options: ["enrhumé", "refroidir"], reponse: "enrhumé", explication: "Refroidir = afkoelen." },
      { question: "« sauvage » :", options: ["wild", "mild"], reponse: "wild", explication: "mild = doux, clément." },
      { question: "OVT de « lijken » :", options: ["leek", "lijkte"], reponse: "leek", explication: "lijken est irrégulier : leek / leken." },
      { question: "OVT de « geloven » (wij) :", options: ["geloofden", "gelofden", "geloofte"], reponse: "geloofden" },
      { question: "« par personne » :", options: ["per persoon", "per mens"], reponse: "per persoon" },
      { question: "« se cacher » :", options: ["zich verstoppen", "zich verstappen"], reponse: "zich verstoppen", explication: "zich verstappen = se tordre le pied !" },
      { question: "« le trou » :", options: ["het gat", "de gaat"], reponse: "het gat", explication: "gaat = forme du verbe gaan." },
      { question: "« ses belles plumes » :", options: ["zijn mooie veren", "zijn mooiste veren"], reponse: "zijn mooie veren", explication: "mooiste = les plus belles (superlatif)." },
      { question: "« Je ne me suis pas réveillé à temps » :", options: ["Ik heb me overslapen.", "Ik ben me overslapen."], reponse: "Ik heb me overslapen.", explication: "Réfléchi → hebben. (On entend aussi : ik heb me verslapen.)" },
      { question: "« Il a de la chance » :", options: ["Hij heeft geluk.", "Hij is gelukkig."], reponse: "Hij heeft geluk.", explication: "gelukkig = heureux ; geluk hebben = avoir de la chance." }
    ],
    trous: [
      { phrase: "Hij is ___ met roken.", reponse: "gestopt", indice: "stoppen · participe", explication: "stoppen : voyelle courte → pp." },
      { phrase: "Ik ben heel ___!", reponse: "gelukkig", indice: "heureux", explication: "Deux k : geluk-kig." },
      { phrase: "Een hond heeft vier ___.", reponse: "poten", indice: "de poot · pluriel", explication: "Voyelle longue en syllabe ouverte → un seul o, un seul t (potten = des pots)." },
      { phrase: "Ik moet de les nog ___.", reponse: "voorbereiden", indice: "préparer", explication: "Infinitif d'un verbe séparable : en un seul mot." },
      { phrase: "Ik blijf vandaag in bed ___.", reponse: "liggen", indice: "être couché", explication: "liggen : voyelle courte → gg." }
    ],
    grammaire: [
      {
        titre: "Faux amis et pièges",
        texte: `<b>sinds</b> = depuis ≠ parce que (<b>omdat</b>)<br>
        <b>tijdens</b> + événement (tijdens de les) ≠ durée (<b>vier jaar lang</b>)<br>
        <b>gelukkig</b> = heureux ≠ <b>geluk hebben</b> = avoir de la chance<br>
        <b>verkouden</b> = enrhumé · <b>mild</b> = doux · <b>wild</b> = sauvage<br>
        <b>de leerling</b> = l'élève · <b>de student</b> = l'étudiant<br>
        <b>iets kwijt zijn</b> = avoir perdu quelque chose<br>
        <b>liggen</b> = être couché · <b>leggen</b> = poser à plat<br>
        <b>kunnen</b> = pouvoir (capacité) · <b>mogen</b> = pouvoir (permission)<br>
        <b>houden</b> = tenir · <b>houden van</b> = aimer<br>
        <b>begrijpen</b> = comprendre le sens · <b>verstaan</b> = comprendre ce qui est dit`
      }
    ]
  }
);
