/* EPI10 · web «elige tu camino» · maqueta de concepto
   EL MOTOR: recibe un nodo (lista de piezas + opciones) y lo ensambla en la página.
   Catálogo cerrado: si un nodo pide una pieza que no existe, no se pinta nada raro. */
(function () {
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var camino = $("#camino"), migas = $("#migas"), barra = $("#barra");
  var ruta = [];                       // ids de nodos recorridos
  var reducido = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function ic(id) { return '<svg class="ic" aria-hidden="true"><use href="#' + id + '"/></svg>'; }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function capsula() {
    return '<svg class="capsula" viewBox="0 0 120 56" aria-hidden="true"><defs><linearGradient id="cg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff"/><stop offset="1" stop-color="#dfe9f3"/></linearGradient></defs>' +
      '<rect x="4" y="8" width="112" height="40" rx="20" fill="url(#cg)" stroke="#bcd3e8" stroke-width="1.5"/><path d="M60 9v38" stroke="#bcd3e8" stroke-width="1.5"/><path d="M22 18c8-4 20-4 30-4" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity=".9"/></svg>';
  }

  /* ── Analítica de caminos (maqueta: se queda en este navegador) ── */
  function evento(tipo, dato) {
    try {
      var l = JSON.parse(localStorage.getItem("epi10_eventos") || "[]");
      l.push({ t: new Date().toISOString().slice(11, 19), tipo: tipo, dato: dato, paso: ruta.length });
      localStorage.setItem("epi10_eventos", JSON.stringify(l.slice(-80)));
    } catch (e) {}
  }

  /* ── Catálogo de piezas ── */
  var PIEZAS = {
    idea: function (p) {
      return '<div class="p-idea">' + (p.sobre ? '<p class="sobre">' + (p.icono ? ic(p.icono) : '<span class="marca"></span>') + esc(p.sobre) + "</p>" : "") +
        "<h2>" + esc(p.titulo) + "</h2>" + (p.texto ? '<p class="lead">' + esc(p.texto) + "</p>" : "") + "</div>";
    },
    capas: function () {
      var f = window.FIGURAS[document.documentElement.dataset.figura || "mujer"];
      return '<div class="p-capas"><div class="capas-fig"><div class="fig gem">' + f + '</div><span class="scan"></span></div><ul>' +
        '<li class="c-gen">' + ic("i-genetica") + "<div><strong>Lo que traes</strong><span>Tu genética. Se mide una vez y no cambia. Orienta, no decide.</span></div></li>" +
        '<li class="c-hab">' + ic("i-habitos") + "<div><strong>Lo que haces</strong><span>Tus hábitos. Cambian contigo, y con ellos cambia tu gemelo.</span></div></li>" +
        '<li class="c-ana">' + ic("i-analitica") + "<div><strong>Lo que mides</strong><span>Tus analíticas, si quieres añadirlas. <em>Más adelante.</em></span></div></li></ul></div>";
    },
    pasos: function (p) {
      return '<div class="p-pasos"><h3>' + esc(p.titulo) + "</h3><ol>" + p.pasos.map(function (s, i) {
        return "<li><span class=\"n\">" + (i + 1) + "</span><div><strong>" + esc(s[0]) + "</strong><span>" + esc(s[1]) + "</span></div></li>";
      }).join("") + "</ol></div>";
    },
    doble: function (p) {
      return '<div class="p-doble"><div class="d-gen"><p class="sobre">' + ic("i-genetica") + "Lo que traes</p><p>" + esc(p.traes) + '</p></div><div class="d-hab"><p class="sobre">' + ic("i-habitos") + "Lo que haces</p><p>" + esc(p.haces) + "</p></div></div>";
    },
    habitos: function (p) {
      return '<div class="p-habitos"><h3>' + esc(p.titulo) + "</h3><ul>" + p.lista.map(function (h) { return "<li>" + ic("i-check") + esc(h) + "</li>"; }).join("") +
        '</ul><p class="nota">Ejemplos orientativos. Tu plan real sale de tus datos y lo revisa un profesional.</p></div>';
    },
    formula: function (p) {
      var a = window.AREAS[p.area];
      return '<div class="p-formula"><div class="f-img">' + capsula() + '</div><div class="f-txt"><p class="sobre">' + ic("i-complementacion") + "La fórmula de EPI10 en esta área</p><h3>" + esc(a.formula) + "</h3><p>Complemento alimenticio orientado a <strong>" + esc(a.foco) + "</strong>. No sustituye a una dieta variada ni a los hábitos de arriba.</p>" +
        '<dl><div><dt>Principios activos</dt><dd><span class="pend">Del catálogo de EPI10</span></dd></div><div><dt>Ficha técnica</dt><dd><span class="pend">PDF del catálogo</span></dd></div><div><dt>Estudios publicados</dt><dd><span class="pend">Enlaces a cada estudio</span></dd></div></dl></div></div>';
    },
    formulas: function () {
      return '<div class="p-areas"><h3>¿Cuál tienes en la mano?</h3><div class="rej">' + Object.keys(window.AREAS).map(function (k) {
        var a = window.AREAS[k];
        return '<button type="button" class="op op-f" data-a="area-' + k + '"><span class="mini">' + capsula() + "</span><span><strong>" + esc(a.formula) + "</strong><small>" + esc(a.nombre) + "</small></span></button>";
      }).join("") + "</div></div>";
    },
    areas: function () {
      return '<div class="p-areas"><div class="rej">' + Object.keys(window.AREAS).map(function (k) {
        var a = window.AREAS[k];
        return '<button type="button" class="op op-a" data-a="area-' + k + '">' + ic(a.icono) + "<strong>" + esc(a.nombre) + "</strong></button>";
      }).join("") + "</div></div>";
    },
    farmacia: function (p) {
      return '<div class="p-farmacia' + (p.corta ? " corta" : "") + '">' + ic("i-bolsa") + "<div><h3>Dónde encontrarlo</h3><p>Las fórmulas de EPI10 se dispensan en farmacia. Tu farmacéutico te orienta, y más si tomas medicación.</p>" +
        (p.corta ? "" : '<p class="pend-linea"><span class="pend">Listado o mapa de farmacias con EPI10</span></p>') + "</div></div>";
    },
    puertas: function () {
      var d = [["i-conversa", "Una primera orientación", "Cinco minutos de preguntas guiadas y un punto de partida. Gratis.", "Sin test"],
               ["i-genetica", "Tu test y tu informe", "Test genético, cuestionario, informe visual y sesión con un profesional.", "El camino completo"],
               ["i-libro", "Ya tengo mi test", "Subes tus resultados y un profesional te dice si podemos trabajar con ellos.", "Sin repetir el test"]];
      return '<div class="p-puertas">' + d.map(function (x) {
        return '<div class="puerta">' + ic(x[0]) + '<p class="sobre">' + x[3] + "</p><h3>" + x[1] + "</h3><p>" + x[2] + "</p></div>";
      }).join("") + "</div>";
    },
    cuenta: function (p) {
      return '<div class="p-cuenta"><div><h3>' + esc(p.titulo) + "</h3><p>Tu cuenta es tu espacio privado. Lo que nos cuentes de tu salud se guarda allí, nunca en esta web.</p></div>" +
        '<a class="btn" href="cuenta.html?puerta=' + encodeURIComponent(p.puerta) + "&camino=" + encodeURIComponent(ruta.join(".")) + '" data-cta="' + esc(p.puerta) + '">' + esc(p.boton) + ic("i-flecha") + "</a></div>";
    },
    aviso: function () {
      return '<div class="p-aviso">' + ic("i-info") + "<p><strong>Orienta, no diagnostica.</strong> EPI10 no sustituye a tu médico. Lo que te contamos es información de bienestar, revisada por profesionales.</p></div>";
    },
    derivar: function () {
      return '<div class="p-derivar">' + ic("i-escudo") + "<div><h2>Eso es mejor hablarlo con un profesional.</h2><p>Por lo que cuentas, lo prudente es consultarlo con tu médico o con tu farmacéutico. Esta web informa sobre bienestar y no puede valorar tu caso.</p><p class=\"nota\">Si es una urgencia, llama al 112.</p></div></div>";
    }
  };

  /* ── Ensamblado ── */
  function pintaOpciones(ops, cls) {
    return '<div class="opciones ' + (cls || "") + '" role="group" aria-label="Elige cómo seguir"><p class="sigue">¿Por dónde seguimos?</p>' + ops.map(function (o) {
      return '<button type="button" class="op" data-a="' + o.a + '">' + esc(o.texto) + ic("i-flecha") + "</button>";
    }).join("") + "</div>";
  }

  function ir(id, origen) {
    var n = window.NODOS[id];
    if (!n) return;
    // congela el tramo anterior
    Array.prototype.forEach.call(camino.querySelectorAll(".op:not([disabled])"), function (b) {
      b.disabled = true; if (b.dataset.a === id) b.classList.add("elegida");
    });
    Array.prototype.forEach.call(document.querySelectorAll("#portada .op"), function (b) {
      if (ruta.length === 0) b.classList.toggle("elegida", b.dataset.a === id);   // la portada siempre deja volver a elegir
    });
    ruta.push(id);
    evento("nodo_visto", id);
    var t = document.createElement("section");
    t.className = "tramo"; t.id = "tramo-" + ruta.length; t.tabIndex = -1;
    t.setAttribute("aria-label", n.etiqueta);
    var h = "";
    if (origen && origen.tema) {
      h += '<p class="entendido">' + ic("i-conversa") + "Te he entendido: <strong>" + esc(origen.tema) + "</strong> <span>· si no es eso, vuelve a elegir arriba</span></p>";
    }
    (n.piezas || []).forEach(function (p, i) {
      if (!PIEZAS[p.pieza]) return;
      h += '<div class="pieza" data-pieza="' + p.pieza + '" style="--i:' + i + '">' + PIEZAS[p.pieza](p) + "</div>";
    });
    if (n.opciones) h += '<div class="pieza" data-pieza="opciones" style="--i:' + (n.piezas || []).length + '">' + pintaOpciones(n.opciones) + "</div>";
    t.innerHTML = h;
    camino.appendChild(t);
    actualiza();
    if (origen !== "url") {
      t.scrollIntoView({ behavior: reducido ? "auto" : "smooth", block: "start" });
      t.focus({ preventScroll: true });
    }
    $("#anuncio").textContent = "Se ha añadido: " + n.etiqueta;
  }

  function actualiza() {
    barra.hidden = ruta.length === 0;
    migas.innerHTML = ["inicio"].concat(ruta).map(function (id) { return "<li>" + esc(window.NODOS[id].etiqueta) + "</li>"; }).join("");
    var u = new URL(location.href);
    if (ruta.length) u.searchParams.set("camino", ruta.join(".")); else u.searchParams.delete("camino");
    try { history.replaceState(null, "", u); } catch (e) {}   // con file:// algunos navegadores no lo permiten
    var ult = ruta[ruta.length - 1], n = ult && window.NODOS[ult];
    $("#spec").textContent = n ? JSON.stringify({ nodo: ult, piezas: (n.piezas || []).map(function (p) { var o = { pieza: p.pieza }; if (p.area) o.area = p.area; if (p.titulo) o.titulo = p.titulo; return o; }), opciones: (n.opciones || []).map(function (o) { return o.a; }) }, null, 1) : "";
  }

  function reinicia() {
    evento("reinicio", ruta.join("."));
    ruta = []; camino.innerHTML = ""; actualiza();
    window.scrollTo({ top: 0, behavior: reducido ? "auto" : "smooth" });
  }

  /* ── Eventos ── */
  document.addEventListener("click", function (e) {
    var b = e.target.closest(".op[data-a]");
    if (b && !b.disabled) {
      if (b.closest("#portada")) { camino.innerHTML = ""; ruta = []; }
      evento("opcion_elegida", b.dataset.a);
      ir(b.dataset.a);
      return;
    }
    var c = e.target.closest("[data-cta]");
    if (c) evento("cta_cuenta", c.dataset.cta);
  });

  $("#libre").addEventListener("submit", function (e) {
    e.preventDefault();
    var v = $("#q").value.trim();
    if (!v) return;
    var r = window.RUTAS.filter(function (x) { return x.re.test(v); })[0];
    camino.innerHTML = ""; ruta = [];
    // Solo se guarda el TEMA, nunca el texto: puede contener datos de salud.
    evento("texto_libre_clasificado", r ? r.tema : "Sin clasificar");
    if (r) { $("#noentiendo").hidden = true; ir(r.a, { tema: r.tema }); }
    else { $("#noentiendo").hidden = false; $("#noentiendo").focus(); }
    $("#q").value = "";
  });

  $("#reinicia").addEventListener("click", reinicia);
  $("#verpiezas").addEventListener("change", function () {
    document.body.classList.toggle("ver-piezas", this.checked);
    evento("ver_piezas", this.checked ? "sí" : "no");
  });
  Array.prototype.forEach.call(document.querySelectorAll("[data-fig]"), function (b) {
    b.addEventListener("click", function () { figura(b.dataset.fig); });
  });

  function figura(k) {
    document.documentElement.dataset.figura = k;
    $("#fig-yo").innerHTML = window.FIGURAS[k];
    $("#fig-gem").innerHTML = window.FIGURAS[k];
    Array.prototype.forEach.call(document.querySelectorAll("[data-fig]"), function (b) { b.setAttribute("aria-pressed", b.dataset.fig === k); });
    Array.prototype.forEach.call(document.querySelectorAll(".p-capas .fig"), function (f) { f.innerHTML = window.FIGURAS[k]; });
  }

  /* ── Arranque: cada camino tiene su URL ── */
  var q = new URLSearchParams(location.search);
  figura(q.get("figura") === "hombre" ? "hombre" : "mujer");
  if (q.get("piezas") === "1") { $("#verpiezas").checked = true; document.body.classList.add("ver-piezas"); }
  (q.get("camino") || "").split(".").filter(function (id) { return window.NODOS[id] && id !== "inicio"; }).forEach(function (id) { ir(id, "url"); });
  if (!ruta.length) evento("nodo_visto", "inicio");
})();
