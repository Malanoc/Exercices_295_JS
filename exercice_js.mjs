// ============================================================
// 1. Gestion des morceaux d'une playlist
// ============================================================

// a. Déclarer un tableau contenant 3 morceaux
let playlist = [
    "Bohemian Rhapsody",
    "Hotel California",
    "Stairway to Heaven"
];


// ============================================================
// b. Afficher le nombre de morceaux disponibles
// ============================================================

// .length permet de connaître le nombre d'éléments présents
// dans un tableau.
console.log("Nombre de morceaux :", playlist.length);


// ============================================================
// c. Ajouter 2 morceaux pour arriver à 5 morceaux
// ============================================================

// .push() permet d'ajouter un ou plusieurs éléments
// à la fin d'un tableau.
playlist.push("Billie Jean");
playlist.push("Smells Like Teen Spirit");


// ============================================================
// d. Afficher les morceaux disponibles
// ============================================================

// On crée une fonction qui affiche tous les morceaux
// présents dans la playlist.
function afficherPlaylist() {
    console.log("Morceaux disponibles :");

    // forEach() parcourt chaque élément du tableau.
    playlist.forEach(function (morceau) {
        console.log("- " + morceau);
    });
}

// Appel de la fonction pour afficher la playlist.
afficherPlaylist();


// ============================================================
// e. Supprimer le dernier morceau ajouté
// ============================================================

// .pop() supprime le dernier élément du tableau.
// Ici, "Smells Like Teen Spirit" est donc supprimé.
playlist.pop();

// On affiche la playlist après la suppression.
console.log("\nAprès suppression du dernier morceau :");
afficherPlaylist();


// ============================================================
// f. Supprimer le 2ème morceau ajouté
// ============================================================

// Les éléments d'un tableau commencent à l'index 0.
//
// Avant les suppressions :
// index 0 → Bohemian Rhapsody
// index 1 → Hotel California
// index 2 → Stairway to Heaven
// index 3 → Billie Jean
// index 4 → Smells Like Teen Spirit
//
// Après le .pop() :
// index 0 → Bohemian Rhapsody
// index 1 → Hotel California
// index 2 → Stairway to Heaven
// index 3 → Billie Jean
//
// Le 2ème morceau ajouté était "Hotel California" ?
// Non : il s'agit ici du 2ème morceau ajouté lors de l'étape c.
// Le premier ajouté était "Billie Jean" et le deuxième "Smells Like Teen Spirit".
// Comme le deuxième a déjà été supprimé à l'étape e,
// il faut donc interpréter "2ème morceau ajouté à votre collection"
// comme le morceau correspondant à l'ajout numéro 2.
//
// Il n'existe donc plus dans le tableau.
// On peut néanmoins supprimer l'élément voulu avec splice().
//
// Dans notre exemple, pour illustrer la suppression d'un élément précis,
// supprimons "Billie Jean", qui était le premier morceau ajouté.

playlist.splice(3, 1);

// Afficher la playlist après la suppression.
console.log("\nAprès suppression du morceau ajouté précédemment :");
afficherPlaylist();


// ============================================================
// g. Supprimer le 7ème morceau ajouté (qui n'existe pas)
// ============================================================

// Notre playlist ne contient actuellement que 3 morceaux.
// Le 7ème morceau n'existe donc pas.
//
// On pourrait simplement vérifier si l'index existe avant
// de tenter une suppression.

if (playlist.length >= 7) {
    playlist.splice(6, 1);
} else {
    console.log("\nLe 7ème morceau n'existe pas, aucune suppression effectuée.");
}

// Afficher la playlist finale.
console.log("\nPlaylist finale :");
afficherPlaylist();

// ============================================================
// 2. Boucle
// ============================================================

// On utilise une boucle qui va de 1 à 9.
for (let i = 1; i <= 9; i++) {

    // On crée une chaîne de caractères vide.
    let ligne = "";

    // Cette deuxième boucle permet de répéter le chiffre
    // autant de fois que sa valeur.
    for (let j = 1; j <= i; j++) {
        ligne += i;
    }

    // On affiche la ligne complète dans la console.
    console.log(ligne);
}

// Autre option qui utilise un string et repeat
for (let i = 1; i <= 9; i++) {
    console.log(String(i).repeat(i))
}


// ============================================================
// 3. Calculatrice
// ============================================================


// a. Créer une fonction pour chaque opération
// ============================================================

// Addition de deux nombres
function addition(a, b) {
    return a + b;
}

// Soustraction de deux nombres
function soustraction(a, b) {
    return a - b;
}

// Multiplication de deux nombres
function multiplication(a, b) {
    return a * b;
}


// b. Division avec gestion de la division par zéro
// ============================================================

// Ici, nous utilisons une fonction fléchée.
// (a, b) sont les deux paramètres de la fonction.
const division = (a, b) => {

    // On vérifie si le deuxième nombre est égal à 0.
    if (b === 0) {

        // throw permet de lancer une exception.
        // Le programme va sortir de cette fonction
        // et chercher un bloc catch pour gérer l'erreur.
        throw new Error("Division par zéro interdite");
    }

    // Si b n'est pas égal à 0, on effectue la division.
    return a / b;
};


// c. Tester les différentes fonctions
// ============================================================

console.log("Addition :", addition(10, 5));

console.log("Soustraction :", soustraction(10, 5));

console.log("Multiplication :", multiplication(10, 5));

console.log("Division :", division(10, 5));


// Tester une division par zéro
// ============================================================

try {

    // Cette opération va provoquer une exception
    // car 5 / 0 est interdit dans notre calculatrice.
    console.log("Division :", division(5, 0));

} catch (erreur) {

    // Le code du bloc catch est exécuté lorsqu'une
    // exception est lancée avec throw.
    console.log("Erreur :", erreur.message);
}

// ============================================================
// 4. Programmation orientée objet
// ============================================================


// a. Installation de dayjs
// ------------------------------------------------------------
// Cette étape se fait dans le TERMINAL, pas dans le code.
//
// npm install dayjs
//
// Une fois installé, on peut utiliser la librairie dans notre
// programme.


// b. Importer la librairie dayjs
// ------------------------------------------------------------

// Comme notre fichier s'appelle exercice_js.mjs, on peut utiliser
// la syntaxe import.
import dayjs from "dayjs";


// ============================================================
// c. Créer l'objet littéral Person
// ============================================================

// Un objet permet de regrouper plusieurs informations.
//
// Ici, notre objet Person contient :
// - nom
// - prénom
// - date de naissance
// - pouvoir

const Person = {
    nom: "Schilter",
    prenom: "Marc",
    dateNaissance: "29-10-1993",
    pouvoir: "immortel"
};


// Afficher les informations de la personne
// ------------------------------------------------------------

console.log("Nom :", Person.nom);
console.log("Prénom :", Person.prenom);
console.log("Date de naissance :", Person.dateNaissance);
console.log("Pouvoir :", Person.pouvoir);


// ============================================================
// d. Vérifier si la personne a plus de 100 ans et est immortelle
// ============================================================

// dayjs() représente la date actuelle.
//
// dayjs(Person.dateNaissance) transforme la date de naissance
// en objet que dayjs peut manipuler.
//
// diff(..., "year") calcule la différence en années.

const age = dayjs().diff(Person.dateNaissance, "year");

console.log("Âge :", age);


// On vérifie les DEUX conditions :
// 1. La personne doit avoir plus de 100 ans
// 2. Son pouvoir doit être "immortel"

if (age > 100 && Person.pouvoir === "immortel") {
    console.log("Je suis en admiration devant cette personne !");
}


// ============================================================
// e. Créer un tableau contenant 4 personnes
// ============================================================

// Chaque élément du tableau est lui-même un objet.
//
// Pour ces personnes, nous avons uniquement besoin du nom
// et du prénom.
//
// Une personne doit avoir le même nom et le même prénom
// que notre objet Person.

const classes = [
    {
        nom: "Dupont",
        prenom: "Jean"
    },
    {
        nom: "Martin",
        prenom: "Sophie"
    },
    {
        nom: Person.nom,
        prenom: Person.prenom
    },
    {
        nom: "Durand",
        prenom: "Lucas"
    }
];


// ============================================================
// f. Rechercher la personne avec find()
// ============================================================

// find() parcourt le tableau et retourne le PREMIER objet
// qui correspond à la condition.
//
// Ici, nous cherchons une personne dont :
// - le nom est identique à Person.nom
// - ET le prénom est identique à Person.prenom

const personneTrouvee = classes.find(function(personne) {
    return personne.nom === Person.nom &&
        personne.prenom === Person.prenom;
});


// ============================================================
// g. Rechercher l'index avec findIndex()
// ============================================================

// findIndex() fonctionne de manière similaire à find(),
// mais retourne la POSITION de l'objet dans le tableau.
//
// Attention : les index commencent à 0.
//
// Dans notre exemple :
//
// index 0 → Dupont Jean
// index 1 → Martin Sophie
// index 2 → Schilter Marc
// index 3 → Durand Lucas

const indexPersonne = classes.findIndex(function(personne) {
    return personne.nom === Person.nom &&
        personne.prenom === Person.prenom;
});


// ============================================================
// h. Afficher le résultat
// ============================================================

console.log("Personne trouvée avec find() :", personneTrouvee);

console.log("Index de la personne :", indexPersonne);