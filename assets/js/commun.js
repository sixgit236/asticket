// Charger un fichier HTML dans un conteneur de la page
// Devise du site (a modifier ici uniquement)
const DEVISE = "MRU";

// Afficher un prix : 1500 devient "1 500 MRU"
function formaterPrix(valeur) {
  return Math.round(Number(valeur)).toLocaleString("fr-FR") + " " + DEVISE;
}
async function chargerPartial(idConteneur, url) {
  const reponse = await fetch(url);
  const html = await reponse.text();
  document.getElementById(idConteneur).innerHTML = html;
}

// Demander au serveur si un utilisateur est connecte
async function verifierSession() {
  const reponse = await fetch("/asticket/api/session.php");
  const etat = await reponse.json();

  if (etat.connecte) {
    const lienConnexion = document.getElementById("lien-connexion");
    const lienInscription = document.getElementById("lien-inscription");

    lienConnexion.textContent = "Bonjour, " + etat.nom;
    lienConnexion.href = "#";

        // Lien vers l'administration pour l'administrateur
    if (etat.role === "admin") {
      const lienAdmin = document.createElement("a");
      lienAdmin.href = "/asticket/admin.html";
      lienAdmin.textContent = "Admin";
      document.getElementById("menu").insertBefore(lienAdmin, lienConnexion);
    }

    lienInscription.textContent = "Deconnexion";
    lienInscription.href = "#";
    lienInscription.addEventListener("click", async function (evenement) {
      evenement.preventDefault();
      await fetch("/asticket/api/deconnexion.php");
      window.location.href = "/asticket/index.html";
    });
  }
}

async function initialiserPage() {
  await chargerPartial("entete-conteneur", "/asticket/partials/header.html");
  await chargerPartial("pied-conteneur", "/asticket/partials/footer.html");

  // Menu burger (apres le chargement de l'entete)
  const burger = document.getElementById("burger");
  const menu = document.getElementById("menu");
  burger.addEventListener("click", function () {
    menu.classList.toggle("ouvert");
  });

  // Annee dans le pied de page
  document.getElementById("annee").textContent = new Date().getFullYear();

  // Adapter le menu selon l'etat de connexion
  await verifierSession();
}

initialiserPage();