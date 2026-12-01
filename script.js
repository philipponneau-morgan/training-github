const myPara = document.querySelector(".cache");
const myBTN = document.getElementById("bouton");
let is_hidden = false; // Le paragraphe est visible au départ

// 1. Vérification au chargement de la page avec ta logique toggle
if (sessionStorage.getItem("theme_pref") === "black") {
    document.querySelector("body").classList.toggle("darktheme");
    myPara.classList.toggle("cache");
    myBTN.textContent = "Masquer";
    is_hidden = true;
} else {
    // On retient le thème blanc par défaut (ou s'il était déjà sur "white")
    sessionStorage.setItem("theme_pref", "white");
}

// 2. Ton événement au clic avec toggle
myBTN.addEventListener('click', function() {
    if (!is_hidden) {
        // On cache le paragraphe
        myPara.classList.toggle("cache");
        myBTN.textContent = "Masquer";
        document.querySelector("body").classList.toggle("darktheme");
        is_hidden = true;
        sessionStorage.setItem("theme_pref", "black");
    } else {
        // On affiche le paragraphe
        myPara.classList.toggle("cache");
        myBTN.textContent = "Afficher";
        document.querySelector("body").classList.toggle("darktheme");
        is_hidden = false;
        sessionStorage.setItem("theme_pref", "white");
    }
});

// 3. Création du nouveau paragraphe
const nouveau_paragraphe = document.createElement("p");
nouveau_paragraphe.textContent = "Ceci est mon nouveau paragraphe créé avec javascript";
document.body.appendChild(nouveau_paragraphe);

// 4. Création et gestion de la liste
let liste_vide = document.getElementById("liste");
for (let i = 0; i < 11; i++) {
    let new_element = document.createElement("li");
    let each_element = "element" + i;
    new_element.textContent = each_element;

    new_element.addEventListener('click', function() {
        new_element.classList.toggle("fait");
    });

    new_element.addEventListener("dblclick", function() {
        liste_vide.removeChild(new_element);
    });

    liste_vide.appendChild(new_element);
}

// 5. Ajout de l'image
let myNewImage = document.createElement("img");
myNewImage.setAttribute("src", "https://media.istockphoto.com/id/187722063/fr/photo/dr%C3%B4le-homme-avec-casque-et-%C3%A0-la-past%C3%A8que-googles.jpg?s=612x612&w=0&k=20&c=FAeWSOC6WirXl6-d3Vq3Sg_vGOdr7dax6mt2PYiHisQ=")
myNewImage.setAttribute("alt", "image très très drôle");
document.body.appendChild(myNewImage);

// Création du code pour mémoriser le input dès que le joueur tape quelque chose dans l id input_field

const INPUT_EL = document.getElementById("input_field"); // on récupère le champ d'input
INPUT_EL.value = localStorage.getItem("notes");
INPUT_EL.addEventListener("input", () => { // dès qu'on a un input nouveau donc à chaque lettre préssée
    localStorage.setItem("notes", INPUT_EL.value);
});