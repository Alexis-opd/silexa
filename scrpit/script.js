
// 1. Vérification de l'adresse email
const email = document.getElementById("email");

if (email) {
  email.addEventListener("input", () => {
    if (email.validity.typeMismatch) {
      email.setCustomValidity("Entrez une adresse email valide");
    } else {
      email.setCustomValidity("");
    }
  });
}


// 3. Récupération des éléments des étapes
const etapes = document.querySelectorAll(".etape");
const progression = document.getElementById("progress-bar");
const libelleEtape = document.querySelector('label[for="progress-bar"]');
const nbEtapes = etapes.length;

if (etapes.length && progression && libelleEtape) {
  let etapeActive = 0;

  function afficherEtape(numeroEtape) {
    // Parcourir toutes les étapes
    etapes.forEach((etape, index) => {
      // Afficher uniquement l'étape correspondante
      etape.hidden = index !== numeroEtape;
    });

    const numeroAffiche = numeroEtape + 1;

    // Modifier le texte
    libelleEtape.textContent = `Étape ${numeroAffiche} sur ${nbEtapes}`;

    // Modifier la barre de progression
    progression.value = (numeroAffiche / nbEtapes) * 100;
  }

  // 4. Afficher la première étape au chargement
  afficherEtape(etapeActive);

  // 5. Afficher l'étape suivante avec le bouton Suivant
  document.querySelectorAll(".btn__suivant").forEach((bouton) => {
    bouton.addEventListener("click", () => {
      const etapeCourante = etapes[etapeActive];
      const champInvalide = etapeCourante.querySelector(":invalid");

      if (champInvalide) {
       champInvalide.reportValidity();
       return;
      }

     if (etapeActive < nbEtapes - 1) {
       etapeActive += 1;
       afficherEtape(etapeActive);
       window.scrollTo({ top: 0, behavior: "smooth" });
      }
    });
  });

  // 6. Afficher l'étape précédente avec le bouton Précédent
  document.querySelectorAll(".btn__precedent").forEach((bouton) => {
    bouton.addEventListener("click", () => {
      if (etapeActive > 0) {
        etapeActive -= 1;
        afficherEtape(etapeActive);
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
    });
  });

  // 7. Permettre de cocher ou décocher les boutons radio
  document.querySelectorAll('input[type="radio"]').forEach((radio) => {
    radio.dataset.eteCoche = "false";

    radio.addEventListener("click", () => {
      if (radio.dataset.eteCoche === "true") {
        radio.checked = false;
        radio.dataset.eteCoche = "false";
        return;
      }

      document
        .querySelectorAll(`input[type="radio"][name="${radio.name}"]`)
        .forEach((memeGroupe) => {
          memeGroupe.dataset.eteCoche = "false";
        });

      radio.dataset.eteCoche = "true";
    });
  });
}

//Bouton envoi en cours une fois cliqué sur envoyer//

const formulaire = document.getElementById("questionnaire");
const boutonEnvoyer = document.getElementById("envoyer");

if (formulaire && boutonEnvoyer) {
  formulaire.addEventListener("submit", () => {
    boutonEnvoyer.disabled = true;
    boutonEnvoyer.textContent = "Envoi en cours...";
  });
}


