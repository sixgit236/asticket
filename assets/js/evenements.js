// Tous les evenements recus du serveur
let tousLesEvenements = [];

const champRecherche = document.getElementById("recherche");
const filtreCategorie = document.getElementById("filtre-categorie");
const filtreVille = document.getElementById("filtre-ville");
const selectTri = document.getElementById("tri");
const liste = document.getElementById("liste-evenements");
const compteur = document.getElementById("compteur");

// Creer un element HTML avec une classe et un texte
function creerElement(balise, classe, texte) {
  const element = document.createElement(balise);
  if (classe) {
    element.className = classe;
  }
  if (texte !== undefined) {
    element.textContent = texte;
  }
  return element;
}

// Transformer "2027-01-15 20:00:00" en date lisible
function formaterDate(texte) {
  const date = new Date(texte.replace(" ", "T"));
  const jour = date.toLocaleDateString("fr-FR", {
    weekday: "short",
    day: "numeric",
    month: "long",
    year: "numeric"
  });
  const heure = date.toLocaleTimeString("fr-FR", {
    hour: "2-digit",
    minute: "2-digit"
  });
  return jour + " - " + heure;
}

// Construire la carte d'un evenement
function creerCarte(evenement) {
  const total = Number(evenement.places_total);
  const disponibles = Number(evenement.places_disponibles);
  const pourcentage = Math.round(((total - disponibles) / total) * 100);

  const carte = creerElement("article", "carte-evenement");

  // Partie haute : badges
  const entete = creerElement("div", "carte-evenement-entete");
  entete.appendChild(creerElement("span", "badge", evenement.categorie));
  if (disponibles === 0) {
    entete.appendChild(creerElement("span", "badge badge-complet", "Complet"));
  } else if (disponibles <= 10) {
    entete.appendChild(creerElement("span", "badge badge-alerte", "Derniers billets"));
  }
  carte.appendChild(entete);

  // Partie centrale : informations
  const corps = creerElement("div", "carte-evenement-corps");
  corps.appendChild(creerElement("p", "date-evenement", formaterDate(evenement.date_evenement)));
  corps.appendChild(creerElement("h3", "", evenement.titre));
  corps.appendChild(creerElement("p", "lieu-evenement", evenement.lieu + " - " + evenement.ville));

  const barre = creerElement("div", "barre");
  const remplissage = creerElement("div", "barre-remplissage");
  remplissage.style.width = pourcentage + "%";
  barre.appendChild(remplissage);
  corps.appendChild(barre);
  corps.appendChild(creerElement("p", "places-restantes", disponibles + " places restantes"));
  carte.appendChild(corps);

  // Partie basse : prix et bouton
  const pied = creerElement("div", "carte-evenement-pied");
    pied.appendChild(creerElement("span", "prix", formaterPrix(evenement.prix)));

  if (disponibles === 0) {
    pied.appendChild(creerElement("a", "bouton desactive", "Complet"));
  } else {
    const lien = creerElement("a", "bouton", "Reserver");
    lien.href = "/asticket/evenement.html?id=" + evenement.id;
    pied.appendChild(lien);
  }
  carte.appendChild(pied);

  return carte;
}

// Appliquer recherche, filtres et tri
function obtenirEvenementsFiltres() {
  const texte = champRecherche.value.trim().toLowerCase();
  const categorie = filtreCategorie.value;
  const ville = filtreVille.value;

  const resultat = tousLesEvenements.filter(function (evenement) {
    const correspondTexte =
      evenement.titre.toLowerCase().includes(texte) ||
      evenement.lieu.toLowerCase().includes(texte);
    const correspondCategorie = categorie === "" || evenement.categorie === categorie;
    const correspondVille = ville === "" || evenement.ville === ville;
    return correspondTexte && correspondCategorie && correspondVille;
  });

  const tri = selectTri.value;
  if (tri === "prix-croissant") {
    resultat.sort(function (a, b) {
      return Number(a.prix) - Number(b.prix);
    });
  } else if (tri === "prix-decroissant") {
    resultat.sort(function (a, b) {
      return Number(b.prix) - Number(a.prix);
    });
  } else {
    resultat.sort(function (a, b) {
      return a.date_evenement.localeCompare(b.date_evenement);
    });
  }

  return resultat;
}

// Afficher les cartes
function afficherEvenements() {
  const evenements = obtenirEvenementsFiltres();
  liste.innerHTML = "";

  if (evenements.length === 0) {
    liste.appendChild(creerElement("p", "message-vide", "Aucun evenement ne correspond a votre recherche."));
    compteur.textContent = "0 evenement";
    return;
  }

  evenements.forEach(function (evenement) {
    liste.appendChild(creerCarte(evenement));
  });

  compteur.textContent = evenements.length + (evenements.length > 1 ? " evenements" : " evenement");
}

// Remplir la liste des categories
async function remplirCategories() {
  const reponse = await fetch("/asticket/api/categories.php");
  const categories = await reponse.json();

  categories.forEach(function (categorie) {
    const option = document.createElement("option");
    option.value = categorie.nom;
    option.textContent = categorie.nom;
    filtreCategorie.appendChild(option);
  });
}

// Remplir la liste des villes (sans doublons)
function remplirVilles() {
  const villes = [...new Set(tousLesEvenements.map(function (evenement) {
    return evenement.ville;
  }))].sort();

  villes.forEach(function (ville) {
    const option = document.createElement("option");
    option.value = ville;
    option.textContent = ville;
    filtreVille.appendChild(option);
  });
}

async function initialiser() {
  const reponse = await fetch("/asticket/api/evenements.php");
  tousLesEvenements = await reponse.json();

  await remplirCategories();
  remplirVilles();
  afficherEvenements();

  // Reagir aux changements de l'utilisateur
  champRecherche.addEventListener("input", afficherEvenements);
  filtreCategorie.addEventListener("change", afficherEvenements);
  filtreVille.addEventListener("change", afficherEvenements);
  selectTri.addEventListener("change", afficherEvenements);
}

initialiser();