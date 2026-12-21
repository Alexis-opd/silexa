

const email=document.getElementById("email")
email.addEventListener ("keyup", function (event){
 if (email.validity.typeMismatch){
    email.setCustomValidity("Entrez votre mail");
  }else{
    email.setCustomValidity("Invalide");
  }
console.log(email)
});
const envoi=document.querySelector("#envoyer");

// Chercher les différents éléments de la page
const etapes = document.querySelectorAll(".etape");
const progression = document.getElementById("progress-bar");
const libelleEtape = document.querySelector('label[for="progress-bar"]');
const nbEtapes = etapes.length;


//Nombre de page//

let etapeActive = 0;

function afficherEtape(numeroEtape) {
  etapes.forEach((etape, index) => {
    etape.hidden = index !== numeroEtape;
  });

  const numeroAffiche = numeroEtape + 1;

  

  libelleEtape.textContent = `Étape ${numeroAffiche} sur ${nbEtapes}`;
  progression.value = (numeroAffiche / nbEtapes) * 100;
}

afficherEtape(etapeActive);

document.querySelectorAll(".btn__suivant").forEach((bouton) => {
  bouton.addEventListener("click", () => {
    if (etapeActive < nbEtapes - 1) {
      etapeActive += 1;
      afficherEtape(etapeActive);
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  });
});

document.querySelectorAll(".btn__precedent").forEach((bouton) => {
  bouton.addEventListener("click", () => {
    if (etapeActive > 0) {
      etapeActive -= 1;
      afficherEtape(etapeActive);
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  });
});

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

const form = document.getElementById("questionnaire");
const boutonDemarrage = document.getElementById("newWindow");
const messageDemarrage = document.getElementById("log");

function demarrerQuestionnaire() {
  boutonDemarrage.hidden = true;
  messageDemarrage.hidden = true;
  form.hidden = false;

  document.getElementById("nom").focus();
  window.scrollTo({ top: 0, behavior: "smooth" });
}

if (sessionStorage.getItem("questionnaireDemarre") === "true") {
  demarrerQuestionnaire();
  sessionStorage.removeItem("questionnaireDemarre");
}

boutonDemarrage.addEventListener("click", demarrerQuestionnaire);