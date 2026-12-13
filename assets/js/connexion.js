const formulaire = document.getElementById("form-connexion");
const message = document.getElementById("message");

function afficherMessage(texte, type) {
  message.textContent = texte;
  message.className = "message " + type;
}

formulaire.addEventListener("submit", async function (evenement) {
  evenement.preventDefault();

  const email = document.getElementById("email").value.trim();
  const motDePasse = document.getElementById("mot_de_passe").value;

  if (email === "" || motDePasse === "") {
    afficherMessage("Veuillez remplir tous les champs.", "erreur");
    return;
  }

  const donnees = new FormData(formulaire);
  const reponse = await fetch("/asticket/api/connexion.php", {
    method: "POST",
    body: donnees
  });
  const resultat = await reponse.json();

  if (resultat.succes) {
    afficherMessage(resultat.message, "succes");
    // Aller a l'accueil apres 1 seconde
    setTimeout(function () {
      window.location.href = "/asticket/index.html";
    }, 1000);
  } else {
    afficherMessage(resultat.message, "erreur");
  }
});