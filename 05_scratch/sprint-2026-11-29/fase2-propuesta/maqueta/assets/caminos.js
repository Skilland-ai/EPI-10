/* EPI10 · web «elige tu camino» · maqueta de concepto (29 nov 2026)
   EL GRAFO DE CAMINOS. Cada nodo es una lista ordenada de piezas del catálogo y las opciones que abre.
   Es el mismo contrato que usaría la IA en la web real: elige nodo (o compone piezas) y el motor las pinta.
   Los textos son de ejemplo: los escribe y los aprueba el equipo de EPI10. Nada aquí es una declaración de salud. */

window.AREAS = {
  descanso:   { nombre: "Descanso",            icono: "i-descanso",       formula: "Nocticum",  foco: "descanso",
                idea: "Dormir bien no depende solo de ti, ni solo de tus genes.",
                traes: "Tu genética influye en cómo regulas el sueño y en cómo te sienta, por ejemplo, la cafeína.",
                haces: "La hora de la cena, las pantallas y la temperatura del dormitorio pesan tanto como tus genes.",
                habitos: ["Cena ligera y pronto", "Pantallas fuera media hora antes", "Dormitorio fresco y a oscuras"] },
  energia:    { nombre: "Energía y vitalidad", icono: "i-estres",         formula: "Forticum",  foco: "rendimiento y vitalidad",
                idea: "El cansancio tiene muchas causas. Lo primero es saber cuál es la tuya.",
                traes: "Tu genética orienta cómo aprovechas algunos nutrientes y cómo respondes al esfuerzo.",
                haces: "Lo que comes, cuánto te mueves y cómo gestionas el estrés deciden el resultado.",
                habitos: ["Desayuno con proteína", "Moverte cada día", "Pausas cortas en la jornada"] },
  articular:  { nombre: "Articulaciones",      icono: "i-movimiento",     formula: "Inarticum", foco: "movilidad articular",
                idea: "Moverte con comodidad es cosa de carga, de descanso y de constancia.",
                traes: "Tu genética describe tendencias de tu tejido conectivo. No las cambia nada.",
                haces: "El tipo de ejercicio, el peso y la recuperación sí están en tu mano.",
                habitos: ["Fuerza suave dos días", "Calentar antes de entrenar", "Alternar impacto y descanso"] },
  musculo:    { nombre: "Músculo y hueso",     icono: "i-hueso",          formula: "Lesinot",   foco: "sistema musculoesquelético",
                idea: "El músculo y el hueso se cuidan toda la vida, no solo en el gimnasio.",
                traes: "Tu genética orienta tu respuesta al entrenamiento de fuerza.",
                haces: "Entrenar fuerza y repartir la proteína es lo que más cuenta.",
                habitos: ["Fuerza dos días por semana", "Proteína en cada comida", "Sol y aire libre"] },
  metabolismo:{ nombre: "Metabolismo",         icono: "i-nutricion",      formula: "Lipix",     foco: "equilibrio metabólico",
                idea: "Cada cuerpo gestiona las grasas y los azúcares a su manera.",
                traes: "Tu genética describe cómo procesas algunos nutrientes.",
                haces: "Tu forma de comer y de moverte marca la diferencia día a día.",
                habitos: ["Pescado dos veces por semana", "Legumbres dos veces", "Caminar después de comer"] },
  celular:    { nombre: "Protección celular",  icono: "i-escudo",         formula: "Oxinot",    foco: "protección celular",
                idea: "Tus células se defienden solas. Tus hábitos les ponen el trabajo fácil o difícil.",
                traes: "Tu genética describe tu capacidad antioxidante de partida.",
                haces: "Fruta y verdura, no fumar y dormir bien son tu primera defensa.",
                habitos: ["Cinco raciones de fruta y verdura", "Sin tabaco", "Dormir lo que necesitas"] }
};

window.NODOS = {
  inicio: {
    etiqueta: "Inicio",
    opciones: [
      { a: "gemelo",   icono: "i-capas",        texto: "Qué es mi gemelo digital",   nota: "La idea, en un minuto" },
      { a: "preocupa", icono: "i-diana",        texto: "Me preocupa algo concreto",  nota: "Descanso, energía, articulaciones…" },
      { a: "farmacia", icono: "i-bolsa",        texto: "Vengo de la farmacia",       nota: "Me han hablado de EPI10" },
      { a: "tengo",    icono: "i-genetica",     texto: "Ya tengo un test genético",  nota: "Quiero sacarle partido" }
    ]
  },

  gemelo: {
    etiqueta: "Gemelo digital",
    piezas: [
      { pieza: "idea", sobre: "Tu gemelo digital", titulo: "Un perfil vivo de ti, hecho con tus datos.",
        texto: "No es un avatar ni una predicción. Es la suma ordenada de lo que traes y de lo que haces, que un profesional de EPI10 lee contigo y que se actualiza cuando tú cambias." },
      { pieza: "capas" },
      { pieza: "pasos", titulo: "Cómo se construye", pasos: [
          ["Te conocemos", "Un test genético y un cuestionario de hábitos. La genética se mide una vez."],
          ["Lo convertimos en tres prioridades", "Un informe visual que revisa un profesional. Sin tochos."],
          ["Tu plan se mueve contigo", "Cada revisión actualiza tu gemelo. Lo que haces cambia el resultado."]
        ] },
      { pieza: "aviso" }
    ],
    opciones: [
      { a: "preocupa", texto: "Ver qué puede decirme en mi caso" },
      { a: "empezar",  texto: "Cómo se empieza" },
      { a: "tengo",    texto: "Ya tengo un test genético" }
    ]
  },

  preocupa: {
    etiqueta: "Qué te preocupa",
    piezas: [
      { pieza: "idea", sobre: "Empieza por lo tuyo", titulo: "¿Qué te gustaría entender mejor?",
        texto: "Elige un área. Te contamos qué depende de tus genes, qué depende de ti y qué hace EPI10 ahí." },
      { pieza: "areas" }
    ]
  },

  farmacia: {
    etiqueta: "Farmacia",
    piezas: [
      { pieza: "idea", sobre: "Desde tu farmacia", titulo: "Tu farmacia es la puerta. Aquí está el resto.",
        texto: "Si te han hablado de EPI10 en el mostrador o tienes una de nuestras fórmulas en la mano, aquí puedes ver qué hay detrás: quién la formula, con qué principios activos y con qué estudios." },
      { pieza: "formulas" },
      { pieza: "farmacia" }
    ],
    opciones: [
      { a: "gemelo",  texto: "Qué es eso del gemelo digital" },
      { a: "empezar", texto: "Me han hablado del test" }
    ]
  },

  tengo: {
    etiqueta: "Ya tengo un test",
    piezas: [
      { pieza: "idea", sobre: "Ya tienes tus datos", titulo: "No hace falta repetir el test.",
        texto: "Si ya te hiciste un test genético, lo que te falta no son datos: es alguien que los lea junto a tus hábitos y los convierta en un plan corto." },
      { pieza: "pasos", titulo: "Qué pasa con tu test", pasos: [
          ["Creas tu cuenta", "Gratis. Tus datos de salud viven en tu espacio privado, no en esta web."],
          ["Subes tus resultados", "Hoy leemos los de TellmeGen. Otros laboratorios, por confirmar."],
          ["Lo revisa un profesional", "Te decimos si podemos trabajar con ellos antes de que pagues nada."]
        ] },
      { pieza: "cuenta", titulo: "Sube tu test desde tu cuenta", boton: "Crear mi cuenta y subirlo", puerta: "tengo-test" }
    ],
    opciones: [
      { a: "gemelo",   texto: "Antes quiero entender el gemelo digital" },
      { a: "preocupa", texto: "Me preocupa algo concreto" }
    ]
  },

  empezar: {
    etiqueta: "Cómo empezar",
    piezas: [
      { pieza: "idea", sobre: "Tres formas de empezar", titulo: "Tú eliges cuánto quieres contarnos.",
        texto: "Todo empieza con una cuenta gratuita. Desde ahí, cada persona sigue a su ritmo." },
      { pieza: "puertas" },
      { pieza: "cuenta", titulo: "Guarda tu camino y sigue cuando quieras", boton: "Crear mi cuenta gratuita", puerta: "orientacion" }
    ],
    opciones: [
      { a: "gemelo",   texto: "Volver al gemelo digital" },
      { a: "farmacia", texto: "Prefiero preguntar en mi farmacia" }
    ]
  },

  derivar: {
    etiqueta: "Mejor con un profesional",
    piezas: [
      { pieza: "derivar" }
    ],
    opciones: [
      { a: "gemelo",   texto: "Qué es mi gemelo digital" },
      { a: "farmacia", texto: "Preguntar en mi farmacia" }
    ]
  }
};

/* Un nodo por área, con la misma receta de piezas. */
Object.keys(window.AREAS).forEach(function (k) {
  var a = window.AREAS[k];
  window.NODOS["area-" + k] = {
    etiqueta: a.nombre,
    piezas: [
      { pieza: "idea", sobre: a.nombre, icono: a.icono, titulo: a.idea,
        texto: "Por eso en EPI10 leemos siempre las dos cosas juntas." },
      { pieza: "doble", traes: a.traes, haces: a.haces },
      { pieza: "habitos", titulo: "Tres cosas que no se compran", lista: a.habitos },
      { pieza: "formula", area: k },
      { pieza: "farmacia", corta: true }
    ],
    opciones: [
      { a: "gemelo",   texto: "Cómo sabría qué necesito yo" },
      { a: "preocupa", texto: "Ver otra área" },
      { a: "empezar",  texto: "Cómo se empieza" }
    ]
  };
});

/* Enrutador de texto libre DE LA MAQUETA: una regla de palabras.
   En la web real lo hace un modelo de IA, que solo puede elegir entre estos mismos nodos. */
window.RUTAS = [
  { a: "derivar",          re: /(dolor en el pecho|medicaci|medicamento|embaraz|enfermedad|diagn[oó]s|c[aá]ncer|urgenc|pastilla|tratamiento)/i, tema: "Tema médico" },
  { a: "area-descanso",    re: /(dorm|duerm|sue[ñn]o|descans|insomni|despert)/i, tema: "Descanso" },
  { a: "area-energia",     re: /(cansa|energ|agota|fatiga|vitalidad|estr[eé]s)/i, tema: "Energía y vitalidad" },
  { a: "area-articular",   re: /(articula|rodilla|cadera|movilidad)/i, tema: "Articulaciones" },
  { a: "area-musculo",     re: /(m[uú]scul|hueso|fuerza|masa)/i, tema: "Músculo y hueso" },
  { a: "area-metabolismo", re: /(colesterol|az[uú]car|peso|metabol|grasa|adelgaz)/i, tema: "Metabolismo" },
  { a: "area-celular",     re: /(envejec|antioxid|c[eé]lul|piel|edad)/i, tema: "Protección celular" },
  { a: "farmacia",         re: /(farmac|c[aá]psula|f[oó]rmula|suplement|complement|nocticum|forticum|inarticum|lesinot|lipix|oxinot)/i, tema: "Fórmulas y farmacia" },
  { a: "tengo",            re: /(ya tengo|tellmegen|23andme|24genetics|mi test|mi informe)/i, tema: "Ya tengo un test" },
  { a: "empezar",          re: /(precio|cu[aá]nto|cuesta|empez|cuenta|registr|comprar|test)/i, tema: "Cómo empezar" },
  { a: "gemelo",           re: /(gemelo|digital|gen[eé]tic|adn|qu[eé] es|c[oó]mo funciona|prevenc)/i, tema: "Gemelo digital" }
];
