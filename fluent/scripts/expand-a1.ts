import dotenv from "dotenv";
dotenv.config({ path: ".env.local" });
dotenv.config();

import { and, eq } from "drizzle-orm";
import { neon } from "@neondatabase/serverless";
import { drizzle } from "drizzle-orm/neon-http";
import * as schema from "../db/schema";

const url = process.env.DATABASE_URL;
if (!url) throw new Error("DATABASE_URL is missing. Configure fluent/.env.local.");

const db = drizzle(neon(url), { schema });

type Exercise = {
  question: string;
  options: readonly [string, string, string];
  correctIndex: 0 | 1 | 2;
  images?: readonly [string | null, string | null, string | null];
};

const lessons: Record<string, readonly Exercise[]> = {
  "Bonjour et au revoir": [
    {
      question: "Quelle salutation utilise-t-on généralement le matin ?",
      options: ["Bonjour", "Bonsoir", "Bonne nuit"],
      correctIndex: 0,
    },
    {
      question: "Quelle formule peut-on utiliser le soir en arrivant ?",
      options: ["Bonsoir", "Bonne nuit", "Bonne journée"],
      correctIndex: 0,
    },
    {
      question: "Comment dit-on « Goodbye » en français ?",
      options: ["Salut", "Au revoir", "Merci"],
      correctIndex: 1,
    },
    {
      question: "Quelle formule est la plus familière pour saluer un ami ?",
      options: ["Bonjour", "Salut", "Bonsoir"],
      correctIndex: 1,
    },
  ],
  "Se présenter": [
    {
      question: "Complétez : Je m’___ Taha.",
      options: ["appelle", "appelles", "appellent"],
      correctIndex: 0,
    },
    {
      question: "Quelle question est une manière polie de demander le nom ?",
      options: ["Comment t'appelles-tu ?", "Comment vous appelez-vous ?", "Tu es qui ?"],
      correctIndex: 1,
    },
    {
      question: "Complétez : Tu ___ étudiant.",
      options: ["es", "est", "suis"],
      correctIndex: 0,
    },
    {
      question: "Complétez : J’___ vingt et un ans.",
      options: ["ai", "as", "a"],
      correctIndex: 0,
    },
  ],
  "Les verbes essentiels": [
    {
      question: "Complétez : Vous ___ français.",
      options: ["parlez", "parlons", "parlent"],
      correctIndex: 0,
    },
    {
      question: "Complétez : Elles ___ étudiantes.",
      options: ["sont", "est", "êtes"],
      correctIndex: 0,
    },
    {
      question: "Complétez : Il ___ à l’école.",
      options: ["va", "vont", "allons"],
      correctIndex: 0,
    },
    {
      question: "Complétez : Nous ___ un livre.",
      options: ["avons", "avez", "ont"],
      correctIndex: 0,
    },
  ],
  "L'heure et les jours": [
    {
      question: "Quel jour vient avant lundi ?",
      options: ["Dimanche", "Mercredi", "Mardi"],
      correctIndex: 0,
    },
    {
      question: "Comment dit-on « 15 h 00 » à l’oral ?",
      options: ["Trois heures du matin", "Trois heures de l'après-midi", "Cinq heures de l'après-midi"],
      correctIndex: 1,
    },
    {
      question: "Quelle expression sert à demander l’heure ?",
      options: ["Quelle heure est-il ?", "Quel âge as-tu ?", "Où habites-tu ?"],
      correctIndex: 0,
    },
    {
      question: "Quel mois vient après avril ?",
      options: ["Mai", "Mars", "Juin"],
      correctIndex: 0,
    },
  ],
  "La famille": [
    {
      question: "Le frère de mon père est…",
      options: ["mon oncle", "ma tante", "mon cousin"],
      correctIndex: 0,
    },
    {
      question: "La sœur de ma mère est…",
      options: ["ma tante", "ma cousine", "ma grand-mère"],
      correctIndex: 0,
    },
    {
      question: "L’expression « mes parents » désigne…",
      options: ["ma mère et mon père", "mes frères", "mes enfants"],
      correctIndex: 0,
    },
    {
      question: "La fille de mon oncle est…",
      options: ["ma cousine", "ma nièce", "ma sœur"],
      correctIndex: 0,
    },
  ],
  "Décrire une personne": [
    {
      question: "Quel est le féminin de « grand » ?",
      options: ["grande", "grand", "grandes"],
      correctIndex: 0,
    },
    {
      question: "Complétez : Il a les cheveux ___.",
      options: ["noirs", "noires", "noir"],
      correctIndex: 0,
    },
    {
      question: "Complétez : Elle est ___.",
      options: ["petite", "petit", "petites"],
      correctIndex: 0,
    },
    {
      question: "Quel est le masculin de « belle » ?",
      options: ["beau", "bel", "belle"],
      correctIndex: 0,
    },
  ],
  "Les lieux de la ville": [
    {
      question: "Où achète-t-on du pain ?",
      options: ["À la boulangerie", "À la pharmacie", "À la gare"],
      correctIndex: 0,
    },
    {
      question: "Où prend-on généralement le train ?",
      options: ["À la gare", "À la poste", "Au cinéma"],
      correctIndex: 0,
    },
    {
      question: "Où peut-on acheter un livre ?",
      options: ["À la librairie", "À la boulangerie", "À la mairie"],
      correctIndex: 0,
    },
    {
      question: "Où va-t-on pour consulter un médecin à l’hôpital ?",
      options: ["À l'hôpital", "Au musée", "Au marché"],
      correctIndex: 0,
    },
  ],
  "Demander son chemin": [
    {
      question: "Que signifie « tout droit » dans une indication de direction ?",
      options: ["Continuer sans tourner", "Tourner à gauche", "Tourner à droite"],
      correctIndex: 0,
    },
    {
      question: "Pour aller à gauche, il faut…",
      options: ["Tourner à gauche", "Tourner à droite", "Continuer tout droit"],
      correctIndex: 0,
    },
    {
      question: "Que veut dire « près de » ?",
      options: ["À une petite distance de", "Très loin de", "À l'intérieur de"],
      correctIndex: 0,
    },
    {
      question: "Quelle instruction indique de tourner à droite ?",
      options: ["Tournez à droite", "Tournez à gauche", "Continuez tout droit"],
      correctIndex: 0,
    },
  ],
};


const extraExercises: Record<string, readonly Exercise[]> = {
  "Bonjour et au revoir": [
    { question: "Que dit-on en quittant quelqu’un ?", options: ["Au revoir", "Bienvenue", "Bonsoir"], correctIndex: 0 },
    { question: "Quelle formule souhaite une bonne journée ?", options: ["Bonne journée", "Bonne nuit", "À bientôt hier"], correctIndex: 0 },
    { question: "Quelle salutation est familière ?", options: ["Coucou", "Bonsoir madame", "Enchanté"], correctIndex: 0 },
  ],
  "Se présenter": [
    { question: "Complétez : Nous ___ algériens.", options: ["sommes", "êtes", "sont"], correctIndex: 0 },
    { question: "Elle habite ___ Laghouat.", options: ["à", "en", "au"], correctIndex: 0 },
    { question: "Quelle réponse convient à « Enchanté » ?", options: ["Enchanté(e)", "De rien", "Bonne nuit"], correctIndex: 0 },
  ],
  "Les verbes essentiels": [
    { question: "Ils ___ leurs devoirs.", options: ["font", "fait", "faisons"], correctIndex: 0 },
    { question: "Je ___ à l'université.", options: ["vais", "va", "allons"], correctIndex: 0 },
    { question: "Tu ___ un stylo.", options: ["as", "a", "avons"], correctIndex: 0 },
  ],
  "L'heure et les jours": [
    { question: "Quel jour vient après vendredi ?", options: ["Samedi", "Jeudi", "Dimanche"], correctIndex: 0 },
    { question: "Quel mois vient avant septembre ?", options: ["Août", "Octobre", "Juillet"], correctIndex: 0 },
    { question: "« Il est midi » signifie…", options: ["12 h 00", "00 h 00", "14 h 00"], correctIndex: 0 },
  ],
  "La famille": [
    { question: "Le fils de ma sœur est…", options: ["mon neveu", "mon oncle", "mon grand-père"], correctIndex: 0 },
    { question: "Les parents de mes parents sont…", options: ["mes grands-parents", "mes cousins", "mes petits-enfants"], correctIndex: 0 },
    { question: "Le mari de ma tante est…", options: ["mon oncle", "mon frère", "mon neveu"], correctIndex: 0 },
  ],
  "Décrire une personne": [
    { question: "Elles sont…", options: ["intelligentes", "intelligent", "intelligents"], correctIndex: 0 },
    { question: "Le pluriel de « un œil bleu » est…", options: ["des yeux bleus", "des œils bleu", "des yeux bleue"], correctIndex: 0 },
    { question: "« Il est sympathique » décrit…", options: ["son caractère", "son adresse", "son âge exact"], correctIndex: 0 },
  ],
  "Les lieux de la ville": [
    { question: "Où envoie-t-on une lettre ?", options: ["À la poste", "À la piscine", "À la boucherie"], correctIndex: 0 },
    { question: "Où peut-on voir un film ?", options: ["Au cinéma", "À la mairie", "À la pharmacie"], correctIndex: 0 },
    { question: "Où achète-t-on de la viande ?", options: ["À la boucherie", "À la librairie", "À la banque"], correctIndex: 0 },
  ],
  "Demander son chemin": [
    { question: "Que signifie « en face de » ?", options: ["De l'autre côté, devant", "Très loin de", "À l'intérieur de"], correctIndex: 0 },
    { question: "La banque est ___ du café.", options: ["à côté", "parce que", "demain"], correctIndex: 0 },
    { question: "Quelle formule demande poliment une direction ?", options: ["Pourriez-vous m'indiquer… ?", "Tu me dis vite !", "Où toi aller ?"], correctIndex: 0 },
  ],
};


const makeExercise = (question: string, a: string, b: string, c: string, correctIndex: 0 | 1 | 2 = 0, images?: readonly [string | null, string | null, string | null]): Exercise => ({
  question, options: [a, b, c], correctIndex, images,
});

// Three additional questions bring each foundation lesson to ten.
// Five additional questions bring every later lesson to ten.
const topUpExercises: Record<string, readonly Exercise[]> = {
  "Bonjour et au revoir": [
    makeExercise("Vous quittez votre professeur. Que dites-vous ?", "Au revoir", "Bonjour", "Bienvenue"),
    makeExercise("Il est 21 heures. Vous partez dormir : ", "Bonne nuit", "Bonsoir", "Bonne journée"),
    makeExercise("Complétez : À ___ ! (on se reverra bientôt)", "bientôt", "hier", "jamais"),
  ],
  "Se présenter": [
    makeExercise("Complétez : Comment vous ___-vous ?", "appelez", "appelle", "appelons"),
    makeExercise("Choisissez la bonne phrase.", "J'habite à Alger.", "J'habites à Alger.", "J'habiter à Alger."),
    makeExercise("Pour présenter sa profession, on dit : ", "Je suis étudiant.", "J'ai étudiant.", "Je suis étudier."),
  ],
  "Les verbes essentiels": [
    makeExercise("Complétez : Vous ___ à l'université.", "allez", "va", "allons"),
    makeExercise("Complétez : Elles ___ un frère.", "ont", "avez", "a"),
    makeExercise("Choisissez la phrase correcte.", "Nous faisons du sport.", "Nous fait du sport.", "Nous faites du sport."),
  ],
  "L'heure et les jours": [
    makeExercise("Quel jour vient entre mardi et jeudi ?", "Mercredi", "Lundi", "Vendredi"),
    makeExercise("Il est 8 h 30. Il est…", "huit heures et demie", "huit heures et quart", "neuf heures et demie"),
    makeExercise("Quel mois vient après novembre ?", "Décembre", "Octobre", "Janvier"),
  ],
  "La famille": [
    makeExercise("Le père de ma mère est…", "mon grand-père", "mon neveu", "mon cousin"),
    makeExercise("Le fils de mon frère est…", "mon neveu", "mon oncle", "mon grand-père"),
    makeExercise("Complétez : J'ai deux ___ (female siblings).", "sœurs", "frères", "parents"),
  ],
  "Décrire une personne": [
    makeExercise("Complétez : Mes sœurs sont ___.", "gentilles", "gentil", "gentils"),
    makeExercise("Quel adjectif décrit la taille ?", "petit", "sérieux", "amusant"),
    makeExercise("Choisissez la phrase correcte.", "Il a les yeux bleus.", "Il a les yeux bleue.", "Il a les yeux bleu."),
  ],
  "Les lieux de la ville": [
    makeExercise("Où retire-t-on de l'argent ?", "À la banque", "À la boulangerie", "À la piscine"),
    makeExercise("Où achète-t-on des fruits et légumes ?", "Au marché", "À la gare", "À la mairie"),
    makeExercise("La mairie est un lieu pour…", "les services de la ville", "prendre un avion", "acheter des médicaments"),
  ],
  "Demander son chemin": [
    makeExercise("Complétez : La poste est ___ de la banque. (not far)", "près", "sous", "derrière moi"),
    makeExercise("Quelle réponse indique une direction ?", "Prenez la première rue à gauche.", "Je m'appelle Nadia.", "Il est huit heures."),
    makeExercise("Que signifie « au bout de la rue » ?", "À la fin de la rue", "Au début de la rue", "Au milieu de la place"),
  ],
  "Les aliments": [
    makeExercise("Au petit-déjeuner, je bois souvent…", "du lait", "une fourchette", "une chaise"),
    makeExercise("Complétez : Je mange ___ pain.", "du", "de la", "des"),
    makeExercise("Quel aliment est généralement salé ?", "Le fromage", "La confiture", "Le miel"),
    makeExercise("Pour demander poliment de l'eau : ", "Un verre d'eau, s'il vous plaît.", "Eau, maintenant !", "Où est ton eau ?"),
    makeExercise("Rappel — quel mot désigne un fruit ?", "Une fraise", "Une pomme de terre", "Une carotte"),
  ],
  "Au restaurant": [
    makeExercise("Le serveur demande « Vous désirez ? ». Vous répondez…", "Je voudrais une salade.", "Je m'appelle Paul.", "J'habite à Oran."),
    makeExercise("Complétez : Je prends ___ café.", "un", "une", "des"),
    makeExercise("Que signifie « sans sucre » ?", "Avec zéro sucre", "Avec beaucoup de sucre", "Avec du lait"),
    makeExercise("Pour demander de payer, dites…", "L'addition, s'il vous plaît.", "La direction, s'il vous plaît.", "Le calendrier, s'il vous plaît."),
    makeExercise("Rappel — quelle formule est polie ?", "S'il vous plaît", "Donne-moi", "Vite"),
  ],
  "Les goûts et les préférences": [
    makeExercise("Complétez : Tu ___ le thé ou le café ?", "préfères", "préférez", "préférons"),
    makeExercise("Je n'aime ___ les épinards.", "pas", "plus de", "jamais de la"),
    makeExercise("Quelle phrase exprime une préférence ?", "Je préfère le jus d'orange.", "Je ferme la fenêtre.", "Je cherche mon sac."),
    makeExercise("Complétez : Elles ___ la musique.", "aiment", "aime", "aimons"),
    makeExercise("Rappel — « délicieux » décrit…", "un goût agréable", "une direction", "une heure"),
  ],
  "Les pièces de la maison": [
    makeExercise("La voiture est dans…", "le garage", "la cuisine", "la salle de bains"),
    makeExercise("On reçoit les invités dans…", "le salon", "le grenier", "la cave"),
    makeExercise("Complétez : La salle de bains est ___ la chambre.", "à côté de", "parce que", "pendant"),
    makeExercise("Rappel — où prépare-t-on le dîner ?", "Dans la cuisine", "Dans le couloir", "Dans le jardin"),
    makeExercise("Quel mot désigne une maison avec plusieurs étages ?", "Un immeuble", "Une assiette", "Un magasin"),
  ],
  "Les meubles et les objets": [
    makeExercise("On conserve les aliments au frais dans…", "un réfrigérateur", "une armoire", "un bureau"),
    makeExercise("Le contraire de « devant » est…", "derrière", "sur", "entre"),
    makeExercise("Complétez : Les clés sont ___ la table.", "sur", "à", "chez"),
    makeExercise("Quel objet sert à s'asseoir ?", "Un fauteuil", "Un miroir", "Un rideau"),
    makeExercise("Rappel — que trouve-t-on dans une chambre ?", "Un lit", "Un four", "Un feu rouge"),
  ],
  "Décrire son logement": [
    makeExercise("Complétez : Nous ___ dans un appartement.", "habitons", "habitez", "habite"),
    makeExercise("Un logement calme est un logement…", "peu bruyant", "très petit", "sans fenêtres"),
    makeExercise("Choisissez la phrase correcte.", "Il y a trois pièces.", "Il est trois pièces.", "Il a trois pièces sont."),
    makeExercise("Rappel — le contraire de « grand » est…", "petit", "large", "haut"),
    makeExercise("Ma chambre est claire et ___.", "lumineuse", "lumineux", "lumineuses"),
  ],
  "Les vêtements": [
    makeExercise("Quand il pleut, je prends…", "un imperméable", "un maillot de bain", "des lunettes de soleil"),
    makeExercise("Complétez : Il porte ___ pantalon noir.", "un", "une", "des"),
    makeExercise("Que met-on autour du cou en hiver ?", "Une écharpe", "Une ceinture", "Une montre"),
    makeExercise("Rappel — quel vêtement porte-t-on aux pieds ?", "Des chaussures", "Une veste", "Un chapeau"),
    makeExercise("Le pluriel de « une chaussure rouge » est…", "des chaussures rouges", "des chaussure rouge", "des chaussures rouge"),
  ],
  "Au magasin": [
    makeExercise("Le vendeur demande « Quelle taille faites-vous ? ». Il parle…", "des vêtements", "de votre adresse", "de l'heure"),
    makeExercise("Pour dire que le prix est trop élevé : ", "C'est trop cher.", "C'est trop tard.", "C'est trop loin."),
    makeExercise("Complétez : Je voudrais ___ essayer cette veste.", "l'", "la de", "les à"),
    makeExercise("Rappel — où paie-t-on les achats ?", "À la caisse", "À l'entrée", "Au parking"),
    makeExercise("Une réduction signifie…", "une baisse du prix", "une hausse du prix", "une fermeture"),
  ],
  "Les couleurs et les tailles": [
    makeExercise("Le mélange du rouge et du blanc donne…", "du rose", "du vert", "du noir"),
    makeExercise("Complétez : Des chemises ___.", "bleues", "bleu", "bleue"),
    makeExercise("Quelle taille est la plus petite ?", "XS", "L", "XL"),
    makeExercise("Rappel — quel est le féminin de « noir » ?", "noire", "noirs", "noir"),
    makeExercise("Une taille « XL » est…", "très grande", "très petite", "moyenne"),
  ],
  "Les activités quotidiennes": [
    makeExercise("Je me réveille à 7 h, puis je ___.", "me lève", "me couche", "dors"),
    makeExercise("Complétez : Nous ___ nos devoirs le soir.", "faisons", "faites", "font"),
    makeExercise("Après le déjeuner, je ___ mes dents.", "me brosse", "me brosses", "me brosser"),
    makeExercise("Rappel — quel verbe signifie « to listen » ?", "écouter", "regarder", "marcher"),
    makeExercise("Le matin, avant de sortir, je prends…", "mon petit-déjeuner", "mon dîner", "mon sommeil"),
  ],
  "Les sports et les loisirs": [
    makeExercise("On joue au football avec…", "un ballon", "une raquette", "un pinceau"),
    makeExercise("Je fais ___ natation le dimanche.", "de la", "du", "des"),
    makeExercise("Quel loisir se pratique avec un livre ?", "La lecture", "La danse", "La course"),
    makeExercise("Rappel — quel sport se pratique dans l'eau ?", "La natation", "Le cyclisme", "Le ski"),
    makeExercise("Complétez : Ils ___ de la guitare.", "jouent", "joue", "jouons"),
  ],
  "Le futur proche": [
    makeExercise("Demain, tu ___ visiter le musée.", "vas", "va", "allons"),
    makeExercise("Complétez : Nous allons ___ un gâteau.", "préparer", "préparons", "préparé"),
    makeExercise("Quelle phrase parle de demain ?", "Elle va travailler demain.", "Elle a travaillé hier.", "Elle travaille maintenant."),
    makeExercise("Rappel — le verbe « aller » avec « ils » est…", "vont", "allez", "vas"),
    makeExercise("Ce soir, je ___ regarder un film.", "vais", "va", "vont"),
  ],
};

const newUnits = [
  { title: "Les aliments et les repas", description: "Nommer les aliments, commander et parler de ses goûts.", lessons: [
    { title: "Les aliments", exercises: [
      { question: "Quel aliment est un fruit ?", options: ["Une pomme", "Une carotte", "Du pain"], correctIndex: 0 },
      { question: "Quel aliment vient du lait ?", options: ["Le fromage", "Le riz", "Le poulet"], correctIndex: 0 },
      { question: "Je mange ___ orange.", options: ["une", "un", "des"], correctIndex: 0 },
      { question: "Quel mot désigne un légume ?", options: ["Une tomate", "Une poire", "Un raisin"], correctIndex: 0 },
      { question: "Le contraire de « chaud » est…", options: ["froid", "sucré", "salé"], correctIndex: 0 },
    ]},
    { title: "Au restaurant", exercises: [
      { question: "Quelle formule commande poliment ?", options: ["Je voudrais un café, s'il vous plaît.", "Donne café !", "Café moi."], correctIndex: 0 },
      { question: "Que demande le serveur ?", options: ["Vous désirez ?", "Vous habitez ?", "Vous travaillez ?"], correctIndex: 0 },
      { question: "L'addition au restaurant est…", options: ["La note à payer", "Le menu du jour", "La réservation"], correctIndex: 0 },
      { question: "Je prends ___ soupe.", options: ["une", "un", "des"], correctIndex: 0 },
      { question: "Quelle réponse convient à « Bon appétit ! » ?", options: ["Merci !", "Pardon !", "Bonne nuit !"], correctIndex: 0 },
    ]},
    { title: "Les goûts et les préférences", exercises: [
      { question: "J'___ le chocolat.", options: ["aime", "aimes", "aiment"], correctIndex: 0 },
      { question: "Quelle expression indique une préférence ?", options: ["Je préfère le thé.", "Je ferme la porte.", "Je cherche la gare."], correctIndex: 0 },
      { question: "Nous ___ les légumes.", options: ["aimons", "aimez", "aiment"], correctIndex: 0 },
      { question: "« Je n'aime pas le café » exprime…", options: ["une aversion", "une obligation", "une direction"], correctIndex: 0 },
      { question: "Quelle question demande une préférence ?", options: ["Tu préfères le thé ou le café ?", "Quelle heure est-il ?", "Où est la gare ?"], correctIndex: 0 },
    ]},
  ]},
  { title: "La maison et le logement", description: "Décrire son logement, les pièces et les objets.", lessons: [
    { title: "Les pièces de la maison", exercises: [
      { question: "Où prépare-t-on les repas ?", options: ["Dans la cuisine", "Dans la chambre", "Dans le garage"], correctIndex: 0 },
      { question: "Où dort-on généralement ?", options: ["Dans la chambre", "Dans le salon", "Dans l'entrée"], correctIndex: 0 },
      { question: "Où prend-on une douche ?", options: ["Dans la salle de bains", "Dans le bureau", "Dans le jardin"], correctIndex: 0 },
      { question: "Le salon est une pièce où l'on…", options: ["se détend", "cuisine toujours", "se gare"], correctIndex: 0 },
      { question: "Quel mot désigne l'entrée d'une maison ?", options: ["Le couloir", "Le plafond", "Le toit"], correctIndex: 0 },
    ]},
    { title: "Les meubles et les objets", exercises: [
      { question: "Sur quoi s'assoit-on ?", options: ["Une chaise", "Une armoire", "Un tapis"], correctIndex: 0 },
      { question: "Où range-t-on les vêtements ?", options: ["Dans une armoire", "Dans un four", "Dans un évier"], correctIndex: 0 },
      { question: "Quel objet sert à éclairer une pièce ?", options: ["Une lampe", "Une assiette", "Une couverture"], correctIndex: 0 },
      { question: "Le livre est ___ la table.", options: ["sur", "avec", "depuis"], correctIndex: 0 },
      { question: "Quel meuble trouve-t-on souvent dans une chambre ?", options: ["Un lit", "Un réfrigérateur", "Un lavabo"], correctIndex: 0 },
    ]},
    { title: "Décrire son logement", exercises: [
      { question: "Mon appartement ___ grand.", options: ["est", "sont", "sommes"], correctIndex: 0 },
      { question: "Quel adjectif décrit un logement avec beaucoup de lumière ?", options: ["lumineux", "bruyant", "étroit"], correctIndex: 0 },
      { question: "Il y ___ deux chambres.", options: ["a", "est", "ont"], correctIndex: 0 },
      { question: "Le contraire de « spacieux » est…", options: ["étroit", "vaste", "grand"], correctIndex: 0 },
      { question: "Quelle phrase est correcte ?", options: ["Elle possède un jardin.", "Elle possèdent un jardin.", "Elle possédons un jardin."], correctIndex: 0 },
    ]},
  ]},
  { title: "Les achats et les vêtements", description: "Faire des achats, demander un prix et choisir des vêtements.", lessons: [
    { title: "Les vêtements", exercises: [
      { question: "Que porte-t-on aux pieds ?", options: ["Des chaussures", "Une chemise", "Un manteau"], correctIndex: 0 },
      { question: "Quel vêtement porte-t-on généralement en hiver ?", options: ["Un manteau", "Un maillot de bain", "Un short"], correctIndex: 0 },
      { question: "Elle porte ___ robe rouge.", options: ["une", "un", "des"], correctIndex: 0 },
      { question: "Quel vêtement couvre le haut du corps ?", options: ["Une chemise", "Une jupe", "Des chaussettes"], correctIndex: 0 },
      { question: "Le contraire de « propre » est…", options: ["sale", "neuf", "joli"], correctIndex: 0 },
    ]},
    { title: "Au magasin", exercises: [
      { question: "Quelle question permet de connaître le prix ?", options: ["Combien ça coûte ?", "Où habitez-vous ?", "Quelle heure est-il ?"], correctIndex: 0 },
      { question: "Que signifie « essayer un vêtement » ?", options: ["Le mettre pour vérifier la taille", "Le laver", "Le vendre"], correctIndex: 0 },
      { question: "Où paie-t-on ses achats ?", options: ["À la caisse", "À l'entrée", "Au vestiaire"], correctIndex: 0 },
      { question: "Quelle formule demande une autre taille ?", options: ["Vous avez cette taille en plus grand ?", "Vous avez quel âge ?", "Vous allez où ?"], correctIndex: 0 },
      { question: "« C'est en promotion » signifie…", options: ["Le prix est réduit", "Le produit est interdit", "Le magasin est fermé"], correctIndex: 0 },
    ]},
    { title: "Les couleurs et les tailles", exercises: [
      { question: "Quelle couleur obtient-on avec le bleu et le jaune ?", options: ["Vert", "Violet", "Orange"], correctIndex: 0 },
      { question: "Quel est le féminin de « blanc » ?", options: ["blanche", "blanc", "blancs"], correctIndex: 0 },
      { question: "Quelle taille est généralement plus grande que M ?", options: ["L", "S", "XS"], correctIndex: 0 },
      { question: "Des chaussures ___.", options: ["noires", "noir", "noire"], correctIndex: 0 },
      { question: "Le contraire de « petit » est…", options: ["grand", "court", "mince"], correctIndex: 0 },
    ]},
  ]},
  { title: "Les loisirs et les projets", description: "Parler de ses activités, de ses goûts et de ses projets proches.", lessons: [
    { title: "Les activités quotidiennes", exercises: [
      { question: "Que fait-on à la bibliothèque ?", options: ["On lit ou on emprunte des livres", "On achète du pain", "On prend le train"], correctIndex: 0 },
      { question: "Quel verbe signifie « to watch » ?", options: ["regarder", "écouter", "écrire"], correctIndex: 0 },
      { question: "Je ___ de la musique.", options: ["écoute", "écoutes", "écoutent"], correctIndex: 0 },
      { question: "Que fait-on quand on fait du vélo ?", options: ["On pédale", "On nage", "On cuisine"], correctIndex: 0 },
      { question: "Ils ___ au football.", options: ["jouent", "joue", "jouons"], correctIndex: 0 },
    ]},
    { title: "Les sports et les loisirs", exercises: [
      { question: "Quel sport se pratique dans une piscine ?", options: ["La natation", "Le ski", "Le tennis"], correctIndex: 0 },
      { question: "Quel instrument possède des touches noires et blanches ?", options: ["Le piano", "La guitare", "Le violon"], correctIndex: 0 },
      { question: "Nous ___ au tennis le samedi.", options: ["jouons", "jouez", "jouent"], correctIndex: 0 },
      { question: "Quel verbe accompagne « de la guitare » ?", options: ["jouer", "faire", "aller"], correctIndex: 0 },
      { question: "Quelle activité est artistique ?", options: ["Le dessin", "La course", "Le rangement"], correctIndex: 0 },
    ]},
    { title: "Le futur proche", exercises: [
      { question: "Je ___ visiter Paris demain.", options: ["vais", "va", "allez"], correctIndex: 0 },
      { question: "Quelle phrase exprime un projet futur ?", options: ["Nous allons étudier ce soir.", "Nous avons étudié hier.", "Nous étudions maintenant."], correctIndex: 0 },
      { question: "Elle va ___ un film.", options: ["regarder", "regarde", "regardé"], correctIndex: 0 },
      { question: "Le futur proche se forme avec…", options: ["aller + infinitif", "être + participe passé", "avoir + nom"], correctIndex: 0 },
      { question: "Ils ___ partir bientôt.", options: ["vont", "va", "allons"], correctIndex: 0 },
    ]},
  ]},
  { title: "Révision finale — A1", description: "Réutiliser les acquis du niveau A1 dans des situations simples et variées.", lessons: [
    { title: "Révision : se présenter et vivre au quotidien", exercises: [
      { question: "Complétez : Bonjour, je ___ Lina et j'___ à Alger.", options: ["m'appelle / habite", "appelles / habites", "appelle / habitons"], correctIndex: 0 },
      { question: "Choisissez la phrase correcte.", options: ["Nous sommes étudiants et nous parlons français.", "Nous est étudiants et parlons français.", "Nous sommes étudiant et parle français."], correctIndex: 0 },
      { question: "Il est 7 h 30. Comment dit-on ?", options: ["Sept heures et demie", "Sept heures et quart", "Huit heures et demie"], correctIndex: 0 },
      { question: "Le frère de ma mère est mon…", options: ["oncle", "neveu", "cousin"], correctIndex: 0 },
      { question: "Elle a les cheveux ___.", options: ["longs", "long", "longue"], correctIndex: 0 },
      { question: "Rappel — pour saluer le soir, je dis…", options: ["Bonsoir", "Bonne nuit (en arrivant)", "Bonjour"], correctIndex: 0 },
      { question: "Complétez : Hier, je ___ à l'école. (A1: présent simple context)", options: ["vais", "va", "allez"], correctIndex: 0 },
      { question: "Quelle question demande l'âge ?", options: ["Quel âge as-tu ?", "Où habites-tu ?", "Quelle heure est-il ?"], correctIndex: 0 },
      { question: "Choisissez la bonne réponse : « Enchanté ! »", options: ["Enchanté(e) !", "À demain matin hier.", "Je voudrais l'addition."], correctIndex: 0 },
      { question: "Rappel — « au revoir » s'utilise quand on…", options: ["quitte quelqu'un", "demande un prix", "commande un repas"], correctIndex: 0 },
    ]},
    { title: "Révision : situations de la vie courante", exercises: [
      { question: "Au restaurant, vous commandez poliment…", options: ["Je voudrais une soupe, s'il vous plaît.", "Je suis une soupe.", "Où habite la soupe ?"], correctIndex: 0 },
      { question: "Je ___ les pommes, mais je n'aime pas les bananes.", options: ["préfère", "préférez", "préférons"], correctIndex: 0 },
      { question: "Où achète-t-on des médicaments ?", options: ["À la pharmacie", "À la boulangerie", "À la gare"], correctIndex: 0 },
      { question: "Le livre est ___ la table.", options: ["sur", "demain", "parce que"], correctIndex: 0 },
      { question: "Pour demander le prix, dites…", options: ["Combien ça coûte ?", "Comment tu t'appelles ?", "À quelle heure tu dors ?"], correctIndex: 0 },
      { question: "Rappel — où achète-t-on du pain ?", options: ["À la boulangerie", "À la banque", "À la mairie"], correctIndex: 0 },
      { question: "Complétez : Elle porte ___ robe bleue.", options: ["une", "un", "des"], correctIndex: 0 },
      { question: "La maison possède deux chambres. « Possède » signifie…", options: ["a", "vend", "cherche"], correctIndex: 0 },
      { question: "Que signifie « tournez à gauche » ?", options: ["Changez de direction vers la gauche", "Continuez tout droit", "Arrêtez de marcher"], correctIndex: 0 },
      { question: "Rappel — pour demander poliment son chemin, commencez par…", options: ["Excusez-moi…", "Donne-moi…", "Dépêche-toi…"], correctIndex: 0 },
    ]},
    { title: "Révision : projets, images et compréhension", exercises: [
      { question: "Demain, nous ___ visiter un musée.", options: ["allons", "sommes", "avons"], correctIndex: 0 },
      makeExercise("Quelle image montre une pomme ?", "Une pomme", "Une banane", "Une orange", 0, ["/a1/apple.svg", "/a1/banana.svg", "/a1/orange.svg"]),
      { question: "Choisissez la phrase correcte.", options: ["Ils jouent au tennis le samedi.", "Ils joue au tennis le samedi.", "Ils jouons au tennis le samedi."], correctIndex: 0 },
      { question: "Je fais ___ vélo avec mes amis.", options: ["du", "de la", "des"], correctIndex: 0 },
      { question: "Quel mot est le contraire de « bruyant » ?", options: ["calme", "cher", "étroit"], correctIndex: 0 },
      { question: "Rappel — le futur proche se construit avec…", options: ["aller + infinitif", "être + adjectif", "avoir + nom"], correctIndex: 0 },
      { question: "Vous entendez : « Je prends le bus à huit heures ». Quand la personne prend-elle le bus ?", options: ["À 8 h", "À 9 h", "À 10 h"], correctIndex: 0 },
      { question: "Complétez : Mes amis ___ à Oran.", options: ["habitent", "habite", "habitez"], correctIndex: 0 },
      { question: "Quelle phrase exprime une activité de loisir ?", options: ["Je lis un roman le soir.", "Je paie la facture.", "Je demande mon chemin."], correctIndex: 0 },
      { question: "Bilan — quelle phrase est correcte ?", options: ["Aujourd'hui, je travaille et ce soir je vais regarder un film.", "Aujourd'hui, je travailler et ce soir je va regarder un film.", "Aujourd'hui, je travailles et ce soir je vais regardé un film."], correctIndex: 0 },
    ]},
  ]},
];

async function main() {
  const [course] = await db.select().from(schema.courses).where(eq(schema.courses.title, "Français — A1")).limit(1);
  if (!course) throw new Error("Course Français — A1 not found. Run db:seed first.");

  const existingUnits = await db.select().from(schema.units).where(eq(schema.units.courseId, course.id));
  for (const [unitIndex, unitData] of newUnits.entries()) {
    let unit = existingUnits.find((item) => item.title === unitData.title);
    if (!unit) {
      [unit] = await db.insert(schema.units).values({
        courseId: course.id,
        title: unitData.title,
        description: unitData.description,
        order: existingUnits.length + 1,
      }).returning();
      existingUnits.push(unit);
    }
    const unitLessons = await db.select().from(schema.lessons).where(eq(schema.lessons.unitId, unit.id));
    for (const [lessonIndex, lessonData] of unitData.lessons.entries()) {
      let lesson = unitLessons.find((item) => item.title === lessonData.title);
      if (!lesson) {
        [lesson] = await db.insert(schema.lessons).values({
          unitId: unit.id,
          title: lessonData.title,
          order: lessonIndex + 1,
        }).returning();
      }
      lessons[lessonData.title] = lessonData.exercises as unknown as readonly Exercise[];

    }
  }

  const existingLessons = await db.select().from(schema.lessons);
  const lessonByTitle = new Map(existingLessons.map((lesson) => [lesson.title, lesson]));

  let insertedChallenges = 0;
  let insertedOptions = 0;

  for (const [lessonTitle, exercises] of Object.entries(lessons)) {
    const lesson = lessonByTitle.get(lessonTitle);
    if (!lesson) {
      throw new Error(`Lesson not found: ${lessonTitle}. Run db:seed first.`);
    }

    const topUpLimit = extraExercises[lessonTitle] ? 2 : 5;
    const allExercises = [...exercises, ...(extraExercises[lessonTitle] ?? []), ...(topUpExercises[lessonTitle] ?? []).slice(0, topUpLimit)];
    let currentChallengeCount = (await db.select({ id: schema.challenges.id }).from(schema.challenges).where(eq(schema.challenges.lessonId, lesson.id))).length;
    for (const [index, exercise] of allExercises.entries()) {
      if (currentChallengeCount >= 10) break;
      const [existing] = await db
        .select({ id: schema.challenges.id })
        .from(schema.challenges)
        .where(
          and(
            eq(schema.challenges.lessonId, lesson.id),
            eq(schema.challenges.question, exercise.question),
          ),
        )
        .limit(1);

      // Use the question as a stable idempotency key so the script is safe to rerun.
      let challengeId = existing?.id;

      if (!challengeId) {
        const [challenge] = await db
          .insert(schema.challenges)
          .values({
            lessonId: lesson.id,
            type: "SELECT",
            question: exercise.question,
            order: index + 2,
          })
          .returning({ id: schema.challenges.id });

        challengeId = challenge.id;
        currentChallengeCount += 1;
        insertedChallenges += 1;
      }

      // Complete missing options and correct flags if a previous run stopped midway.
      const existingOptions = await db
        .select()
        .from(schema.challengeOptions)
        .where(eq(schema.challengeOptions.challengeId, challengeId));

      for (const [optionIndex, text] of exercise.options.entries()) {
        const shouldBeCorrect = optionIndex === exercise.correctIndex;
        const existingOption = existingOptions.find((option) => option.text === text);

        if (!existingOption) {
          await db.insert(schema.challengeOptions).values({
            challengeId,
            text,
            correct: shouldBeCorrect,
            imgSrc: exercise.images?.[optionIndex] ?? null,
          });
          insertedOptions += 1;
        } else if (existingOption.correct !== shouldBeCorrect) {
          await db
            .update(schema.challengeOptions)
            .set({ correct: shouldBeCorrect, imgSrc: exercise.images?.[optionIndex] ?? null })
            .where(eq(schema.challengeOptions.id, existingOption.id));
        }
      }
    }
  }


  // Bring every lesson in the active A1 course to ten questions.
  // New questions deliberately revisit earlier lessons to create spaced retrieval.
  const completeCourse = await db.query.units.findMany({
    where: eq(schema.units.courseId, course.id),
    orderBy: (unit, { asc }) => [asc(unit.order)],
    with: {
      lessons: {
        orderBy: (lesson, { asc }) => [asc(lesson.order)],
        with: {
          challenges: {
            orderBy: (challenge, { asc }) => [asc(challenge.order)],
            with: { challengeOptions: true },
          },
        },
      },
    },
  });

  const orderedLessons = completeCourse.flatMap((unit) => unit.lessons);
  let reviewChallengesAdded = 0;
  let reviewOptionsAdded = 0;

  for (const [lessonIndex, lesson] of orderedLessons.entries()) {
    const missing = Math.max(0, 10 - lesson.challenges.length);
    if (missing === 0) continue;

    const previousChallenges = orderedLessons
      .slice(0, lessonIndex)
      .flatMap((previousLesson) => previousLesson.challenges)
      .filter((challenge) => challenge.challengeOptions.length >= 2);
    const ownChallenges = lesson.challenges.filter(
      (challenge) => challenge.challengeOptions.length >= 2,
    );
    const recallPool = previousChallenges.slice(-12);
    if (ownChallenges.length === 0 && recallPool.length === 0) continue;
    const recallCount = recallPool.length > 0 ? Math.min(3, missing) : 0;

    const existingQuestions = new Set(lesson.challenges.map((challenge) => challenge.question));
    let nextOrder = Math.max(0, ...lesson.challenges.map((challenge) => challenge.order)) + 1;
    let addedForLesson = 0;

    for (let index = 0; index < missing; index += 1) {
      const isRecall = index < recallCount;
      const source = isRecall
        ? recallPool[index % recallPool.length]
        : ownChallenges[(index - recallCount) % Math.max(ownChallenges.length, 1)] ?? recallPool[index % recallPool.length];
      let question = isRecall
        ? `Rappel — ${source.question}`
        : `Révision — ${source.question}`;
      if (existingQuestions.has(question)) question = `${question} (variante ${index + 1})`;
      if (existingQuestions.has(question)) continue;

      const [challenge] = await db.insert(schema.challenges).values({
        lessonId: lesson.id,
        type: source.type,
        question,
        order: nextOrder++,
      }).returning({ id: schema.challenges.id });

      await db.insert(schema.challengeOptions).values(
        source.challengeOptions.map((option) => ({
          challengeId: challenge.id,
          text: option.text,
          correct: option.correct,
          imgSrc: option.imgSrc,
          audioSrc: option.audioSrc,
        })),
      );

      existingQuestions.add(question);
      addedForLesson += 1;
      reviewChallengesAdded += 1;
      reviewOptionsAdded += source.challengeOptions.length;
    }
  }

  console.log(
    `French A1 expansion complete: ${newUnits.length} new units, ${newUnits.reduce((sum, unit) => sum + unit.lessons.length, 0)} new lessons, ${insertedChallenges + reviewChallengesAdded} challenges and ${insertedOptions + reviewOptionsAdded} options added; all lessons checked for ten questions.`,
  );
}

main().catch((error) => {
  console.error("French A1 expansion failed:", error);
  process.exitCode = 1;
});
