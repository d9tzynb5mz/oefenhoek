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
      { nl: "regering", fr: "le gouvernement", article: "de" },
      { nl: "overheid", fr: "les pouvoirs publics, l'État", article: "de" },
      { nl: "beslissen", fr: "décider", ex: "De regering heeft beslist om de huurprijzen te bevriezen." },
      { nl: "eis", fr: "l'exigence, la condition", article: "de", ex: "De vakbond stelt eisen." },
      { nl: "inzamelen", fr: "collecter (de l'argent, des objets)", ex: "We zamelen geld in voor het goede doel." },
      { nl: "huizencrisis", fr: "la crise du logement (on dit aussi : de wooncrisis)", article: "de" },
      { nl: "huur", fr: "le loyer", article: "de" },
      { nl: "huurder", fr: "le locataire", article: "de" },
      { nl: "betogen", fr: "manifester", ex: "Duizenden mensen betoogden in Brussel." },
      { nl: "vrede", fr: "la paix", article: "de" },
      { nl: "oorlog", fr: "la guerre", article: "de" },
      { nl: "misdaad", fr: "le crime", article: "de" },
      { nl: "dader", fr: "l'auteur (d'un crime)", article: "de" },
      { nl: "straf", fr: "la punition, la peine", article: "de" },
      { nl: "recht", fr: "le droit", article: "het", ex: "Iedereen heeft recht op een woning." },
      { nl: "macht", fr: "le pouvoir", article: "de" },
      { nl: "vervuiling", fr: "la pollution", article: "de" },
      { nl: "vernielen", fr: "détruire" },
      { nl: "oorzaak", fr: "la cause", article: "de", ex: "Wat is de oorzaak van het probleem?" },
      { nl: "aanpakken", fr: "s'attaquer à (un problème)", ex: "De regering moet de vervuiling aanpakken." },
      { nl: "beschermen", fr: "protéger" },
      { nl: "milieu", fr: "l'environnement", article: "het" },
      { nl: "schade", fr: "les dégâts", article: "de" },
      { nl: "ernstig", fr: "grave, sérieux" },
      { nl: "soort", fr: "l'espèce", article: "de" },
      { nl: "uitsterven", fr: "disparaître (espèce), s'éteindre" },
      { nl: "klimaatverandering", fr: "le changement climatique", article: "de" },
      { nl: "wereldkampioenschap", fr: "la coupe du monde (WK)", article: "het" },
      { nl: "ploeg", fr: "l'équipe (Belgique)", article: "de" },
      { nl: "winnen", fr: "gagner", ex: "Wie heeft de wedstrijd gewonnen?" },
      { nl: "verliezen", fr: "perdre" },
      { nl: "brug", fr: "le pont", article: "de" },
      { nl: "gemeente", fr: "la commune", article: "de" },
      { nl: "onderzoek", fr: "l'enquête, la recherche", article: "het" },
      { nl: "wetenschapper", fr: "le scientifique", article: "de" },
      { nl: "geloven in", fr: "croire en", ex: "Ik geloof in een betere toekomst." },
      { nl: "gelijk hebben", fr: "avoir raison", ex: "Je hebt gelijk!" },
      { nl: "gelijk krijgen", fr: "se voir donner raison" },
      { nl: "min of meer", fr: "plus ou moins" },
      { nl: "in het algemeen", fr: "en général" },
      { nl: "gevaarlijk", fr: "dangereux" },
      { nl: "veilig", fr: "sûr, en sécurité" },
      { nl: "nieuws", fr: "les nouvelles, les infos", article: "het", ex: "Ik kijk elke avond naar het nieuws." },
      { nl: "binnenland", fr: "l'intérieur du pays ; la rubrique « Belgique » (≠ het buitenland)", article: "het", ex: "Dat artikel staat bij Binnenland." },
      { nl: "federaal", fr: "fédéral", ex: "De federale regering zit in Brussel." },
      { nl: "leider", fr: "le dirigeant, le leader", article: "de", ex: "De Europese leiders vergaderen vandaag in Brussel." },
      { nl: "leiden", fr: "diriger (une réunion, une enquête)", ex: "Wie leidt de vergadering vandaag?" },
      { nl: "volk", fr: "le peuple", article: "het", ex: "Het volk is niet tevreden met de regering." },
      { nl: "kiezen", fr: "choisir ; élire", ex: "Wat kies je: de trein of de bus?" },
      { nl: "keuze", fr: "le choix", article: "de", ex: "Je hebt de keuze: koffie of thee?" },
      { nl: "voorkeur", fr: "la préférence", article: "de", ex: "Heb je een voorkeur voor vis of vlees?" },
      { nl: "voorwaarde", fr: "la condition (op voorwaarde dat = à condition que)", article: "de", ex: "Je mag mee, op voorwaarde dat je op tijd bent." },
      { nl: "boodschap", fr: "le message (ce qu'on veut faire passer)", article: "de", ex: "Wat is de boodschap van deze film?" },
      { nl: "kritiek", fr: "la critique (kritiek hebben op = critiquer)", article: "de", ex: "De minister krijgt veel kritiek op zijn plan." },
      { nl: "fel", fr: "vif, violent (critique, couleur, soleil)", ex: "De zon is vandaag erg fel." },
      { nl: "protesteren", fr: "protester", ex: "De boeren protesteren tegen de nieuwe regels." },
      { nl: "oplossen", fr: "résoudre", ex: "We moeten dit probleem samen oplossen." },
      { nl: "voorbeeld", fr: "l'exemple (bijvoorbeeld = par exemple)", article: "het", ex: "Kan je een voorbeeld geven?" },
      { nl: "cijfer", fr: "le chiffre", article: "het", ex: "Volgens de cijfers werken steeds meer mensen thuis." },
      { nl: "gemiddeld", fr: "en moyenne ; moyen", ex: "Ik werk gemiddeld acht uur per dag." },
      { nl: "kosten", fr: "les frais, les coûts (pluriel)", article: "de", ex: "De kosten van de verbouwing zijn te hoog." },
      { nl: "huurhuis", fr: "la maison de location", article: "het", ex: "We wonen al tien jaar in een huurhuis." },
      { nl: "arm", fr: "pauvre", ex: "Veel gezinnen zijn te arm om de huur te betalen." },
      { nl: "stijgen", fr: "monter, augmenter", ex: "De prijzen stijgen elk jaar." },
      { nl: "rechtstreeks", fr: "directement, en direct", ex: "Deze bus rijdt rechtstreeks naar het station." },
      { nl: "prijs", fr: "le prix (récompense ; coût)", article: "de", ex: "Wie heeft de eerste prijs gewonnen?" },
      { nl: "Nobelprijs", fr: "le prix Nobel", article: "de", ex: "Ze droomt ervan om ooit de Nobelprijs te winnen." },
      { nl: "bekend", fr: "connu", ex: "Hij is een bekende Vlaamse zanger." },
      { nl: "eer", fr: "l'honneur", article: "de", ex: "Het is een grote eer om deze prijs te krijgen." },
      { nl: "moed", fr: "le courage", article: "de", ex: "Je hebt moed nodig om alleen te reizen." },
      { nl: "moedig", fr: "courageux", ex: "De brandweerman was heel moedig." },
      { nl: "beleefd", fr: "poli", ex: "Hij is altijd heel beleefd tegen de klanten." },
      { nl: "slechtgezind", fr: "de mauvaise humeur (Belgique)", ex: "Mijn baas is 's maandags altijd slechtgezind." },
      { nl: "gevoel", fr: "le sentiment, la sensation", article: "het", ex: "Ik heb een goed gevoel over het examen." },
      { nl: "hoop", fr: "l'espoir", article: "de", ex: "Er is nog hoop voor de natuur." },
      { nl: "verleden", fr: "le passé", article: "het", ex: "In het verleden woonde ik in Namen." },
      { nl: "overlijden", fr: "décéder (is overleden)", ex: "Haar grootvader is vorig jaar overleden." },
      { nl: "strijden tegen", fr: "lutter contre", ex: "Deze organisatie strijdt tegen armoede." },
      { nl: "vechten", fr: "se battre", ex: "De twee honden vechten om een stuk vlees." },
      { nl: "zwijgen", fr: "se taire", ex: "We mogen niet zwijgen over dit probleem." },
      { nl: "plegen", fr: "commettre (un crime, un vol)", ex: "De politie zoekt de man die de diefstal pleegde." },
      { nl: "stelen", fr: "voler (dérober)", ex: "Iemand heeft gisteren mijn fiets gestolen." },
      { nl: "liegen", fr: "mentir", ex: "Je mag niet liegen tegen je ouders." },
      { nl: "dwingen", fr: "forcer, obliger", ex: "Niemand kan je dwingen om mee te gaan." },
      { nl: "uitvinden", fr: "inventer", ex: "Wie heeft de fiets uitgevonden?" }
    ],
    phrases: [
      { nl: "Dat hangt ervan af.", fr: "Ça dépend." },
      { nl: "Ik ga daarmee akkoord.", fr: "Je suis d'accord avec ça.", alt: ["Daar ben ik het mee eens.", "Ik ben het daarmee eens.", "Ik ben het ermee eens.", "Daar ga ik mee akkoord.", "Daarmee ga ik akkoord.", "Ik ga ermee akkoord.", "Daar ben ik mee akkoord.", "Ik ben daarmee akkoord.", "Ik ben ermee akkoord."] },
      { nl: "Ik ben het er niet mee eens.", fr: "Je ne suis pas d'accord.", alt: ["Daar ben ik het niet mee eens.", "Ik ben het daar niet mee eens.", "Ik ga niet akkoord.", "Ik ben niet akkoord.", "Daar ga ik niet mee akkoord.", "Ik ga daar niet mee akkoord.", "Ik ga er niet mee akkoord.", "Daar ben ik niet mee akkoord.", "Ik ben daar niet mee akkoord.", "Ik ben er niet mee akkoord.", "Ik ben het niet met jou eens.", "Ik ben het niet met je eens.", "Ik ben het niet eens met jou."] },
      { nl: "Je hebt gelijk.", fr: "Tu as raison.", alt: ["Jij hebt gelijk."] },
      { nl: "In het algemeen vind ik dat een goed idee.", fr: "En général, je trouve que c'est une bonne idée.", alt: ["Dat vind ik in het algemeen een goed idee.", "In het algemeen vind ik dat het een goed idee is."] },
      { nl: "De huurprijzen zijn veel te hoog.", fr: "Les loyers sont beaucoup trop élevés.", alt: ["De huren zijn veel te hoog."] },
      { nl: "We zien mensen betogen.", fr: "On voit des gens manifester." },
      { nl: "De mens moet de natuur beschermen.", fr: "L'homme doit protéger la nature." },
      { nl: "Volgens mij is dat niet juist.", fr: "À mon avis, ce n'est pas correct." },
      { nl: "Ik ben ervoor.", fr: "Je suis pour." },
      { nl: "Ik ben ertegen.", fr: "Je suis contre." },
      { nl: "Er is nog hoop.", fr: "Il y a encore de l'espoir." },
      { nl: "Dat komt door de staking.", fr: "C'est à cause de la grève." },
      { nl: "Het leven wordt elk jaar duurder.", fr: "La vie devient plus chère chaque année.", alt: ["Elk jaar wordt het leven duurder."] },
      { nl: "Mijn voorkeur gaat naar de trein.", fr: "Je préfère le train.", alt: ["Ik verkies de trein.", "Ik heb een voorkeur voor de trein."] },
      { nl: "Dat is verleden tijd.", fr: "C'est du passé." }
    ],
    trous: [
      { phrase: "Dat hangt ___ af.", reponse: "ervan", alt: ["daarvan"], indice: "er + van", explication: "afhangen van + une chose → ervan : Dat hangt ervan af." },
      { phrase: "Ik ben het ___ eens.", reponse: "ermee", alt: ["daarmee"], indice: "er + met", explication: "het eens zijn met + une chose → ermee." },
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
      { nl: "verpleger", fr: "l'infirmier", article: "de" },
      { nl: "verpleegster", fr: "l'infirmière", article: "de" },
      { nl: "opvoeder", fr: "l'éducateur", article: "de" },
      { nl: "tandarts", fr: "le dentiste", article: "de" },
      { nl: "medewerker", fr: "le collaborateur", article: "de" },
      { nl: "bediende", fr: "l'employé (Belgique)", article: "de" },
      { nl: "arbeider", fr: "l'ouvrier", article: "de" },
      { nl: "loodgieter", fr: "le plombier", article: "de" },
      { nl: "leerling", fr: "l'élève", article: "de" },
      { nl: "student", fr: "l'étudiant", article: "de" },
      { nl: "werf", fr: "le chantier", article: "de" },
      { nl: "firmawagen", fr: "la voiture de société (Belgique)", article: "de" },
      { nl: "voordeel", fr: "l'avantage", article: "het" },
      { nl: "nadeel", fr: "l'inconvénient", article: "het" },
      { nl: "een examen afleggen", fr: "passer un examen" },
      { nl: "opleiding", fr: "la formation", article: "de" },
      { nl: "ervaring", fr: "l'expérience", article: "de" },
      { nl: "klant", fr: "le client", article: "de" },
      { nl: "firma", fr: "la firme, l'entreprise", article: "de" },
      { nl: "lezing", fr: "la conférence", article: "de" },
      { nl: "uitnodigen", fr: "inviter" },
      { nl: "meebrengen", fr: "apporter (avec soi)" },
      { nl: "oppassen", fr: "faire attention ; garder (des enfants)" },
      { nl: "verplicht", fr: "obligatoire" },
      { nl: "vlot", fr: "couramment, aisément ; fluide, rapide", ex: "Ze spreekt vlot Nederlands." },
      { nl: "traag", fr: "lent" },
      { nl: "dienst", fr: "le service", article: "de", ex: "Ik heb de klantendienst al drie keer gebeld." },
      { nl: "aandacht", fr: "l'attention (aandacht vragen voor = attirer l'attention sur)", article: "de", ex: "Mag ik even jullie aandacht?" },
      { nl: "aandachtig", fr: "attentif ; attentivement", ex: "Luister aandachtig naar de vraag." },
      { nl: "voorstellen", fr: "présenter (qqn) ; proposer", ex: "Mag ik mijn nieuwe collega voorstellen?" },
      { nl: "voorzien", fr: "prévoir (en Belgique aussi : prévu, organisé)", ex: "Er is koffie voorzien na de vergadering." },
      { nl: "een vraag stellen", fr: "poser une question", ex: "Mag ik nog een vraag stellen?" },
      { nl: "uitleggen", fr: "expliquer", ex: "Kun je die oefening nog eens uitleggen?" },
      { nl: "betekenen", fr: "signifier, vouloir dire (un mot)", ex: "Wat betekent dat woord?" },
      { nl: "bedoelen", fr: "vouloir dire (l'intention de la personne)", ex: "Ik bedoel de man met de rode jas." },
      { nl: "oefening", fr: "l'exercice", article: "de", ex: "Maak oefening drie voor volgende week." },
      { nl: "invullen", fr: "compléter, remplir", ex: "Vul de juiste vorm in." },
      { nl: "vertalen", fr: "traduire", ex: "Kun je deze zin in het Frans vertalen?" },
      { nl: "vertaling", fr: "la traduction", article: "de" },
      { nl: "vervoegen", fr: "conjuguer", ex: "Vervoeg het werkwoord in de OVT." },
      { nl: "werkwoord", fr: "le verbe", article: "het" },
      { nl: "hulpwerkwoord", fr: "l'auxiliaire (hebben, zijn)", article: "het" },
      { nl: "voltooid deelwoord", fr: "le participe passé", article: "het" },
      { nl: "enkelvoud", fr: "le singulier", article: "het" },
      { nl: "meervoud", fr: "le pluriel", article: "het" },
      { nl: "juist", fr: "correct, juste ; justement", ex: "Is dit antwoord juist?" },
      { nl: "spieken", fr: "copier, tricher (à un examen)", ex: "Wie spiekt, krijgt een nul." },
      { nl: "betrappen op", fr: "prendre sur le fait", ex: "De leraar betrapte hem op spieken." },
      { nl: "pennenzak", fr: "la trousse (Belgique)", article: "de", ex: "Mijn dochter is haar pennenzak weer kwijt." },
      { nl: "rapport", fr: "le bulletin scolaire (Belgique) ; le rapport", article: "het", ex: "Mijn dochter heeft een goed rapport gekregen." },
      { nl: "fysica", fr: "la physique (matière scolaire ; aux Pays-Bas : natuurkunde)", article: "de", ex: "Op school vond ik fysica moeilijk." },
      { nl: "fotograaf", fr: "le photographe", article: "de", ex: "De fotograaf neemt een foto van het bruidspaar." }
    ],
    phrases: [
      { nl: "Een groot voordeel is dat ik thuis kan werken.", fr: "Un grand avantage, c'est que je peux travailler à la maison." },
      { nl: "Het nadeel is dat ik vaak in de file sta.", fr: "L'inconvénient, c'est que je suis souvent dans les bouchons." },
      { nl: "Hij werkt als bediende bij een bank.", fr: "Il travaille comme employé dans une banque." },
      { nl: "Ik heb veel ervaring met kinderen.", fr: "J'ai beaucoup d'expérience avec les enfants." },
      { nl: "Ze volgt een opleiding tot verpleegster.", fr: "Elle suit une formation d'infirmière.", alt: ["Zij volgt een opleiding tot verpleegster."] },
      { nl: "Wat bedoel je daarmee?", fr: "Qu'est-ce que tu veux dire par là ?", alt: ["Wat bedoel jij daarmee?"] },
      { nl: "Wat betekent dat woord?", fr: "Que veut dire ce mot ?", alt: ["Wat betekent dit woord?"] },
      { nl: "Hij bedoelt het goed.", fr: "Il a de bonnes intentions." },
      { nl: "Steek je vinger op als je iets wilt vragen.", fr: "Lève le doigt si tu veux poser une question.", alt: ["Steek je vinger op als je iets wil vragen.", "Steek je vinger op als jij iets wilt vragen.", "Steek je vinger op als jij iets wil vragen."] },
      { nl: "We leren stap voor stap.", fr: "On apprend pas à pas." }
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
      { nl: "bui", fr: "l'averse", article: "de" },
      { nl: "weerbericht", fr: "le bulletin météo", article: "het" },
      { nl: "weersvoorspelling", fr: "les prévisions météo", article: "de" },
      { nl: "waaien", fr: "venter", ex: "Het waait hard vandaag." },
      { nl: "wolk", fr: "le nuage", article: "de" },
      { nl: "hitte", fr: "la forte chaleur", article: "de" },
      { nl: "hittegolf", fr: "la canicule", article: "de" },
      { nl: "onweer", fr: "l'orage", article: "het" },
      { nl: "vriezen", fr: "geler", ex: "Het vriest vannacht." },
      { nl: "kletsnat", fr: "trempé" },
      { nl: "zand", fr: "le sable", article: "het" },
      { nl: "grot", fr: "la grotte", article: "de" },
      { nl: "vulkaan", fr: "le volcan", article: "de" },
      { nl: "gletsjer", fr: "le glacier", article: "de" },
      { nl: "aarde", fr: "la Terre", article: "de" },
      { nl: "schemering", fr: "le crépuscule", article: "de" },
      { nl: "klimaat", fr: "le climat", article: "het" },
      { nl: "opwarmen", fr: "se réchauffer" },
      { nl: "aap", fr: "le singe", article: "de" },
      { nl: "arend", fr: "l'aigle", article: "de" },
      { nl: "beer", fr: "l'ours", article: "de" },
      { nl: "vogel", fr: "l'oiseau", article: "de" },
      { nl: "veer", fr: "la plume", article: "de" },
      { nl: "poot", fr: "la patte", article: "de", ex: "Een hond heeft vier poten." },
      { nl: "prooi", fr: "la proie", article: "de" },
      { nl: "jagen op", fr: "chasser", ex: "De beer jaagt op vis." },
      { nl: "jager", fr: "le chasseur", article: "de" },
      { nl: "moeras", fr: "le marécage", article: "het" },
      { nl: "regenwoud", fr: "la forêt tropicale", article: "het" },
      { nl: "bomen kappen", fr: "abattre des arbres" },
      { nl: "gevaar", fr: "le danger", article: "het" },
      { nl: "wild", fr: "sauvage", ex: "Wilde dieren moeten vechten om te overleven." },
      { nl: "overleven", fr: "survivre" },
      { nl: "drijven", fr: "flotter" },
      { nl: "duiken", fr: "plonger" },
      { nl: "zich verstoppen", fr: "se cacher" },
      { nl: "zich haasten", fr: "se dépêcher" },
      { nl: "gat", fr: "le trou", article: "het" },
      { nl: "ijs", fr: "la glace", article: "het" },
      { nl: "grappig", fr: "drôle" },
      { nl: "wedstrijd", fr: "le concours, le match", article: "de" },
      { nl: "winnaar", fr: "le gagnant", article: "de" },
      { nl: "prachtig", fr: "magnifique" },
      { nl: "natuurgebied", fr: "la réserve naturelle, l'espace naturel", article: "het", ex: "Achter ons dorp ligt een mooi natuurgebied." },
      { nl: "eiland", fr: "l'île", article: "het", ex: "We gaan deze zomer naar een Grieks eiland." },
      { nl: "oceaan", fr: "l'océan", article: "de", ex: "Het water van de oceaan wordt steeds warmer." },
      { nl: "lucht", fr: "l'air ; le ciel", article: "de", ex: "Vandaag is de lucht helemaal blauw." },
      { nl: "grond", fr: "le sol, la terre (dehors)", article: "de", ex: "Er ligt sneeuw op de grond." },
      { nl: "steen", fr: "la pierre", article: "de", ex: "Het kind gooit een steen in het water." },
      { nl: "spoor", fr: "la trace, la piste ; la voie ferrée", article: "het", ex: "De jager volgt het spoor van de beer." },
      { nl: "gewas", fr: "la culture (plante cultivée)", article: "het", ex: "Door de droogte groeien de gewassen slecht." },
      { nl: "evenwicht", fr: "l'équilibre", article: "het", ex: "Zonder bijen raakt de natuur uit evenwicht." },
      { nl: "bescherming", fr: "la protection", article: "de", ex: "Een dikke vacht biedt bescherming tegen de kou." },
      { nl: "in gevaar brengen", fr: "mettre en danger", ex: "Wie te snel rijdt, brengt anderen in gevaar." },
      { nl: "roofdier", fr: "le prédateur, le carnassier", article: "het", ex: "De wolf is een roofdier." },
      { nl: "berin", fr: "l'ourse", article: "de", ex: "De berin beschermt haar kleintjes." },
      { nl: "bijten", fr: "mordre", ex: "Pas op, die hond bijt!" },
      { nl: "vangen", fr: "attraper", ex: "De kat heeft een muis gevangen." },
      { nl: "klimmen", fr: "grimper", ex: "De kinderen klimmen graag in de bomen." },
      { nl: "stilzitten", fr: "rester immobile, tenir en place", ex: "Kleine kinderen kunnen nooit lang stilzitten." },
      { nl: "groeien", fr: "grandir, pousser", ex: "Wat is jouw zoon gegroeid!" },
      { nl: "sterven", fr: "mourir", ex: "Veel vissen sterven door de vervuiling." },
      { nl: "verdwijnen", fr: "disparaître", ex: "De zon is achter de wolken verdwenen." },
      { nl: "dood", fr: "mort (adjectif)", ex: "Ik ben vergeten water te geven: de plant is dood." },
      { nl: "nat", fr: "mouillé", ex: "Mijn schoenen zijn nat van de regen." },
      { nl: "heet", fr: "brûlant, très chaud", ex: "Het zand op het strand is heet." },
      { nl: "stabiel", fr: "stable", ex: "Het weer blijft de hele week stabiel." },
      { nl: "temperatuur", fr: "la température", article: "de", ex: "Morgen stijgt de temperatuur tot dertig graden." },
      { nl: "schijnen", fr: "briller (soleil) ; sembler", ex: "Vandaag schijnt de zon de hele dag." },
      { nl: "gieten", fr: "verser ; het giet = il pleut à verse", ex: "Neem je paraplu mee, het giet!" },
      { nl: "dichtvriezen", fr: "geler complètement (lac, canal)", ex: "Het meer is deze winter helemaal dichtgevroren." },
      { nl: "branden", fr: "brûler (feu) ; être allumé (lumière)", ex: "Er brandt nog licht in de keuken." },
      { nl: "verbranden", fr: "brûler (qqch) ; se brûler", ex: "In de tuin mag je geen afval verbranden." },
      { nl: "steenkool", fr: "le charbon", article: "de", ex: "Vroeger verwarmden veel mensen hun huis met steenkool." },
      { nl: "olie", fr: "l'huile ; le pétrole", article: "de", ex: "De prijs van olie en gas stijgt opnieuw." },
      { nl: "gas", fr: "le gaz", article: "het", ex: "Wij koken op gas." }
    ],
    phrases: [
      { nl: "Er is kans op onweer.", fr: "Il y a un risque d'orage." },
      { nl: "Smeer je in, het is heel warm!", fr: "Mets de la crème, il fait très chaud !" },
      { nl: "Laat me met rust!", fr: "Laisse-moi tranquille !" },
      { nl: "Hij lijkt op zijn vader.", fr: "Il ressemble à son père." },
      { nl: "Het lijkt alsof de beer aan fitness doet.", fr: "On dirait que l'ours fait du fitness." },
      { nl: "Alleen de sterksten overleven.", fr: "Seuls les plus forts survivent." },
      { nl: "Hij ziet er triest uit.", fr: "Il a l'air triste." },
      { nl: "Het giet!", fr: "Il pleut à verse !" },
      { nl: "Deze jas houdt me lekker warm.", fr: "Ce manteau me tient bien chaud." },
      { nl: "Het was de warmste zomer ooit.", fr: "C'était l'été le plus chaud jamais connu." },
      { nl: "Zo warm is het nog nooit geweest.", fr: "Il n'a jamais fait aussi chaud.", alt: ["Het is nog nooit zo warm geweest."] },
      { nl: "Hij was iets lekkers aan het eten.", fr: "Il était en train de manger quelque chose de bon." }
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
      { nl: "kleedje", fr: "la robe (Belgique)", article: "het" },
      { nl: "blouse", fr: "le chemisier", article: "de" },
      { nl: "sjaal", fr: "l'écharpe", article: "de" },
      { nl: "kapsel", fr: "la coiffure", article: "het" },
      { nl: "aantrekken", fr: "mettre (un vêtement)", ex: "Trek je jas aan, het is koud!" },
      { nl: "zich verkleden", fr: "se déguiser", ex: "Ze heeft zich als heks verkleed." },
      { nl: "vieren", fr: "fêter, célébrer" },
      { nl: "heks", fr: "la sorcière", article: "de" },
      { nl: "versieren", fr: "décorer" },
      { nl: "deelnemen aan", fr: "participer à" },
      { nl: "toneelstuk", fr: "la pièce de théâtre", article: "het" },
      { nl: "voorbereiden", fr: "préparer", ex: "Ik bereid de les voor." },
      { nl: "luchthaven", fr: "l'aéroport", article: "de" },
      { nl: "haven", fr: "le port", article: "de" },
      { nl: "vervoermiddel", fr: "le moyen de transport", article: "het" },
      { nl: "zwartrijden", fr: "voyager sans billet" },
      { nl: "oversteken", fr: "traverser" },
      { nl: "stappen", fr: "marcher (Belgique)" },
      { nl: "strijken", fr: "repasser (le linge)" },
      { nl: "wasmachine", fr: "la machine à laver", article: "de" },
      { nl: "vies", fr: "sale" },
      { nl: "poetsen", fr: "nettoyer, faire le ménage (Belgique)" },
      { nl: "herstellen", fr: "réparer" },
      { nl: "uitglijden", fr: "glisser" },
      { nl: "zich vervelen", fr: "s'ennuyer" },
      { nl: "wakker worden", fr: "se réveiller" },
      { nl: "boodschappen doen", fr: "faire les courses" },
      { nl: "uitrusten", fr: "se reposer" },
      { nl: "terugkomen", fr: "revenir" },
      { nl: "buur", fr: "le voisin (Belgique)", article: "de" },
      { nl: "bang zijn voor", fr: "avoir peur de" },
      { nl: "verleidelijk", fr: "tentant" },
      { nl: "opvallend", fr: "voyant, frappant" },
      { nl: "spannend", fr: "palpitant" },
      { nl: "jurk", fr: "la robe (en Flandre surtout : het kleedje)", article: "de", ex: "Ze draagt een lange jurk op het trouwfeest." },
      { nl: "hak", fr: "le talon (de chaussure) ; hoge hakken = talons hauts", article: "de", ex: "Op hoge hakken kan ik niet lang stappen." },
      { nl: "hiel", fr: "le talon (du pied)", article: "de", ex: "Mijn nieuwe schoenen doen pijn aan mijn hiel." },
      { nl: "spiegel", fr: "le miroir", article: "de", ex: "Hij kijkt nog even in de spiegel." },
      { nl: "trouwfeest", fr: "la fête de mariage", article: "het", ex: "Op het trouwfeest hebben we tot 's morgens gedanst." },
      { nl: "versiering", fr: "la décoration", article: "de", ex: "Wie maakt de versiering voor het feest?" },
      { nl: "wekker", fr: "le réveil (réveille-matin)", article: "de", ex: "Ik heb mijn wekker niet gehoord." },
      { nl: "vloer", fr: "le sol, le plancher (à l'intérieur)", article: "de", ex: "De kinderen spelen op de vloer." },
      { nl: "oom", fr: "l'oncle (familier en Belgique : de nonkel)", article: "de", ex: "Mijn oom woont aan de kust." },
      { nl: "bezoeker", fr: "le visiteur", article: "de", ex: "Het museum had gisteren veel bezoekers." },
      { nl: "journaal", fr: "le journal télévisé", article: "het", ex: "Het journaal begint om zeven uur." },
      { nl: "reis", fr: "le voyage (op reis gaan = partir en voyage)", article: "de", ex: "We maken volgend jaar een reis naar Italië." },
      { nl: "kwartier", fr: "le quart d'heure", article: "het", ex: "De bus komt over een kwartier." },
      { nl: "plaats", fr: "la place, l'endroit", article: "de", ex: "Is deze plaats nog vrij?" },
      { nl: "teken", fr: "le signe", article: "het", ex: "Hij geeft me een teken met zijn hand." },
      { nl: "autosnelweg", fr: "l'autoroute (Belgique)", article: "de", ex: "Er staat een lange file op de autosnelweg." },
      { nl: "poortje", fr: "le portique (gare, métro)", article: "het", ex: "In het metrostation scan je je ticket aan het poortje." },
      { nl: "ongeveer", fr: "environ", ex: "Het duurt ongeveer een half uur." },
      { nl: "ruim", fr: "spacieux ; largement, plus de", ex: "Er waren ruim tweehonderd mensen op het feest." },
      { nl: "ooit", fr: "un jour ; déjà (dans une question)", ex: "Ben je ooit in Brazilië geweest?" },
      { nl: "zeker", fr: "sûr ; certainement, absolument", ex: "Je moet zeker eens naar Brugge gaan." },
      { nl: "plots", fr: "soudain, tout à coup (Belgique)", ex: "Plots begon het hard te regenen." },
      { nl: "waard", fr: "qui vaut (de moeite waard = qui vaut la peine)", ex: "Die film is echt de moeite waard." },
      { nl: "nodig hebben", fr: "avoir besoin de", ex: "Ik heb je hulp nodig." },
      { nl: "boos", fr: "fâché (en Flandre aussi : kwaad)", ex: "Ze is boos omdat ik te laat was." },
      { nl: "gek", fr: "fou ; bizarre", ex: "Mijn kat doet soms gekke dingen." },
      { nl: "bijzonder", fr: "particulier, spécial", ex: "Het was een heel bijzondere dag." }
    ],
    phrases: [
      { nl: "Ik ben mijn sleutels kwijt.", fr: "J'ai perdu mes clés.", alt: ["Ik heb mijn sleutels verloren."] },
      { nl: "Een geluk bij een ongeluk.", fr: "Une chance dans le malheur." },
      { nl: "Ik verveel me nooit.", fr: "Je ne m'ennuie jamais." },
      { nl: "Wat een moeilijke ochtend!", fr: "Quelle matinée difficile !", alt: ["Wat een moeilijke morgen!"] },
      { nl: "Hij kwam stipt op tijd.", fr: "Il est arrivé pile à l'heure.", alt: ["Hij is stipt op tijd gekomen."] },
      { nl: "Hij doet alsof hij slaapt.", fr: "Il fait semblant de dormir." },
      { nl: "Steek de straat veilig over.", fr: "Traverse la rue prudemment.", alt: ["Steek de straat voorzichtig over."] },
      { nl: "Sorry dat ik stoor.", fr: "Désolé de te déranger.", alt: ["Sorry dat ik je stoor."] },
      { nl: "Het is gelukt!", fr: "Ça a marché ! J'ai réussi !" },
      { nl: "Dat lukt me niet.", fr: "Je n'y arrive pas.", alt: ["Het lukt me niet."] },
      { nl: "Dat is niet nodig.", fr: "Ce n'est pas nécessaire." },
      { nl: "Daar heb ik geen tijd voor.", fr: "Je n'ai pas le temps pour ça.", alt: ["Ik heb daar geen tijd voor."] },
      { nl: "Daar heb ik geen last van.", fr: "Ça ne me gêne pas.", alt: ["Ik heb daar geen last van."] },
      { nl: "Het gaat beter met mijn moeder.", fr: "Ma mère va mieux." },
      { nl: "Het was anders dan verwacht.", fr: "C'était différent de ce qu'on attendait." },
      { nl: "Ik heb geluk gehad.", fr: "J'ai eu de la chance." },
      { nl: "Raad eens wie ik gezien heb!", fr: "Devine qui j'ai vu !", alt: ["Raad eens wie ik heb gezien!"] },
      { nl: "We gaan volgende maand op reis.", fr: "Nous partons en voyage le mois prochain." },
      { nl: "Kom gerust binnen!", fr: "Entre donc ! / Entrez, je vous en prie !" },
      { nl: "Kleed je warm aan, het vriest!", fr: "Habille-toi chaudement, il gèle !" },
      { nl: "Pas op, het is heet!", fr: "Attention, c'est brûlant !" },
      { nl: "Ik ben wel eens zenuwachtig voor een examen.", fr: "Il m'arrive d'être nerveux avant un examen.", alt: ["Ik ben soms zenuwachtig voor een examen."] },
      { nl: "We gierden van het lachen.", fr: "On était morts de rire." }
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
    chapitre: "Notes de cours · chez le médecin et à la pharmacie",
    vocab: [
      { nl: "koorts", fr: "la fièvre", article: "de" },
      { nl: "keelpijn", fr: "le mal de gorge", article: "de" },
      { nl: "rugpijn", fr: "le mal de dos", article: "de" },
      { nl: "buikpijn", fr: "le mal de ventre", article: "de" },
      { nl: "maag", fr: "l'estomac", article: "de" },
      { nl: "geneesmiddel", fr: "le médicament", article: "het" },
      { nl: "voorschrijven", fr: "prescrire", ex: "De dokter schrijft een siroop voor." },
      { nl: "voorschrift", fr: "l'ordonnance", article: "het" },
      { nl: "kine", fr: "le ou la kiné (Belgique ; aussi : de kinesist)", article: "de" },
      { nl: "ziekenhuis", fr: "l'hôpital", article: "het" },
      { nl: "bloed", fr: "le sang", article: "het" },
      { nl: "zwanger", fr: "enceinte" },
      { nl: "dutje", fr: "la petite sieste", article: "het" },
      { nl: "arts", fr: "le médecin (= de dokter, en plus soutenu)", article: "de", ex: "Mijn zus werkt als arts in het ziekenhuis." },
      { nl: "onderzoeken", fr: "examiner", ex: "De dokter onderzoekt mijn keel." },
      { nl: "innemen", fr: "prendre (un médicament)", ex: "Neem dit geneesmiddel drie keer per dag in." },
      { nl: "genezen", fr: "guérir", ex: "Na een week was hij helemaal genezen." },
      { nl: "bewegen", fr: "bouger, faire de l'exercice", ex: "Ik zit de hele dag en beweeg te weinig." },
      { nl: "borst", fr: "la poitrine ; le sein", article: "de", ex: "Ik heb pijn in mijn borst." },
      { nl: "kanker", fr: "le cancer", article: "de", ex: "Roken verhoogt het risico op kanker." },
      { nl: "rolstoel", fr: "le fauteuil roulant", article: "de", ex: "Sinds zijn ongeval zit hij in een rolstoel." },
      { nl: "huilen", fr: "pleurer (en Flandre, on dit aussi : wenen)", ex: "De baby huilt, want hij heeft koorts.", cours: "2026-12-10" },
      { nl: "jeuken", fr: "démanger, gratter", ex: "Mijn ogen jeuken door de pollen.", cours: "2026-12-10" },
      { nl: "pikken", fr: "gratter, piquer (en Flandre : un pull qui gratte)", ex: "Die wollen trui pikt.", cours: "2026-12-10" },
      { nl: "pleister", fr: "le pansement (sparadrap)", article: "de", ex: "Ik plak een pleister op de wonde.", cours: "2026-12-10" },
      { nl: "verband", fr: "le bandage, la bande", article: "het", ex: "De verpleegster legt een verband rond mijn enkel.", cours: "2026-12-10" },
      { nl: "pijnstiller", fr: "l'antidouleur", article: "de", ex: "Neem een pijnstiller als je hoofdpijn hebt.", cours: "2026-12-10" },
      { nl: "zalf", fr: "la pommade, la crème", article: "de", ex: "Smeer wat zalf op de jeukende plek.", cours: "2026-12-10" },
      { nl: "ontsmettingsmiddel", fr: "le désinfectant", article: "het", ex: "Doe eerst wat ontsmettingsmiddel op de wonde.", cours: "2026-12-10" },
      { nl: "bijsluiter", fr: "la notice (du médicament)", article: "de", ex: "Lees de bijsluiter voor je het medicijn inneemt.", cours: "2026-12-10" },
      { nl: "schap", fr: "l'étagère (pluriel : de schappen)", article: "het", ex: "De pleisters liggen op het bovenste schap.", cours: "2026-12-10" },
      { nl: "lade", fr: "le tiroir (en Flandre, souvent : de schuif)", article: "de", ex: "De zalf ligt in de lade.", cours: "2026-12-10" },
      { nl: "zich schamen", fr: "avoir honte, être gêné", ex: "Je hoeft je niet te schamen.", cours: "2026-12-10" },
      { nl: "vernietigen", fr: "détruire", ex: "De apotheek vernietigt vervallen medicijnen.", cours: "2026-12-10" },
      { nl: "munt", fr: "la menthe (aussi : pièce de monnaie)", article: "de", ex: "Ik neem een zuigtablet met munt.", cours: "2026-12-10" },
      { nl: "spuiten", fr: "vaporiser, pulvériser", ex: "Spuit de spray op de pijnlijke plek.", cours: "2026-12-10" },
      { nl: "pijnlijk", fr: "douloureux", ex: "Mijn knie is nog altijd pijnlijk.", cours: "2026-12-10" }
    ],
    phrases: [
      { nl: "Ik ga langs de dokter.", fr: "Je passe chez le médecin." },
      { nl: "Ik heb koorts en keelpijn.", fr: "J'ai de la fièvre et mal à la gorge." },
      { nl: "Ik heb pijn aan mijn nek.", fr: "J'ai mal à la nuque.", alt: ["Ik heb nekpijn."] },
      { nl: "Kan ik dat zonder voorschrift kopen?", fr: "Est-ce que je peux acheter ça sans ordonnance ?" },
      { nl: "Ik heb pijn onderaan mijn rug.", fr: "J'ai mal dans le bas du dos." },
      { nl: "Is er een apotheek in de buurt?", fr: "Y a-t-il une pharmacie près d'ici ?" },
      { nl: "Spuit twee keer op de pijnlijke plek.", fr: "Vaporise deux fois sur l'endroit douloureux.", cours: "2026-12-10" },
      { nl: "Lees eerst de bijsluiter.", fr: "Lis d'abord la notice.", cours: "2026-12-10" },
      { nl: "Geneesmiddelen en medicijnen: dat is hetzelfde.", fr: "Geneesmiddelen et medicijnen : c'est la même chose.", cours: "2026-12-10" }
    ],
    trous: [
      { phrase: "Hij is ziek: hij ___ over.", reponse: "geeft", indice: "overgeven · présent", explication: "overgeven est séparable : hij geeft over." },
      { phrase: "Gisteren ___ ze de hele nacht over.", reponse: "gaf", indice: "overgeven · OVT (elle)", explication: "geven → gaf / gaven." },
      { phrase: "Je hoeft je niet te ___: vraag het gewoon aan de apotheker.", reponse: "schamen", indice: "avoir honte · zich …", cours: "2026-12-10" },
      { phrase: "De baby ___ de hele nacht.", reponse: "huilde", alt: ["weende"], indice: "huilen · OVT", explication: "huilen → huilde (verbe faible). En Flandre, on dit aussi : wenen → weende.", cours: "2026-12-10" },
      { phrase: "Op een kleine wonde plak je een ___.", reponse: "pleister", indice: "pansement", cours: "2026-12-10" }
    ],
    qcm: [
      { question: "« J'ai mal à la gorge » :", options: ["Ik heb keelpijn.", "Ik heb kijlpijn.", "Ik heb keel pijn."], reponse: "Ik heb keelpijn.", explication: "de keel (la gorge) + de pijn → keelpijn, en un mot." },
      { question: "« La notice » du médicament :", options: ["de bijsluiter", "het etiket", "het voorschrift"], reponse: "de bijsluiter", explication: "het etiket = l'étiquette collée par le pharmacien ; het voorschrift = l'ordonnance du médecin.", cours: "2026-12-10" },
      { question: "« het schap » :", options: ["l'étagère", "le tiroir", "l'armoire"], reponse: "l'étagère", explication: "le tiroir = de lade (en Flandre : de schuif) ; l'armoire = de kast.", cours: "2026-12-10" },
      { question: "« pijnlijk » :", options: ["douloureux", "pointu", "pâle"], reponse: "douloureux", cours: "2026-12-10" }
    ]
  },

  // ───────────────────────── Cours · Sport ─────────────────────────
  {
    id: "cours-sport", groupe: "Cours",
    titre: "Sport & jeux",
    chapitre: "Notes de cours · actualité sportive",
    vocab: [
      { nl: "spel", fr: "le jeu", article: "het", ex: "Ken je de regels van dit spel?" },
      { nl: "spelletje", fr: "le (petit) jeu", article: "het", ex: "Zullen we een spelletje spelen?" },
      { nl: "speler", fr: "le joueur", article: "de", ex: "Een voetbalploeg heeft elf spelers." },
      { nl: "sporter", fr: "le sportif, l'athlète", article: "de", ex: "Die sporter traint elke dag twee uur." },
      { nl: "toernooi", fr: "le tournoi", article: "het", ex: "Ze speelt volgend weekend een tennistoernooi in Antwerpen." },
      { nl: "finale", fr: "la finale", article: "de", ex: "Wie speelt er zondag in de finale?" },
      { nl: "zich plaatsen voor", fr: "se qualifier pour", ex: "België heeft zich geplaatst voor het WK." },
      { nl: "voorsprong", fr: "l'avance (sur l'adversaire)", article: "de", ex: "Onze ploeg heeft een voorsprong van twee doelpunten." },
      { nl: "rust", fr: "le calme, le repos ; la mi-temps", article: "de", ex: "Na de rust speelde onze ploeg veel beter." },
      { nl: "gelijkmaken", fr: "égaliser", ex: "In de laatste minuut maakten de Rode Duivels gelijk." },
      { nl: "verlenging", fr: "la prolongation", article: "de", ex: "Het was 2-2, dus kwamen er verlengingen." },
      { nl: "strafschop", fr: "le penalty", article: "de", ex: "De scheidsrechter gaf een strafschop." },
      { nl: "eindstand", fr: "le score final", article: "de", ex: "De eindstand was 3-2 voor de thuisploeg." },
      { nl: "verlies", fr: "la défaite ; la perte", article: "het", ex: "Na het verlies waren de supporters erg triest." },
      { nl: "record", fr: "le record (een record breken = battre un record)", article: "het", ex: "Hij heeft het Belgische record gebroken." },
      { nl: "pauze", fr: "la pause", article: "de", ex: "Na een uur nemen we tien minuten pauze." },
      { nl: "hometrainer", fr: "le vélo d'appartement", article: "de", ex: "Als het regent, fiets ik op de hometrainer." },
      { nl: "fit", fr: "en forme", ex: "Na de vakantie voel ik me weer fit." }
    ],
    phrases: [
      { nl: "België heeft met 2-1 van Nederland gewonnen.", fr: "La Belgique a battu les Pays-Bas 2 à 1.", alt: ["België heeft Nederland met 2-1 verslagen."] },
      { nl: "Hij heeft het wereldrecord gebroken.", fr: "Il a battu le record du monde." },
      { nl: "We mogen zeker niet verliezen.", fr: "Surtout, nous ne devons pas perdre." },
      { nl: "Hij is de beste speler ter wereld.", fr: "C'est le meilleur joueur au monde.", alt: ["Hij is de beste speler van de wereld."] },
      { nl: "Mag ik even pauze nemen?", fr: "Je peux faire une petite pause ?", alt: ["Mag ik even een pauze nemen?"] }
    ]
  },

  // ───────────────────────── Cours · Verbes ─────────────────────────
  {
    id: "cours-verbes", groupe: "Cours",
    titre: "Verbes de tous les jours",
    chapitre: "Notes de cours · verbes utiles (sens)",
    vocab: [
      { nl: "vertellen", fr: "raconter", ex: "Opa vertelt graag over vroeger." },
      { nl: "praten", fr: "parler, bavarder (spreken = parler une langue)", ex: "We hebben lang over onze vakantie gepraat." },
      { nl: "opbellen", fr: "téléphoner à, appeler", ex: "Ik bel je morgen op." },
      { nl: "antwoorden op", fr: "répondre à", ex: "Hij antwoordt nooit op mijn berichten." },
      { nl: "wachten op", fr: "attendre (qqn, qqch)", ex: "We wachten al twintig minuten op de bus." },
      { nl: "kijken naar", fr: "regarder", ex: "Kijk eens naar die mooie vogel!" },
      { nl: "letten op", fr: "faire attention à", ex: "Let goed op het verkeer als je oversteekt." },
      { nl: "zorgen voor", fr: "s'occuper de ; provoquer", ex: "De sneeuw zorgde voor lange files." },
      { nl: "op zoek zijn naar", fr: "être à la recherche de", ex: "Ik ben op zoek naar een appartement in Gent." },
      { nl: "genieten van", fr: "profiter de, savourer", ex: "We hebben echt genoten van het weekend." },
      { nl: "klagen over", fr: "se plaindre de", ex: "Mijn buur klaagt altijd over het lawaai." },
      { nl: "proberen", fr: "essayer (de)", ex: "Ik probeer elke dag wat Nederlands te spreken." },
      { nl: "lukken", fr: "réussir (het lukt = ça marche)", ex: "Het is me eindelijk gelukt!" },
      { nl: "verwachten", fr: "attendre, s'attendre à", ex: "Het examen was moeilijker dan ik verwachtte." },
      { nl: "afspreken", fr: "fixer un rendez-vous, convenir", ex: "We hebben om acht uur aan het station afgesproken." },
      { nl: "storen", fr: "déranger", ex: "Sorry dat ik stoor, heb je even tijd?" },
      { nl: "tonen", fr: "montrer (aussi : laten zien)", ex: "Kan je me de foto's van je reis tonen?" },
      { nl: "herkennen", fr: "reconnaître", ex: "Ik herkende hem meteen aan zijn stem." },
      { nl: "ontdekken", fr: "découvrir", ex: "We hebben een gezellig café ontdekt." },
      { nl: "veranderen", fr: "changer", ex: "Mijn leven is sterk veranderd." },
      { nl: "bestaan", fr: "exister", ex: "Dat woord bestaat niet in het Nederlands." },
      { nl: "duren", fr: "durer", ex: "Hoelang duurt de film?" },
      { nl: "raden", fr: "deviner", ex: "Raad eens wie ik gezien heb!" },
      { nl: "verstaan", fr: "comprendre (ce qu'on entend)", ex: "Ik versta je niet, kun je wat luider spreken?" },
      { nl: "geraken", fr: "arriver à, parvenir à (Belgique)", ex: "Hoe geraak ik het snelst aan het station?" },
      { nl: "terechtkomen", fr: "atterrir, se retrouver (quelque part)", ex: "Hoe ben je in België terechtgekomen?" },
      { nl: "vastzitten", fr: "être coincé, bloqué", ex: "Ik zat een uur vast in de file." },
      { nl: "binnenkomen", fr: "entrer (kwam binnen, is binnengekomen)", ex: "Hij kwam binnen zonder te kloppen." },
      { nl: "thuiskomen", fr: "rentrer à la maison", ex: "Hoe laat kom je vanavond thuis?" },
      { nl: "weggaan", fr: "s'en aller, partir", ex: "Ik moet nu weggaan, tot morgen!" },
      { nl: "meegaan", fr: "accompagner, venir avec", ex: "Ga je mee naar de markt?" },
      { nl: "terugbrengen", fr: "rapporter, ramener", ex: "Ik moet de boeken naar de bib terugbrengen." },
      { nl: "rennen", fr: "courir vite, foncer (« courir » : surtout lopen en Belgique)", ex: "Ik moest rennen om mijn trein te halen." },
      { nl: "zich aankleden", fr: "s'habiller", ex: "De kinderen kleden zich snel aan." },
      { nl: "zich scheren", fr: "se raser", ex: "Hij scheert zich elke ochtend." },
      { nl: "aandoen", fr: "mettre (un vêtement) ; allumer (la lumière)", ex: "Doe een warme trui aan, het vriest." },
      { nl: "uitdoen", fr: "enlever (un vêtement) ; éteindre", ex: "Vergeet niet het licht uit te doen." },
      { nl: "aanzetten", fr: "allumer (un appareil) ; ≠ uitzetten", ex: "Zet jij de verwarming aan?" },
      { nl: "dichtdoen", fr: "fermer", ex: "Doe het raam dicht, het is koud." },
      { nl: "ontbijten", fr: "prendre le petit-déjeuner", ex: "Op zondag ontbijten we samen." },
      { nl: "opeten", fr: "manger tout, finir (son assiette)", ex: "De kinderen hebben hun soep niet opgegeten." },
      { nl: "bakken", fr: "cuire (au four), frire", ex: "Op vrijdag bakken we frietjes." },
      { nl: "afwassen", fr: "faire la vaisselle", ex: "Ik kook, jij wast af." },
      { nl: "de hond uitlaten", fr: "sortir le chien", ex: "Elke ochtend laat ik eerst de hond uit." },
      { nl: "leggen", fr: "poser (à plat), mettre", ex: "Leg je gsm even op tafel." },
      { nl: "laten", fr: "laisser ; faire faire", ex: "Ik laat mijn fiets herstellen." },
      { nl: "trekken", fr: "tirer", ex: "Je moet aan de deur trekken, niet duwen." },
      { nl: "wegen", fr: "peser", ex: "Mijn valies weegt twintig kilo." },
      { nl: "meten", fr: "mesurer", ex: "Ik meet de kamer voor de nieuwe kast." },
      { nl: "breken", fr: "casser", ex: "Ik heb vanmorgen een glas gebroken." },
      { nl: "bouwen", fr: "construire", ex: "Onze buren bouwen een nieuw huis." },
      { nl: "schilderen", fr: "peindre", ex: "Dit weekend schilderen we de keuken." },
      { nl: "boren", fr: "forer, percer", ex: "Ik moet een gat in de muur boren." },
      { nl: "vervoeren", fr: "transporter", ex: "De ambulance vervoert de patiënt naar het ziekenhuis." },
      { nl: "ruiken", fr: "sentir (une odeur)", ex: "Het ruikt hier lekker naar koffie." },
      { nl: "schrikken", fr: "sursauter, prendre peur", ex: "Ik schrok van het lawaai." },
      { nl: "aanraken", fr: "toucher (avec la main)", ex: "Niet aanraken, de oven is nog heet!" },
      { nl: "raken", fr: "toucher, atteindre ; émouvoir", ex: "Haar verhaal heeft me diep geraakt." },
      { nl: "verwennen", fr: "gâter", ex: "Oma verwent de kinderen met snoepjes." },
      { nl: "fotograferen", fr: "photographier", ex: "In het museum mag je niet fotograferen." },
      { nl: "vloeken", fr: "jurer (dire des gros mots)", ex: "Hij vloekte toen hij zijn trein miste." }
    ]
  },

  // ───────────────────────── Grammaire · Ordre des mots ─────────────────────────
  {
    id: "gram-zinsbouw", groupe: "Grammaire",
    titre: "Ordre des mots",
    chapitre: "Inversion, subordonnée, en/maar/want/of",
    phrases: [
      { nl: "Vandaag doe ik boodschappen op de markt.", fr: "Aujourd'hui, je fais les courses au marché.", alt: ["Ik doe vandaag boodschappen op de markt.", "Vandaag doe ik de boodschappen op de markt.", "Ik doe vandaag de boodschappen op de markt."] },
      { nl: "Gisteren ben ik met mijn buur naar zee gegaan.", fr: "Hier, je suis allé à la mer avec mon voisin.", alt: ["Ik ben gisteren met mijn buur naar zee gegaan.", "Gisteren ben ik met mijn buurman naar zee gegaan.", "Ik ben gisteren met mijn buurman naar zee gegaan."] },
      { nl: "Als het regent, blijf ik thuis.", fr: "Quand il pleut, je reste à la maison.", alt: ["Ik blijf thuis als het regent.", "Wanneer het regent, blijf ik thuis."] },
      { nl: "Ik denk dat hij morgen terugkomt.", fr: "Je pense qu'il revient demain." },
      { nl: "Ze zegt dat ze niet kan komen.", fr: "Elle dit qu'elle ne peut pas venir.", alt: ["Zij zegt dat ze niet kan komen.", "Ze zegt dat zij niet kan komen.", "Zij zegt dat zij niet kan komen."] },
      { nl: "Toen ik geen auto had, nam ik de bus.", fr: "Quand je n'avais pas de voiture, je prenais le bus.", alt: ["Ik nam de bus toen ik geen auto had."] },
      { nl: "De sleutels die je zocht, liggen op tafel.", fr: "Les clés que tu cherchais sont sur la table.", alt: ["De sleutels die je zocht, liggen op de tafel.", "De sleutels die jij zocht, liggen op tafel.", "De sleutels die jij zocht, liggen op de tafel."] },
      { nl: "Het boek dat je zocht, ligt in de keuken.", fr: "Le livre que tu cherchais est dans la cuisine.", alt: ["Het boek dat jij zocht, ligt in de keuken."] },
      { nl: "Hij doet alsof hij niets gehoord heeft.", fr: "Il fait comme s'il n'avait rien entendu.", alt: ["Hij doet alsof hij niets heeft gehoord.", "Hij doet alsof hij niets gehoord had.", "Hij doet alsof hij niets had gehoord."] },
      { nl: "Ik ga fietsen, zelfs als het regent.", fr: "Je vais faire du vélo, même s'il pleut.", alt: ["Zelfs als het regent, ga ik fietsen."] },
      { nl: "Ik ben nog nooit in Amsterdam geweest.", fr: "Je ne suis encore jamais allé à Amsterdam." }
    ],
    trous: [
      { phrase: "Iedere avond zet ik om acht uur de tv ___.", reponse: "aan", indice: "aanzetten", explication: "La particule séparable va à la fin de la phrase principale." },
      { phrase: "Ik weet niet of hij morgen ___.", reponse: "komt", indice: "komen", explication: "of (si) introduit une subordonnée : verbe à la fin." },
      { phrase: "De man ___ daar staat, is mijn buur.", reponse: "die", indice: "de man", explication: "Relatif : die pour un mot en de et pour le pluriel." },
      { phrase: "Het huis ___ we gekocht hebben, is oud.", reponse: "dat", indice: "het huis", explication: "Relatif : dat pour un mot en het au singulier." },
      { phrase: "Het lijkt ___ hij slaapt.", reponse: "alsof", indice: "comme si", explication: "alsof (comme si) : verbe à la fin." },
      { phrase: "Hij zegt dat hij nooit in Parijs ___ is.", reponse: "geweest", indice: "zijn · participe", explication: "in … geweest zijn = être allé à (un endroit)." }
    ],
    qcm: [
      { question: "In de winter ___ vissen in het ijs.", options: ["zoekt hij", "hij zoekt"], reponse: "zoekt hij", explication: "Un complément en tête → verbe en 2e position, puis le sujet." },
      { question: "Jammer genoeg …", options: ["heeft de vogel deze keer geen vis gevonden.", "deze keer heeft de vogel geen vis gevonden."], reponse: "heeft de vogel deze keer geen vis gevonden.", explication: "Un seul élément avant le verbe conjugué." },
      { question: "Ik blijf thuis, ___ ik ben ziek.", options: ["want", "omdat"], reponse: "want", explication: "want (car) : ordre normal, pas d'inversion." },
      { question: "Ik blijf thuis, ___ ik ziek ben.", options: ["omdat", "want"], reponse: "omdat", explication: "omdat (parce que) : verbe à la fin." },
      { question: "Morgen ___ naar Gent.", options: ["ga ik", "ik ga"], reponse: "ga ik", explication: "Inversion après un complément de temps en tête." },
      { question: "Als het mooi weer is, …", options: ["gaan we naar zee.", "we gaan naar zee."], reponse: "gaan we naar zee.", explication: "La subordonnée compte comme 1re position → inversion." },
      { question: "Hij zegt dat hij morgen …", options: ["terugkomt.", "komt terug."], reponse: "terugkomt.", explication: "Dans la subordonnée, le verbe séparable se recolle à la fin." },
      { question: "Ze is ___ naar zee vertrokken.", options: ["om 9 uur met Jos", "met Jos om 9 uur"], reponse: "om 9 uur met Jos", explication: "Ordre habituel des compléments : Temps – Manière – Lieu." },
      { question: "De fiets ___ ik gisteren gekocht heb, is rood.", options: ["die", "dat", "wie"], reponse: "die", explication: "de fiets → die." },
      { question: "Het kind ___ daar speelt, is mijn zoon.", options: ["dat", "die", "wat"], reponse: "dat", explication: "het kind → dat." },
      { question: "De kameleon stapt over het zand …", options: ["alsof hij een spel speelt.", "alsof hij speelt een spel."], reponse: "alsof hij een spel speelt.", explication: "alsof introduit une subordonnée : verbe à la fin." },
      { question: "« Je ne suis jamais allé à Paris » :", options: ["Ik ben nooit in Parijs geweest.", "Ik ben nooit naar Parijs gegaan geweest.", "Ik heb nooit in Parijs geweest."], reponse: "Ik ben nooit in Parijs geweest.", explication: "in … geweest zijn ; zijn → auxiliaire zijn." },
      { question: "Ze zal vis kopen …", options: ["in de supermarkt.", "de supermarkt in."], reponse: "in de supermarkt.", explication: "Un complément de lieu peut venir après l'infinitif : Ze zal vis kopen in de supermarkt (= Ze zal in de supermarkt vis kopen)." }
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
      },
      {
        titre: "Les relatives : die ou dat",
        texte: `<b>die</b> = qui / que pour un mot en <b>de</b> et pour <b>tous les pluriels</b> : <i>de man die daar staat · de sleutels die je zocht</i><br>
        <b>dat</b> = qui / que pour un mot en <b>het</b> au singulier : <i>het boek dat je zocht</i><br>
        Dans la relative, le verbe va <b>à la fin</b>. Toute la relative fait partie du groupe du nom :<br>
        <i>[De sleutels die je gisteren <b>zocht</b>] <b>liggen</b> op tafel.</i><br>
        <span class="muted">Avec une préposition et une chose : waar + préposition : het spel waarbij…, de stoel waarop ik zit.</span>`
      },
      {
        titre: "alsof, zelfs als, hoewel… : encore des subordonnées",
        texte: `<b>alsof</b> = comme si : <i>Het lijkt alsof hij slaapt.</i><br>
        <b>zelfs als</b> = même si : <i>Ik ga, zelfs als het regent.</i><br>
        Comme après omdat ou dat : <b>verbe à la fin</b>. Voir aussi la leçon « Mots de liaison » (hoewel, terwijl, zodat…).`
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
      { phrase: "De reis ___ 280 euro per persoon.", reponse: "kostte", indice: "kosten · OVT", explication: "kost + te → deux t." },
      { phrase: "We ___ om de trein te halen.", reponse: "renden", indice: "rennen · OVT", explication: "Radical ren (une seule consonne) + den." },
      { phrase: "Ze ___ de auto zelf.", reponse: "herstelden", indice: "herstellen · OVT (ils)", explication: "herstel + den ; her- est inséparable." },
      { phrase: "De kaarsen ___ de hele avond.", reponse: "brandden", indice: "branden · OVT", explication: "Radical brand (d) + den → dd." },
      { phrase: "We ___ ons snel aan.", reponse: "kleedden", indice: "zich aankleden · OVT", explication: "kleed + den → dd ; la particule aan part à la fin." },
      { phrase: "Gisteren ___ we spaghetti.", reponse: "kookten", indice: "koken · OVT", explication: "kook + ten : k est dans 't kofschip." },
      { phrase: "Vroeger ___ we elke zaterdag het huis.", reponse: "poetsten", indice: "poetsen · OVT", explication: "poets + ten : s est dans 't kofschip." },
      { phrase: "Ik ___ elke dag met mijn moeder.", reponse: "telefoneerde", indice: "telefoneren · OVT", explication: "telefoneer + de." },
      { phrase: "Ze ___ veel vrienden uit.", reponse: "nodigden", indice: "uitnodigen · OVT (ils)", explication: "nodig + den (g n'est pas dans 't kofschip) ; uit va à la fin." },
      { phrase: "Als kind ___ ik vaak op mijn broertje.", reponse: "paste", indice: "op iemand passen · OVT", explication: "pas + te (s dans 't kofschip). op iemand (op)passen = garder qqn ; le plus simple : Ik pas op mijn broertje." }
    ],
    qcm: [
      { question: "OVT de « leven » (ik) :", options: ["leefde", "leefte", "leevde"], reponse: "leefde", explication: "Infinitif en v → -de ; on écrit f." },
      { question: "OVT de « reizen » (ik) :", options: ["reisde", "reiste", "reizde"], reponse: "reisde", explication: "Infinitif en z → -de ; on écrit s." },
      { question: "OVT de « bellen » (ik) :", options: ["belde", "bellde", "belte"], reponse: "belde", explication: "Radical bel + de." },
      { question: "OVT de « komen » (wij) :", options: ["kwamen", "komden", "kwammen"], reponse: "kwamen", explication: "komen est irrégulier : kwam / kwamen." },
      { question: "OVT de « fietsen » (ik) :", options: ["fietste", "fietsde"], reponse: "fietste", explication: "« s » est dans 't kofschip → -te." },
      { question: "OVT de « krijgen » (wij) :", options: ["kregen", "kreegen", "krijgden"], reponse: "kregen", explication: "Singulier kreeg ; au pluriel la syllabe est ouverte → une seule voyelle : kre-gen." },
      { question: "OVT de « beginnen » (wij) :", options: ["begonnen", "begonen", "beginden"], reponse: "begonnen", explication: "begon : voyelle courte → on double la consonne au pluriel." },
      { question: "OVT de « geven » (wij) :", options: ["gaven", "gafen", "gaafen"], reponse: "gaven", explication: "gaf → gaven : f redevient v au pluriel (comme s → z : las → lazen)." },
      { question: "OVT de « nemen » (wij) :", options: ["namen", "nammen", "naamen"], reponse: "namen", explication: "nam → namen : le a devient long au pluriel (syllabe ouverte, une seule lettre)." }
    ],
    grammaire: [
      {
        titre: "Former l'OVT des verbes réguliers",
        texte: `1. Radical = forme <i>ik</i> du présent : betalen → <b>betaal</b>, bellen → <b>bel</b>, praten → <b>praat</b>.<br>
        2. Dernière lettre dans <b>'t kofschip</b> (t, k, f, s, ch, p) → <b>-te / -ten</b> ; sinon → <b>-de / -den</b>.<br>
        3. <b>v / z</b> : on regarde l'infinitif (v, z → -de), mais on écrit <b>f / s</b> : leven → leef<b>de</b>, reizen → reis<b>de</b>.<br>
        4. Radical en t ou d : on ajoute quand même → <b>tt / dd</b> : wachtte, praatte, antwoordde.<br>
        5. Verbes séparables : la particule se sépare comme au présent : <i>ik stapte uit, ik studeerde af</i>.`
      },
      {
        titre: "Verbes irréguliers : du singulier au pluriel",
        texte: `Au pluriel, on ajoute <b>-en</b> au singulier, avec les règles d'orthographe :<br>
        • voyelle longue écrite double → simple : <i>bleef → bleven, kreeg → kregen, koos → kozen</i><br>
        • voyelle courte → consonne doublée : <i>begon → begonnen, won → wonnen, trok → trokken</i><br>
        • <b>f → v</b>, <b>s → z</b> : <i>gaf → gaven, stierf → stierven, las → lazen</i><br>
        • parfois la voyelle devient longue : <i>sprak → spraken, nam → namen, at → aten, lag → lagen</i><br>
        <span class="muted">Verbes mixtes : OVT régulier mais participe irrégulier (bakken – bakte – gebakken, lachen – lachte – gelachen) ou l'inverse (vragen – vroeg – gevraagd, zeggen – zei – gezegd).</span>`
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

  // ───────────────────────── Grammaire · Modaux ─────────────────────────
  {
    id: "gram-modaux", groupe: "Grammaire",
    titre: "Modaux, zullen & lijken te",
    chapitre: "kunnen, moeten, mogen, willen, zullen · ik heb moeten werken",
    phrases: [
      { nl: "Ik heb gisteren lang moeten werken.", fr: "Hier, j'ai dû travailler longtemps.", alt: ["Gisteren heb ik lang moeten werken."] },
      { nl: "We hebben de film niet kunnen zien.", fr: "Nous n'avons pas pu voir le film." },
      { nl: "Zullen we morgen samen gaan wandelen?", fr: "Et si on allait se promener ensemble demain ?", alt: ["Zullen we morgen samen wandelen?"] },
      { nl: "Het zal morgen wel regenen.", fr: "Il va sans doute pleuvoir demain.", alt: ["Morgen zal het wel regenen."] },
      { nl: "Je hoeft niet te komen.", fr: "Tu n'es pas obligé de venir.", alt: ["Jij hoeft niet te komen."] },
      { nl: "Hij lijkt moe te zijn.", fr: "Il a l'air fatigué.", alt: ["Hij lijkt moe.", "Hij ziet er moe uit."] },
      { nl: "Mocht je vroeger laat opblijven?", fr: "Tu avais le droit de veiller tard, autrefois ?", alt: ["Mocht jij vroeger laat opblijven?"] },
      { nl: "De vogel heeft geen vis kunnen vangen.", fr: "L'oiseau n'a pas pu attraper de poisson." },
      { nl: "De beer lijkt aan fitness te doen.", fr: "L'ours semble faire du fitness." },
      { nl: "Ik ben aan het koken.", fr: "Je suis en train de cuisiner." },
      { nl: "Ze kon haar huur niet meer betalen.", fr: "Elle ne pouvait plus payer son loyer.", alt: ["Zij kon haar huur niet meer betalen."] }
    ],
    trous: [
      { phrase: "Ik heb mijn huiswerk niet ___ maken.", reponse: "kunnen", indice: "kunnen · passé composé", explication: "Au perfectum, le modal devient lui aussi un infinitif : heb … kunnen maken (double infinitif)." },
      { phrase: "Gisteren heb ik de bus ___ nemen.", reponse: "moeten", indice: "moeten · passé composé", explication: "heb … moeten nemen : on ne dit pas « gemoeten »." },
      { phrase: "Vroeger ___ ik niet zwemmen.", reponse: "kon", indice: "kunnen · OVT", explication: "kunnen → kon / konden." },
      { phrase: "Als kind ___ we niet laat opblijven.", reponse: "mochten", indice: "mogen · OVT", explication: "mogen → mocht / mochten." },
      { phrase: "Hij ___ vorige week naar de dokter.", reponse: "moest", indice: "moeten · OVT", explication: "moeten → moest / moesten. Le verbe « gaan » peut rester sous-entendu." },
      { phrase: "Je ___ niet te betalen, het is gratis.", reponse: "hoeft", indice: "hoeven", explication: "niet hoeven te + infinitif = ne pas être obligé de." },
      { phrase: "Het ___ morgen te gaan sneeuwen.", reponse: "schijnt", indice: "schijnen", explication: "schijnen te = il paraît que (on l'a entendu dire)." },
      { phrase: "___ we een koffie drinken?", reponse: "Zullen", indice: "proposer", explication: "Zullen we…? = Et si on… ? (proposition)." },
      { phrase: "De vogel heeft geen vis kunnen ___.", reponse: "vangen", indice: "attraper", explication: "Phrase vue en classe : heeft … kunnen vangen (jamais « gekund vangen »)." },
      { phrase: "De beer lijkt aan fitness te ___.", reponse: "doen", indice: "aan fitness doen", explication: "lijken te + infinitif (et pas « lijkt als »)." },
      { phrase: "Uiteindelijk ___ ze toch in haar flat blijven wonen.", reponse: "mocht", indice: "mogen · OVT", explication: "mag = présent ; mocht = OVT." },
      { phrase: "Hij was iets lekkers aan het ___.", reponse: "eten", indice: "en train de manger", explication: "aan het + infinitif = être en train de." },
      { phrase: "Wat ben je aan het ___? — Een brief.", reponse: "schrijven", indice: "écrire" }
    ],
    qcm: [
      { question: "« J'ai dû attendre » :", options: ["Ik heb moeten wachten.", "Ik heb gemoeten wachten.", "Ik moest gewacht."], reponse: "Ik heb moeten wachten.", explication: "Perfectum + modal = deux infinitifs à la fin." },
      { question: "« Elle n'a pas pu venir » :", options: ["Ze heeft niet kunnen komen.", "Ze heeft niet komen gekund.", "Ze heeft niet gekund komen."], reponse: "Ze heeft niet kunnen komen.", explication: "Avec un modal, l'auxiliaire est hebben (à l'oral en Flandre, on entend aussi : Ze is niet kunnen komen)." },
      { question: "…omdat ik gisteren ___", options: ["heb moeten werken.", "moeten werken heb."], reponse: "heb moeten werken.", explication: "Dans la subordonnée, l'auxiliaire se place devant les deux infinitifs." },
      { question: "« Tu n'es pas obligé de le faire » :", options: ["Je hoeft het niet te doen.", "Je mag het niet doen."], reponse: "Je hoeft het niet te doen.", explication: "niet hoeven te = ne pas être obligé ; niet mogen = ne pas avoir le droit. (En Flandre, on entend aussi « Je moet het niet doen » dans ce sens, mais niet hoeven te est la forme sûre.)" },
      { question: "« Il a l'air malade » :", options: ["Hij lijkt ziek te zijn.", "Hij lijkt ziek zijn.", "Hij schijnt ziek."], reponse: "Hij lijkt ziek te zijn.", explication: "lijken te + infinitif (ou simplement : Hij lijkt ziek.)" },
      { question: "« Et si on mangeait ensemble ? » :", options: ["Zullen we samen eten?", "Zal we samen eten?", "Zouden we samen eten?"], reponse: "Zullen we samen eten?", explication: "Zullen we…? = proposition (en Flandre, on entend aussi : Willen we…?)." },
      { question: "OVT de « willen » (ik) :", options: ["wilde / wou", "willde", "wolde"], reponse: "wilde / wou", explication: "wilde et wou sont corrects tous les deux ; pluriel : wilden." },
      { question: "« Je voudrais un café » :", options: ["Ik zou graag een koffie willen.", "Ik zal graag een koffie willen."], reponse: "Ik zou graag een koffie willen.", explication: "zou = conditionnel (politesse) ; zal = futur." },
      { question: "« Je suis en train de lire » :", options: ["Ik ben aan het lezen.", "Ik ben lezend.", "Ik ben in lezen."], reponse: "Ik ben aan het lezen." },
      { question: "…dat de mensen de dieren met rust ___", options: ["moeten laten.", "moet laten.", "moeten gelaten."], reponse: "moeten laten.", explication: "Sujet pluriel → moeten ; dans la subordonnée, on met normalement le modal en premier : moeten laten." }
    ],
    grammaire: [
      {
        titre: "Les modaux : verbe conjugué + infinitif à la fin",
        texte: `<b>kunnen</b> (pouvoir, savoir faire) · <b>moeten</b> (devoir) · <b>mogen</b> (avoir le droit) · <b>willen</b> (vouloir) · <b>zullen</b> (futur, proposition)<br>
        <i>Ik <b>kan</b> morgen niet <b>komen</b>.</i> · <i><b>Mag</b> ik hier <b>parkeren</b>?</i><br><br>
        <b>OVT</b> : kon/konden · moest/moesten · mocht/mochten · wilde ou <b>wou</b> (très courant en Belgique)/wilden · zou/zouden<br>
        ⚠️ <i>mag</i> = présent, <i>mocht</i> = passé : <i>Uiteindelijk mocht ze blijven.</i><br>
        ⚠️ ik kan, jij <b>kunt</b> ou kan · ik wil, jij <b>wilt</b> ou wil · ik zal, jij <b>zult</b> ou zal (pas de -t avec ik)`
      },
      {
        titre: "Le perfectum avec un modal : le double infinitif",
        texte: `Le modal ne devient pas un participe : il reste à l'<b>infinitif</b>, devant l'autre infinitif. Auxiliaire : <b>hebben</b> (à l'oral en Flandre, on entend aussi <i>Ik ben niet kunnen komen</i> ; à l'écrit, utilise hebben).<br>
        <i>Ik moet werken → Ik <b>heb</b> moeten werken.</i><br>
        <i>Ze kan niet komen → Ze <b>heeft</b> niet kunnen komen.</i><br>
        Vu en classe : <i>De vogel <b>heeft</b> geen vis <b>kunnen vangen</b>.</i><br>
        Dans une subordonnée : <i>…omdat ik <b>heb moeten werken</b>.</i><br>
        <span class="muted">Le modal seul, sans autre verbe, a un participe : Ik heb het niet gekund / gewild / gemogen / gemoeten.</span>`
      },
      {
        titre: "zullen, zou & niet hoeven te",
        texte: `<b>zullen</b> = futur (souvent une promesse ou une supposition) : <i>Ik zal je helpen.</i> · <i>Het zal wel lukken.</i><br>
        <b>Zullen we…?</b> = proposition : <i>Zullen we gaan?</i> (Et si on y allait ?)<br>
        <b>zou</b> = conditionnel, politesse, conseil : <i>Ik zou graag…</i> · <i>Je zou meer moeten slapen.</i><br>
        <span class="muted">Pour le futur proche, on utilise surtout <b>gaan</b> ou le présent : Ik ga morgen werken. Morgen werk ik.</span><br><br>
        <b>niet hoeven te</b> + infinitif = ne pas être obligé de : <i>Je hoeft niet te betalen.</i>`
      },
      {
        titre: "lijken te, schijnen te",
        texte: `<b>lijken te</b> + infinitif = sembler, avoir l'air : <i>Hij lijkt moe te zijn.</i> (ou : Hij lijkt moe.)<br>
        <b>schijnen te</b> + infinitif = il paraît que (on l'a entendu dire) : <i>Het schijnt morgen te gaan regenen.</i><br>
        <i>De beer lijkt aan fitness te doen.</i> (phrase vue en classe)<br>
        ⚠️ À ne pas confondre : <b>lijken op</b> = ressembler à (<i>Hij lijkt op zijn vader</i>) · <b>het lijkt alsof</b> + verbe à la fin = on dirait que (<i>Het lijkt alsof hij slaapt</i>).<br>
        <span class="muted">OVT irrégulier : lijken → leek/leken (pas « lijkte ») · schijnen → scheen/schenen.</span>`
      },
      {
        titre: "Être en train de : aan het + infinitif",
        texte: `<b>zijn + aan het + infinitif</b> = être en train de :<br>
        <i>Ik <b>ben</b> aan het koken.</i> · <i>Hij <b>was</b> iets lekkers aan het eten.</i> · <i>Wat ben je aan het doen?</i><br>
        Le complément se place devant <b>aan het</b> : <i>Ze is een boek aan het lezen.</i>`
      }
    ]
  },

  // ───────────────────────── Grammaire · Adjectifs ─────────────────────────
  {
    id: "gram-adjectifs", groupe: "Grammaire",
    titre: "Adjectifs : -e, comparatif, superlatif",
    chapitre: "een mooi huis · groter dan · het grootst · iets lekkers",
    phrases: [
      { nl: "Antwerpen is groter dan Gent.", fr: "Anvers est plus grand que Gand." },
      { nl: "Dit is het beste restaurant van de stad.", fr: "C'est le meilleur restaurant de la ville.", alt: ["Dat is het beste restaurant van de stad."] },
      { nl: "Ik drink liever thee dan koffie.", fr: "Je préfère le thé au café.", alt: ["Ik heb liever thee dan koffie."] },
      { nl: "Mijn zus is even groot als ik.", fr: "Ma sœur est aussi grande que moi.", alt: ["Mijn zus is zo groot als ik."] },
      { nl: "Heb je iets lekkers gekocht?", fr: "Tu as acheté quelque chose de bon ?", alt: ["Heb jij iets lekkers gekocht?"] },
      { nl: "Er is niets nieuws.", fr: "Il n'y a rien de neuf." },
      { nl: "We wonen in een klein huis met een grote tuin.", fr: "Nous habitons une petite maison avec un grand jardin." },
      { nl: "Dit zijn de grappigste foto's van het jaar.", fr: "Ce sont les photos les plus drôles de l'année.", alt: ["Dat zijn de grappigste foto's van het jaar."] },
      { nl: "Ze won een gouden medaille.", fr: "Elle a gagné une médaille d'or.", alt: ["Ze heeft een gouden medaille gewonnen.", "Zij won een gouden medaille.", "Zij heeft een gouden medaille gewonnen."] },
      { nl: "Kom zo snel mogelijk!", fr: "Viens le plus vite possible !" },
      { nl: "Zonder actie krijgen we nog grotere problemen.", fr: "Sans action, nous aurons des problèmes encore plus grands.", alt: ["We krijgen zonder actie nog grotere problemen.", "We krijgen nog grotere problemen zonder actie."] }
    ],
    trous: [
      { phrase: "We hebben een ___ huis gekocht.", reponse: "nieuw", indice: "nieuw · het huis", explication: "een + mot en het (singulier) → pas de -e : een nieuw huis." },
      { phrase: "Het ___ huis is te duur.", reponse: "nieuwe", indice: "nieuw · het huis", explication: "het + adjectif → -e : het nieuwe huis." },
      { phrase: "Hij draagt een ___ jas.", reponse: "warme", indice: "warm · de jas", explication: "Mot en de → toujours -e devant le nom." },
      { phrase: "De trein is ___ dan de bus.", reponse: "sneller", indice: "snel · comparatif", explication: "Comparatif : -er + dan." },
      { phrase: "Een appartement in Brussel is ___ dan in Namen.", reponse: "duurder", indice: "duur · comparatif", explication: "Adjectif en -r → -der : duurder, lekkerder, verder." },
      { phrase: "Ik vind voetbal ___ dan tennis.", reponse: "leuker", indice: "leuk · comparatif" },
      { phrase: "Dit is de ___ film van het jaar.", reponse: "beste", indice: "goed · superlatif", explication: "goed – beter – best (irrégulier)." },
      { phrase: "Wie heeft het ___ geld?", reponse: "meeste", indice: "veel · superlatif", explication: "veel – meer – meest." },
      { phrase: "Ik wens je veel ___!", reponse: "moois", indice: "mooi · après veel", explication: "iets / niets / veel / weinig + adjectif + -s : veel moois, iets lekkers." },
      { phrase: "Hij heeft niets ___ gezegd.", reponse: "interessants", indice: "interessant · après niets" },
      { phrase: "De kameleon loopt over het ___ zand.", reponse: "hete", indice: "heet · het zand", explication: "het + adjectif → -e ; heet → hete (une seule e en syllabe ouverte)." },
      { phrase: "Wilde dieren moeten in ___ vorm zijn.", reponse: "goede", indice: "goed · de vorm", explication: "Mot en de, même sans article → -e." },
      { phrase: "Hij probeert zo weinig ___ de grond te raken.", reponse: "mogelijk", indice: "le moins possible", explication: "zo + adjectif + mogelijk = le plus … possible." },
      { phrase: "Dat is de bekendste prijs ter ___.", reponse: "wereld", indice: "au monde", explication: "Superlatif + ter wereld = … au monde." }
    ],
    qcm: [
      { question: "Een ___ boek", options: ["dik", "dikke"], reponse: "dik", explication: "het boek : avec een, pas de -e." },
      { question: "Het ___ boek", options: ["dikke", "dik"], reponse: "dikke", explication: "Avec het (ou de, dit, mijn…), toujours -e." },
      { question: "De soep is ___.", options: ["warm", "warme"], reponse: "warm", explication: "Après le verbe (être, devenir…), l'adjectif reste sans -e." },
      { question: "Mijn broer is ___ dan ik.", options: ["ouder", "meer oud", "oudste"], reponse: "ouder" },
      { question: "« aussi cher que » :", options: ["even duur als", "even duur dan", "zo duur dan"], reponse: "even duur als", explication: "Égalité : even/zo … als ; supériorité : -er … dan." },
      { question: "« le plus vite » (Wie loopt …?) :", options: ["het snelst", "de snelste", "meest snel"], reponse: "het snelst", explication: "Après un verbe : het + -st (Wie loopt het snelst?)." },
      { question: "goed – beter – …", options: ["best", "goedst", "betst"], reponse: "best" },
      { question: "graag – liever – …", options: ["liefst", "graagst", "meest graag"], reponse: "liefst", explication: "Ik drink het liefst water = c'est l'eau que je préfère." },
      { question: "« quelque chose de nouveau » :", options: ["iets nieuws", "iets nieuw", "iets nieuwe"], reponse: "iets nieuws" },
      { question: "« moins cher » :", options: ["minder duur / goedkoper", "minder duurder"], reponse: "minder duur / goedkoper", explication: "weinig – minder – minst ; « bon marché » = goedkoop → goedkoper." },
      { question: "« une médaille d'or » :", options: ["een gouden medaille", "een goudene medaille", "een goud medaille"], reponse: "een gouden medaille", explication: "Les adjectifs de matière en -en (gouden, houten, zilveren) ne prennent jamais de -e." },
      { question: "« des problèmes encore plus grands » :", options: ["nog grotere problemen", "meer grotere problemen", "nog groter problemen"], reponse: "nog grotere problemen", explication: "nog + comparatif = encore plus ; pluriel → -e." },
      { question: "« aussi grand que la Belgique » :", options: ["zo groot als België", "zo groot dan België", "even groter als België"], reponse: "zo groot als België" }
    ],
    grammaire: [
      {
        titre: "L'adjectif devant le nom : avec ou sans -e ?",
        texte: `Devant un nom, l'adjectif prend <b>-e</b>… <b>sauf</b> avec <b>een</b> (ou geen, elk, veel…, ou sans article : koud water) + un mot en <b>het</b> au singulier.<br>
        <i>de grot<b>e</b> tuin · een grot<b>e</b> tuin · de grot<b>e</b> tuinen</i><br>
        <i>het klein<b>e</b> huis · <b>een klein huis</b> · de klein<b>e</b> huizen</i><br>
        Après le verbe, jamais de -e : <i>De tuin is groot.</i><br>
        Exemples de classe : <i>wilde dieren · het hete zand · zijn mooie veren · een bijzonder moment · dit bijzondere moment · in goede vorm</i><br>
        ⚠️ Matière en <b>-en</b> : jamais de -e : <i>een gouden medaille, een houten tafel</i>.<br>
        <span class="muted">L'orthographe suit la règle des syllabes : groot → grote, dik → dikke, lief → lieve, vies → vieze, heet → hete.</span>`
      },
      {
        titre: "Comparatif et superlatif",
        texte: `<b>Comparatif</b> : adjectif + <b>-er</b> + <b>dan</b> : <i>Gent is klein<b>er</b> dan Antwerpen.</i><br>
        Adjectif en -r → <b>-der</b> : duur → duur<b>der</b>, ver → ver<b>der</b>, lekker → lekker<b>der</b>.<br>
        <b>Égalité</b> : <b>even … als</b> / <b>zo … als</b> : <i>Ik ben even groot als jij.</i><br><br>
        <b>Superlatif</b> : <b>-st</b> : <i>de mooi<b>ste</b> stad</i> (devant un nom, avec -e) · <i>Deze stad is <b>het</b> mooi<b>st</b>.</i><br>
        <b>Irréguliers</b> : goed – beter – best · veel – meer – meest · weinig – minder – minst · graag – liever – liefst<br>
        <b>nog</b> + comparatif = encore plus : <i>nog grotere problemen</i> · superlatif + <b>ter wereld</b> = au monde<br>
        <b>zo … mogelijk</b> = le plus … possible : <i>zo snel mogelijk, zo weinig mogelijk</i><br>
        <span class="muted">Mots longs : on peut dire meer / meest : interessanter ou meer interessant. Pour des personnes : de sterksten, de fitsten (les plus forts, les plus en forme).</span>`
      },
      {
        titre: "iets, niets, veel, weinig + adjectif + -s",
        texte: `Après <b>iets</b> (quelque chose), <b>niets</b> (rien), <b>veel</b>, <b>weinig</b>, <b>wat</b>, l'adjectif prend <b>-s</b> :<br>
        <i>iets lekker<b>s</b> · niets nieuw<b>s</b> · veel moois · iets anders · wat leuk<b>s</b></i><br>
        <i>Ik wens je veel moois in het nieuwe jaar!</i> · <i>Hij was iets lekkers aan het eten.</i><br>
        <span class="muted">Devant un comparatif, iets = un peu, sans -s : iets meer dan een miljoen.</span>`
      }
    ]
  },

  // ───────────────────────── Grammaire · Passif ─────────────────────────
  {
    id: "gram-passief", groupe: "Grammaire",
    titre: "La voix passive",
    chapitre: "worden + participe · door",
    phrases: [
      { nl: "Het huis wordt volgend jaar verbouwd.", fr: "La maison sera transformée l'année prochaine.", alt: ["Volgend jaar wordt het huis verbouwd.", "Het huis zal volgend jaar verbouwd worden."] },
      { nl: "De dief werd door de politie gearresteerd.", fr: "Le voleur a été arrêté par la police.", alt: ["De dief werd gearresteerd door de politie.", "De dief is door de politie gearresteerd."] },
      { nl: "De brug is in 1990 gebouwd.", fr: "Le pont a été construit en 1990.", alt: ["In 1990 is de brug gebouwd.", "De brug werd in 1990 gebouwd."] },
      { nl: "Hier wordt Nederlands gesproken.", fr: "Ici, on parle néerlandais.", alt: ["Er wordt hier Nederlands gesproken."] },
      { nl: "Er wordt veel gelachen in de klas.", fr: "On rit beaucoup en classe.", alt: ["In de klas wordt er veel gelachen.", "Er wordt in de klas veel gelachen."] },
      { nl: "Waar is die foto genomen?", fr: "Où cette photo a-t-elle été prise ?", alt: ["Waar werd die foto genomen?", "Waar is deze foto genomen?"] },
      { nl: "De nieuwe brug werd 's nachts geplaatst.", fr: "Le nouveau pont a été installé de nuit.", alt: ["De nieuwe brug is 's nachts geplaatst."] }
    ],
    trous: [
      { phrase: "De brieven ___ elke ochtend gebracht.", reponse: "worden", indice: "worden · présent", explication: "Passif présent : worden + participe (pluriel : worden)." },
      { phrase: "Het pakje ___ gisteren geleverd.", reponse: "werd", indice: "worden · OVT", explication: "Passif à l'OVT : werd / werden + participe." },
      { phrase: "Het museum is in 2010 ___.", reponse: "geopend", indice: "openen · participe", explication: "Passif au perfectum : zijn + participe (sans « geworden »)." },
      { phrase: "Het boek is ___ een Vlaamse schrijver geschreven.", reponse: "door", indice: "par", explication: "door = par (celui qui fait l'action)." },
      { phrase: "Er ___ hier niet gerookt.", reponse: "wordt", indice: "on ne fume pas", explication: "Er wordt + participe = on (action générale)." }
    ],
    qcm: [
      { question: "« La lettre est envoyée demain » :", options: ["De brief wordt morgen verstuurd.", "De brief is morgen verstuurd.", "De brief zal versturen."], reponse: "De brief wordt morgen verstuurd.", explication: "Action en cours ou à venir → worden." },
      { question: "« La maison a été vendue » :", options: ["Het huis is verkocht.", "Het huis heeft verkocht.", "Het huis is verkocht geworden."], reponse: "Het huis is verkocht.", explication: "Perfectum passif : zijn + participe, sans « geworden » : Het huis is verkocht." },
      { question: "« par le maire » :", options: ["door de burgemeester", "van de burgemeester", "bij de burgemeester"], reponse: "door de burgemeester" },
      { question: "« On danse jusqu'à minuit » :", options: ["Er wordt tot middernacht gedanst.", "Het wordt tot middernacht gedanst.", "Men danst tot middernacht geworden."], reponse: "Er wordt tot middernacht gedanst." },
      { question: "OVT passif, pluriel :", options: ["De huizen werden gebouwd.", "De huizen werd gebouwd.", "De huizen worden gebouwd geweest."], reponse: "De huizen werden gebouwd." },
      { question: "« Het leven wordt duurder » : ici, worden veut dire…", options: ["devenir", "être (passif)"], reponse: "devenir", explication: "worden + adjectif = devenir ; worden + participe = passif." }
    ],
    grammaire: [
      {
        titre: "Le passif : worden + participe",
        texte: `On met en avant ce qui <b>subit</b> l'action. Celui qui agit vient après <b>door</b> (par).<br>
        <b>Présent</b> : <i>Het brood <b>wordt</b> elke dag <b>gebakken</b>.</i><br>
        <b>OVT</b> : <i>Het brood <b>werd</b> door de bakker <b>gebakken</b>.</i><br>
        <b>Perfectum</b> : <i>Het brood <b>is gebakken</b>.</i> (zijn + participe, sans « geworden »)<br><br>
        <b>Er wordt</b> + participe = « on » : <i>Er wordt veel gepraat.</i> · <i>Hier wordt niet gerookt.</i><br>
        Question vue en classe : <i>Waar <b>is</b> die foto <b>genomen</b>?</i> (= où a-t-elle été prise ?)<br>
        <span class="muted">worden + adjectif = devenir : Het leven wordt duurder. De groepen zijn kleiner geworden.</span>`
      }
    ]
  },

  // ───────────────────────── Grammaire · niet, waar + préposition ─────────────────────────
  {
    id: "gram-niet-waar", groupe: "Grammaire",
    titre: "La place de niet · waarom, waarover…",
    chapitre: "Ik bel je niet op · Waarover praten jullie?",
    phrases: [
      { nl: "Ik bel je vanavond niet op.", fr: "Je ne t'appelle pas ce soir.", alt: ["Vanavond bel ik je niet op."] },
      { nl: "We hebben de film niet gezien.", fr: "Nous n'avons pas vu le film." },
      { nl: "Ze gaat morgen niet naar Gent.", fr: "Elle ne va pas à Gand demain.", alt: ["Morgen gaat ze niet naar Gent.", "Zij gaat morgen niet naar Gent.", "Morgen gaat zij niet naar Gent."] },
      { nl: "Waarover praten jullie?", fr: "De quoi parlez-vous ?", alt: ["Waar praten jullie over?"] },
      { nl: "Waarmee schrijf je?", fr: "Avec quoi écris-tu ?", alt: ["Waar schrijf je mee?", "Waarmee schrijf jij?", "Waar schrijf jij mee?"] },
      { nl: "Waarvoor dient dit knopje?", fr: "À quoi sert ce bouton ?", alt: ["Waar dient dit knopje voor?", "Waarvoor dient deze knop?", "Waar dient deze knop voor?"] },
      { nl: "Waarom ben je zo laat?", fr: "Pourquoi es-tu si en retard ?", alt: ["Waarom ben jij zo laat?"] },
      { nl: "Waarom kwamen de bezoekers niet binnen?", fr: "Pourquoi les visiteurs ne sont-ils pas entrés ?", alt: ["Waarom zijn de bezoekers niet binnengekomen?"] },
      { nl: "Waarvoor ben je wel eens zenuwachtig?", fr: "Qu'est-ce qui te rend parfois nerveux ?", alt: ["Waar ben je wel eens zenuwachtig voor?", "Waarvoor ben jij wel eens zenuwachtig?", "Waar ben jij wel eens zenuwachtig voor?"] }
    ],
    trous: [
      { phrase: "Ik sta morgen ___ vroeg op.", reponse: "niet", indice: "ne… pas", explication: "niet se met devant l'adjectif / l'adverbe qu'il nie, et la particule reste à la fin." },
      { phrase: "Waarom kwamen de bezoekers niet ___?", reponse: "binnen", indice: "binnenkomen", explication: "niet juste avant la particule, qui reste à la fin." },
      { phrase: "Ik woon hier niet ___.", reponse: "meer", indice: "ne… plus", explication: "niet meer = ne… plus ; geen … meer avec un nom (Ik heb geen tijd meer)." },
      { phrase: "___ denk je? — Aan mijn vakantie.", reponse: "Waaraan", indice: "denken aan", explication: "Pour une chose : waar + préposition (waaraan, waarover, waarmee…)." },
      { phrase: "___ wacht je? — Op de bus.", reponse: "Waarop", indice: "wachten op" },
      { phrase: "___ ben je bang? — Voor spinnen.", reponse: "Waarvoor", indice: "bang zijn voor", explication: "waarvoor = de quoi (avec bang zijn voor), à quoi (dienen voor) ; waarom = pourquoi." },
      { phrase: "___ heb je zin? — In een ijsje.", reponse: "Waarin", indice: "zin hebben in" }
    ],
    qcm: [
      { question: "« Je ne l'appelle pas » :", options: ["Ik bel hem niet op.", "Ik bel niet hem op.", "Ik niet bel hem op."], reponse: "Ik bel hem niet op.", explication: "niet après le complément (hem), devant la particule (op)." },
      { question: "« Il n'est pas venu » :", options: ["Hij is niet gekomen.", "Hij is gekomen niet.", "Hij niet is gekomen."], reponse: "Hij is niet gekomen.", explication: "niet devant le participe à la fin." },
      { question: "« Je ne vais pas à Bruxelles » :", options: ["Ik ga niet naar Brussel.", "Ik ga naar Brussel niet."], reponse: "Ik ga niet naar Brussel.", explication: "niet devant un complément avec préposition (naar, in, op…)." },
      { question: "« Je n'ai pas de voiture » :", options: ["Ik heb geen auto.", "Ik heb niet een auto.", "Ik heb niet auto."], reponse: "Ik heb geen auto.", explication: "Nom sans article ou avec een → geen." },
      { question: "« Le film n'est pas bon » :", options: ["De film is niet goed.", "De film is goed niet."], reponse: "De film is niet goed." },
      { question: "« À quoi penses-tu ? » :", options: ["Waaraan denk je?", "Aan wat denk je?", "Wat denk je aan?"], reponse: "Waaraan denk je?", explication: "denken aan + une chose → waaraan (ou : Waar denk je aan?). « Aan wat » s'entend à l'oral mais est à éviter à l'écrit." },
      { question: "« Avec qui pars-tu en vacances ? » :", options: ["Met wie ga je op vakantie?", "Waarmee ga je op vakantie?"], reponse: "Met wie ga je op vakantie?", explication: "Une personne → met wie ; une chose → waarmee." },
      { question: "« Pourquoi ? » :", options: ["Waarom?", "Waarvoor?", "Waardoor?"], reponse: "Waarom?", explication: "waarom = pourquoi ; waarvoor = pour quoi / à quoi sert." }
    ],
    grammaire: [
      {
        titre: "Où placer niet ?",
        texte: `En règle générale, <b>niet</b> va vers la <b>fin</b> de la phrase principale : <i>Ik werk vandaag <b>niet</b>.</i> · <i>Ik ken hem <b>niet</b>.</i><br>
        Mais <b>devant</b> ce qui est toujours à la fin :<br>
        • la particule d'un verbe séparable : <i>Ik bel je <b>niet</b> op.</i> · <i>Hij staat <b>niet</b> vroeg op.</i><br>
        • l'infinitif ou le participe : <i>Ik kan <b>niet</b> komen.</i> · <i>Ik heb het <b>niet</b> gedaan.</i><br>
        • un adjectif après le verbe : <i>Het is <b>niet</b> duur.</i><br>
        • un complément avec préposition : <i>Ik ga <b>niet</b> naar huis.</i><br>
        Correction faite en classe : <i>Waarom kwamen de bezoekers <b>niet binnen</b>?</i><br>
        Dans la subordonnée, les verbes vont à la fin ; niet se place comme dans la phrase principale : <i>…omdat ze vandaag <b>niet werkt</b></i> · <i>…omdat het <b>niet duur</b> is</i> · <i>…omdat ze <b>niet naar huis</b> gaat.</i><br>
        <b>niet meer</b> = ne… plus · <b>zeker niet</b> = surtout pas · <b>nooit</b> se place comme niet.<br>
        Pour nier un nom sans article ou avec <b>een</b> → <b>geen</b> : <i>Ik heb <b>geen</b> tijd.</i>`
      },
      {
        titre: "waarom, waarover, waarmee… : les questions sur une chose",
        texte: `Avec une préposition et une <b>chose</b>, on évite « over wat » (surtout oral) : on dit <b>waar + préposition</b>.<br>
        <i>praten over → <b>Waarover</b> praten jullie?</i> · <i>denken aan → <b>Waaraan</b> denk je?</i> · <i>wachten op → <b>Waarop</b> wacht je?</i><br>
        <i>schrijven met → <b>Waarmee</b> schrijf je?</i> · <i>dienen voor → <b>Waarvoor</b> dient dat?</i><br>
        Souvent, la préposition va à la fin : <i><b>Waar</b> praten jullie <b>over</b>?</i><br>
        Pour une <b>personne</b> : préposition + <b>wie</b> : <i>Met wie? Op wie? Aan wie?</i><br>
        <b>waarom</b> = pourquoi : <i>Waarom lach je?</i><br>
        Question vue en classe : <i><b>Waarvoor</b> ben je wel eens zenuwachtig?</i> (zenuwachtig zijn voor → qu'est-ce qui te rend nerveux ?) ≠ <i>Waarom ben je zenuwachtig?</i> (pourquoi ?)<br>
        <span class="muted">Même logique que er / daar + préposition : erover, daarmee, ervan…</span>`
      }
    ]
  },

  // ───────────────────────── Grammaire · Mots de liaison ─────────────────────────
  {
    id: "gram-liaison", groupe: "Grammaire",
    titre: "Mots de liaison",
    chapitre: "gelukkig, helaas, daarom, toch, hoewel, ondanks…",
    vocab: [
      { nl: "helaas", fr: "malheureusement", ex: "Helaas kan ik niet komen." },
      { nl: "eigenlijk", fr: "en fait, à vrai dire", ex: "Eigenlijk heb ik geen zin." },
      { nl: "daarom", fr: "c'est pourquoi, pour cette raison", ex: "Het regent, daarom neem ik de bus." },
      { nl: "dus", fr: "donc", ex: "Ik ben moe, dus ik ga slapen." },
      { nl: "toch", fr: "quand même, pourtant ; (en fin de question) n'est-ce pas ?", ex: "Het was duur, maar ik heb het toch gekocht." },
      { nl: "nochtans", fr: "pourtant (surtout en Belgique)", ex: "Hij is te laat, nochtans woont hij vlakbij." },
      { nl: "trouwens", fr: "d'ailleurs, au fait", ex: "Trouwens, heb je mijn bericht gelezen?" },
      { nl: "bovendien", fr: "en plus, de plus", ex: "Het is ver en bovendien is het duur." },
      { nl: "ondanks", fr: "malgré (+ nom)", ex: "Ondanks de regen gaan we wandelen." },
      { nl: "hoewel", fr: "bien que (verbe à la fin)", ex: "Hoewel hij ziek is, gaat hij werken." },
      { nl: "zodat", fr: "de sorte que, pour que", ex: "Spreek luid, zodat iedereen je hoort." },
      { nl: "zelfs", fr: "même (= y compris)", ex: "Zelfs mijn oma heeft een smartphone." },
      { nl: "ten slotte", fr: "enfin, pour finir (dernier point)", ex: "Ten slotte wil ik iedereen bedanken." },
      { nl: "jammer genoeg", fr: "malheureusement (litt. assez dommage)", ex: "Jammer genoeg kan ik morgen niet komen." },
      { nl: "spijtig genoeg", fr: "malheureusement (litt. assez regrettable, Belgique)", ex: "Spijtig genoeg is de winkel al gesloten." },
      { nl: "daardoor", fr: "à cause de cela, de ce fait (+ inversion)", ex: "Het sneeuwde hard. Daardoor had de trein vertraging." },
      { nl: "waardoor", fr: "ce qui fait que (verbe à la fin)", ex: "Er was een staking, waardoor ik te laat kwam." },
      { nl: "volgens", fr: "selon, d'après", ex: "Volgens het weerbericht wordt het morgen zonnig." },
      { nl: "gewoon", fr: "simplement ; ordinaire, normal", ex: "Ik ben niet ziek, gewoon moe." },
      { nl: "vooral", fr: "surtout", ex: "Ik lees vooral 's avonds in bed." },
      { nl: "zelden", fr: "rarement", ex: "Ik kijk zelden tv." },
      { nl: "pas", fr: "seulement, pas avant (temps) ; tout juste", ex: "De winkel gaat pas om tien uur open." },
      { nl: "tegelijk", fr: "en même temps", ex: "Ik kan niet tegelijk koken en bellen." },
      { nl: "zelfs als", fr: "même si (verbe à la fin)", ex: "Ik fiets naar het werk, zelfs als het regent." }
    ],
    phrases: [
      { nl: "Gelukkig heb ik mijn trein niet gemist.", fr: "Heureusement, je n'ai pas raté mon train.", alt: ["Ik heb gelukkig mijn trein niet gemist."] },
      { nl: "Helaas is de winkel vandaag gesloten.", fr: "Malheureusement, le magasin est fermé aujourd'hui.", alt: ["Vandaag is de winkel helaas gesloten.", "De winkel is vandaag helaas gesloten.", "De winkel is helaas vandaag gesloten."] },
      { nl: "Ik ben ziek, daarom blijf ik thuis.", fr: "Je suis malade, c'est pourquoi je reste à la maison." },
      { nl: "Hoewel het koud was, zijn we gaan zwemmen.", fr: "Bien qu'il ait fait froid, nous sommes allés nager.", alt: ["We zijn gaan zwemmen, hoewel het koud was."] },
      { nl: "Ondanks de file waren we op tijd.", fr: "Malgré les bouchons, nous étions à l'heure.", alt: ["We waren op tijd ondanks de file."] },
      { nl: "Je komt toch morgen?", fr: "Tu viens demain, n'est-ce pas ?", alt: ["Je komt morgen, toch?", "Jij komt toch morgen?", "Jij komt morgen, toch?"] },
      { nl: "Het leven van wilde dieren is hard, dus moeten ze fit zijn.", fr: "La vie des animaux sauvages est dure, donc ils doivent être en forme.", alt: ["Het leven van wilde dieren is hard, dus ze moeten fit zijn."] },
      { nl: "Mijn wekker ging niet af, dus was ik te laat.", fr: "Mon réveil n'a pas sonné, donc j'étais en retard.", alt: ["Mijn wekker ging niet af, dus ik was te laat.", "Mijn wekker is niet afgegaan, dus ik was te laat.", "Mijn wekker is niet afgegaan, dus was ik te laat."] }
    ],
    trous: [
      { phrase: "Het regent. ___ neem ik mijn paraplu mee.", reponse: "Daarom", alt: ["Dus"], indice: "c'est pourquoi", explication: "daarom en tête → inversion : Daarom neem ik…" },
      { phrase: "Ik had geen tijd. ___ ben ik niet gekomen.", reponse: "Daarom", alt: ["Dus"], indice: "c'est pourquoi" },
      { phrase: "___ was het niet ernstig.", reponse: "Gelukkig", indice: "heureusement" },
      { phrase: "___ heb ik mijn portefeuille verloren.", reponse: "Helaas", alt: ["Jammer genoeg", "Spijtig genoeg"], indice: "malheureusement" },
      { phrase: "___ de regen hebben we buiten gegeten.", reponse: "Ondanks", indice: "malgré", explication: "ondanks + nom (sans verbe)." },
      { phrase: "___ het regende, hebben we buiten gegeten.", reponse: "Hoewel", indice: "bien que", explication: "hoewel + phrase avec verbe à la fin." },
      { phrase: "Ik lees de krant ___ ik ontbijt.", reponse: "terwijl", indice: "pendant que" },
      { phrase: "Het sneeuwde. ___ had de trein vertraging.", reponse: "Daardoor", indice: "à cause de cela", explication: "daardoor en tête → inversion ; waardoor (ce qui fait que) → verbe à la fin." },
      { phrase: "Er was een staking, ___ ik te laat kwam.", reponse: "waardoor", alt: ["zodat"], indice: "ce qui fait que", explication: "waardoor introduit une subordonnée : verbe à la fin." },
      { phrase: "___ het weerbericht wordt het morgen zonnig.", reponse: "Volgens", indice: "selon" },
      { phrase: "Hij spreekt traag, ___ iedereen hem begrijpt.", reponse: "zodat", indice: "de sorte que" },
      { phrase: "Ik wilde niet gaan, maar ik ben ___ gegaan.", reponse: "toch", indice: "quand même" },
      { phrase: "Hij heeft hard gestudeerd. ___ is hij niet geslaagd.", reponse: "Toch", indice: "pourtant", alt: ["Nochtans"], explication: "toch / nochtans en tête → inversion." }
    ],
    qcm: [
      { question: "Gelukkig …", options: ["heb ik een paraplu.", "ik heb een paraplu."], reponse: "heb ik een paraplu.", explication: "Adverbe de liaison en tête (gelukkig, helaas, daarom, toch…) → inversion." },
      { question: "Ik ben moe, daarom …", options: ["ga ik slapen.", "ik ga slapen."], reponse: "ga ik slapen.", explication: "daarom compte comme 1re position → inversion." },
      { question: "Hoewel ik moe ben, …", options: ["ga ik mee.", "ik ga mee."], reponse: "ga ik mee.", explication: "La subordonnée (hoewel…) est en 1re position → inversion dans la principale." },
      { question: "« malgré la pluie » :", options: ["ondanks de regen", "hoewel de regen"], reponse: "ondanks de regen", explication: "ondanks + nom ; hoewel + phrase." },
      { question: "Ik ben moe, ___ ga ik slapen.", options: ["dus", "want"], reponse: "dus", explication: "dus = donc (conséquence) ; want = car (cause). Avec dus, l'inversion est facultative : dus ga ik / dus ik ga." },
      { question: "« en fait » :", options: ["eigenlijk", "eindelijk", "echt"], reponse: "eigenlijk", explication: "eindelijk = enfin (après une attente)." },
      { question: "« pendant que » :", options: ["terwijl", "tijdens"], reponse: "terwijl", explication: "terwijl + phrase ; tijdens + nom (tijdens de les)." },
      { question: "« La boutique n'ouvre qu'à dix heures » :", options: ["De winkel gaat pas om tien uur open.", "De winkel gaat net om tien uur open."], reponse: "De winkel gaat pas om tien uur open.", explication: "pas = pas avant ; net = à l'instant (Ik ben net thuis)." }
    ],
    grammaire: [
      {
        titre: "Adverbes de liaison : inversion",
        texte: `<b>gelukkig</b> (heureusement) · <b>helaas</b> / <b>jammer genoeg</b> (malheureusement) · <b>eigenlijk</b> (en fait) · <b>daarom</b> (c'est pourquoi) · <b>daardoor</b> (à cause de cela) · <b>uiteindelijk</b> (finalement) · <b>volgens mij</b> (à mon avis) · <b>toch</b> / <b>nochtans</b> (pourtant) · <b>trouwens</b> (d'ailleurs) · <b>bovendien</b> (en plus) · <b>daarna</b> (ensuite) · <b>ten slotte</b> (pour finir)<br>
        Ce sont des adverbes : en tête de phrase, ils prennent la 1re place → <b>verbe puis sujet</b>.<br>
        <i><b>Daarom blijf ik</b> thuis.</i> · <i><b>Helaas heb ik</b> geen tijd.</i><br>
        ⚠️ Un seul élément avant le verbe, et pas de virgule : <i>Jammer genoeg <b>heeft</b> de vogel geen vis gevonden.</i><br>
        <span class="muted"><b>dus</b> (donc) accepte les deux : dus ik blijf thuis / dus blijf ik thuis (à l'écrit, l'inversion est plus sûre).</span>`
      },
      {
        titre: "Conjonctions : verbe à la fin",
        texte: `<b>hoewel</b> (bien que) · <b>terwijl</b> (pendant que, alors que) · <b>zodat</b> (de sorte que) · <b>waardoor</b> (ce qui fait que) · <b>zelfs als</b> (même si) · <b>alsof</b> (comme si) · <b>omdat</b> · <b>als</b> · <b>toen</b> · <b>dat</b><br>
        Comme <b>omdat</b> : le verbe conjugué va à la fin.<br>
        <i>Ik ga werken, <b>hoewel</b> ik ziek <b>ben</b>.</i><br>
        Si la subordonnée vient en premier → inversion : <i><b>Hoewel</b> ik ziek <b>ben</b>, <b>ga ik</b> werken.</i><br><br>
        <b>ondanks</b> (malgré) est une préposition : suivi d'un <b>nom</b>, sans verbe : <i>Ondanks de regen…</i>`
      }
    ]
  },

  // ───────────────────────── Grammaire · Pays & nationalités ─────────────────────────
  {
    id: "gram-nationalites", groupe: "Grammaire",
    titre: "Pays, habitants & langues",
    chapitre: "Polen · een Pool · Pools",
    vocab: [
      { nl: "nationaliteit", fr: "la nationalité", article: "de", ex: "Ze heeft de Belgische nationaliteit." },
      { nl: "buitenlander", fr: "l'étranger (personne)", article: "de", ex: "In Brussel wonen veel buitenlanders." },
      { nl: "Belg", fr: "un Belge · une Belge : een Belgische · adj. Belgisch", article: "de", ex: "Veel Belgen gaan in de zomer naar Frankrijk." },
      { nl: "Fransman", fr: "un Français · une Française : een Française · adj. Frans", article: "de", ex: "Mijn buur is een Fransman uit Rijsel." },
      { nl: "Nederlander", fr: "un Néerlandais (habitant) · adj. Nederlands", article: "de", ex: "Op de camping waren veel Nederlanders." },
      { nl: "Duitser", fr: "un Allemand (habitant) · adj. Duits", article: "de", ex: "Mijn collega is een Duitser uit Keulen." },
      { nl: "Spanjaard", fr: "un Espagnol (habitant) · adj. Spaans", article: "de", ex: "De Spanjaarden eten 's avonds laat." },
      { nl: "Italiaan", fr: "un Italien (habitant) · adj. Italiaans", article: "de", ex: "Mijn grootvader was een Italiaan." },
      { nl: "Marokkaan", fr: "un Marocain (habitant) · adj. Marokkaans", article: "de", ex: "Hij is Marokkaan, maar hij is in Gent geboren." },
      { nl: "Turk", fr: "un Turc (habitant) · adj. Turks", article: "de", ex: "In de buurt wonen veel Turken." },
      { nl: "Pool", fr: "un Polonais (habitant) · une Polonaise : een Poolse · adj. Pools", article: "de", ex: "Mijn nieuwe collega is een Pool." },
      { nl: "Engelsman", fr: "un Anglais (habitant) · adj. Engels", article: "de", ex: "Die Engelsman spreekt geen woord Frans." },
      { nl: "Amerikaan", fr: "un Américain (habitant) · adj. Amerikaans", article: "de", ex: "Haar man is een Amerikaan." },
      { nl: "Congolees", fr: "un Congolais (habitant et adjectif)", article: "de", ex: "Hij is Congolees en woont al lang in Brussel." },
      { nl: "Brusselaar", fr: "un Bruxellois", article: "de", ex: "Een echte Brusselaar spreekt Frans én Nederlands." },
      { nl: "Antwerpenaar", fr: "un Anversois", article: "de", ex: "Antwerpenaars zijn trots op hun stad." },
      { nl: "Gentenaar", fr: "un Gantois", article: "de", ex: "Mijn collega is een echte Gentenaar." },
      { nl: "vreemd", fr: "bizarre, étrange ; étranger (adjectif)", ex: "Wat een vreemd verhaal!" }
    ],
    phrases: [
      { nl: "Welke nationaliteit heb je?", fr: "Quelle est ta nationalité ?", alt: ["Wat is je nationaliteit?", "Welke nationaliteit heb jij?"] },
      { nl: "Hij komt uit Polen: hij is Pools.", fr: "Il vient de Pologne : il est polonais.", alt: ["Hij komt uit Polen: hij is een Pool."] },
      { nl: "Ze is Belgische, maar haar ouders zijn Italianen.", fr: "Elle est belge, mais ses parents sont italiens.", alt: ["Ze is Belgisch, maar haar ouders zijn Italiaans.", "Ze is Belgisch, maar haar ouders zijn Italianen.", "Ze is Belg, maar haar ouders zijn Italianen.", "Zij is Belgische, maar haar ouders zijn Italianen.", "Zij is Belgisch, maar haar ouders zijn Italiaans.", "Zij is Belgisch, maar haar ouders zijn Italianen.", "Zij is Belg, maar haar ouders zijn Italianen."] },
      { nl: "Spreek je Spaans?", fr: "Tu parles espagnol ?", alt: ["Spreek jij Spaans?"] },
      { nl: "Brugge ligt in het westen van België.", fr: "Bruges est dans l'ouest de la Belgique." },
      { nl: "Ik hou van de Italiaanse keuken.", fr: "J'adore la cuisine italienne." }
    ],
    trous: [
      { phrase: "Hij komt uit Duitsland. Hij is ___.", reponse: "Duits", alt: ["een Duitser", "Duitser"], indice: "adjectif", explication: "Hij is Duits (adjectif) = Hij is een Duitser (nom)." },
      { phrase: "Ze komt uit Spanje en spreekt ___.", reponse: "Spaans", indice: "la langue", explication: "La langue = l'adjectif : Spaans, Frans, Pools." },
      { phrase: "Mijn vrouw komt uit Polen: ze is een ___.", reponse: "Poolse", indice: "femme", explication: "Féminin : souvent l'adjectif + -e : een Poolse, een Belgische, een Duitse." },
      { phrase: "In Gent wonen ___.", reponse: "Gentenaars", indice: "Gent → habitants", explication: "Ville → -aar / -enaar : Brusselaar, Antwerpenaar, Gentenaar." },
      { phrase: "Ik eet graag ___ kaas.", reponse: "Franse", indice: "Frans · de kaas", explication: "Adjectif devant un nom en de → -e : Franse kaas." },
      { phrase: "Hij komt uit Rome. Hij is ___.", reponse: "Italiaans", alt: ["een Italiaan", "Italiaan"], indice: "adjectif" }
    ],
    qcm: [
      { question: "Frankrijk → un Français :", options: ["een Fransman", "een Frans", "een Franser"], reponse: "een Fransman" },
      { question: "« Il parle allemand » :", options: ["Hij spreekt Duits.", "Hij spreekt Duitser.", "Hij spreekt Duitsland."], reponse: "Hij spreekt Duits." },
      { question: "« Elle est belge » :", options: ["Ze is Belgisch.", "Ze is België.", "Ze is een Belgisch."], reponse: "Ze is Belgisch.", explication: "Adjectif : Belgisch. On peut aussi dire : Ze is (een) Belgische, et en Belgique même : Ze is Belg." },
      { question: "Les noms de pays et de langues prennent :", options: ["une majuscule", "une minuscule"], reponse: "une majuscule", explication: "Finland, Frans, een Pool… (en français : le polonais, mais en néerlandais : Pools)." },
      { question: "« un étranger » (personne d'un autre pays) :", options: ["een buitenlander", "een vreemde"], reponse: "een buitenlander", explication: "buitenlander = personne d'un autre pays (neutre) ; een vreemde = un inconnu ; vreemd = aussi bizarre." },
      { question: "« la cuisine marocaine » :", options: ["de Marokkaanse keuken", "de Marokkaan keuken", "de Marokko keuken"], reponse: "de Marokkaanse keuken" }
    ],
    grammaire: [
      {
        titre: "Pays – habitant – adjectif (= langue)",
        texte: `<div class="scroll"><table><tr><th>Pays</th><th>Habitant</th><th>Adjectif / langue</th></tr>
        <tr><td>België</td><td>de Belg · een Belgische</td><td>Belgisch</td></tr>
        <tr><td>Frankrijk</td><td>de Fransman · een Française</td><td>Frans</td></tr>
        <tr><td>Nederland</td><td>de Nederlander</td><td>Nederlands</td></tr>
        <tr><td>Duitsland</td><td>de Duitser</td><td>Duits</td></tr>
        <tr><td>Spanje</td><td>de Spanjaard</td><td>Spaans</td></tr>
        <tr><td>Italië</td><td>de Italiaan</td><td>Italiaans</td></tr>
        <tr><td>Marokko</td><td>de Marokkaan</td><td>Marokkaans</td></tr>
        <tr><td>Turkije</td><td>de Turk</td><td>Turks</td></tr>
        <tr><td>Polen</td><td>de Pool · een Poolse</td><td>Pools</td></tr>
        <tr><td>Engeland</td><td>de Engelsman</td><td>Engels</td></tr>
        <tr><td>Congo</td><td>de Congolees</td><td>Congolees</td></tr></table></div>
        • <b>Majuscule</b> partout : Pools, een Pool, Polen.<br>
        • Une femme : souvent l'adjectif + <b>-e</b> : een Poolse, een Duitse, een Belgische, een Spaanse.<br>
        • La langue = l'adjectif : <i>Hij spreekt Pools.</i> Mais <i>Belgisch</i> et <i>Congolees</i> ne sont pas des langues : en Belgique, on parle <i>Nederlands</i>, <i>Frans</i> ou <i>Duits</i>. · <i>Hij is Pools</i> = <i>Hij is een Pool.</i><br>
        • Ville → <b>-aar / -enaar</b> : Brusselaar, Antwerpenaar, Gentenaar.<br>
        <span class="muted">Situer : in het noorden / zuiden / oosten / westen van… : Brugge ligt in het westen van België.</span>`
      }
    ]
  },

  // ───────────────────────── Grammaire · Pour l'examen de janvier ─────────────────────────
  {
    id: "gram-examen", groupe: "Grammaire",
    titre: "Pour l'examen : conseil, souhait, omdat, als, les temps",
    chapitre: "Examen écrit du 21 janvier · pages vertes des chapitres 1 à 3",
    phrases: [
      { nl: "Je zou de trein van zeven uur kunnen nemen.", fr: "Tu pourrais prendre le train de sept heures.", alt: ["Jij zou de trein van zeven uur kunnen nemen."] },
      { nl: "U zou een afspraak bij de huisarts kunnen maken.", fr: "Vous pourriez prendre rendez-vous chez le médecin.", alt: ["U zou een afspraak kunnen maken bij de huisarts.", "U zou een afspraak bij de dokter kunnen maken.", "U zou een afspraak kunnen maken bij de dokter."] },
      { nl: "Ik zou graag in België willen blijven.", fr: "J'aimerais bien rester en Belgique.", alt: ["Ik zou graag in België blijven.", "Ik zou in België willen blijven."] },
      { nl: "Als je vroeger vertrekt, kom je niet te laat.", fr: "Si tu pars plus tôt, tu n'arriveras pas en retard.", alt: ["Je komt niet te laat als je vroeger vertrekt.", "Als jij vroeger vertrekt, kom je niet te laat.", "Als je vroeger vertrekt, kom jij niet te laat.", "Als jij vroeger vertrekt, kom jij niet te laat.", "Jij komt niet te laat als je vroeger vertrekt.", "Je komt niet te laat als jij vroeger vertrekt.", "Jij komt niet te laat als jij vroeger vertrekt."] },
      { nl: "Als ik koorts heb, blijf ik in bed.", fr: "Quand j'ai de la fièvre, je reste au lit.", alt: ["Ik blijf in bed als ik koorts heb."] },
      { nl: "Ze is te laat, omdat ze de bus gemist heeft.", fr: "Elle est en retard parce qu'elle a raté le bus.", alt: ["Ze is te laat, omdat ze de bus heeft gemist.", "Omdat ze de bus gemist heeft, is ze te laat.", "Omdat ze de bus heeft gemist, is ze te laat.", "Zij is te laat, omdat ze de bus gemist heeft.", "Ze is te laat, omdat zij de bus gemist heeft.", "Zij is te laat, omdat zij de bus gemist heeft.", "Zij is te laat, omdat ze de bus heeft gemist.", "Ze is te laat, omdat zij de bus heeft gemist.", "Zij is te laat, omdat zij de bus heeft gemist.", "Omdat ze de bus gemist heeft, is zij te laat.", "Omdat zij de bus gemist heeft, is ze te laat.", "Omdat zij de bus gemist heeft, is zij te laat.", "Omdat ze de bus heeft gemist, is zij te laat.", "Omdat zij de bus heeft gemist, is ze te laat.", "Omdat zij de bus heeft gemist, is zij te laat."] },
      { nl: "Ik neem een bus vroeger, omdat ik niet te laat wil komen.", fr: "Je prends un bus plus tôt parce que je ne veux pas arriver en retard.", alt: ["Omdat ik niet te laat wil komen, neem ik een bus vroeger."] },
      { nl: "Ik wilde de bus nemen, maar de bus kwam niet.", fr: "Je voulais prendre le bus, mais le bus n'est pas venu.", alt: ["Ik wou de bus nemen, maar de bus kwam niet.", "Ik wilde de bus nemen, maar hij kwam niet.", "Ik wou de bus nemen, maar hij kwam niet.", "Ik wilde de bus nemen, maar de bus is niet gekomen.", "Ik wou de bus nemen, maar de bus is niet gekomen.", "Ik wilde de bus nemen, maar hij is niet gekomen.", "Ik wou de bus nemen, maar hij is niet gekomen."] },
      { nl: "Vroeger ging ik te voet naar school.", fr: "Avant, j'allais à l'école à pied." },
      { nl: "Toen ik klein was, woonde ik bij mijn grootouders.", fr: "Quand j'étais petit, j'habitais chez mes grands-parents.", alt: ["Ik woonde bij mijn grootouders toen ik klein was."] },
      { nl: "Ik ben van het station naar huis gewandeld.", fr: "J'ai marché de la gare jusqu'à la maison.", alt: ["Ik ben van het station naar huis gestapt."] },
      { nl: "Ik heb twee uur in het park gewandeld.", fr: "Je me suis promené deux heures dans le parc.", alt: ["Ik heb twee uur gewandeld in het park."] },
      { nl: "Ik heb me overslapen. Dat kan gebeuren!", fr: "Je ne me suis pas réveillé à temps. — Ça peut arriver !" },
      { nl: "Deze tekst gaat over een vrouw die altijd te laat komt.", fr: "Ce texte parle d'une femme qui arrive toujours en retard." }
    ],
    trous: [
      { phrase: "Je ___ de trein kunnen nemen.", reponse: "zou", indice: "un conseil poli", explication: "Conseil : zou + kunnen + infinitif à la fin." },
      { phrase: "Je zou vroeger kunnen ___.", reponse: "opstaan", indice: "se lever · infinitif à la fin" },
      { phrase: "Ik ___ graag in Spanje willen wonen.", reponse: "zou", indice: "un souhait", explication: "Souhait : ik zou (graag) willen + infinitif." },
      { phrase: "Ze is te laat, omdat ze haar sleutels niet ___.", reponse: "vond", indice: "vinden · OVT · verbe à la fin", explication: "omdat → le verbe conjugué à la fin : omdat ze haar sleutels niet vond." },
      { phrase: "Ze is te laat, omdat ze de bus gemist ___.", reponse: "heeft", indice: "hebben · le verbe conjugué en dernier", explication: "omdat + passé composé : … de bus gemist heeft, ou … de bus heeft gemist (les deux sont corrects)." },
      { phrase: "Hij komt niet, omdat hij ziek ___.", reponse: "is", indice: "zijn · verbe à la fin" },
      { phrase: "Ik neem een bus vroeger, omdat ik niet te laat ___ komen.", reponse: "wil", indice: "willen · avant l'infinitif", explication: "Deux verbes et le 2e est un infinitif : … wil komen (l'infinitif en dernier)." },
      { phrase: "Mia wilde de bus nemen, ___ de bus kwam niet.", reponse: "maar", indice: "mais", explication: "Après maar, l'ordre ne change pas : de bus kwam niet." },
      { phrase: "Als het regent, ___ ik met de bus.", reponse: "ga", indice: "gaan · juste après la virgule", explication: "Après « Als …, » : le verbe tout de suite, puis le sujet (ga ik)." },
      { phrase: "Vroeger ___ ik vaak te laat op school.", reponse: "kwam", indice: "komen · OVT", explication: "Après vroeger, toen, terwijl : presque toujours l'OVT." },
      { phrase: "Toen ik jong ___, speelde ik voetbal.", reponse: "was", indice: "zijn · OVT" },
      { phrase: "Ik ___ van de school naar huis gewandeld.", reponse: "ben", indice: "hebben ou zijn ? (une direction : naar)", explication: "Verbe de mouvement avec une direction (naar …) : zijn." },
      { phrase: "Ik ___ nog nooit met een tram gereden.", reponse: "heb", indice: "hebben ou zijn ? (pas de direction)", explication: "Verbe de mouvement sans direction : hebben." },
      { phrase: "Ik heb me ___. Sorry dat ik te laat ben!", reponse: "overslapen", indice: "zich overslapen · participe" },
      { phrase: "In 2020 ___ ik mijn rijbewijs.", reponse: "behaalde", alt: ["haalde"], indice: "behalen · OVT" }
    ],
    qcm: [
      { question: "Pour donner un conseil poli :", options: ["Je zou een pauze kunnen nemen.", "Je zou een pauze nemen kunnen.", "Je kan zou een pauze nemen."], reponse: "Je zou een pauze kunnen nemen." },
      { question: "Pour exprimer un souhait :", options: ["Ik zou graag in Gent willen wonen.", "Ik zou graag in Gent wonen willen.", "Ik wil graag zou in Gent wonen."], reponse: "Ik zou graag in Gent willen wonen." },
      { question: "Après « vroeger », « toen » et « terwijl », on utilise presque toujours…", options: ["l'OVT (imparfait)", "la VTT (passé composé)", "l'OTT (présent)"], reponse: "l'OVT (imparfait)" },
      { question: "« Je suis rentré à pied à la maison » (une direction) :", options: ["Ik ben naar huis gewandeld.", "Ik heb naar huis gewandeld."], reponse: "Ik ben naar huis gewandeld.", explication: "Verbe de mouvement + direction (naar) : zijn." },
      { question: "Quelle phrase est correcte ?", options: ["Ze is te laat, omdat ze de bus gemist heeft.", "Ze is te laat, omdat ze heeft de bus gemist.", "Ze is te laat, omdat heeft ze de bus gemist."], reponse: "Ze is te laat, omdat ze de bus gemist heeft." },
      { question: "« Ik wilde fietsen, ___ mijn band was lek. »", options: ["maar", "omdat"], reponse: "maar", explication: "maar : l'ordre ne change pas (mijn band was lek). Avec omdat, il faudrait : omdat mijn band lek was." },
      { question: "« Ik blijf thuis, ___ ik ben ziek. »", options: ["want", "omdat"], reponse: "want", explication: "want : ordre normal (ik ben ziek). omdat : verbe à la fin (omdat ik ziek ben)." },
      { question: "Réagir à une excuse : « Sorry, de trein had vertraging. »", options: ["Dat kan gebeuren.", "Graag gedaan.", "Smakelijk!"], reponse: "Dat kan gebeuren." },
      { question: "Le meilleur titre : « Lisa wordt dertig. Ze nodigt haar vrienden uit en bakt een taart. Het wordt een gezellig feest. »", options: ["Een gezellige verjaardag", "Ziek op een feest", "Te laat op het werk"], reponse: "Een gezellige verjaardag" },
      { question: "Le résumé en une phrase : « Tom stond te laat op. Hij miste de bus en kwam een uur te laat op zijn werk. »", options: ["Tom kwam te laat op zijn werk.", "Tom neemt elke dag de trein.", "Tom werkt niet graag."], reponse: "Tom kwam te laat op zijn werk." }
    ],
    grammaire: [
      {
        titre: "Pour l'examen écrit : les points de forme",
        texte: `<b>Ce que Christine regarde</b> : le vocabulaire du thème, et la forme : OTT (présent), VTT (passé composé), OVT (imparfait), des phrases avec <b>als</b> et <b>omdat</b>, et <b>zou kunnen</b> + infinitif.<br>
        <b>Donner un conseil</b> : Je <b>zou</b> de trein <b>kunnen nemen</b>. · Ga naar de dokter! · Je kan naar de dokter gaan.<br>
        <b>Un souhait</b> : Ik <b>zou</b> graag in België <b>willen blijven</b>.<br>
        <b>omdat</b> → verbe conjugué à la fin : … omdat ze haar sleutels niet <b>vond</b>. Avec un participe : … omdat ze de bus gemist <b>heeft</b> (ou : <b>heeft</b> gemist, correct aussi). Avec un infinitif : … omdat ik niet te laat <b>wil komen</b>.<br>
        <b>want / maar</b> → ordre normal : … want ik <b>ben</b> ziek. · … maar de bus <b>kwam</b> niet.<br>
        <b>Als</b> …, → verbe tout de suite : Als het regent, <b>ga ik</b> met de bus.<br>
        <b>OVT</b> pour raconter le passé, surtout après <b>vroeger, toen, terwijl</b> : Vroeger <b>ging</b> ik te voet naar school. Réguliers : stam + -te / -de (’t kofschip). Irréguliers : la liste p. 205-208.<br>
        <b>VTT</b> : hebben ou zijn + participe. Mouvement <b>avec une direction</b> (naar) → <b>zijn</b> : Ik ben naar huis gewandeld. Sans direction → <b>hebben</b> : Ik heb in het park gewandeld.<br>
        <b>Résumer</b> : Deze tekst gaat over … · Kort samengevat: …`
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
      { question: "« Il a de la chance » :", options: ["Hij heeft geluk.", "Hij is gelukkig."], reponse: "Hij heeft geluk.", explication: "gelukkig = heureux ; geluk hebben = avoir de la chance." },
      { question: "« J'ai oublié son nom » (je ne m'en souviens plus) :", options: ["Ik ben zijn naam vergeten.", "Ik heb zijn naam vergeet."], reponse: "Ik ben zijn naam vergeten.", explication: "vergeten = ne plus savoir → zijn. Pour « oublier de prendre » : Ik heb / ben mijn paraplu vergeten (les deux)." },
      { question: "« Nous avons perdu le match » :", options: ["We hebben de match verloren.", "We zijn de match verloren."], reponse: "We hebben de match verloren.", explication: "Perdre un match → seulement hebben. Perdre un objet : Ik heb / ben mijn gsm verloren (les deux)." },
      { question: "« Ne touche pas, c'est chaud ! » :", options: ["Niet aanraken, het is heet!", "Niet raken, het is heet!"], reponse: "Niet aanraken, het is heet!", explication: "aanraken = toucher avec la main ; raken = toucher, atteindre, émouvoir (Dat raakt me)." },
      { question: "« la maladie » :", options: ["de ziekte", "het ziekte"], reponse: "de ziekte" },
      { question: "« la liberté » :", options: ["de vrijheid", "het vrijheid"], reponse: "de vrijheid", explication: "Les mots en -heid sont toujours de : de gezondheid, de verkoudheid." },
      { question: "« la petite table » :", options: ["het tafeltje", "de tafeltje"], reponse: "het tafeltje", explication: "Les diminutifs (-je, -tje, -pje, -etje) sont toujours het, même si le mot de base est de (de tafel)." },
      { question: "« un jeu » (petit) :", options: ["een spelletje", "een speltje", "een spelje"], reponse: "een spelletje", explication: "Voyelle courte + l, n, m, r → -etje : spelletje, balletje, mannetje." },
      { question: "« voler (un vélo) » :", options: ["stelen", "vliegen"], reponse: "stelen", explication: "vliegen = voler dans les airs." },
      { question: "« recevoir » :", options: ["krijgen", "houden"], reponse: "krijgen", explication: "houden = tenir, garder." },
      { question: "« Il est fâché » (courant en Flandre) :", options: ["Hij is kwaad.", "Hij is kwaad op.", "Hij heeft kwaad."], reponse: "Hij is kwaad.", explication: "kwaad zijn = boos zijn = être fâché ; kwaad zijn op iemand = être fâché contre quelqu'un." }
    ],
    trous: [
      { phrase: "Hij is ___ met roken.", reponse: "gestopt", indice: "stoppen · participe", explication: "stoppen : voyelle courte → pp." },
      { phrase: "Ik ben heel ___!", reponse: "gelukkig", indice: "heureux", explication: "Deux k : geluk-kig." },
      { phrase: "Een hond heeft vier ___.", reponse: "poten", indice: "de poot · pluriel", explication: "Voyelle longue en syllabe ouverte → un seul o, un seul t (potten = des pots)." },
      { phrase: "Ik moet de les nog ___.", reponse: "voorbereiden", indice: "préparer", explication: "Infinitif d'un verbe séparable : en un seul mot." },
      { phrase: "Ik blijf vandaag in bed ___.", reponse: "liggen", indice: "être couché", explication: "liggen : voyelle courte → gg." },
      { phrase: "Ik ___ haar adres vergeten. Ik weet het niet meer.", reponse: "ben", indice: "hebben ou zijn ?", explication: "vergeten au sens de « ne plus savoir » → zijn. (Un objet pas emporté : Ik heb / ben mijn sleutels vergeten, les deux.)" },
      { phrase: "Onze ploeg ___ de finale verloren.", reponse: "heeft", indice: "hebben ou zijn ?", explication: "Perdre un match → hebben." },
      { phrase: "Hij ___ op Elvis Presley.", reponse: "lijkt", indice: "ressembler", explication: "lijken op + nom = ressembler à." }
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
        <b>begrijpen</b> = comprendre le sens · <b>verstaan</b> = comprendre ce qui est dit<br>
        <b>stelen</b> = voler (dérober) · <b>vliegen</b> = voler (dans les airs)<br>
        <b>aanraken</b> = toucher (avec la main) · <b>raken</b> = atteindre, émouvoir<br>
        <b>lijken op</b> = ressembler à · <b>lijken te</b> = sembler · <b>het lijkt alsof</b> = on dirait que<br>
        <b>krijgen</b> = recevoir · <b>houden</b> = garder, tenir<br>
        <b>vergeten</b> (ne plus savoir) → <b>zijn</b> : Ik ben zijn naam vergeten · <b>verliezen</b> un match → <b>hebben</b><br>
        <b>-heid</b> → toujours <b>de</b> (de gezondheid) · diminutif <b>-je</b> → toujours <b>het</b> (het tafeltje)`
      }
    ]
  }
);

// ───────────────────────── Het examen : textes à lire et à écouter (examen écrit du 21 janvier) ─────────────────────────
// Textes inventés pour l'app, sur les thèmes des chapitres 1 à 3 (h). soort : "lezen" (on lit) ou "luisteren" (la voix lit,
// le texte ne s'affiche qu'à la fin : tout y est écrit en lettres, sans chiffres ni abréviations).
// vragen : soort "titel" et "zin" = on écrit d'abord le sien, puis on compare ; "idee" et "detail" = choix direct.
// o : les propositions · a : le numéro de la bonne (0 = la première) · why : l'explication, en français.
window.TEKSTEN = [
  { id: "lz1", soort: "lezen", h: 1,
    tekst: ["Amira is tien jaar geleden van Marokko naar België gekomen. In het begin was het moeilijk, omdat ze geen Nederlands sprak en hier niemand kende. Ze volgde twee jaar avondles en vond daarna werk in een bakkerij in Gent.",
      "Haar gelukkigste moment was in 2022: toen behaalde ze haar rijbewijs. ‘Ik was zo trots,’ vertelt ze. ‘Vroeger moest ik altijd de bus nemen. Nu rijd ik zelf naar mijn werk.’ Amira heeft nog een droom: ze zou graag een eigen bakkerij willen openen."],
    vragen: [
      { soort: "titel", q: "Welke titel past het best bij de tekst?", fr: "Quel titre va le mieux avec le texte ?", o: ["Een nieuw leven in België", "Een bakkerij in Marokko", "Amira leert fietsen"], a: 0, why: "Le texte raconte sa vie depuis son arrivée en Belgique : la langue, le travail, le permis, son rêve." },
      { soort: "zin", q: "Welke zin vat de tekst het best samen?", fr: "Quelle phrase résume le mieux le texte ?", o: ["Amira wil terug naar Marokko, omdat ze hier geen werk vindt.", "Amira kwam naar België, leerde Nederlands, vond werk en behaalde haar rijbewijs.", "Amira werkt al tien jaar in haar eigen bakkerij."], a: 1, why: "Elle a trouvé du travail, et sa propre boulangerie n'est encore qu'un rêve." },
      { soort: "detail", q: "Waarom was het in het begin moeilijk?", fr: "Pourquoi était-ce difficile au début ?", o: ["Ze had geen huis.", "Ze was vaak ziek.", "Ze sprak geen Nederlands en kende niemand."], a: 2, why: "« … omdat ze geen Nederlands sprak en hier niemand kende. »" },
      { soort: "detail", q: "Wat was het gelukkigste moment van Amira?", fr: "Quel a été son moment le plus heureux ?", o: ["Ze behaalde haar rijbewijs.", "Ze vond werk in een bakkerij.", "Ze kwam in België aan."], a: 0, why: "« Haar gelukkigste moment was in 2022: toen behaalde ze haar rijbewijs. »" },
      { soort: "detail", q: "Juist of fout? Amira heeft nu een eigen bakkerij.", fr: "Vrai ou faux ?", o: ["Juist", "Fout"], a: 1, why: "C'est un souhait : « ze zou graag een eigen bakkerij willen openen ». Elle travaille dans une boulangerie." }
    ] },
  { id: "lz2", soort: "lezen", h: 1,
    tekst: ["Mijn grootouders zijn vijftig jaar getrouwd. Vorige zaterdag vierden we dat met de hele familie in een restaurant in Leuven. Mijn oma vertelde over haar trouwdag in 1976. Het regende de hele dag en de auto van mijn opa had panne, dus kwamen ze een uur te laat in de kerk aan. Toch was het de mooiste dag van haar leven, zegt ze.",
      "Na het eten keken we naar oude foto's. Mijn opa had toen lang haar en droeg een bruin kostuum! We hebben veel gelachen. Volgend jaar willen mijn grootouders een reis naar Italië maken, omdat ze daar vijftig jaar geleden op huwelijksreis waren."],
    vragen: [
      { soort: "titel", q: "Welke titel past het best bij de tekst?", fr: "Quel titre va le mieux avec le texte ?", o: ["Panne op weg naar Italië", "Vijftig jaar getrouwd", "Mijn opa koopt een kostuum"], a: 1, why: "Tout tourne autour des cinquante ans de mariage des grands-parents." },
      { soort: "zin", q: "Welke zin vat de tekst het best samen?", fr: "Quelle phrase résume le mieux le texte ?", o: ["De familie vierde dat de grootouders vijftig jaar getrouwd zijn, en oma vertelde over haar trouwdag.", "De grootouders zijn vorige zaterdag in Leuven getrouwd.", "De grootouders kwamen een uur te laat in het restaurant aan."], a: 0, why: "Ils se sont mariés en 1976, et c'est à l'église qu'ils sont arrivés en retard ce jour-là." },
      { soort: "detail", q: "Waarom kwamen de grootouders te laat in de kerk aan?", fr: "Pourquoi sont-ils arrivés en retard à l'église ?", o: ["Ze hadden zich overslapen.", "Er was een staking.", "De auto van opa had panne."], a: 2, why: "« … de auto van mijn opa had panne, dus kwamen ze een uur te laat in de kerk aan. »" },
      { soort: "detail", q: "Wat deed de familie na het eten?", fr: "Qu'a fait la famille après le repas ?", o: ["Ze keken naar oude foto's.", "Ze gingen naar de kerk.", "Ze maakten een wandeling."], a: 0, why: "« Na het eten keken we naar oude foto's. »" },
      { soort: "detail", q: "Waarom willen de grootouders naar Italië reizen?", fr: "Pourquoi veulent-ils aller en Italie ?", o: ["Omdat hun kinderen daar wonen.", "Omdat ze daar op huwelijksreis waren.", "Omdat het daar nooit regent."], a: 1, why: "« … omdat ze daar vijftig jaar geleden op huwelijksreis waren. »" }
    ] },
  { id: "lz3", soort: "lezen", h: 2,
    tekst: ["Vorige maandag had Sarah om negen uur een belangrijke vergadering. Ze stond zoals altijd om zeven uur op, maar toen ze naar het station wilde fietsen, zag ze dat haar band lek was. Ze besloot de bus te nemen. Helaas was er die dag een staking, dus kwam er geen bus.",
      "Sarah belde een taxi, maar die stond twintig minuten in de file. Ze kwam pas om half tien op haar werk aan. Haar baas was niet boos. ‘Dat kan gebeuren,’ zei hij. Sarah heeft nu een plan: ze controleert elke zondagavond haar fiets en ze neemt vanaf nu een trein vroeger."],
    vragen: [
      { soort: "titel", q: "Welke titel past het best bij de tekst?", fr: "Quel titre va le mieux avec le texte ?", o: ["Een maandag vol problemen", "Sarah koopt een nieuwe fiets", "Een treinstaking"], a: 0, why: "Tout le texte raconte une suite de problèmes le même lundi. La grève touche le bus, pas le train." },
      { soort: "zin", q: "Welke zin vat de tekst het best samen?", fr: "Quelle phrase résume le mieux le texte ?", o: ["Sarah stond te laat op en miste haar vergadering.", "Door een lekke band, een staking en de file kwam Sarah te laat op haar werk.", "De baas van Sarah was boos, omdat ze altijd te laat komt."], a: 1, why: "Elle s'est levée à l'heure, et son chef n'était pas fâché." },
      { soort: "detail", q: "Waarom kon Sarah niet fietsen?", fr: "Pourquoi ne pouvait-elle pas aller à vélo ?", o: ["Het regende te hard.", "Haar fiets was gestolen.", "Haar band was lek."], a: 2, why: "« … zag ze dat haar band lek was. »" },
      { soort: "detail", q: "Hoe laat kwam Sarah op haar werk aan?", fr: "À quelle heure est-elle arrivée au travail ?", o: ["Om 9.00 uur", "Om 9.30 uur", "Om 10.30 uur"], a: 1, why: "half tien = 9 h 30 (la moitié avant dix heures), pas 10 h 30 !" },
      { soort: "detail", q: "Juist of fout? Sarah neemt nu een trein vroeger.", fr: "Vrai ou faux ?", o: ["Juist", "Fout"], a: 0, why: "« … ze neemt vanaf nu een trein vroeger. »" }
    ] },
  { id: "lz4", soort: "lezen", h: 2,
    tekst: ["Beste mevrouw Peeters,", "Ik wil me excuseren, omdat ik gisteren niet op onze afspraak was. Ik had de trein van acht uur genomen, maar die had veertig minuten vertraging door een ongeval. Daarna heb ik in Brussel mijn volgende trein gemist. Ik heb u gebeld, maar u nam niet op. Mijn gsm was bijna leeg, dus kon ik geen bericht meer sturen.",
      "Het spijt me echt. Zou ik volgende week opnieuw kunnen langskomen? Dinsdag of donderdag past mij het best. Ik zal deze keer een trein vroeger nemen.", "Met vriendelijke groeten,", "Karim Haddad"],
    vragen: [
      { soort: "titel", q: "Welke titel past het best bij deze e-mail?", fr: "Quel titre va le mieux avec cet e-mail ?", o: ["Een ongeval in Brussel", "Een nieuwe gsm", "Excuses voor een gemiste afspraak"], a: 2, why: "Karim s'excuse d'avoir manqué son rendez-vous et en demande un autre." },
      { soort: "zin", q: "Welke zin vat de e-mail het best samen?", fr: "Quelle phrase résume le mieux l'e-mail ?", o: ["Karim excuseert zich, omdat hij door problemen met de trein de afspraak miste, en hij vraagt een nieuwe afspraak.", "Karim kan volgende week niet komen, omdat de treinen niet rijden.", "Mevrouw Peeters kwam te laat op de afspraak met Karim."], a: 0, why: "C'est Karim qui n'était pas là ; il propose de revenir la semaine prochaine." },
      { soort: "detail", q: "Waarom had de trein vertraging?", fr: "Pourquoi le train avait-il du retard ?", o: ["Door een staking", "Door een ongeval", "Door de sneeuw"], a: 1, why: "« … veertig minuten vertraging door een ongeval. »" },
      { soort: "detail", q: "Waarom stuurde Karim geen bericht?", fr: "Pourquoi n'a-t-il pas envoyé de message ?", o: ["Zijn gsm was bijna leeg.", "Hij had het nummer niet.", "Hij was zijn gsm vergeten."], a: 0, why: "« Mijn gsm was bijna leeg, dus kon ik geen bericht meer sturen. »" },
      { soort: "detail", q: "Juist of fout? Karim wil volgende week woensdag langskomen.", fr: "Vrai ou faux ?", o: ["Juist", "Fout"], a: 1, why: "Il propose mardi ou jeudi : « Dinsdag of donderdag past mij het best. »" }
    ] },
  { id: "lz5", soort: "lezen", h: 3,
    tekst: ["Hoestsiroop: lees dit voor u de siroop gebruikt.", "Deze siroop helpt bij een droge hoest. Volwassenen en kinderen ouder dan twaalf jaar mogen drie tot vier keer per dag één lepel innemen, het best na de maaltijd. Neem nooit meer dan vier lepels per dag in. Geef de siroop niet aan kinderen jonger dan zes jaar.",
      "Schud de fles voor gebruik. Bewaar de siroop op een koele, droge plek en gebruik hem niet langer dan één maand na het openen. Hoest u na vijf dagen nog altijd, of hebt u koorts? Ga dan naar uw huisarts."],
    vragen: [
      { soort: "titel", q: "Welke titel past het best bij de tekst?", fr: "Quel titre va le mieux avec le texte ?", o: ["Koorts bij kinderen", "Hoe gebruik je deze hoestsiroop?", "Een afspraak bij de huisarts"], a: 1, why: "C'est une notice : combien en prendre, comment le conserver, quand consulter." },
      { soort: "zin", q: "Welke zin vat de tekst het best samen?", fr: "Quelle phrase résume le mieux le texte ?", o: ["De tekst zegt dat hoestsiroop gevaarlijk is voor volwassenen.", "De tekst legt uit hoe je zelf hoestsiroop maakt.", "De tekst legt uit hoeveel siroop je mag innemen, hoe je hem bewaart en wanneer je naar de dokter moet gaan."], a: 2, why: "Les adultes peuvent en prendre ; le texte n'explique pas comment en fabriquer." },
      { soort: "detail", q: "Hoeveel lepels mag een volwassene maximaal per dag innemen?", fr: "Combien de cuillères au maximum par jour pour un adulte ?", o: ["Drie", "Vier", "Zes"], a: 1, why: "Trois à quatre fois par jour une cuillère, et « nooit meer dan vier lepels per dag »." },
      { soort: "detail", q: "Waar bewaar je de siroop?", fr: "Où conserve-t-on le sirop ?", o: ["Op een koele, droge plek", "In de zon", "In de diepvriezer"], a: 0, why: "« Bewaar de siroop op een koele, droge plek … »" },
      { soort: "detail", q: "Juist of fout? Een kind van vijf jaar mag deze siroop innemen.", fr: "Vrai ou faux ?", o: ["Juist", "Fout"], a: 1, why: "« Geef de siroop niet aan kinderen jonger dan zes jaar. »" }
    ] },
  { id: "lz6", soort: "lezen", h: 3,
    tekst: ["Zoek jij je klachten ook eerst op het internet op? Veel mensen doen dat. Lotte, 34 jaar, vindt het handig: ‘Als ik hoofdpijn of keelpijn heb, zoek ik online tips. Zo moet ik niet voor elke kleine klacht naar de dokter gaan.’",
      "Haar broer Pieter gaat daar niet mee akkoord. ‘Je weet nooit of de informatie klopt,’ zegt hij. ‘Vorig jaar las ik op een website dat mijn buikpijn heel gevaarlijk was. Ik sliep drie nachten niet van angst. De huisarts zei daarna dat het niets was.’ Pieter belt nu altijd eerst de dokter of de apotheker."],
    vragen: [
      { soort: "titel", q: "Welke titel past het best bij de tekst?", fr: "Quel titre va le mieux avec le texte ?", o: ["Gezondheidstips online: handig of gevaarlijk?", "Lotte heeft altijd hoofdpijn", "Een nieuwe website voor dokters"], a: 0, why: "Deux avis opposés sur les conseils santé trouvés en ligne." },
      { soort: "zin", q: "Welke zin vat de tekst het best samen?", fr: "Quelle phrase résume le mieux le texte ?", o: ["Lotte en Pieter vinden allebei dat je nooit naar de dokter moet gaan.", "Lotte vindt online gezondheidstips handig, maar Pieter vindt ze gevaarlijk en belt liever de dokter.", "Pieter zoekt al zijn klachten online op, omdat dat sneller gaat."], a: 1, why: "Lotte est pour, Pieter est contre : il appelle d'abord le médecin ou le pharmacien." },
      { soort: "detail", q: "Waarom zoekt Lotte online tips?", fr: "Pourquoi Lotte cherche-t-elle des conseils en ligne ?", o: ["Ze heeft geen huisarts.", "De dokter is te duur.", "Zo moet ze niet voor elke kleine klacht naar de dokter gaan."], a: 2, why: "« Zo moet ik niet voor elke kleine klacht naar de dokter gaan. »" },
      { soort: "detail", q: "Wat gebeurde er vorig jaar met Pieter?", fr: "Qu'est-il arrivé à Pieter l'an dernier ?", o: ["Hij was bang door informatie op een website.", "Hij moest naar het ziekenhuis.", "Hij kreeg slechte medicijnen van de apotheker."], a: 0, why: "Il a lu que son mal de ventre était très dangereux : « Ik sliep drie nachten niet van angst. »" },
      { soort: "detail", q: "Juist of fout? De buikpijn van Pieter was gevaarlijk.", fr: "Vrai ou faux ?", o: ["Juist", "Fout"], a: 1, why: "« De huisarts zei daarna dat het niets was. »" }
    ] },
  { id: "ls1", soort: "luisteren", h: 1,
    tekst: ["Dag mama, met Jonas. Ik heb goed nieuws! Ik ben vanmiddag geslaagd voor mijn rijexamen. Ik heb mijn rijbewijs behaald! Ik was heel zenuwachtig, maar alles ging goed. Alleen het parkeren was een beetje moeilijk.",
      "Zaterdag wil ik dat vieren met de familie. Zou jij een taart kunnen bakken? Ik breng de drankjes mee. Bel me terug als je tijd hebt. Tot straks!"],
    vragen: [
      { soort: "idee", q: "Waarom belt Jonas?", fr: "Pourquoi Jonas appelle-t-il ?", o: ["Hij heeft een auto gekocht.", "Hij heeft zijn rijbewijs behaald.", "Hij kan zaterdag niet komen."], a: 1, why: "« Ik ben vanmiddag geslaagd voor mijn rijexamen. Ik heb mijn rijbewijs behaald! »" },
      { soort: "zin", q: "Welke zin vat het bericht het best samen?", fr: "Quelle phrase résume le mieux le message ?", o: ["Jonas vertelt dat hij zijn rijbewijs behaald heeft en dat hij dat zaterdag wil vieren.", "Jonas vraagt zijn mama om hem naar het rijexamen te brengen.", "Jonas is niet geslaagd, omdat het parkeren te moeilijk was."], a: 0, why: "Il a réussi, même si se garer était un peu difficile, et il veut fêter ça samedi." },
      { soort: "detail", q: "Wat was een beetje moeilijk?", fr: "Qu'est-ce qui était un peu difficile ?", o: ["Het vertrekken", "De vragen", "Het parkeren"], a: 2, why: "« Alleen het parkeren was een beetje moeilijk. »" },
      { soort: "detail", q: "Wat vraagt Jonas aan zijn mama?", fr: "Que demande Jonas à sa maman ?", o: ["Een taart bakken", "Drankjes meebrengen", "De familie bellen"], a: 0, why: "« Zou jij een taart kunnen bakken? » Les boissons, c'est lui qui les apporte." },
      { soort: "detail", q: "Juist of fout? Jonas wil zondag feestvieren.", fr: "Vrai ou faux ?", o: ["Juist", "Fout"], a: 1, why: "C'est samedi : « Zaterdag wil ik dat vieren met de familie. »" }
    ] },
  { id: "ls2", soort: "luisteren", h: 1,
    tekst: ["Hallo, ik ben Maria. Ik kom uit Polen en ik woon al acht jaar in Antwerpen. Mijn gelukkigste moment in België was de geboorte van mijn dochter, vier jaar geleden. Vorig jaar zijn we verhuisd naar een eigen huis met een kleine tuin. Dat was ook een mooi moment.",
      "Ik zou graag in België blijven wonen, omdat mijn dochter hier naar school gaat en omdat ik hier veel vrienden heb. Maar ik mis mijn ouders wel. Ik bel hen elke zondag."],
    vragen: [
      { soort: "idee", q: "Waarover vertelt Maria?", fr: "De quoi Maria parle-t-elle ?", o: ["Over haar werk in Polen", "Over de school van haar dochter", "Over haar leven en haar gelukkige momenten in België"], a: 2, why: "Elle raconte sa vie en Belgique : la naissance de sa fille, le déménagement, ses projets." },
      { soort: "zin", q: "Welke zin vat het fragment het best samen?", fr: "Quelle phrase résume le mieux ce qu'on entend ?", o: ["Maria wil terug naar Polen, omdat ze haar ouders mist.", "Maria woont graag in België, waar haar dochter geboren is, en ze wil er blijven.", "Maria zoekt een huis met een tuin in Antwerpen."], a: 1, why: "Ses parents lui manquent, mais elle voudrait rester ; la maison, elle l'a déjà." },
      { soort: "detail", q: "Hoelang woont Maria al in Antwerpen?", fr: "Depuis combien de temps habite-t-elle à Anvers ?", o: ["Acht jaar", "Vier jaar", "Eén jaar"], a: 0, why: "« … ik woon al acht jaar in Antwerpen. » Quatre ans, c'est l'âge de sa fille." },
      { soort: "detail", q: "Waarom zou Maria graag in België blijven?", fr: "Pourquoi aimerait-elle rester en Belgique ?", o: ["Omdat haar ouders hier wonen.", "Omdat ze hier een goede job heeft.", "Omdat haar dochter hier naar school gaat en ze hier veel vrienden heeft."], a: 2, why: "« … omdat mijn dochter hier naar school gaat en omdat ik hier veel vrienden heb. »" },
      { soort: "detail", q: "Juist of fout? Maria belt haar ouders elke zondag.", fr: "Vrai ou faux ?", o: ["Juist", "Fout"], a: 0, why: "« Ik bel hen elke zondag. »" }
    ] },
  { id: "ls3", soort: "luisteren", h: 2,
    tekst: ["Dag Els, met Bram. Sorry, ik kom te laat op de vergadering. Ik sta al een half uur in de file op de ring rond Brussel, want er is een ongeval gebeurd. Ik denk dat ik pas rond tien uur op kantoor ben.",
      "Zou jij al kunnen beginnen zonder mij? De documenten liggen op mijn bureau, in de blauwe map. Ik bel je terug als ik er bijna ben. Nogmaals sorry!"],
    vragen: [
      { soort: "idee", q: "Waarom belt Bram?", fr: "Pourquoi Bram appelle-t-il ?", o: ["Hij komt te laat op de vergadering.", "Hij is ziek.", "Hij heeft een ongeval gehad."], a: 0, why: "« Sorry, ik kom te laat op de vergadering. » L'accident, ce n'est pas le sien." },
      { soort: "zin", q: "Welke zin vat het bericht het best samen?", fr: "Quelle phrase résume le mieux le message ?", o: ["Bram heeft een ongeval gehad en komt vandaag niet werken.", "Bram vraagt Els om hem met de auto te komen halen.", "Bram staat in de file en vraagt Els om de vergadering zonder hem te beginnen."], a: 2, why: "Il est bloqué dans les embouteillages et demande à Els de commencer sans lui." },
      { soort: "detail", q: "Waarom is er file?", fr: "Pourquoi y a-t-il des embouteillages ?", o: ["Er zijn werken.", "Er is een ongeval gebeurd.", "Er is een staking."], a: 1, why: "« … want er is een ongeval gebeurd. »" },
      { soort: "detail", q: "Waar liggen de documenten?", fr: "Où sont les documents ?", o: ["In de auto van Bram", "Bij Els thuis", "Op het bureau van Bram, in de blauwe map"], a: 2, why: "« De documenten liggen op mijn bureau, in de blauwe map. »" },
      { soort: "detail", q: "Juist of fout? Bram denkt dat hij rond negen uur op kantoor is.", fr: "Vrai ou faux ?", o: ["Juist", "Fout"], a: 1, why: "Il dit « rond tien uur » : vers dix heures." }
    ] },
  { id: "ls4", soort: "luisteren", h: 2,
    tekst: ["Beste reizigers, de trein naar Gent van zeven uur twintig heeft vandaag een vertraging van ongeveer vijfentwintig minuten. De reden is een panne aan een andere trein. De trein vertrekt niet van spoor vier, maar van spoor zes.",
      "Reizigers naar Brugge nemen het best de trein van zeven uur vijfenveertig op spoor twee. Hebt u een vraag? Kom dan naar het loket in de hal. Onze excuses voor de vertraging."],
    vragen: [
      { soort: "idee", q: "Waarover gaat het bericht?", fr: "De quoi parle l'annonce ?", o: ["Er rijden vandaag geen treinen.", "Een trein heeft vertraging en vertrekt van een ander spoor.", "Het station is gesloten."], a: 1, why: "Le train pour Gand a du retard et change de voie." },
      { soort: "zin", q: "Welke zin vat het bericht het best samen?", fr: "Quelle phrase résume le mieux l'annonce ?", o: ["De trein naar Gent heeft vertraging door een panne en vertrekt van spoor zes.", "De trein naar Brugge rijdt niet door een staking.", "Alle treinen vertrekken vandaag van spoor vier."], a: 0, why: "Retard à cause d'une panne, et départ de la voie six au lieu de la quatre." },
      { soort: "detail", q: "Hoeveel vertraging heeft de trein naar Gent?", fr: "Combien de retard a le train pour Gand ?", o: ["Ongeveer twintig minuten", "Ongeveer vijfenveertig minuten", "Ongeveer vijfentwintig minuten"], a: 2, why: "« … een vertraging van ongeveer vijfentwintig minuten. » Vingt et quarante-cinq sont dans les heures de départ." },
      { soort: "detail", q: "Van welk spoor vertrekt de trein naar Gent?", fr: "De quelle voie part le train pour Gand ?", o: ["Van spoor twee", "Van spoor vier", "Van spoor zes"], a: 2, why: "« … niet van spoor vier, maar van spoor zes. »" },
      { soort: "detail", q: "Juist of fout? De reden van de vertraging is een ongeval.", fr: "Vrai ou faux ?", o: ["Juist", "Fout"], a: 1, why: "C'est une panne : « De reden is een panne aan een andere trein. »" }
    ] },
  { id: "ls5", soort: "luisteren", h: 3,
    tekst: ["Hallo Tom, met Lies. Ik bel je even om te zeggen dat ik vanavond niet naar de les kom. Ik voel me echt niet goed: ik heb koorts en hoofdpijn, en ik moet de hele tijd hoesten.",
      "Ik ben vanmorgen naar de huisarts geweest. Hij zegt dat het griep is en dat ik drie dagen thuis moet blijven. Ik moet ook drie keer per dag een siroop innemen. Zou jij de oefeningen voor mij kunnen noteren? Dan kan ik ze volgende week maken. Bedankt, en tot volgende donderdag!"],
    vragen: [
      { soort: "idee", q: "Waarom belt Lies?", fr: "Pourquoi Lies appelle-t-elle ?", o: ["Ze komt vanavond niet naar de les.", "Ze komt een beetje te laat.", "Ze wil met Tom naar de dokter gaan."], a: 0, why: "« … dat ik vanavond niet naar de les kom. »" },
      { soort: "zin", q: "Welke zin vat het bericht het best samen?", fr: "Quelle phrase résume le mieux le message ?", o: ["Lies vraagt Tom om medicijnen te kopen.", "Lies is ziek, blijft thuis en vraagt Tom om de oefeningen te noteren.", "Lies heeft de oefeningen niet gemaakt, omdat ze geen tijd had."], a: 1, why: "Malade, elle reste à la maison et demande à Tom de noter les exercices." },
      { soort: "detail", q: "Hoelang moet Lies thuisblijven?", fr: "Combien de temps doit-elle rester à la maison ?", o: ["Eén dag", "Drie dagen", "Een week"], a: 1, why: "« … dat ik drie dagen thuis moet blijven. »" },
      { soort: "detail", q: "Hoe vaak moet Lies de siroop innemen?", fr: "Combien de fois doit-elle prendre le sirop ?", o: ["Eén keer per dag", "Twee keer per dag", "Drie keer per dag"], a: 2, why: "« … drie keer per dag een siroop innemen. »" },
      { soort: "detail", q: "Juist of fout? Lies is nog niet naar de dokter geweest.", fr: "Vrai ou faux ?", o: ["Juist", "Fout"], a: 1, why: "Elle y est allée ce matin : « Ik ben vanmorgen naar de huisarts geweest. »" }
    ] },
  { id: "ls6", soort: "luisteren", h: 3,
    tekst: ["Goeiemiddag, mevrouw. U hebt last van een allergie? Dan geef ik u deze tabletten. U mag één tablet per dag innemen, het best 's avonds, want u kan er een beetje moe van worden. Neem de tablet in met een glas water.",
      "Rijd liever niet met de auto in het eerste uur na de inname. Hebt u na een week nog altijd jeuk of een verstopte neus? Maak dan een afspraak bij uw huisarts. Dat is dan negen euro vijftig, alstublieft."],
    vragen: [
      { soort: "idee", q: "Wie spreekt er?", fr: "Qui parle ?", o: ["Een huisarts", "Een apotheker", "Een buschauffeur"], a: 1, why: "Il donne des comprimés, explique comment les prendre et annonce le prix : c'est un pharmacien." },
      { soort: "zin", q: "Welke zin vat het fragment het best samen?", fr: "Quelle phrase résume le mieux ce qu'on entend ?", o: ["De apotheker legt uit hoe de klant de tabletten tegen haar allergie moet innemen.", "De apotheker zegt dat de klant meteen naar het ziekenhuis moet gaan.", "De klant koopt een siroop tegen de hoest."], a: 0, why: "Un comprimé par jour, le soir, avec de l'eau ; le médecin seulement si ça dure." },
      { soort: "detail", q: "Wanneer neemt de klant de tablet het best in?", fr: "Quand vaut-il mieux prendre le comprimé ?", o: ["'s Morgens", "Bij elke maaltijd", "'s Avonds"], a: 2, why: "« … het best 's avonds, want u kan er een beetje moe van worden. »" },
      { soort: "detail", q: "Wat doet de klant als ze na een week nog altijd jeuk heeft?", fr: "Que fait-elle si ça la démange encore après une semaine ?", o: ["Ze maakt een afspraak bij haar huisarts.", "Ze neemt twee tabletten per dag in.", "Ze komt terug naar de apotheek."], a: 0, why: "« Maak dan een afspraak bij uw huisarts. »" },
      { soort: "detail", q: "Juist of fout? De tabletten kosten negen euro vijftig.", fr: "Vrai ou faux ?", o: ["Juist", "Fout"], a: 0, why: "« Dat is dan negen euro vijftig, alstublieft. »" }
    ] }
];

// ───────────────────────── Het examen · Schrijven : les sujets d'écriture (examen écrit du 21 janvier) ─────────────────────────
// Textes inventés pour l'app, thèmes des chapitres 1 à 3. Les trois sortes de sujets viennent de la feuille de Christine :
// je mening geven over een stelling · advies geven · een tekstje samenvatten. Forme demandée : OTT, VTT, OVT ·
// zinnen met als, omdat · zou kunnen + infinitief. L'élève écrit, se contrôle lui-même, puis compare avec un exemple.
// Pour chaque sorte : le titre, la consigne, des phrases utiles, et les points à contrôler soi-même.
// zoek : ce que l'app peut repérer dans le texte de l'élève (un mot présent ne prouve pas que la phrase est juste).
window.SCHRIJF_SOORT = {
  mening: {
    nl: "Je mening geven", fr: "Donner ton avis sur une affirmation",
    opdracht: "Ga je akkoord met deze stelling? Geef je mening en leg uit waarom. Schrijf vier of vijf zinnen.",
    opdrachtFr: "Es-tu d'accord avec cette affirmation ? Donne ton avis et explique pourquoi. Écris quatre ou cinq phrases.",
    kop: "De stelling",
    hulp: [
      ["Ik ga akkoord met deze stelling, omdat …", "Je suis d'accord avec cette affirmation, parce que …"],
      ["Ik ga niet akkoord, omdat …", "Je ne suis pas d'accord, parce que …"],
      ["Daar ben ik het (niet) mee eens.", "Je (ne) suis (pas) d'accord avec ça."],
      ["Volgens mij …", "Selon moi …"],
      ["Als …, dan …", "Si …, alors …"]
    ],
    punten: [
      { fr: "Je dis clairement mon avis", vb: "Ik ga (niet) akkoord · Daar ben ik het mee eens · Volgens mij …", zoek: "akkoord|(er|daar|hier)?mee (niet |helemaal )*eens|het (niet |helemaal |volledig )*eens|volgens mij|ik (vind|denk)|(vind|denk) ik|ben (ik )?(ervoor|ertegen)" },
      { fr: "Une phrase avec omdat, le verbe à la fin", vb: "… omdat mijn trein vertraging had.", zoek: "omdat" },
      { fr: "Une phrase avec als", vb: "Als je te laat bent, moet je bellen.", zoek: "als" },
      { fr: "Un exemple au passé (OVT ou VTT)", vb: "Vorige week kwam ik te laat. · Ik heb de bus gemist." }
    ]
  },
  advies: {
    nl: "Advies geven", fr: "Donner un conseil",
    opdracht: "Geef advies. Schrijf drie of vier zinnen.",
    opdrachtFr: "Donne un conseil. Écris trois ou quatre phrases.",
    kop: "De situatie",
    hulp: [
      ["Je zou … kunnen + infinitief.", "Tu pourrais … (kunnen et l'infinitif à la fin)"],
      ["Je zou een bus vroeger kunnen nemen.", "Tu pourrais prendre un bus plus tôt."],
      ["Als je …, …", "Si tu …, …"],
      ["Ga naar de dokter! · Drink veel water!", "L'impératif : va chez le médecin ! · bois beaucoup d'eau !"],
      ["Veel succes! · Veel beterschap!", "Bonne chance ! · Bon rétablissement !"]
    ],
    punten: [
      { fr: "Un conseil avec zou … kunnen + infinitif", vb: "Je zou vroeger kunnen gaan slapen.", zoek: "zou(den)?\\b[^.!?]*\\bkunnen" },
      { fr: "Une phrase avec als", vb: "Als je een bus vroeger neemt, ben je op tijd.", zoek: "als" },
      { fr: "Un impératif", vb: "Ga … · Neem … · Drink … · Zet …" },
      { fr: "Les mots du chapitre", vb: "het rijbewijs, zenuwachtig · de vertraging, zich overslapen · hoofdpijn, de huisarts …" }
    ]
  },
  samenvatten: {
    nl: "Een tekstje samenvatten", fr: "Résumer un petit texte",
    opdracht: "Vat de tekst samen in twee zinnen.",
    opdrachtFr: "Résume le texte en deux phrases.",
    kop: "De tekst",
    hulp: [
      ["Wie? Wat? Waarom?", "Qui ? Quoi ? Pourquoi ? Garde seulement l'essentiel."],
      ["Eerst … Daarna …", "D'abord … Ensuite …"],
      ["…, omdat …", "…, parce que … (le verbe à la fin)"]
    ],
    punten: [
      { fr: "Seulement l'essentiel : qui, quoi, pourquoi", vb: "Pas les détails (les heures, les petits événements)." },
      { fr: "Mes propres phrases, plus court que le texte", vb: "Deux phrases, pas des phrases recopiées.", korter: 1 },
      { fr: "Le passé est juste (OVT ou VTT)", vb: "kwam, had, ging, kocht · is gekomen, heeft gebeld" },
      { fr: "Une phrase avec omdat, le verbe à la fin", vb: "… omdat zijn auto panne had.", zoek: "omdat" }
    ]
  }
};

// Les 9 sujets : 3 par sorte, un par chapitre (h). vb = un exemple de réponse (pas la seule bonne réponse).
window.SCHRIJVEN = [
  { id: "sm1", soort: "mening", h: 1, tekst: "De mooiste momenten in het leven kosten geen geld.",
    fr: "Les plus beaux moments de la vie ne coûtent rien.",
    vb: "Ik ga akkoord met deze stelling, omdat ik bij mijn familie het gelukkigst ben. Vorig jaar vierden we de verjaardag van mijn oma in de tuin: dat was een heel mooie dag en het kostte bijna niets. Als ik met mijn vrienden aan tafel zit, heb ik niets anders nodig. Een dure reis is ook leuk, maar dat is voor mij niet het belangrijkste." },
  { id: "sm2", soort: "mening", h: 2, tekst: "Te laat komen is altijd onbeleefd.",
    fr: "Arriver en retard est toujours impoli.",
    vb: "Ik ga niet helemaal akkoord met deze stelling, omdat je soms niets aan een vertraging kan doen. Vorige week kwam ik te laat op mijn werk, omdat mijn trein een uur vertraging had. Als je te laat bent, moet je wel meteen bellen. Maar wie elke dag te laat komt, is volgens mij wel onbeleefd." },
  { id: "sm3", soort: "mening", h: 3, tekst: "Met een verkoudheid moet je thuisblijven.",
    fr: "Avec un rhume, il faut rester à la maison.",
    vb: "Daar ben ik het mee eens, omdat je anders je collega's ziek kan maken. Vorige winter kwam een collega met koorts werken, en twee dagen later waren we allemaal ziek. Als je thuis kan werken, is dat de beste oplossing. Zo wordt niemand anders ziek." },
  { id: "sa1", soort: "advies", h: 1, tekst: "Je vriendin Emma heeft volgende week haar rijexamen. Ze is heel zenuwachtig.",
    fr: "Ton amie Emma passe son examen de conduite la semaine prochaine. Elle est très nerveuse.",
    vb: "Je zou elke dag een beetje kunnen oefenen met je papa of met een vriend. Ga de avond voor het examen vroeg slapen. Als je rustig blijft, zal alles goed gaan. Veel succes!" },
  { id: "sa2", soort: "advies", h: 2, tekst: "Je collega Nina komt elke maandag te laat op het werk, omdat ze zich overslaapt.",
    fr: "Ta collègue Nina arrive en retard au travail chaque lundi, parce qu'elle ne se réveille pas à temps.",
    vb: "Je zou op zondagavond vroeger kunnen gaan slapen. Zet twee wekkers en leg je gsm ver van je bed. Als je een bus vroeger neemt, ben je zeker op tijd." },
  { id: "sa3", soort: "advies", h: 3, tekst: "Je buurman heeft al een week hoofdpijn en hij slaapt slecht.",
    fr: "Ton voisin a mal à la tête depuis une semaine et il dort mal.",
    vb: "Je zou een afspraak bij de huisarts kunnen maken. Drink veel water en kijk 's avonds minder naar je gsm. Als je elke dag een wandeling maakt, slaap je misschien beter. Veel beterschap!" },
  { id: "ss1", soort: "samenvatten", h: 1, tekst: "Leila is in 2019 van Syrië naar België gekomen. Eerst woonde ze bij haar tante in Luik. Vorig jaar is ze alleen gaan wonen in Hasselt, omdat ze daar werk gevonden had. Ze werkt nu in een ziekenhuis en ze is heel blij met haar job. Volgende zomer wil ze met haar vriend trouwen.",
    fr: "",
    vb: "Leila kwam in 2019 naar België en woont nu alleen in Hasselt, omdat ze daar werk gevonden heeft. Ze is blij met haar job en wil volgende zomer trouwen." },
  { id: "ss2", soort: "samenvatten", h: 2, tekst: "Gisteren kwam Jan twee uur te laat op zijn werk. Hij had zich niet overslapen, maar zijn auto had panne op de autosnelweg. Hij wachtte een uur op hulp. Daarna nam hij de trein, maar die had ook vertraging. Zijn baas was niet boos, omdat Jan hem meteen gebeld had.",
    fr: "",
    vb: "Jan kwam gisteren veel te laat op zijn werk, omdat zijn auto panne had en zijn trein vertraging had. Zijn baas was niet boos, omdat Jan gebeld had." },
  { id: "ss3", soort: "samenvatten", h: 3, tekst: "Sofie voelde zich maandag niet goed. Ze had keelpijn en koorts, en ze moest de hele tijd hoesten. Ze ging naar de apotheker en kocht een siroop. Na drie dagen was ze nog altijd ziek, dus maakte ze een afspraak bij de huisarts. Die zei dat ze griep had en dat ze een week thuis moest blijven.",
    fr: "",
    vb: "Sofie was ziek en kocht eerst een siroop bij de apotheker. Omdat ze na drie dagen nog altijd ziek was, ging ze naar de huisarts: ze had griep en moest een week thuisblijven." }
];
