function netejarNom() {
  const campNom = document.getElementById("nom");

  if (campNom.value === "Escriu el teu nom" ||
      campNom.value === "Escriu un nom") {
    campNom.value = "";
  }

  campNom.style.color = "black";
}

function mostrarNomConsola() {
  const nom = document.getElementById("nom").value;
  console.log(nom);
}

function canviarComentaris() {
  const checkbox = document.getElementById("afegirComentaris");
  const comentaris = document.getElementById("comentaris");

  comentaris.disabled = !checkbox.checked;
}

function enviarFormulari() {
  const campNom = document.getElementById("nom");
  const checkbox = document.getElementById("afegirComentaris");
  const comentaris = document.getElementById("comentaris");
  const boto = document.getElementById("botoEnviar");

  // 1. Comprovem que s'hagi escrit un nom.
  if (campNom.value.trim() === "" ||
      campNom.value === "Escriu el teu nom" ||
      campNom.value === "Escriu un nom") {
    campNom.value = "Escriu un nom";
    campNom.style.color = "red";
    campNom.focus();
    return;
  }

  // 2. Si no es volen afegir comentaris, repetim el nom 10 cops.
  if (!checkbox.checked) {
    comentaris.value = campNom.value.repeat(10);
  }

  // 3. Evitem que es pugui prémer el botó una altra vegada.
  boto.disabled = true;
}
