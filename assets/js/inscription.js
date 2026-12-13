const formulaire = document.getElementById("form-inscription");
const message = document.getElementById("message");

// Afficher un message d'erreur ou de succes
function afficherMessage(texte, type) {
  message.textContent = texte;
  message.className = "message " + type;
}

formulaire.addEventListener("submit", async function (evenement) {
  // Empecher le rechargement automatique de la page
  evenement.preventDefault();

  const nom = document.getElementById("nom").value.trim();
  const email = document.getElementById("email").value.trim();
  const motDePasse = document.getElementById("mot_de_passe").value;
  const confirmation = document.getElementById("confirmation").value;

  // Verifications cote navigateur
  if (nom.length < 2) {
    afficherMessage("Le nom est trop court.", "erreur");
    return;
  }
  if (!email.includes("@")) {
    afficherMessage("Adresse email invalide.", "erreur");
    return;
  }
  if (motDePasse.length < 6) {
    afficherMessage("Le mot de passe doit contenir au moins 6 caracteres.", "erreur");
    return;
  }
  if (motDePasse !== confirmation) {
    afficherMessage("Les mots de passe ne sont pas identiques.", "erreur");
    return;
  }

  // Envoyer les donnees au serveur PHP
  const donnees = new FormData(formulaire);
  const reponse = await fetch("/asticket/api/inscription.php", {
    method: "POST",
    body: donnees
  });
  const resultat = await reponse.json();

  if (resultat.succes) {
    afficherMessage(resultat.message, "succes");
    formulaire.reset();
  } else {
    afficherMessage(resultat.message, "erreur");
  }
});