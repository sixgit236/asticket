const formulaire = document.getElementById("form-evenement");
const message = document.getElementById("message");

function afficherMessage(texte, type) {
  message.textContent = texte;
  message.className = "message " + type;
}

// Rediriger si l'utilisateur n'est pas administrateur
async function verifierAdmin() {
  const reponse = await fetch("/asticket/api/session.php");
  const etat = await reponse.json();

  if (!etat.connecte) {
    window.location.href = "/asticket/connexion.html";
  } else if (etat.role !== "admin") {
    window.location.href = "/asticket/index.html";
  }
}

// Remplir la liste deroulante des categories
async function chargerCategories() {
  const reponse = await fetch("/asticket/api/categories.php");
  const categories = await reponse.json();

  const liste = document.getElementById("id_categorie");
  liste.innerHTML = "";

  categories.forEach(function (categorie) {
    const option = document.createElement("option");
    option.value = categorie.id;
    option.textContent = categorie.nom;
    liste.appendChild(option);
  });
}

// Creer une cellule de tableau avec du texte
function creerCellule(texte) {
  const cellule = document.createElement("td");
  cellule.textContent = texte;
  return cellule;
}

// Afficher les evenements dans le tableau
async function chargerEvenements() {
  const reponse = await fetch("/asticket/api/evenements.php");
  const evenements = await reponse.json();

  const corps = document.getElementById("liste-evenements");
  corps.innerHTML = "";

  if (evenements.length === 0) {
    const ligne = document.createElement("tr");
    const cellule = creerCellule("Aucun evenement pour le moment.");
    cellule.colSpan = 7;
    ligne.appendChild(cellule);
    corps.appendChild(ligne);
    return;
  }

  evenements.forEach(function (evenement) {
    const ligne = document.createElement("tr");
    ligne.appendChild(creerCellule(evenement.titre));
    ligne.appendChild(creerCellule(evenement.categorie));
    ligne.appendChild(creerCellule(evenement.lieu));
    ligne.appendChild(creerCellule(evenement.ville));
    ligne.appendChild(creerCellule(evenement.date_evenement.slice(0, 16)));
        ligne.appendChild(creerCellule(formaterPrix(evenement.prix)));
    ligne.appendChild(creerCellule(evenement.places_disponibles + " / " + evenement.places_total));
    corps.appendChild(ligne);
  });
}

// Envoi du formulaire
formulaire.addEventListener("submit", async function (evenement) {
  evenement.preventDefault();

  const titre = document.getElementById("titre").value.trim();
  const lieu = document.getElementById("lieu").value.trim();
  const ville = document.getElementById("ville").value.trim();
  const date = document.getElementById("date_evenement").value;
  const prix = document.getElementById("prix").value;
  const places = document.getElementById("places").value;

  if (titre === "" || lieu === "" || ville === "") {
    afficherMessage("Le titre, le lieu et la ville sont obligatoires.", "erreur");
    return;
  }
  if (date === "") {
    afficherMessage("Veuillez choisir la date et l'heure.", "erreur");
    return;
  }
  if (prix === "" || Number(prix) < 0) {
    afficherMessage("Prix invalide.", "erreur");
    return;
  }
  if (places === "" || Number(places) < 1) {
    afficherMessage("Le nombre de places doit etre au moins 1.", "erreur");
    return;
  }

  const donnees = new FormData(formulaire);
  const reponse = await fetch("/asticket/api/ajouter_evenement.php", {
    method: "POST",
    body: donnees
  });
  const resultat = await reponse.json();

  if (resultat.succes) {
    afficherMessage(resultat.message, "succes");
    formulaire.reset();
    chargerEvenements();
  } else {
    afficherMessage(resultat.message, "erreur");
  }
});

verifierAdmin();
chargerCategories();
chargerEvenements();