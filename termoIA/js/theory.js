// Mapea algunos IDs de knowledgeBase a temas de la vista de teoría

const theoryTopics = {
  intro: {
    refId: "intro",
    fallbackTitle: "¿Qué es la Termodinámica?"
  },
  sistemas: {
    refId: "sistemas",
    fallbackTitle: "Sistemas termodinámicos"
  },
  variables_estado: {
    refId: "variables_estado",
    fallbackTitle: "Variables de estado"
  },
  ley0: {
    refId: "ley0",
    fallbackTitle: "Ley Cero de la Termodinámica"
  },
  ley1: {
    refId: "ley1",
    fallbackTitle: "Primera Ley de la Termodinámica"
  },
  ley2: {
    refId: "segunda_ley",
    fallbackTitle: "Segunda Ley de la Termodinámica"
  },
  ley3: {
    refId: "ley3",
    fallbackTitle: "Tercera Ley de la Termodinámica"
  },
  procesos: {
    refId: "procesos_basicos",
    fallbackTitle: "Procesos termodinámicos"
  },
  gas_ideal: {
    refId: "gas_ideal",
    fallbackTitle: "Gas ideal"
  },
  carnot: {
    refId: "carnot",
    fallbackTitle: "Ciclo de Carnot"
  },
  cambiosfase: {
    refId: "cambios_fase",
    fallbackTitle: "Cambios de fase y calor latente"
  }
};

// Busca una entrada de knowledgeBase por id
function getKBEntryById(id) {
  return knowledgeBase.find(item => item.id === id) || null;
}

// Renderiza el contenido de un tema en el panel de teoría
function renderTheoryTopic(topicId) {
  const container = document.getElementById("theoryContent");
  const conf = theoryTopics[topicId] || theoryTopics.intro;
  const kbEntry = getKBEntryById(conf.refId);

  const title = kbEntry ? kbEntry.topic : conf.fallbackTitle;
  const body = kbEntry ? kbEntry.answer : "Contenido no disponible.";

  container.innerHTML = `
    <h2>${title}</h2>
    <p>${body.trim().replace(/\n\n/g, "</p><p>").replace(/\n/g, "<br>")}</p>
  `;
}

// Inicializa botones de la barra lateral de teoría
function initTheory() {
  const buttons = document.querySelectorAll(".sidebar-btn[data-topic]");
  buttons.forEach(btn => {
    btn.addEventListener("click", () => {
      buttons.forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      const topicId = btn.dataset.topic;
      renderTheoryTopic(topicId);
    });
  });

  // Tema por defecto
  renderTheoryTopic("intro");
}
