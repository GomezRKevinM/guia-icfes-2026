
// ════════════════════════════════════════
//  BANCO DE PREGUNTAS TIPO ICFES
// ════════════════════════════════════════
const QUESTIONS = {
  lc:[
    {id:'lc1',comp:'Comprensión · Nivel 2',
     ctx:`"La lectura no es un acto de decodificación de letras sino un proceso de construcción de significados. El lector activo no recibe pasivamente la información: la transforma, la cuestiona y la conecta con su experiencia previa. Por eso dos lectores del mismo texto pueden llegar a interpretaciones distintas y ambas ser válidas."`,
     stem:'De acuerdo con el texto, leer implica principalmente:',
     opts:['Identificar correctamente las letras y palabras del texto.','Memorizar la información para reproducirla fielmente.','Construir activamente significados relacionando el texto con los saberes del lector.','Seguir las instrucciones del autor sobre cómo interpretar el texto.'],
     ans:2,expl:'El texto afirma que leer es "un proceso de construcción de significados" en el que el lector "transforma y cuestiona" la información. Esto corresponde a C. Las opciones A y B describen lectura pasiva, y D contradice la idea de lector activo.'},
    {id:'lc2',comp:'Interpretación · Nivel 3',
     ctx:`"A diferencia de lo que se cree, el silencio en una conversación no siempre indica incomodidad. En muchas culturas asiáticas, el silencio es una señal de respeto y reflexión profunda. Quien calla está pensando con seriedad, no ignorando al interlocutor."`,
     stem:'La expresión "a diferencia de lo que se cree" cumple en el texto la función de:',
     opts:['Confirmar una creencia popular ampliamente aceptada.','Introducir una idea que contradice una percepción común.','Presentar datos estadísticos sobre culturas asiáticas.','Advertir que el texto no está basado en fuentes confiables.'],
     ans:1,expl:'La expresión anticipa que el texto va a contradecir una creencia generalizada. Es una estrategia discursiva para introducir perspectiva alternativa (B). No confirma la creencia (A), no presenta datos (C), ni cuestiona fuentes (D).'},
    {id:'lc3',comp:'Evaluación crítica · Nivel 4',
     ctx:`"Deberíamos prohibir el uso de redes sociales a menores de 16 años porque está comprobado que generan adicción. Además, todos los expertos están de acuerdo en que son perjudiciales para la salud mental. Y si no lo hacemos, las consecuencias serán devastadoras para toda la sociedad."`,
     stem:'El argumento anterior presenta una falla lógica porque:',
     opts:['Utiliza términos técnicos difíciles de entender.','Generaliza en exceso y apela a consecuencias exageradas sin evidencia específica.','Propone una solución demasiado moderada frente al problema.','Contradice estudios científicos publicados recientemente.'],
     ans:1,expl:'El argumento usa generalizaciones ("todos los expertos"), afirmaciones absolutas sin citar fuentes y amenazas vagas ("devastadoras"). Esto es falacia de generalización y apelación al miedo (B).'},
    {id:'lc4',comp:'Comprensión · Nivel 2',
     ctx:`AVISO: "Se solicita personal con experiencia mínima de 2 años en atención al cliente, manejo de herramientas ofimáticas y disponibilidad para trabajar fines de semana. Salario a convenir. Enviar hoja de vida a talentohumano@empresa.co antes del viernes 21."`,
     stem:'Una persona que NO cumple con todos los requisitos del aviso es:',
     opts:['Alguien con 3 años en ventas y disponibilidad los sábados.','Alguien con 2 años en servicio al cliente, sin disponibilidad los domingos.','Alguien con 5 años en atención al cliente, manejo de Excel y disponibilidad total.','Alguien con 1 año de experiencia en atención al cliente y dominio de Word.'],
     ans:3,expl:'El aviso exige mínimo 2 años de experiencia. La opción D describe a alguien con solo 1 año, por lo que incumple ese requisito. A, B y C cumplen el mínimo de 2 años.'},
    {id:'lc5',comp:'Interpretación · Nivel 3',
     ctx:`"El tiempo es el único recurso que, una vez gastado, no puede recuperarse. El dinero puede ganarse de nuevo, los amigos pueden reencontrarse, la salud puede restaurarse. Pero el tiempo que pasa, pasa para siempre."`,
     stem:'El propósito central de este texto es:',
     opts:['Explicar científicamente por qué el tiempo es irreversible.','Comparar el tiempo con otros recursos para resaltar su carácter irrecuperable.','Invitar al lector a ahorrar dinero y cuidar su salud.','Describir las diferencias entre el tiempo físico y el psicológico.'],
     ans:1,expl:'El texto usa comparación explícita (tiempo vs. dinero, amigos, salud) para destacar que solo el tiempo es irrecuperable. Propósito argumentativo-comparativo (B), no científico (A), ni sobre finanzas (C), ni filosófico (D).'},
    {id:'lc6',comp:'Evaluación crítica · Nivel 4',
     ctx:`EDITORIAL: "Las notas no miden la inteligencia real. Solo miden qué tan bien el estudiante reproduce lo que el profesor quiere. Los mejores empresarios del mundo, como Steve Jobs y Bill Gates, abandonaron la universidad, lo que demuestra que la educación formal es innecesaria para el éxito."`,
     stem:'La conclusión del editorial (que la educación formal es innecesaria) es débil porque:',
     opts:['Steve Jobs y Bill Gates no son empresarios reconocidos mundialmente.','Se basa en casos excepcionales sin considerar que la mayoría de personas exitosas sí completaron su educación.','No menciona empresarios colombianos, lo que hace el argumento irrelevante.','La inteligencia sí puede medirse con precisión mediante las notas.'],
     ans:1,expl:'El argumento comete la falacia de generalización inductiva débil: toma dos casos excepcionales para concluir algo universal. La opción B identifica esta falla correctamente. A es falso, C es irrelevante, y D contradice la premisa del texto.'}
  ],
  mat:[
    {id:'m1',comp:'Numérico-variacional · Nivel 2',ctx:'',
     stem:'Si f(x) = 3x² – 5x + 2, ¿cuál es el valor de f(2)?',
     opts:['A. 4','B. 0','C. 6','D. 8'],ans:0,
     expl:'f(2) = 3(4) – 5(2) + 2 = 12 – 10 + 2 = 4. Respuesta: A.'},
    {id:'m2',comp:'Numérico-variacional · Nivel 2',ctx:'',
     stem:'¿Para qué valor de x se cumple que 2x + 7 = 3x – 4?',
     opts:['x = 3','x = 11','x = –11','x = –3'],ans:1,
     expl:'2x + 7 = 3x – 4 → 7 + 4 = 3x – 2x → x = 11. Respuesta: B.'},
    {id:'m3',comp:'Geométrico-métrico · Nivel 2',ctx:'Un rectángulo tiene un perímetro de 48 cm. Su largo es el doble de su ancho.',
     stem:'¿Cuánto mide el área del rectángulo?',
     opts:['96 cm²','128 cm²','64 cm²','192 cm²'],ans:1,
     expl:'2(l + a) = 48 → l + a = 24. Como l = 2a: a = 8, l = 16. Área = 16 × 8 = 128 cm². Respuesta: B.'},
    {id:'m4',comp:'Aleatorio · Nivel 2',ctx:'En un grupo de 30 estudiantes, 18 aprobaron Matemáticas y 15 aprobaron Ciencias. 7 aprobaron ambas.',
     stem:'¿Cuántos estudiantes NO aprobaron ninguna de las dos materias?',
     opts:['4','3','7','2'],ans:0,
     expl:'Aprobaron al menos una = 18 + 15 – 7 = 26. No aprobaron ninguna = 30 – 26 = 4. Respuesta: A.'},
    {id:'m5',comp:'Aleatorio · Nivel 2',ctx:'Una bolsa tiene 5 bolas rojas, 3 azules y 2 verdes.',
     stem:'¿Cuál es la probabilidad de sacar aleatoriamente una bola que NO sea roja?',
     opts:['1/2','3/10','1/5','2/5'],ans:0,
     expl:'No rojas = 3 + 2 = 5. Total = 10. P = 5/10 = 1/2. Respuesta: A.'},
    {id:'m6',comp:'Numérico-variacional · Nivel 3',ctx:'Precios mensuales: enero $12.000, febrero $15.000, marzo $18.000, abril $21.000.',
     stem:'Si la tendencia lineal continúa, ¿cuál será el precio en junio?',
     opts:['$24.000','$27.000','$30.000','$25.000'],ans:1,
     expl:'Diferencia constante = $3.000 (progresión aritmética). Mayo = $24.000, junio = $27.000. Respuesta: B.'},
    {id:'m7',comp:'Geométrico-métrico · Nivel 2',ctx:'Triángulo rectángulo con un cateto de 6 cm e hipotenusa de 10 cm.',
     stem:'¿Cuánto mide el otro cateto?',
     opts:['4 cm','6 cm','8 cm','7 cm'],ans:2,
     expl:'Pitágoras: 6² + b² = 10² → b² = 64 → b = 8 cm. Respuesta: C.'}
  ],
  cn:[
    {id:'cn1',comp:'Biología · Uso comprensivo',ctx:'Una célula madre con 46 cromosomas se divide por mitosis.',
     stem:'¿Cuántos cromosomas tiene cada célula hija al finalizar la mitosis?',
     opts:['23 cromosomas, porque la célula se divide en dos partes iguales.','46 cromosomas, porque la mitosis conserva el número diploide.','92 cromosomas, porque los cromosomas se duplican antes de dividirse.','23 cromosomas, porque la mitosis equivale a la meiosis I.'],
     ans:1,expl:'La mitosis produce células hijas genéticamente idénticas a la madre, con el mismo número de cromosomas (2n = 46). La meiosis es la que reduce a la mitad. Respuesta: B.'},
    {id:'cn2',comp:'Química · Indagación',ctx:'Un estudiante mezcla vinagre con bicarbonato de sodio. Observa efervescencia y que la temperatura del recipiente desciende ligeramente.',
     stem:'Con base en estas observaciones, puede concluir que ocurrió:',
     opts:['Una reacción física, porque solo cambió la temperatura.','Una reacción endotérmica, porque se absorbió calor del entorno.','Una reacción exotérmica, porque hubo liberación de energía como gas.','Un cambio de estado sólido a gas directamente.'],
     ans:1,expl:'La efervescencia (CO₂) indica reacción química. La temperatura baja porque se absorbe calor del entorno: reacción endotérmica. Respuesta: B.'},
    {id:'cn3',comp:'Física · Explicación',ctx:'Un carro parte del reposo y alcanza 20 m/s en 5 segundos con aceleración constante.',
     stem:'¿Qué distancia recorre el carro en esos 5 segundos?',
     opts:['100 m','50 m','25 m','40 m'],
     ans:1,expl:'d = (v₀ + vf)/2 × t = (0+20)/2 × 5 = 50 m. También: a = 4 m/s², d = ½(4)(25) = 50 m. Respuesta: B.'},
    {id:'cn4',comp:'Biología · Indagación',ctx:'Investigadora planta 10 semillas idénticas con la misma tierra y agua. 5 bajo luz solar directa, 5 en oscuridad total. Mide el crecimiento al final.',
     stem:'¿Cuál es la variable independiente en este experimento?',
     opts:['El tipo de tierra en las macetas.','La cantidad de agua con que riega.','La cantidad de luz solar recibida por cada grupo.','El crecimiento en altura al final.'],
     ans:2,expl:'La variable independiente es la que el investigador manipula: la luz solar (solar vs. oscuridad). El crecimiento es la variable dependiente (D). Agua y tierra son variables controladas. Respuesta: C.'},
    {id:'cn5',comp:'Química · Nivel 3',ctx:'El sodio (Na) tiene número atómico Z=11 y pertenece al grupo 1 de la tabla periódica (metales alcalinos), período 3.',
     stem:'¿Cuántos electrones de valencia tiene el sodio y qué implica para su reactividad?',
     opts:['11 electrones de valencia; muy estable y poco reactivo.','1 electrón de valencia; tiende a cederlo y es muy reactivo.','3 electrones de valencia; puede ganar o ceder fácilmente.','8 electrones de valencia; capa de valencia completa.'],
     ans:1,expl:'Configuración Na: 2-8-1. Tiene 1 electrón en la capa de valencia, que cede fácilmente para alcanzar configuración de gas noble. Por eso los metales alcalinos son muy reactivos. Respuesta: B.'},
    {id:'cn6',comp:'Física · Uso comprensivo',ctx:'Primera ley de Newton (inercia): un objeto en reposo permanece en reposo y uno en movimiento continúa a velocidad constante, salvo que actúe una fuerza neta.',
     stem:'Un automóvil frena bruscamente y los pasajeros sin cinturón se desplazan hacia adelante. Esto se explica porque:',
     opts:['La fuerza del freno empuja a los pasajeros hacia adelante.','Los pasajeros tienden a continuar su movimiento por inercia mientras el auto se detiene.','La fricción entre asientos y pasajeros los impulsa hacia adelante.','La ley de Newton no aplica a personas, solo a objetos inanimados.'],
     ans:1,expl:'Cuando el auto frena, los pasajeros tienden a mantener su velocidad original (inercia) mientras el auto se desacelera. Eso los impulsa hacia adelante. Aplicación directa de la primera ley de Newton. Respuesta: B.'}
  ],
  soc:[
    {id:'s1',comp:'Historia Colombia · Nivel 2',ctx:'La Constitución Política de Colombia de 1991 reemplazó a la Constitución de 1886.',
     stem:'¿Cuál fue uno de los cambios más significativos introducidos por la Constitución de 1991?',
     opts:['La creación del cargo de presidente de la República.','El reconocimiento de Colombia como Estado Social de Derecho pluriétnico y multicultural.','La separación oficial de la Iglesia Católica del Estado por primera vez.','La eliminación del sistema electoral para elegir congresistas.'],
     ans:1,expl:'La Constitución de 1991 reconoció la diversidad étnica y cultural, consagró Colombia como Estado Social de Derecho y creó la tutela. La separación Iglesia-Estado es del siglo XIX. Respuesta: B.'},
    {id:'s2',comp:'Historia Universal · Nivel 3',ctx:'La Segunda Guerra Mundial se desarrolló entre 1939 y 1945, entre los Aliados y las Potencias del Eje.',
     stem:'¿Cuál fue una consecuencia directa del fin de la Segunda Guerra Mundial?',
     opts:['El inicio de la Revolución Francesa y la caída de la monarquía.','La creación de la ONU para mantener la paz mundial.','El descubrimiento de América y el inicio de la colonización.','La firma del Tratado de Versalles.'],
     ans:1,expl:'La ONU fue fundada en 1945 al terminar la IIGM, precisamente para evitar otro conflicto global. Las demás opciones corresponden a períodos históricos distintos. Respuesta: B.'},
    {id:'s3',comp:'Constitución · Nivel 2',ctx:'La acción de tutela está consagrada en el artículo 86 de la Constitución Política de Colombia de 1991.',
     stem:'¿Cuál es el propósito principal de la acción de tutela?',
     opts:['Solicitar la destitución de funcionarios corruptos.','Proteger de manera inmediata los derechos fundamentales cuando son vulnerados.','Demandar al Estado por daños económicos causados por obras públicas.','Elegir representantes para la Asamblea Constituyente.'],
     ans:1,expl:'La tutela es un mecanismo de protección inmediata de derechos fundamentales (vida, salud, educación, etc.) cuando son amenazados. Respuesta: B.'},
    {id:'s4',comp:'Geografía · Nivel 2',ctx:'Colombia se divide en seis grandes regiones naturales con características geográficas y culturales propias.',
     stem:'¿Cuál región natural de Colombia tiene mayor extensión territorial?',
     opts:['La región Andina','La región Caribe','La región Amazónica','La región Pacífica'],
     ans:2,expl:'La región Amazónica ocupa aproximadamente el 35% del territorio colombiano, siendo la más extensa. La región Andina es la más poblada pero no la más grande. Respuesta: C.'},
    {id:'s5',comp:'Historia Colombia · Nivel 3',ctx:'El Frente Nacional (1958–1974) fue un acuerdo entre liberales y conservadores para alternarse en la presidencia y repartirse los cargos públicos.',
     stem:'Una consecuencia negativa del Frente Nacional fue:',
     opts:['El fin definitivo de la violencia y la estabilización del país.','La exclusión de otros movimientos políticos y el surgimiento de grupos guerrilleros.','La integración económica de Colombia con mercados internacionales.','El fortalecimiento de la participación ciudadana.'],
     ans:1,expl:'El Frente Nacional excluyó a otros partidos del poder, lo que contribuyó al surgimiento de las FARC (1964) y el ELN (1965). Si bien terminó la violencia bipartidista, generó nuevas formas de conflicto. Respuesta: B.'},
    {id:'s6',comp:'Ciudadanía · Nivel 2',ctx:'Los mecanismos de participación ciudadana están consagrados en el artículo 103 de la Constitución de 1991.',
     stem:'¿Cuál de los siguientes ES un mecanismo de participación ciudadana?',
     opts:['El habeas corpus','El referendo','La acción de tutela','El recurso de apelación'],
     ans:1,expl:'El referendo es un mecanismo de participación ciudadana (junto con el plebiscito, la consulta popular, el cabildo abierto, la iniciativa legislativa y la revocatoria del mandato). Los demás son mecanismos jurídicos. Respuesta: B.'}
  ],
  ing:[
    {id:'i1',comp:'Grammar · Level A2',ctx:'',
     stem:'"She _____ to school every day by bus." Choose the correct option:',
     opts:['go','goes','going','is go'],ans:1,
     expl:'"She" = third person singular → simple present requires -s ending: "goes". Options A lacks -s, C is a gerund without auxiliary, D is ungrammatical. Answer: B.'},
    {id:'i2',comp:'Vocabulary · Level A2',ctx:'"I need to _____ my English before the exam. I will study every day."',
     stem:'Which word best completes the sentence?',
     opts:['forget','damage','improve','reduce'],ans:2,
     expl:'"Improve" = to get better, fits the study context. "Forget" (A) is opposite, "damage" (B) means to harm, "reduce" (D) means to decrease. Answer: C.'},
    {id:'i3',comp:'Reading · Level B1',ctx:`TEXT: "Recycling is one of the most effective ways to protect the environment. When people recycle paper, plastic, and glass, they reduce the amount of waste that goes to landfills. This process also saves energy because manufacturing products from recycled materials requires less energy than producing them from raw materials. Despite its clear benefits, many people still do not recycle regularly because they find it inconvenient."`,
     stem:'According to the text, why do many people not recycle regularly?',
     opts:['They do not know recycling is important.','Recycling is more expensive than throwing things away.','They find it inconvenient.','Recycling centers are too far from their homes.'],
     ans:2,expl:'The text explicitly states: "many people still do not recycle regularly because they find it inconvenient." Directly stated in the last sentence. Answer: C.'},
    {id:'i4',comp:'Grammar · Level B1',ctx:'"By the time I arrived at the party, all the food _____ already."',
     stem:'Which option correctly completes the sentence?',
     opts:['eat','had been eaten','was eating','will eat'],ans:1,
     expl:'The action (eating the food) was completed BEFORE another past action (arriving). This requires Past Perfect Passive: "had been eaten". Answer: B.'},
    {id:'i5',comp:'Reading · Level B1',ctx:`TEXT: "Social media has changed the way people communicate. While it allows people to stay connected with friends and family around the world, it can also lead to feelings of loneliness and anxiety. Studies show that spending more than 3 hours a day on social media is linked to higher levels of stress in teenagers."`,
     stem:'What is the main idea of the text?',
     opts:['Social media should be banned for teenagers.','Social media has both positive and negative effects on people.','Spending time on social media always makes people happy.','Teenagers are the only group affected by social media.'],
     ans:1,expl:'The text presents two contrasting ideas: connection (positive) and loneliness/anxiety (negative). The main idea balances both effects (B). Answer: B.'},
    {id:'i6',comp:'Grammar · Level B2',ctx:'"If I _____ more time, I would learn a new language."',
     stem:'Which option correctly completes the second conditional?',
     opts:['have','will have','had','had had'],ans:2,
     expl:'Second conditional (hypothetical present): if + past simple + would + infinitive. Correct form is "had" (past simple of "have"). "Had had" (D) = third conditional for past hypotheticals. Answer: C.'},
    {id:'i7',comp:'Vocabulary in context · Level B1',ctx:`TEXT: "The scientist made a remarkable discovery that could change medicine forever. After years of research, she finally found a way to eliminate a deadly virus."`,
     stem:'The word "remarkable" in the text is closest in meaning to:',
     opts:['ordinary','dangerous','extraordinary','simple'],ans:2,
     expl:'"Remarkable" = extraordinary, worthy of notice. Opposite of "ordinary" (A). In context it describes an impressive, significant discovery. Answer: C.'}
  ]
};

// ════════════════════════════════════════
//  LOCALSTORAGE — PERSISTENCIA
// ════════════════════════════════════════
const SK = 'icfes2026_v2';

function loadState() {
  try {
    const raw = localStorage.getItem(SK);
    const parsed = raw ? JSON.parse(raw) : {};
    return {
      answers: parsed.answers || {},
      tracker: parsed.tracker || {}
    };
  } catch(e) {
    return { answers:{}, tracker:{} };
  }
}

function saveState() {
  try { localStorage.setItem(SK, JSON.stringify(STATE)); } catch(e) {}
}

let STATE = loadState();

// ════════════════════════════════════════
//  COLORES POR MATERIA
// ════════════════════════════════════════
const COLOR = { lc:'var(--lec)', mat:'var(--mat)', cn:'var(--cien)', soc:'var(--soc)', ing:'var(--ing)' };
const CBGA  = { lc:'rgba(249,168,212,.12)', mat:'rgba(79,195,247,.12)', cn:'rgba(168,237,186,.12)', soc:'rgba(251,191,36,.12)', ing:'rgba(196,181,253,.12)' };

// ════════════════════════════════════════
//  RENDER PREGUNTAS
// ════════════════════════════════════════
function renderAll() {
  Object.keys(QUESTIONS).forEach(renderSub);
  updateGlobal();
}

function renderSub(sub) {
  const el = document.getElementById('qs-' + sub);
  el.innerHTML = '';
  QUESTIONS[sub].forEach((q, qi) => {
    const saved = STATE.answers[q.id];
    const done  = saved !== undefined;
    const right = saved === q.ans;

    const ctxHtml = q.ctx ? `<div class="qctx">${q.ctx}</div>` : '';

    const optsHtml = q.opts.map((opt, oi) => {
      const letters = ['A','B','C','D'];
      let cls = 'opt';
      if (done) {
        cls += ' dis';
        if (oi === q.ans)   cls += ' right';
        else if (oi === saved) cls += ' wrong';
      }
      const icon = done
        ? (oi === q.ans ? '<span class="oicon">✓</span>' : (oi === saved ? '<span class="oicon">✗</span>' : ''))
        : '';
      // Strip leading "A. " etc from legacy entries
      const txt = opt.replace(/^[A-D]\.\s*/,'');
      return `<div class="${cls}" onclick="answer('${sub}','${q.id}',${oi})">
        <div class="oletter">${letters[oi]}</div>
        <div class="otext">${txt}</div>${icon}</div>`;
    }).join('');

    const fbCls = done ? (right ? 'okfb' : 'badfb') : '';
    const fbTitle = done ? (right ? '✓ ¡Correcto!' : '✗ Incorrecto') : '';

    el.innerHTML += `
      <div class="qcard ${done?(right?'ok':'bad'):''}" id="qc-${q.id}">
        <div class="qmeta">
          <span class="qnum">PREGUNTA ${qi+1}</span>
          <span class="qcomp" style="background:${CBGA[sub]};color:${COLOR[sub]}">${q.comp}</span>
        </div>
        <div class="qbody">${ctxHtml}<div class="qstem">${q.stem}</div></div>
        <div class="opts">${optsHtml}</div>
        <div class="fbbox ${fbCls} ${done?'show':''}" id="fb-${q.id}">
          <strong>${fbTitle}</strong>
          <div class="expl">${done ? q.expl : ''}</div>
        </div>
      </div>`;
  });
  updateScoreBar(sub);
}

function answer(sub, qId, idx) {
  if (STATE.answers[qId] !== undefined) return;
  STATE.answers[qId] = idx;
  saveState();
  renderSub(sub);
  updateGlobal();
}

function resetSub(sub) {
  if (!confirm('¿Reiniciar todas las respuestas de ' + sub.toUpperCase() + '?')) return;
  QUESTIONS[sub].forEach(q => delete STATE.answers[q.id]);
  saveState();
  renderSub(sub);
  updateGlobal();
}

// ════════════════════════════════════════
//  BARRAS DE PUNTAJE
// ════════════════════════════════════════
function updateScoreBar(sub) {
  const qs  = QUESTIONS[sub];
  const ans = qs.filter(q => STATE.answers[q.id] !== undefined).length;
  const cor = qs.filter(q => STATE.answers[q.id] === q.ans).length;
  const tot = qs.length;
  const pct = ans ? Math.round(cor/ans*100) : 0;

  document.getElementById('sc-' + sub).textContent = `${cor}/${ans}`;
  document.getElementById('sf-' + sub).style.width  = pct + '%';
  document.getElementById('sd-' + sub).textContent  =
    ans === 0 ? 'Responde para ver tu progreso'
    : ans < tot ? `${ans} de ${tot} respondidas · ${pct}% acierto`
    : pct >= 80 ? `✓ Excelente: ${pct}% de acierto`
    : pct >= 60 ? `📈 Bien: ${pct}% — sigue practicando`
    : `📚 Refuerza más: ${pct}% de acierto`;
}

function updateGlobal() {
  const subs = ['lc','mat','cn','soc','ing'];
  let total = 0, count = 0;
  subs.forEach(sub => {
    const qs  = QUESTIONS[sub];
    const ans = qs.filter(q => STATE.answers[q.id] !== undefined).length;
    const cor = qs.filter(q => STATE.answers[q.id] === q.ans).length;
    if (!ans) {
      document.getElementById('pct-'+sub).textContent = '—';
      document.getElementById('bar-'+sub).style.width = '0%';
      return;
    }
    const pct = Math.round(cor/ans*100);
    document.getElementById('pct-'+sub).textContent = pct+'%';
    document.getElementById('bar-'+sub).style.width  = pct+'%';
    total += pct; count++;
  });
  const el = document.getElementById('globalEst');
  el.textContent = count ? Math.round(total/count/100*500) + ' / 500' : '—';
}

// ════════════════════════════════════════
//  TABS
// ════════════════════════════════════════
function switchTab(id, btn) {
  document.querySelectorAll('.tab-panel').forEach(p => p.classList.remove('active'));
  document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
  document.getElementById('panel-'+id).classList.add('active');
  btn.classList.add('active');
}

// ════════════════════════════════════════
//  PLAN
// ════════════════════════════════════════
function showPlan(id, btn) {
  document.querySelectorAll('.plan-body').forEach(p => p.classList.remove('active'));
  document.querySelectorAll('.plan-btn').forEach(b => b.classList.remove('active'));
  document.getElementById('plan-'+id).classList.add('active');
  btn.classList.add('active');
}

// ════════════════════════════════════════
//  TRACKER
// ════════════════════════════════════════
function initTracker() {
  document.querySelectorAll('.tcard').forEach(card => {
    if (STATE.tracker[card.dataset.id]) card.classList.add('done');
  });
  updatePBar();
}

function toggleTracker(card) {
  const id = card.dataset.id;
  STATE.tracker[id] = !STATE.tracker[id];
  if (!STATE.tracker[id]) delete STATE.tracker[id];
  card.classList.toggle('done', !!STATE.tracker[id]);
  saveState();
  updatePBar();
}

function updatePBar() {
  const total = document.querySelectorAll('.tcard').length;
  const done  = Object.keys(STATE.tracker).length;
  const pct   = Math.round(done/total*100);
  document.getElementById('pbarText').textContent = `${done} de ${total} tareas completadas`;
  document.getElementById('pbarPct').textContent  = pct + '%';
  document.getElementById('pbarFill').style.width = pct + '%';
}

function clearAllProgress() {
  if (!confirm('¿Borrar TODO el progreso guardado (respuestas + checklist)? Esta acción no puede deshacerse.')) return;
  STATE = { answers:{}, tracker:{} };
  saveState();
  initTracker();
  renderAll();
  alert('Progreso borrado. ¡Empieza de nuevo con más fuerza!');
}

// ════════════════════════════════════════
//  NAV ACTIVO AL SCROLL
// ════════════════════════════════════════
const allSec = document.querySelectorAll('section[id]');
window.addEventListener('scroll', () => {
  let cur = '';
  allSec.forEach(s => { if (scrollY >= s.offsetTop - 90) cur = s.id; });
  document.querySelectorAll('nav a').forEach(a =>
    a.classList.toggle('active', a.getAttribute('href') === '#' + cur));
}, { passive: true });

// ════════════════════════════════════════
//  INIT
// ════════════════════════════════════════
renderAll();
initTracker();
