// Simulación de Gas Ideal y Proceso Isobárico

function renderGasIdeal() {
  const container = document.getElementById("labContent");
  container.innerHTML = `
    <h2>Simulación: Gas ideal (P·V = n·R·T)</h2>
    <p>Ingresa tres de las variables y deja una en blanco. El sistema calculará la que falta.</p>

    <div class="sim-inputs">
      <div>
        <label for="gasP">Presión P (Pa)</label>
        <input id="gasP" type="number" step="any" placeholder="Ej: 101325">
      </div>
      <div>
        <label for="gasV">Volumen V (m³)</label>
        <input id="gasV" type="number" step="any" placeholder="Ej: 0.02">
      </div>
      <div>
        <label for="gasN">Moles n (mol)</label>
        <input id="gasN" type="number" step="any" placeholder="Ej: 1">
      </div>
      <div>
        <label for="gasT">Temperatura T (K)</label>
        <input id="gasT" type="number" step="any" placeholder="Ej: 300">
      </div>
    </div>

    <button id="gasCalcBtn" class="sim-btn">Calcular variable faltante</button>
    <div id="gasResult" class="sim-result"></div>

    <p style="margin-top:8px;font-size:0.85rem;color:#9ca3af;">
      Se usa la ecuación de estado de gas ideal PV = nRT, con R ≈ 8,314 J/mol·K.
    </p>
  `;

  const R = 8.314;
  const gasP = document.getElementById("gasP");
  const gasV = document.getElementById("gasV");
  const gasN = document.getElementById("gasN");
  const gasT = document.getElementById("gasT");
  const result = document.getElementById("gasResult");
  const btn = document.getElementById("gasCalcBtn");

  btn.addEventListener("click", () => {
    const P = parseFloat(gasP.value);
    const V = parseFloat(gasV.value);
    const n = parseFloat(gasN.value);
    const T = parseFloat(gasT.value);

    const isP = !isNaN(P);
    const isV = !isNaN(V);
    const isn = !isNaN(n);
    const isT = !isNaN(T);

    const countKnown = [isP, isV, isn, isT].filter(Boolean).length;

    if (countKnown !== 3) {
      result.textContent = "Por favor, ingresa exactamente 3 valores y deja 1 en blanco.";
      return;
    }

    let msg = "";

    if (!isP) {
      const Pcalc = (n * R * T) / V;
      gasP.value = Pcalc.toFixed(2);
      msg = `Presión calculada: P ≈ ${Pcalc.toFixed(2)} Pa`;
    } else if (!isV) {
      const Vcalc = (n * R * T) / P;
      gasV.value = Vcalc.toFixed(4);
      msg = `Volumen calculado: V ≈ ${Vcalc.toExponential(3)} m³`;
    } else if (!isn) {
      const ncalc = (P * V) / (R * T);
      gasN.value = ncalc.toFixed(3);
      msg = `Cantidad de sustancia calculada: n ≈ ${ncalc.toFixed(3)} mol`;
    } else if (!isT) {
      const Tcalc = (P * V) / (n * R);
      gasT.value = Tcalc.toFixed(2);
      msg = `Temperatura calculada: T ≈ ${Tcalc.toFixed(2)} K`;
    }

    result.textContent = msg;
  });
}

function renderIsobaric() {
  const container = document.getElementById("labContent");
  container.innerHTML = `
    <h2>Simulación conceptual: Proceso isobárico (P = constante)</h2>
    <p>
      En un proceso isobárico, la presión se mantiene constante mientras cambian el volumen y la temperatura.
      Para un gas ideal se cumple aproximadamente la ley de Charles:
    </p>
    <p style="margin-top:4px;margin-bottom:4px;">
      V / T = constante &nbsp; (P constante)
    </p>

    <div class="sim-inputs">
      <div>
        <label for="isoV1">Volumen inicial V₁ (m³)</label>
        <input id="isoV1" type="number" step="any" placeholder="Ej: 0.02">
      </div>
      <div>
        <label for="isoT1">Temperatura inicial T₁ (K)</label>
        <input id="isoT1" type="number" step="any" placeholder="Ej: 300">
      </div>
      <div>
        <label for="isoT2">Temperatura final T₂ (K)</label>
        <input id="isoT2" type="number" step="any" placeholder="Ej: 400">
      </div>
    </div>

    <button id="isoCalcBtn" class="sim-btn">Calcular volumen final V₂</button>
    <div id="isoResult" class="sim-result"></div>

    <p style="margin-top:8px;font-size:0.85rem;color:#9ca3af;">
      Se asume gas ideal a presión constante. La relación empleada es V₁ / T₁ = V₂ / T₂.
    </p>
  `;

  const V1 = document.getElementById("isoV1");
  const T1 = document.getElementById("isoT1");
  const T2 = document.getElementById("isoT2");
  const result = document.getElementById("isoResult");
  const btn = document.getElementById("isoCalcBtn");

  btn.addEventListener("click", () => {
    const v1 = parseFloat(V1.value);
    const t1 = parseFloat(T1.value);
    const t2 = parseFloat(T2.value);

    if (isNaN(v1) || isNaN(t1) || isNaN(t2) || t1 === 0) {
      result.textContent = "Completa correctamente V₁, T₁ y T₂ (T₁ ≠ 0).";
      return;
    }

    const v2 = (v1 * t2) / t1;
    result.textContent = `Volumen final: V₂ ≈ ${v2.toExponential(3)} m³`;
  });
}

// Inicializa el laboratorio
function initLab() {
  const buttons = document.querySelectorAll(".sidebar-btn[data-sim]");

  buttons.forEach(btn => {
    btn.addEventListener("click", () => {
      buttons.forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      const simId = btn.dataset.sim;
      if (simId === "gasIdeal") {
        renderGasIdeal();
      } else if (simId === "isobarico") {
        renderIsobaric();
      }
    });
  });

  // Simulación por defecto
  renderGasIdeal();
}
