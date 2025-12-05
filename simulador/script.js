/* ===============================
   script.js — Simulador Integrado
   PARTE 3 — Procesos, Calor y Dilatación
   Diseñado para el HTML y CSS que pegaste
   =============================== */

/* -----------------------------
   UTIL: selector DOM y formato
------------------------------ */
const $ = (sel) => document.querySelector(sel);
const $$ = (sel) => Array.from(document.querySelectorAll(sel));
const fmt = (n, d = 4) => (Number(n).toFixed(d));

/* -----------------------------
   NAVEGACIÓN entre secciones
------------------------------ */
$$('.nav-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    $$('.nav-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    const target = btn.dataset.target;
    $$('.section').forEach(s => s.classList.remove('active'));
    const sec = document.getElementById(target);
    if (sec) sec.classList.add('active');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
});

/* -----------------------------
   CONSTANTES & utilidades físicas
------------------------------ */
const R = 8.314462618; // J/(mol·K)
const GAMMA_AIR = 1.4; // γ aproximado

// tabla básica de conductividades y coef. para dilatación
const MATERIALS = {
  metal: { k: 200, name: "Metal (ej: acero/Al)", kDesc: "≈200 W/m·K" },
  madera: { k: 0.15, name: "Madera", kDesc: "≈0.15 W/m·K" },
  vidrio: { k: 1.0, name: "Vidrio", kDesc: "≈1 W/m·K" }
};

const DIL_COEFF = {
  aluminio: 23e-6,
  acero: 12e-6,
  vidrio: 9e-6
};

/* -----------------------------
   GRÁFICAS (Chart.js) — inicialización
------------------------------ */
let chartPV = null;
let chartCalor = null;

function createPVChart() {
  const ctx = document.getElementById('chart-pv').getContext('2d');
  if (chartPV) chartPV.destroy();
  chartPV = new Chart(ctx, {
    type: 'line',
    data: { datasets: [] },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      animation: { duration: 800, easing: 'easeOutQuart' },
      scales: {
        x: { type: 'linear', title: { display: true, text: 'Volumen (m³)' } },
        y: { title: { display: true, text: 'Presión (Pa)' } }
      },
      plugins: {
        legend: { display: false }
      }
    }
  });
}

function createCalorChart() {
  const ctx = document.getElementById('chart-calor').getContext('2d');
  if (chartCalor) chartCalor.destroy();
  chartCalor = new Chart(ctx, {
    type: 'line',
    data: { datasets: [] },
    options: {
      responsive: true, maintainAspectRatio: false,
      animation: { duration: 400 },
      scales: {
        x: { title: { display: true, text: 'Tiempo (s)' } },
        y: { title: { display: true, text: 'Temperatura (°C)' } }
      },
      plugins: { legend: { position: 'top' } }
    }
  });
}

// correr inicializaciones
createPVChart();
createCalorChart();

/* -----------------------------
   MÓDULO: PROCESOS TERMODINÁMICOS
   IDs esperados: proc-run, proc-T0, proc-P0, proc-V0, proc-Q, proc-results, chart-pv
------------------------------ */

const procBtn = document.getElementById('proc-run');
if (procBtn) procBtn.addEventListener('click', runProceso);

function runProceso() {
  const T0 = Number($('#proc-T0').value); // K
  const P0 = Number($('#proc-P0').value); // Pa
  const V0 = Number($('#proc-V0').value); // m3
  const Q   = $('#proc-Q').value === "" ? null : Number($('#proc-Q').value);
  const tipo = $('#proceso-select').value;

  const outEl = $('#proc-results');
  outEl.innerHTML = ''; // limpiar

  if (!T0 || !P0 || !V0) {
    outEl.innerHTML = '<p style="color:#ffb4a2"><b>Error:</b> completa T0, P0 y V0.</p>';
    return;
  }

  // n calculado a partir del estado inicial: n = P0 V0 / (R T0)
  const n = (P0 * V0) / (R * T0);

  // generadores de puntos para gráfica
  let ptsPV = [];
  let logLines = [];

  if (tipo === 'isotermico') {
    // T constante => P = n R T / V
    if (Q === null) {
      outEl.innerHTML = '<p style="color:#ffb4a2"><b>Nota:</b> para isotérmico indica Q (si quieres calcular V2 por Q)</p>';
    }
    // Si Q dado: V2 = V0 * exp(Q / (n R T))
    let V2 = null;
    if (Q !== null) {
      V2 = V0 * Math.exp(Q / (n * R * T0));
    } else {
      V2 = V0 * 2; // suposición visual si no se da Q
    }
    const P2 = (n * R * T0) / V2;
    const W = Q !== null ? Q : (n * R * T0 * Math.log(V2 / V0));

    // generar curva P(V) entre V0 y V2
    const steps = 120;
    const minV = Math.min(V0, V2) * 0.9;
    const maxV = Math.max(V0, V2) * 1.1;
    for (let i = 0; i <= steps; i++) {
      const V = minV + (maxV - minV) * (i / steps);
      const P = (n * R * T0) / V;
      ptsPV.push({ x: V, y: P });
    }

    logLines = [
      `<b>Isotérmico (T constante)</b>`,
      `Moles (n): ${fmt(n,4)} mol`,
      `Volumen final V₂: ${fmt(V2,6)} m³`,
      `Presión final P₂: ${fmt(P2,4)} Pa`,
      `Trabajo W (aprox): ${fmt(W,3)} J`,
      `Q (entrada): ${Q === null ? 'No ingresado (se asumió V₂)' : fmt(Q,3)+' J'}`
    ];
  }

  if (tipo === 'isobarico') {
    if (Q === null) {
      outEl.innerHTML = '<p style="color:#ffb4a2"><b>Nota:</b> para isobárico indica Q (necesario para T₂)</p>';
    }
    // Cp aproximado para gas ideal monatomic? mejor usar gamma relation
    const Cp = (GAMMA_AIR * R) / (GAMMA_AIR - 1);
    const T2 = Q !== null ? T0 + Q / (n * Cp) : T0 * 1.2; // suposición si Q no dada
    const V2 = (n * R * T2) / P0;
    const W = P0 * (V2 - V0);

    // Generar P-V: P = P0 constante from minV to maxV
    const minV = Math.min(V0, V2) * 0.95;
    const maxV = Math.max(V0, V2) * 1.05;
    for (let i = 0; i <= 80; i++) {
      const V = minV + (maxV - minV) * (i / 80);
      const P = P0;
      ptsPV.push({ x: V, y: P });
    }

    logLines = [
      `<b>Isobárico (P constante)</b>`,
      `Moles (n): ${fmt(n,4)} mol`,
      `Temperatura final T₂: ${fmt(T2,4)} K`,
      `Volumen final V₂: ${fmt(V2,6)} m³`,
      `Trabajo W: ${fmt(W,3)} J`,
      `Q (entrada): ${Q === null ? 'No ingresado' : fmt(Q,3)+' J'}`
    ];
  }

  if (tipo === 'isocorico') {
    if (Q === null) {
      outEl.innerHTML = '<p style="color:#ffb4a2"><b>Nota:</b> para isocórico indica Q</p>';
    }
    const Cv = R / (GAMMA_AIR - 1);
    const T2 = Q !== null ? T0 + Q / (n * Cv) : T0 * 1.15;
    const P2 = (n * R * T2) / V0;

    // P-V will be vertical line at V0 with varying P
    const minT = Math.min(T0, T2);
    const maxT = Math.max(T0, T2);
    for (let i = 0; i <= 60; i++) {
      const T = minT + (maxT - minT) * (i / 60);
      const P = (n * R * T) / V0;
      ptsPV.push({ x: V0, y: P });
    }

    logLines = [
      `<b>Isocórico (V constante)</b>`,
      `Moles (n): ${fmt(n,4)} mol`,
      `Temperatura final T₂: ${fmt(T2,4)} K`,
      `Presión final P₂: ${fmt(P2,4)} Pa`,
      `Trabajo W: 0 (V constante)`,
      `Q (entrada): ${Q === null ? 'No ingresado' : fmt(Q,3)+' J'}`
    ];
  }

  if (tipo === 'adiabatico') {
    // Q = 0; use PV^gamma = const
    const k = P0 * Math.pow(V0, GAMMA_AIR);
    // For visualization, choose a V2 as compression/expansion factor
    const V2 = V0 * 0.7; // compress to 70% as default
    const P2 = k / Math.pow(V2, GAMMA_AIR);
    const T2 = (P2 * V2) / (n * R);
    // Work W = (P1 V1 - P2 V2) / (gamma - 1)
    const W = (P0 * V0 - P2 * V2) / (GAMMA_AIR - 1);

    // generate curve between V2 and V0
    const steps = 120;
    const minV = Math.min(V0, V2) * 0.95;
    const maxV = Math.max(V0, V2) * 1.05;
    for (let i = 0; i <= steps; i++) {
      const V = minV + (maxV - minV) * (i / steps);
      const P = k / Math.pow(V, GAMMA_AIR);
      ptsPV.push({ x: V, y: P });
    }

    logLines = [
      `<b>Adiabático (Q = 0)</b>`,
      `Moles (n): ${fmt(n,4)} mol`,
      `Volumen final V₂ (sim.): ${fmt(V2,6)} m³`,
      `Presión final P₂: ${fmt(P2,4)} Pa`,
      `Temperatura final T₂: ${fmt(T2,4)} K`,
      `Trabajo W: ${fmt(W,3)} J`
    ];
  }

  // Mostrar resultados
  outEl.innerHTML = logLines.map(l => `<div>${l}</div>`).join('');

  // Dibujar la curva P-V con estilo "app moderna" + animación "simulador"
  drawPVAnimated(ptsPV);
}

/* -----------------------------
   FUNCION: dibuja P-V con animación
   usa chartPV (Chart.js) y hace dibujado progresivo
------------------------------ */
async function drawPVAnimated(points) {
  if (!chartPV) createPVChart();
  // ordenar por x (volumen) para dibujar bien
  points.sort((a,b) => a.x - b.x);

  // dataset estilo moderno
  const dataset = {
    label: 'Curva P-V',
    data: [], // se irá llenando
    borderColor: 'rgba(56,189,248,0.95)', // celeste brillante
    backgroundColor: function(context) {
      // pequeño degradado bajo curva
      const chart = context.chart;
      const {ctx, chartArea} = chart;
      if (!chartArea) return null;
      const gradient = ctx.createLinearGradient(0, chartArea.top, 0, chartArea.bottom);
      gradient.addColorStop(0, 'rgba(56,189,248,0.12)');
      gradient.addColorStop(1, 'rgba(56,189,248,0.02)');
      return gradient;
    },
    borderWidth: 3,
    pointRadius: 0,
    tension: 0.35
  };

  // limpia datasets y agrega dataset vacío
  chartPV.data.datasets = [dataset];
  chartPV.update();

  // animación: ir añadiendo puntos cada frame
  for (let i=0; i<points.length; i++) {
    dataset.data.push(points[i]);
    chartPV.update('none'); // update without default animation for speed
    await sleep(12); // control velocidad (simulador)
  }

  // una vez terminado, animar appearance final
  chartPV.update();
}

// util de espera
function sleep(ms) {
  return new Promise(res => setTimeout(res, ms));
}

/* -----------------------------
   MÓDULO: TRANSFERENCIA DE CALOR
   IDs esperados: calor-run, calor-material, calor-k, calor-area, calor-length, calor-TA, calor-TB, calor-results, chart-calor
   Implementa: Fourier estacionario (q = kA(TA-TB)/L) y modelo transitorio tipo lumped (Newton)
------------------------------ */

const calorBtn = document.getElementById('calor-run');
if (calorBtn) calorBtn.addEventListener('click', runCalor);

function runCalor() {
  const material = $('#calor-material').value;
  const area = Number($('#calor-area').value) || 0.01;
  const L = Number($('#calor-length').value) || 0.01;
  let k = null;
  if (material === 'personalizado') {
    k = Number($('#calor-k').value);
    if (!k || k <= 0) {
      $('#calor-results').innerHTML = `<p style="color:#ffb4a2">Ingrese conductividad válida.</p>`;
      return;
    }
  } else {
    k = MATERIALS[material].k;
  }
  const TA0 = Number($('#calor-TA').value);
  const TB0 = Number($('#calor-TB').value);

  if (isNaN(TA0) || isNaN(TB0)) {
    $('#calor-results').innerHTML = `<p style="color:#ffb4a2">Ingrese temperaturas A y B.</p>`;
    return;
  }

  // cálculo estacionario (Fourier)
  // q_dot (W) = k * A * (TA - TB) / L   (flujo total en W)
  const qdot = k * area * (TA0 - TB0) / L;

  // ahora simulación transitoria sencilla (modelo lumped para un bloque representativo)
  // asumimos masa m=1 kg, c=4180 J/kgK (aprox agua) para ver evolución; es didáctico.
  const m = 1.0;
  const c = 4180;
  // Suponemos que TA es la fuente caliente con pot flujo qdot entregado a TB
  // Modelaremos TB(t) donde qdot se agrega: dT/dt = qdot/(m c) - h*(TB - ambient)/(...). Para simplificar:
  const tmax = 30; // segundos de simulación
  const dt = 0.5;
  let t = 0;
  let TB = TB0;
  const points = [];
  // Efecto simple: TB recibe qdot distribuido por masa/capacidad
  while (t <= tmax) {
    // aproximación: dT = qdot/(m c) * dt (si qdot entrega energía al cuerpo)
    TB = TB + (qdot / (m * c)) * dt;
    points.push({ x: t, y: TB });
    t += dt;
  }

  $('#calor-results').innerHTML = `<div class="results-box">
    <div><b>Flujo térmico (estacionario):</b> ${fmt(qdot,3)} W</div>
    <div><b>Nota:</b> simulación transitoria con m=1 kg, c=4180 J/kgK (modelo simplificado para demo)</div>
  </div>`;

  // plotear con animación
  if (!chartCalor) createCalorChart();
  chartCalor.data.datasets = [{
    label: `Temperatura TB(t) — k=${k} W/mK`,
    data: points,
    borderColor: 'rgba(99,102,241,0.95)', // violeta/azul
    backgroundColor: 'rgba(99,102,241,0.12)',
    pointRadius: 2,
    tension: 0.25
  }];
  chartCalor.update();
}

/* -----------------------------
   MÓDULO: DILATACIÓN TÉRMICA
   IDs esperados: dil-run, dil-material, dil-alpha, dil-L0, dil-Ti, dil-Tf, dil-results, dil-table
   adicional: si quieres animación visual, añade en HTML un div con id="dil-bar-area" -> se crea dinámicamente
------------------------------ */
const dilBtn = document.getElementById('dil-run');
if (dilBtn) dilBtn.addEventListener('click', runDilatacion);

function runDilatacion() {
  let alpha = null;
  const material = $('#dil-material').value;
  if (material === 'personalizado') {
    alpha = Number($('#dil-alpha').value);
    if (!alpha || alpha <= 0) {
      $('#dil-results').innerHTML = `<p style="color:#ffb4a2">Ingrese α válido.</p>`;
      return;
    }
  } else {
    alpha = DIL_COEFF[material];
  }

  const L0 = Number($('#dil-L0').value) || 1.0;
  const Ti = Number($('#dil-Ti').value);
  const Tf = Number($('#dil-Tf').value);

  if (isNaN(Ti) || isNaN(Tf)) {
    $('#dil-results').innerHTML = `<p style="color:#ffb4a2">Ingrese temperaturas inicial y final.</p>`;
    return;
  }

  const dT = Tf - Ti;
  const dL = L0 * alpha * dT;
  const Lf = L0 + dL;

  $('#dil-results').innerHTML = `<div class="results-box">
    <div><b>Material:</b> ${material}</div>
    <div><b>α:</b> ${alpha.toExponential(3)} 1/°C</div>
    <div><b>ΔT:</b> ${fmt(dT,3)} °C</div>
    <div><b>ΔL:</b> ${fmt(dL,6)} m</div>
    <div><b>Longitud final:</b> ${fmt(Lf,6)} m</div>
  </div>`;

  // animación visual: crear barra si no existe
  let area = document.getElementById('dil-bar-area');
  if (!area) {
    area = document.createElement('div');
    area.id = 'dil-bar-area';
    area.style.marginTop = '12px';
    area.style.background = '#0b1220';
    area.style.padding = '12px';
    area.style.borderRadius = '8px';
    area.style.border = '1px solid rgba(255,255,255,0.04)';
    const container = $('.section#section-dilatacion') || $('#section-dilatacion');
    if (container) container.appendChild(area);
  }
  // clear and add bar
  area.innerHTML = '';
  const barCont = document.createElement('div');
  barCont.style.height = '36px';
  barCont.style.background = '#071127';
  barCont.style.borderRadius = '8px';
  barCont.style.position = 'relative';
  barCont.style.overflow = 'hidden';
  barCont.style.border = '1px solid rgba(255,255,255,0.04)';
  const bar = document.createElement('div');
  bar.style.height = '100%';
  bar.style.width = `${Math.min(500, Math.max(50, L0*100))}px`;
  bar.style.background = 'linear-gradient(90deg,#06b6d4,#60a5fa)';
  bar.style.transition = 'width 1.6s ease';
  bar.style.borderRadius = '6px';
  barCont.appendChild(bar);
  area.appendChild(barCont);

  // animate to final width relative
  const initialWidth = parseFloat(bar.style.width);
  const finalWidth = Math.min(500, Math.max(50, (Lf) * 100)); // escala visual
  // small delay to allow rendering
  setTimeout(() => { bar.style.width = finalWidth + 'px'; }, 80);
}

/* -----------------------------
   UTILIDADES: llenar tabla de dilatación (si la tabla existe)
------------------------------ */
function fillDilationTable() {
  const tbody = document.querySelector('#dil-table tbody');
  if (!tbody) return;
  tbody.innerHTML = '';
  const rows = [
    ['Aluminio', '23 × 10⁻⁶'],
    ['Acero', '12 × 10⁻⁶'],
    ['Vidrio', '9 × 10⁻⁶'],
    ['Cobre', '16 × 10⁻⁶'],
    ['Latón', '19 × 10⁻⁶'],
    ['Plomo', '29 × 10⁻⁶']
  ];
  rows.forEach(r => {
    const tr = document.createElement('tr');
    tr.innerHTML = `<td>${r[0]}</td><td>${r[1]}</td>`;
    tbody.appendChild(tr);
  });
}
fillDilationTable();

/* -----------------------------
   FINAL: mejoras UX y validaciones
------------------------------ */
// si el usuario elige personalizado para calor, mostrar input
$('#calor-material').addEventListener('change', () => {
  const val = $('#calor-material').value;
  $('#calor-custom').style.display = val === 'personalizado' ? 'block' : 'none';
});
// dilatación personalizado
$('#dil-material').addEventListener('change', () => {
  const val = $('#dil-material').value;
  $('#dil-custom').style.display = val === 'personalizado' ? 'block' : 'none';
});

/* -----------------------------
   Mensaje listo
------------------------------ */
console.log('script.js cargado — Módulos: procesos, calor, dilatación.');

/* --------------- FIN --------------- */