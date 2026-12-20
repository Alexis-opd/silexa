/*
function defilerquestionnaire(){
 const etape1 = document.getElementById("etape-1");
 const etape2 = document.getElementById("etape-2");
 const etape3 = document.getElementById("etape-3");
 const etape4 = document.getElementById("etape-4");
 const etape5 = document.getElementById("etape-5");
 const etape6 = document.getElementById("etape-6");
 const progression = document.getElementById("progress-bar");
 const libelleEtape = document.querySelector('label[for="progress-bar"]');
//
    document.getElementById("suivant").addEventListener("click", () => {
    etape1.hidden = false;
    etape2.hidden = false;
    etape3.hidden = false;
    etape4.hidden = false;
    etape5.hidden = false;
    etape6.hidden = true;
    progression.value = 100;
    libelleEtape.textContent = "Étape 6 sur 6";
  });

  document.getElementById("precedent").addEventListener("click", () => {
    etape6.hidden = false;
    etape1.hidden = false;
    etape2.hidden = false;
    etape3.hidden = false;
    etape4.hidden = false; 
    etape5.hidden = false;
    progression.value = 88.33;
    libelleEtape.textContent = "Étape 5 sur 6";
  });

   document.getElementById("suivant").addEventListener("click", () => {
    etape1.hidden = false;
    etape2.hidden = false;
    etape3.hidden = false;
    etape4.hidden = false;
    etape5.hidden = true;
    etape6.hidden = false;
    progression.value = 83.33;
    libelleEtape.textContent = "Étape 5 sur 6";
  });

  document.getElementById("precedent").addEventListener("click", () => {
    etape5.hidden = false;
    etape6.hidden = false;
    etape1.hidden = false;
    etape2.hidden = false;
    etape3.hidden = false;
    etape4.hidden = false;
    progression.value = 66.67;
    libelleEtape.textContent = "Étape 4 sur 6";
  });

  document.getElementById("suivant").addEventListener("click", () => {
    etape1.hidden = false;
    etape2.hidden = false;
    etape3.hidden = false;
    etape4.hidden = true;
    etape5.hidden = false;
    etape6.hidden = false;
    progression.value = 66.67;
    libelleEtape.textContent = "Étape 4 sur 6";
  });

  document.getElementById("precedent").addEventListener("click", () => {
    etape4.hidden = false;
    etape5.hidden = false;
    etape6.hidden = false;
    etape1.hidden = false;
    etape2.hidden = false;
    etape3.hidden = true;
    progression.value = 50;
    libelleEtape.textContent = "Étape 3 sur 6";
  });

   document.getElementById("suivant").addEventListener("click", () => {
    etape1.hidden = false;
    etape2.hidden = true;
    etape3.hidden = false;
    etape4.hidden = false;
    etape5.hidden = false;
    etape6.hidden = false;
    progression.value = 33.33;
    libelleEtape.textContent = "Étape 3 sur 6";
  });

  document.getElementById("precedent").addEventListener("click", () => {
    etape3.hidden = false;
    etape4.hidden = false;
    etape5.hidden = false;
    etape6.hidden = true;
    etape2.hidden = false;
    etape1.hidden = false;
   
    progression.value = 16.67;
    libelleEtape.textContent = "Étape 2 sur 6";
  });

  document.getElementById("suivant").addEventListener("click", () => {
    etape1.hidden = true;
    etape2.hidden = false;
    etape3.hidden = false;
    etape4.hidden = false;
    etape5.hidden = false;
    etape6.hidden = false;
    progression.value = 33.33;
    libelleEtape.textContent = "Étape 2 sur 6";
  });

  document.getElementById("precedent").addEventListener("click", () => {
    etape3.hidden = false;
    etape4.hidden = false;
    etape5.hidden = false;
    etape6.hidden = false;
    etape2.hidden = true;
    etape1.hidden = false;
   
    progression.value = 16.67;
    libelleEtape.textContent = "Étape 1 sur 6";
  });

  console.log();
}
*/
/*const email=document.getElementById("email")
email.addEventListener ("keyup", function (event){
 if (email.validity.typeMismatch){
    email.setCustomValidity("Entrez votre mail");
  }else{
    email.setCustomValidity("");
  }
});
console.log(email)

const envoi=document.querySelector("envoyer");*/

// Chercher les différents éléments de la page
const etapes = document.querySelectorAll(".etape");
const progression = document.getElementById("progress-bar");
const libelleEtape = document.querySelector('label[for="progress-bar"]');
const nbEtapes = etapes.length;
console.log("Nombre d'étapes :", nbEtapes);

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
    }
  });
});

document.querySelectorAll(".btn__precedent").forEach((bouton) => {
  bouton.addEventListener("click", () => {
    if (etapeActive > 0) {
      etapeActive -= 1;
      afficherEtape(etapeActive);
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

