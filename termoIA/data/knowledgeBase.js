// ======================================================================
// BASE DE CONOCIMIENTO DE TERMO IA
// ======================================================================

const knowledgeBase = [
  // ---------------- FUNDAMENTOS ----------------
  {
    id: "intro",
    topic: "¿Qué es la Termodinámica?",
    category: "fundamentos",
    level: "básico",
    keywords: [
      "que es la termodinamica",
      "qué es la termodinámica",
      "definicion de termodinamica",
      "definición de termodinámica",
      "introduccion a la termodinamica",
      "introducción a la termodinámica"
    ],
    answer: `
La termodinámica es la rama de la física que estudia cómo se transforma la energía en los sistemas macroscópicos, 
especialmente en forma de calor y trabajo. No se preocupa por el detalle de cada molécula, sino por el comportamiento 
global del sistema (presión, temperatura, volumen, energía interna, etc.).

Ideas clave:
- Analiza sistemas formados por una gran cantidad de moléculas.
- Estudia transferencias de energía: calor (Q) y trabajo (W).
- Se apoya en leyes experimentales: Ley Cero, Primera, Segunda y Tercera.
- Permite entender motores térmicos, refrigeradores, calderas, procesos industriales, etc.

En resumen:
La termodinámica responde preguntas como “¿cuánta energía entra y sale?”, “¿cuánto trabajo puede producir un sistema?”, 
“¿por qué algunos procesos son irreversibles?”, “¿qué tan eficiente puede ser una máquina térmica?”.`
  },

  {
    id: "sistemas",
    topic: "Sistemas termodinámicos y entorno",
    category: "fundamentos",
    level: "básico",
    keywords: [
      "sistema termodinamico",
      "sistema termodinámico",
      "entorno",
      "sistema abierto",
      "sistema cerrado",
      "sistema aislado",
      "frontera"
    ],
    answer: `
Un sistema termodinámico es la porción del universo que seleccionamos para estudiar. Todo lo que está fuera del sistema 
se llama entorno. La frontera es la superficie (real o imaginaria) que separa sistema y entorno.

Tipos de sistemas:
- Sistema abierto: intercambia materia y energía con el entorno.
- Sistema cerrado: no intercambia materia, pero sí energía (calor y/o trabajo).
- Sistema aislado: no intercambia ni materia ni energía (modelo ideal).

En termodinámica estudiamos cómo cambian las variables de estado (P, V, T, U, S, etc.) del sistema cuando se producen 
transferencias de calor y trabajo con el entorno.`
  },

  {
    id: "variables_estado",
    topic: "Variables de estado y funciones de estado",
    category: "fundamentos",
    level: "intermedio",
    keywords: [
      "variable de estado",
      "variables de estado",
      "funcion de estado",
      "función de estado",
      "estado termodinamico",
      "presion volumen temperatura"
    ],
    answer: `
Las variables de estado describen el estado macroscópico de un sistema. Ejemplos típicos:
- Presión (P)
- Volumen (V)
- Temperatura (T)
- Energía interna (U)
- Entalpía (H)
- Entropía (S)

Una función de estado es una magnitud que depende solo del estado inicial y final, no del camino. 
Ejemplos: U, H, S, P, V, T.

En cambio, el calor (Q) y el trabajo (W) dependen del proceso (del camino), por eso se consideran cantidades de proceso.

Conclusión:
- El estado termodinámico se fija con suficientes variables de estado.
- Las funciones de estado permiten analizar procesos sin conocer todos los detalles del camino.`
  },

  // ---------------- LEY CERO / TEMPERATURA ----------------
  {
    id: "ley0",
    topic: "Ley Cero de la Termodinámica y temperatura",
    category: "leyes",
    level: "básico",
    keywords: [
      "ley cero",
      "ley 0",
      "equilibrio termico",
      "equilibrio térmico",
      "temperatura",
      "termometro",
      "termómetro"
    ],
    answer: `
La Ley Cero de la Termodinámica establece la base para el concepto de temperatura.

Enunciado:
Si un sistema A está en equilibrio térmico con un sistema B, y B está en equilibrio térmico con un sistema C, 
entonces A y C también están en equilibrio térmico entre sí.

Equilibrio térmico: no hay flujo neto de calor entre los sistemas (están a la misma temperatura).

Gracias a la Ley Cero, tiene sentido usar un termómetro: si el termómetro marca la misma lectura en dos cuerpos,
podemos decir que están a la misma temperatura.`
  },

  // ---------------- PRIMERA LEY ----------------
  {
    id: "energia_interna",
    topic: "Energía interna U",
    category: "primera_ley",
    level: "intermedio",
    keywords: [
      "energia interna",
      "energía interna",
      "U energia interna",
      "energia microscópica"
    ],
    answer: `
La energía interna U de un sistema es la energía asociada al movimiento y a las interacciones de sus partículas 
(a nivel microscópico). Incluye:
- Energía cinética microscópica (movimiento de moléculas).
- Energía potencial microscópica (interacciones entre moléculas).

En un gas ideal, la energía interna depende solo de la temperatura:
U = U(T)

Cuando un sistema intercambia calor Q y trabajo W con el entorno, su energía interna cambia en ΔU, 
y la Primera Ley relaciona estos términos.`
  },

  {
    id: "trabajo_calor",
    topic: "Calor (Q) y trabajo (W)",
    category: "primera_ley",
    level: "intermedio",
    keywords: [
      "calor",
      "trabajo",
      "trabajo termodinamico",
      "trabajo termodinámico",
      "energia como calor",
      "energia como trabajo"
    ],
    answer: `
En termodinámica:
- Calor (Q): energía que se transfiere debido a una diferencia de temperatura entre sistema y entorno.
- Trabajo (W): energía transferida cuando una fuerza actúa a lo largo de un desplazamiento (por ejemplo, 
  al mover un pistón).

Convención de signos (común en física):
- Q > 0: el sistema recibe calor.
- W > 0: el sistema realiza trabajo sobre el entorno.

Trabajo de expansión:
Para un proceso cuasiestático:
W = ∫ P dV

El trabajo es el área bajo la curva en el diagrama P–V.`
  },

  {
    id: "ley1",
    topic: "Primera Ley de la Termodinámica",
    category: "leyes",
    level: "intermedio",
    keywords: [
      "primera ley",
      "1ra ley",
      "1° ley",
      "primera ley de la termodinamica",
      "Δu = q - w",
      "du = q - w"
    ],
    answer: `
La Primera Ley de la Termodinámica expresa la conservación de la energía para un sistema.

Para un sistema cerrado:
ΔU = Q - W

Donde:
- ΔU: cambio de energía interna.
- Q: calor transferido al sistema (Q > 0 si entra).
- W: trabajo realizado por el sistema (W > 0 si sale hacia el entorno).

Interpretación:
La energía no se crea ni se destruye, solo se transforma. El calor suministrado al sistema se reparte en:
- Aumentar su energía interna (ΔU).
- Realizar trabajo sobre el entorno (W).

Ejemplo:
Un gas recibe Q = 800 J de calor y realiza W = 300 J de trabajo:
ΔU = 800 - 300 = 500 J
La energía interna aumenta 500 J.`
  },

  // ---------------- PROCESOS ----------------
  {
    id: "procesos_basicos",
    topic: "Procesos isotérmico, isobárico, isocórico y adiabático",
    category: "procesos",
    level: "intermedio",
    keywords: [
      "proceso isoter",
      "proceso isotérmico",
      "isotermico",
      "isobárico",
      "isobarico",
      "isocorico",
      "isocórico",
      "isovolumetrico",
      "adiabatico",
      "adiabático",
      "procesos termodinamicos"
    ],
    answer: `
Procesos termodinámicos ideales para gases:

1) Proceso isotérmico (T = constante)
- La temperatura se mantiene constante.
- En un gas ideal, ΔU ≈ 0 ⇒ Q ≈ W.
- Ejemplo: expansión lenta en contacto con un baño térmico.

2) Proceso isobárico (P = constante)
- La presión se mantiene constante.
- El trabajo es W = P·ΔV.
- Se relaciona el calor con el calor específico a presión constante C_p.

3) Proceso isocórico o isovolumétrico (V = constante)
- El volumen permanece fijo ⇒ ΔV = 0 ⇒ W = 0.
- Todo el calor modifica la energía interna: ΔU = Q.

4) Proceso adiabático (Q = 0)
- No hay transferencia de calor (pared adiabática).
- Por Primera Ley: ΔU = -W.
- Para un gas ideal reversible: P·V^γ = constante y T·V^(γ-1) = constante (γ = C_p / C_v).`
  },

  {
    id: "gas_ideal",
    topic: "Gas ideal y ecuación de estado",
    category: "gases",
    level: "básico",
    keywords: [
      "gas ideal",
      "pv = nrt",
      "ecuacion de estado",
      "ecuación de estado",
      "ley de los gases ideales"
    ],
    answer: `
Un gas ideal es un modelo en el que:
- Las moléculas no se atraen ni se repelen (solo chocan).
- Los choques son elásticos.
- El volumen propio de las moléculas es despreciable.

Ecuación de estado:
P · V = n · R · T

Donde:
- P: presión (Pa)
- V: volumen (m³)
- n: número de moles
- R: 8,314 J/mol·K
- T: temperatura absoluta (K)

Esta ecuación permite relacionar P, V y T en muchos ejercicios de termodinámica básica.`
  },

  {
    id: "entalpia",
    topic: "Entalpía H",
    category: "primera_ley",
    level: "intermedio",
    keywords: [
      "entalpia",
      "entalpía",
      "h = u + pv",
      "h = u+pv"
    ],
    answer: `
La entalpía H se define como:
H = U + P·V

Es una función de estado útil en procesos a presión constante. En muchos casos:
Q_p = ΔH
(es decir, el calor intercambiado a presión constante es igual al cambio de entalpía).

Ejemplo:
En una vaporización a presión constante, el calor absorbido es igual al cambio de entalpía de vaporización.`
  },

  // ---------------- SEGUNDA LEY / ENTROPÍA ----------------
  {
    id: "segunda_ley",
    topic: "Segunda Ley de la Termodinámica",
    category: "leyes",
    level: "intermedio",
    keywords: [
      "segunda ley",
      "2da ley",
      "2° ley",
      "segunda ley de la termodinamica",
      "irreversibilidad",
      "proceso irreversible"
    ],
    answer: `
La Segunda Ley introduce la noción de dirección de los procesos y el concepto de entropía.

Enunciados típicos:
- Enunciado de Kelvin-Planck: es imposible construir una máquina térmica que, en un ciclo, convierta todo el calor 
  absorbido de un foco caliente en trabajo; siempre debe rechazarse algo de calor a un foco frío.
- Enunciado de Clausius: es imposible un proceso cuya única consecuencia sea transferir calor de un cuerpo frío a uno caliente.

Conclusión:
- No todos los procesos compatibles con la Primera Ley son físicamente posibles.
- Los procesos reales tienen una dirección preferente (son irreversibles).`
  },

  {
    id: "entropia",
    topic: "Entropía S",
    category: "leyes",
    level: "avanzado",
    keywords: [
      "entropia",
      "entropía",
      "delta s",
      "Δs",
      "ds = dq_rev/t"
    ],
    answer: `
La entropía S es una función de estado que mide la “dispersión” de la energía o el número de microestados accesibles.

Para un proceso reversible:
dS = δQ_rev / T

Para un cambio finito reversible:
ΔS = ∫(δQ_rev / T)

Segunda Ley en términos de entropía:
- Para un sistema aislado: ΔS ≥ 0
  - Si ΔS = 0 → el proceso es reversible.
  - Si ΔS > 0 → el proceso es irreversible.

Esto explica por qué ciertos fenómenos solo ocurren de forma espontánea en un sentido (ej. difusión de calor, mezcla de gases).`
  },

  // ---------------- TERCERA LEY ----------------
  {
    id: "ley3",
    topic: "Tercera Ley de la Termodinámica",
    category: "leyes",
    level: "avanzado",
    keywords: [
      "tercera ley",
      "3ra ley",
      "3° ley",
      "cero absoluto"
    ],
    answer: `
La Tercera Ley de la Termodinámica se refiere al comportamiento de la entropía a temperaturas muy bajas.

Enunciado (forma cualitativa):
Al acercarse la temperatura de un sistema al cero absoluto (0 K), la entropía de un cristal perfecto tiende a un valor mínimo 
(idealmente cero).

Consecuencias:
- No se puede alcanzar exactamente el cero absoluto mediante un número finito de procesos.
- Proporciona un valor de referencia para definir entropías absolutas.`
  },

  // ---------------- CICLO CARNOT / MÁQUINAS ----------------
  {
    id: "carnot",
    topic: "Ciclo de Carnot y eficiencia máxima",
    category: "ciclos",
    level: "intermedio",
    keywords: [
      "ciclo de carnot",
      "carnot",
      "eficiencia de carnot",
      "eficiencia maxima",
      "máquina térmica ideal",
      "maquina termica ideal"
    ],
    answer: `
El ciclo de Carnot es un ciclo teórico reversible que representa la máxima eficiencia posible de una máquina térmica
que opera entre dos focos de calor.

Eficiencia de Carnot:
η = 1 - (T_fría / T_caliente)

Las temperaturas se miden en Kelvin.

Resumen del ciclo (gas ideal):
1) Expansión isotérmica a T_caliente.
2) Expansión adiabática hasta T_fría.
3) Compresión isotérmica a T_fría.
4) Compresión adiabática hasta T_caliente.

Ninguna máquina real puede superar la eficiencia de Carnot entre las mismas temperaturas de foco caliente y frío.`
  },

  {
    id: "maquina_termica",
    topic: "Máquina térmica y eficiencia",
    category: "ciclos",
    level: "intermedio",
    keywords: [
      "maquina termica",
      "máquina térmica",
      "eficiencia termica",
      "eficiencia térmica",
      "rendimiento termico"
    ],
    answer: `
Una máquina térmica es un dispositivo que opera en un ciclo, absorbiendo calor de un foco caliente, produciendo trabajo
y cediendo calor a un foco frío.

Notación:
- Q_H: calor absorbido del foco caliente.
- Q_C: calor cedido al foco frío.
- W: trabajo neto realizado por el sistema.

Conservación de la energía:
W = Q_H - Q_C

Eficiencia térmica:
η = W / Q_H = (Q_H - Q_C) / Q_H = 1 - (Q_C / Q_H)

Por la Segunda Ley, Q_C nunca es cero en una máquina real ⇒ η < 1.`
  },

  // ---------------- CAMBIOS DE FASE ----------------
  {
    id: "cambios_fase",
    topic: "Cambios de fase y calor latente",
    category: "cambios_fase",
    level: "básico",
    keywords: [
      "cambio de fase",
      "cambios de fase",
      "calor latente",
      "fusion",
      "fusión",
      "vaporizacion",
      "vaporización",
      "sublimacion",
      "sublimación"
    ],
    answer: `
Un cambio de fase es la transformación de una sustancia de un estado de agregación a otro 
(sólido, líquido, gas) debido a transferencia de calor.

Durante un cambio de fase:
- La temperatura permanece constante (para una presión dada).
- El calor absorbido o cedido se emplea en romper o formar enlaces, no en cambiar T.

Calor latente:
Q = m · L

Donde:
- Q: calor intercambiado.
- m: masa de la sustancia.
- L: calor latente (de fusión, vaporización, etc.).

Ejemplo:
Para fundir hielo a 0 °C y obtener agua a 0 °C se debe suministrar calor de fusión sin que la temperatura cambie.`
  }
];

// ======================================================================
// BANCO DE EJERCICIOS PARA GENERAR / RESOLVER
// ======================================================================

const exerciseBank = [
  {
    tags: ["primera ley", "energia interna"],
    question: `
Un gas ideal recibe 600 J de calor y realiza 250 J de trabajo sobre el entorno.
¿Cuál es el cambio de energía interna del sistema?`,
    solution: `
Datos:
Q = 600 J (entra calor al sistema)
W = 250 J (trabajo realizado por el sistema)

Primera Ley:
ΔU = Q - W

Reemplazando:
ΔU = 600 J - 250 J = 350 J

Interpretación:
La energía interna del sistema aumenta en 350 J.`
  },
  {
    tags: ["gas ideal", "pv=nrt"],
    question: `
1,5 moles de un gas ideal ocupan un volumen de 0,03 m³ a una temperatura de 300 K.
Calcula la presión del gas. Usa R ≈ 8,314 J/mol·K.`,
    solution: `
Datos:
n = 1,5 mol
V = 0,03 m³
T = 300 K
R ≈ 8,314 J/mol·K

Ecuación de estado:
P · V = n · R · T

Despejando P:
P = (n · R · T) / V

Cálculo aproximado:
P ≈ (1,5 · 8,314 · 300) / 0,03
P ≈ 1,25 × 10^5 Pa

La presión es del orden de la presión atmosférica.`
  },
  {
    tags: ["calor latente", "cambio de fase"],
    question: `
Se desea fundir 0,8 kg de hielo a 0 °C para convertirlo en agua a 0 °C.
Si el calor latente de fusión del agua es L = 334 kJ/kg, ¿cuánto calor se necesita?`,
    solution: `
Datos:
m = 0,8 kg
L = 334 kJ/kg = 334000 J/kg

Fórmula:
Q = m · L

Reemplazando:
Q = 0,8 · 334000 = 267200 J

Respuesta:
Se requieren 2,672 × 10^5 J de calor para fundir el hielo sin cambiar la temperatura.`
  },
  {
    tags: ["proceso isoter", "isotermico", "trabajo"],
    question: `
Un mol de gas ideal se expande isotérmicamente desde 5,0 L hasta 10,0 L a 300 K.
Calcula el trabajo realizado si el proceso es reversible (R = 8,314 J/mol·K).`,
    solution: `
Datos:
n = 1 mol
T = 300 K
V_i = 5,0 L = 5,0 × 10^-3 m³
V_f = 10,0 L = 1,0 × 10^-2 m³
R = 8,314 J/mol·K

Proceso isotérmico reversible:
W = n R T ln(V_f / V_i)

Cálculo:
W = 1 · 8,314 · 300 · ln( (1,0 × 10^-2) / (5,0 × 10^-3) )
W = 2494,2 · ln(2)
ln(2) ≈ 0,693

W ≈ 2494,2 · 0,693 ≈ 1,73 × 10^3 J

El trabajo aproximado es 1,7 × 10^3 J.`
  }
];
