async function chargerCategories() {
  const reponse = await fetch("/asticket/api/categories.php");
  const categories = await reponse.json();

  const liste = document.getElementById("liste-categories");
  liste.innerHTML = "";

  categories.forEach(function (categorie) {
    const carte = document.createElement("div");
    carte.className = "carte-categorie";
    carte.textContent = categorie.nom;
    liste.appendChild(carte);
  });
}

chargerCategories();