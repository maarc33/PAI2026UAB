function netejarNom() {
  const campNom = document.getElementById("nom");
  if (campNom.value === "Escriu el teu nom") campNom.value = "";
  campNom.style.color = "black";
}

function mostrarNomConsola() {
  console.log(document.getElementById("nom").value);
}

function canviarComentaris() {
  const opcioSi = document.querySelector('input[name="afegir"][value="si"]');
  document.getElementById("comentaris").disabled = !opcioSi.checked;
}
