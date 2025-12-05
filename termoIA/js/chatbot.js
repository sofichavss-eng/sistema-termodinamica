// Chatbot de TERMO IA: usa knowledgeBase y exerciseBank

let lastGeneratedExercise = null;

// Busca teoría en la base de conocimiento
function findConceptAnswer(text) {
  const lower = text.toLowerCase();
  for (const item of knowledgeBase) {
    if (item.keywords.some(k => lower.includes(k.toLowerCase()))) {
      return item.answer.trim();
    }
  }
  return null;
}

// Elige un ejercicio del banco según la pregunta
function generateExercise(text) {
  const lower = text.toLowerCase();
  let filtered = exerciseBank;

  if (lower.includes("primera ley")) {
    filtered = exerciseBank.filter(e => e.tags.includes("primera ley"));
  } else if (lower.includes("gas ideal")) {
    filtered = exerciseBank.filter(e => e.tags.includes("gas ideal"));
  } else if (lower.includes("latente") || lower.includes("cambio de fase")) {
    filtered = exerciseBank.filter(e => e.tags.includes("calor latente"));
  }

  if (filtered.length === 0) filtered = exerciseBank;

  const ex = filtered[Math.floor(Math.random() * filtered.length)];
  lastGeneratedExercise = ex;
  return `Aquí tienes un ejercicio para practicar:\n${ex.question.trim()}\n\nPuedes decirme: "resuélvelo" si quieres la solución paso a paso.`;
}

// Procesa el mensaje del usuario
function processMessage(text) {
  const lower = text.toLowerCase();

  // Si ya se generó un ejercicio y el usuario quiere la solución
  if (
    lastGeneratedExercise &&
    (lower.includes("resuelve") ||
      lower.includes("resuélvelo") ||
      lower.includes("solucion") ||
      lower.includes("solución"))
  ) {
    return lastGeneratedExercise.solution.trim();
  }

  // Petición de ejercicios
  if (
    lower.includes("ejercicio") ||
    lower.includes("problema") ||
    lower.includes("problemas")
  ) {
    if (
      lower.includes("dame") ||
      lower.includes("gen") ||
      lower.includes("pon") ||
      lower.includes("otro")
    ) {
      return generateExercise(text);
    }
  }

  // Búsqueda de teoría
  const conceptAnswer = findConceptAnswer(text);
  if (conceptAnswer) return conceptAnswer;

  // Respuesta por defecto
  return `
No estoy seguro de esa pregunta todavía 🤔.

Puedes intentar:
- Preguntar por una ley: "Primera Ley de la Termodinámica", "Segunda Ley".
- Un proceso: "proceso adiabático", "proceso isotérmico", "gas ideal".
- Pedirme: "dame un ejercicio de primera ley" o "dame un ejercicio de gas ideal".`.trim();
}

// Pinta mensajes en la ventana de chat
function appendMessage(windowEl, from, text) {
  const row = document.createElement("div");
  row.className = "message-row";

  const bubble = document.createElement("div");
  bubble.className = "message " + (from === "user" ? "user" : "bot");
  bubble.textContent = text;

  row.appendChild(bubble);
  windowEl.appendChild(row);
  windowEl.scrollTop = windowEl.scrollHeight;
}

// Configura un chat (ventana + input + botón)
function setupChat(windowId, inputId, buttonId) {
  const win = document.getElementById(windowId);
  const input = document.getElementById(inputId);
  const btn = document.getElementById(buttonId);

  if (!win || !input || !btn) return;

  appendMessage(
    win,
    "bot",
    "Hola, soy TERMO IA 🤖. Pregúntame sobre termodinámica, pídeme ejercicios o dime que resuelva un problema paso a paso."
  );

  function send() {
    const text = input.value.trim();
    if (!text) return;
    appendMessage(win, "user", text);
    const resp = processMessage(text);
    appendMessage(win, "bot", resp);
    input.value = "";
    input.focus();
  }

  btn.addEventListener("click", send);
  input.addEventListener("keydown", e => {
    if (e.key === "Enter") {
      e.preventDefault();
      send();
    }
  });
}

// Inicializa los 3 chats (general, teoría, laboratorio)
function initChatbot() {
  setupChat("chatMainWindow", "chatMainInput", "chatMainSendBtn");
  setupChat("chatTheoryWindow", "chatTheoryInput", "chatTheorySendBtn");
  setupChat("chatLabWindow", "chatLabInput", "chatLabSendBtn");
}
