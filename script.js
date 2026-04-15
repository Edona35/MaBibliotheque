// Tableau simple catégorie
const categories = ["Roman", "Manga", "Informatique", "Horreur"];

// Tableau pour stocker les livres
const livres = [];

// Remplir la liste des catégories
function remplirCategories() {
    const select = document.getElementById("categorie");

    categories.forEach(cat => {
        const option = document.createElement("option");
        option.value = cat;
        option.textContent = cat;
        select.appendChild(option);
    });
}

// Ajouter un livre
document.getElementById("btnAdd").addEventListener("click", () => {

    const titre = document.getElementById("titre").value;
    const auteur = document.getElementById("auteur").value;
    const categorie = document.getElementById("categorie").value;

    if (titre === "" || auteur === "") {
        alert("Veuillez remplir tous les champs !");
        return;
    }

    // créer un objet livre
    const livre = {
        titre: titre,
        auteur: auteur,
        categorie: categorie
    };

    // ajouter dans le tableau
    livres.push(livre);

    // afficher
    afficherLivres();

    // vider les champs
    document.getElementById("titre").value = "";
    document.getElementById("auteur").value = "";
});

// Afficher tous les livres
function afficherLivres() {
    afficherDansListe(livres);
}

// Fonction qui affiche une liste de livres
function afficherDansListe(data) {

    const zone = document.getElementById("listeLivres");
    zone.innerHTML = "";

    if (data.length === 0) {
        zone.innerHTML = "<p>Aucun livre trouvé.</p>";
        return;
    }

    data.forEach((livre, index) => {
        const div = document.createElement("div");
        div.className = "livre";

        div.innerHTML = `
            <strong>${livre.titre}</strong><br>
            Auteur : ${livre.auteur}<br>
            <em>Catégorie : ${livre.categorie}</em><br>
        `;

        // bouton supprimer
        const btnSuppr = document.createElement("button");
        btnSuppr.textContent = "Supprimer";
        btnSuppr.className = "btnSupprimer";

        btnSuppr.addEventListener("click", () => {
            livres.splice(index, 1);
            afficherLivres();
        });

        div.appendChild(btnSuppr);
        zone.appendChild(div);
    });
}

// Recherche d’un livre
document.getElementById("btnSearch").addEventListener("click", () => {

    const recherche = document.getElementById("searchInput").value.trim();

    if (recherche === "") {
        afficherLivres();
        return;
    }

    const resultat = livres.filter(livre =>
        livre.titre.toLowerCase().includes(recherche.toLowerCase()) ||
        livre.auteur.toLowerCase().includes(recherche.toLowerCase())
    );

    afficherDansListe(resultat);
});

// Initialisation
remplirCategories();
