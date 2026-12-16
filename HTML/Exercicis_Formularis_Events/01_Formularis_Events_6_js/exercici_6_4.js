document.addEventListener("DOMContentLoaded", function () {
  const enllac = document.getElementById("enllac");
  const paragraf = document.getElementById("paragraf");

  enllac.addEventListener("click", function (event) {
    event.preventDefault();

    if (paragraf.style.display === "none") {
      paragraf.style.display = "block";
      enllac.innerHTML = "JavaScript";
    } else {
      paragraf.style.display = "none";
      enllac.innerHTML = "Prem per veure";
    }
  });
});
