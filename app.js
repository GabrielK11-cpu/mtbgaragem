
document.addEventListener("DOMContentLoaded", () => {
  console.log("MTB GARAGEM iniciado!");

  const cards = document.querySelectorAll(".card");

  cards.forEach(card => {
    card.style.cursor = "pointer";

    card.addEventListener("click", () => {
      const titulo = card.querySelector("strong").textContent;
      alert(titulo + " - Módulo em desenvolvimento.");
    });
  });

  if ("serviceWorker" in navigator) {
    navigator.serviceWorker.register("./sw.js")
      .catch(error => console.log("Erro no Service Worker:", error));
  }
});
