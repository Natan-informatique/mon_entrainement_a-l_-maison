console.log("Le site est chargé !");
// ===== FONCTION BOUTON RADIO RETOUR MENU =====
function retourMenu() {
    // Scroll vers le header
    document.querySelector("header").scrollIntoView({ behavior: "smooth" });
}

// Ouvrir recherche ChatGPT
function ouvrirRecherche(texteRecherche) {
    let query = encodeURIComponent(texteRecherche);
    let url = "https://chat.openai.com/?q=" + query;
    window.open(url, "_blank");
}

// Ajouter une nouvelle recherche
function ajouterRecherche() {
    let texte = document.getElementById("texte-recherche").value.trim();
    if (texte === "") {
        alert("Veuillez taper une recherche !");
        return;
    }

    let div = document.getElementById("liste-recherches");

    let item = document.createElement("div");
    item.className = "recherche-item";

    let radio = document.createElement("input");
    radio.type = "radio";
    radio.name = "search";
    radio.onclick = function() { ouvrirRecherche(texte); };

    let span = document.createElement("span");
    span.textContent = texte;

    let btnModifier = document.createElement("button");
    btnModifier.textContent = "Modifier";
    btnModifier.onclick = function() { modifierRecherche(btnModifier); };

    let btnSupprimer = document.createElement("button");
    btnSupprimer.textContent = "Supprimer";
    btnSupprimer.onclick = function() { supprimerRecherche(btnSupprimer); };

    item.appendChild(radio);
    item.appendChild(span);
    item.appendChild(btnModifier);
    item.appendChild(btnSupprimer);

    div.appendChild(item);

    document.getElementById("texte-recherche").value = "";
}

// Modifier une recherche
function modifierRecherche(btn) {
    let item = btn.parentElement;
    let span = item.querySelector("span");
    let nouveauTexte = prompt("Modifier la recherche :", span.textContent);
    if (nouveauTexte !== null && nouveauTexte.trim() !== "") {
        span.textContent = nouveauTexte.trim();
        let radio = item.querySelector("input[type=radio]");
        radio.onclick = function() { ouvrirRecherche(nouveauTexte.trim()); };
    }
}

// Supprimer une recherche
function supprimerRecherche(btn) {
    let item = btn.parentElement;
    item.remove();
}
document.querySelectorAll('.acc-btn').forEach(btn => {
    btn.addEventListener('click', function() {
        const content = this.nextElementSibling;
        if(content.style.maxHeight) {
            content.style.maxHeight = null;
        } else {
            content.style.maxHeight = content.scrollHeight + "px";
        }
    });
});
document.querySelectorAll('section').forEach(section => {
    section.classList.add('visible');
});