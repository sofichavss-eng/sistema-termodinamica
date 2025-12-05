// Inicialización general de la app TERMO IA

document.addEventListener("DOMContentLoaded", () => {
  // Tabs principales
  const buttons = document.querySelectorAll(".tab-btn");
  const panels = document.querySelectorAll(".panel");

  buttons.forEach(btn => {
    btn.addEventListener("click", () => {
      buttons.forEach(b => b.classList.remove("active"));
      panels.forEach(p => p.classList.remove("active"));

      btn.classList.add("active");
      const panelId = btn.dataset.panel;
      document.getElementById(panelId).classList.add("active");
    });
  });

  // Inicializar módulos
  initChatbot();
  initTheory();
  initLab();
});
