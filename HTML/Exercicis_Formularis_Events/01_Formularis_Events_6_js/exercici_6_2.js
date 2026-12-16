function executarF1() {
  const nom = document.getElementById("nom").value;
  const cognom = document.getElementById("cognom").value;
  console.log("Nom:", nom);
  console.log("Cognom:", cognom);
}

function executarF2() {
  const seleccionat = document.querySelector('input[name="resposta"]:checked');
  console.log("Valor seleccionat:", seleccionat.value);
}

function executarF3() {
  const seleccionats = document.querySelectorAll('input[name="opcions"]:checked');
  const valors = [];
  seleccionats.forEach(opcio => valors.push(opcio.value));
  console.log("Valors seleccionats:", valors);
}

function executarF4() {
  const llista = document.getElementById("llista");
  console.log("Tercer element:", llista.options[2].value);
}
