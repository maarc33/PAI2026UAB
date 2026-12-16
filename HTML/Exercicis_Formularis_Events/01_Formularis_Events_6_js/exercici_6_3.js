function executarF1() {
  const email = document.getElementById("email");
  const boto = document.getElementById("boto");
  const missatge = document.getElementById("missatge");

  // Comprovem si el correu conté el caràcter @.
  if (email.value.indexOf("@") === -1) {
    alert("El correu electrònic no és vàlid.");
    email.value = "";
    email.focus();
    return;
  }

  // Si el correu és vàlid, mostrem el missatge i bloquegem el botó.
  missatge.textContent = "Processant la seva petició";
  boto.disabled = true;
}
