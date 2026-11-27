"use strict";
var ElRemixModule = (() => {
  var __defProp = Object.defineProperty;
  var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
  var __getOwnPropNames = Object.getOwnPropertyNames;
  var __hasOwnProp = Object.prototype.hasOwnProperty;
  var __require = /* @__PURE__ */ ((x) => typeof require !== "undefined" ? require : typeof Proxy !== "undefined" ? new Proxy(x, {
    get: (a, b) => (typeof require !== "undefined" ? require : a)[b]
  }) : x)(function(x) {
    if (typeof require !== "undefined") return require.apply(this, arguments);
    throw Error('Dynamic require of "' + x + '" is not supported');
  });
  var __export = (target, all) => {
    for (var name in all)
      __defProp(target, name, { get: all[name], enumerable: true });
  };
  var __copyProps = (to, from, except, desc) => {
    if (from && typeof from === "object" || typeof from === "function") {
      for (let key of __getOwnPropNames(from))
        if (!__hasOwnProp.call(to, key) && key !== except)
          __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
    }
    return to;
  };
  var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

  // public/p/El Remix.jsx
  var El_Remix_exports = {};
  __export(El_Remix_exports, {
    default: () => Magazine
  });
  var import_react = __require("react");
  var import_jsx_runtime = __require("react/jsx-runtime");
  var ACCENT_COLORS = {
    football: "#1a6b2f",
    music: "#7b1fa2",
    boxing: "#bf360c",
    basketball: "#e65100",
    tennis: "#558b2f"
  };
  var PHOTO_BG = {
    football: "radial-gradient(ellipse at 60% 40%, #2e7d32 0%, #1b5e20 40%, #0a1f0a 100%)",
    music: "radial-gradient(ellipse at 60% 40%, #6a1b9a 0%, #4a148c 40%, #1a0030 100%)",
    boxing: "radial-gradient(ellipse at 60% 40%, #bf360c 0%, #7f1000 40%, #1a0000 100%)",
    basketball: "radial-gradient(ellipse at 60% 40%, #e65100 0%, #bf360c 40%, #1a0800 100%)",
    tennis: "radial-gradient(ellipse at 60% 40%, #558b2f 0%, #33691e 40%, #0a1500 100%)"
  };
  var EMOJIS = {
    football: "\u26BD",
    music: "\u{1F3A4}",
    boxing: "\u{1F94A}",
    basketball: "\u{1F3C0}",
    tennis: "\u{1F3BE}"
  };
  var MAGAZINE_CONTENT = {
    football: [
      { tag: "F\xDATBOL", headline: "El Cl\xE1sico que par\xF3 el mundo", subheadline: "Bar\xE7a y Madrid se juegan todo en 90 minutos \xE9picos", body: "El Camp Nou se convirti\xF3 en una caldera. Con el marcador 2-2 en el minuto 89, Pedri recibi\xF3 el bal\xF3n en el centro del campo y lo que pas\xF3 despu\xE9s entr\xF3 en la historia. Los 90.000 espectadores se pusieron en pie cuando el bal\xF3n cruz\xF3 la l\xEDnea.", stat: "90.000 personas en pie en el minuto 93", pull: "\xABEl momento m\xE1s grande que he vivido en este estadio\xBB" },
      { tag: "CHAMPIONS", headline: "La noche m\xE1s grande de Europa", subheadline: "Final \xE9pica: dos equipos, un trofeo, una eternidad", body: "Wembley brill\xF3 como nunca bajo los focos de la UEFA Champions League. El partido fue un espect\xE1culo de principio a fin, con dos equipos que se negaron a rendirse hasta el \xFAltimo segundo del tiempo extra.", stat: "500 millones de personas lo vieron en todo el mundo", pull: "\xABEsto no se puede describir con palabras\xBB" },
      { tag: "MUNDIAL", headline: "Espa\xF1a sue\xF1a con el Mundial 2026", subheadline: "La generaci\xF3n m\xE1s talentosa en d\xE9cadas est\xE1 lista", body: "Con Yamal, Pedri y Nico Williams liderando la nueva era, Espa\xF1a tiene el equipo m\xE1s joven y explosivo del torneo. Los expertos ya los se\xF1alan como los grandes favoritos para levantar la copa en Estados Unidos.", stat: "Promedio de edad: 23 a\xF1os", pull: "\xABSomos el futuro y el futuro es ahora\xBB" },
      { tag: "GOLEADOR", headline: "Hat-trick hist\xF3rico en 11 minutos", subheadline: "El delantero que est\xE1 rompiendo todos los r\xE9cords", body: "Nadie lo vio venir. En el segundo tiempo, el estadio enloqueci\xF3 con tres goles en once minutos que dejaron al portero rival sin respuesta. Una actuaci\xF3n que pasar\xE1 a los libros de historia del f\xFAtbol mundial.", stat: "3 goles en 11 minutos \u2014 r\xE9cord hist\xF3rico", pull: "\xABSimplemente entr\xE9 en trance\xBB" }
    ],
    music: [
      { tag: "M\xDASICA", headline: "Olivia Rodrigo arrasa en los Grammy", subheadline: "La americana gana el Grammy m\xE1s importante del mundo", body: "Con una actuaci\xF3n que eriz\xF3 la piel de todo el p\xFAblico, Olivia Rodrigo subi\xF3 al escenario de los Grammy y se llev\xF3 el premio m\xE1s importante de la noche: Grabaci\xF3n del A\xF1o. Entre l\xE1grimas y gritos de emoci\xF3n, la joven artista dedic\xF3 el galard\xF3n a sus fans de todo el mundo. Una noche hist\xF3rica que nadie olvidar\xE1.", stat: "Grammy a la Grabaci\xF3n del A\xF1o \u2014 el m\xE1s importante del mundo", pull: "\xABNo puedo creerlo \u2014 esto es para todos vosotros\xBB" },
      { tag: "TOUR", headline: "Karol G llena estadios en todo el mundo", subheadline: "La gira m\xE1s grande del reggaet\xF3n en la historia", body: "Desde Medell\xEDn hasta Madrid, Karol G est\xE1 demostrando que el reggaet\xF3n no tiene fronteras. Su gira mundial ha batido r\xE9cords de taquilla en cada ciudad, vendiendo m\xE1s de un mill\xF3n de entradas en menos de 24 horas.", stat: "1 mill\xF3n de entradas vendidas en 24 horas", pull: "\xABNo hay fronteras para esta m\xFAsica\xBB" },
      { tag: "ESTRENO", headline: "Bad Bunny lanza el \xE1lbum del a\xF1o", subheadline: "El conejo malo vuelve con m\xE1s fuerza que nunca", body: "Sin previo aviso, Bad Bunny solt\xF3 su nuevo \xE1lbum a medianoche y rompi\xF3 todos los r\xE9cords de streaming en las primeras horas. 23 canciones que van del trap m\xE1s oscuro a la bachata m\xE1s rom\xE1ntica.", stat: "200 millones de streams en 24 horas", pull: "\xABNadie lo vio venir \u2014 y eso es lo genial\xBB" },
      { tag: "VIRAL", headline: "La canci\xF3n del verano ya tiene due\xF1a", subheadline: "Esta artista tiene la pista de baile en el bolsillo", body: "Suena en todas las playas, en todos los coches y en todas las fiestas. Esta canci\xF3n lleva seis semanas seguidas en el n\xFAmero uno y no hay se\xF1ales de que vaya a bajar pronto.", stat: "6 semanas consecutivas en el n\xFAmero 1", pull: "\xABEl verano tiene banda sonora oficial\xBB" }
    ],
    boxing: [
      { tag: "BOXEO", headline: "Abass Baraou, campe\xF3n del mundo", subheadline: "El alem\xE1n de origen gambiano conquista el t\xEDtulo mundial de los welter", body: "La noche m\xE1s grande de su carrera. Abass Baraou subi\xF3 al ring con hambre de historia y sali\xF3 con el cintur\xF3n mundial en la cintura. Con una combinaci\xF3n devastadora en el s\xE9ptimo asalto, el joven p\xFAgil dej\xF3 al \xE1rbitro sin otra opci\xF3n que parar el combate. Un nuevo campe\xF3n del mundo ha nacido.", stat: "\xA1NUEVO CAMPE\xD3N MUNDIAL! Abass Baraou lo consigui\xF3", pull: "\xABEsto es para todos los que creyeron en m\xED desde el principio\xBB" },
      { tag: "PELEA", headline: "Fury vs Joshua III: la trilog\xEDa definitiva", subheadline: "La pelea que el mundo del boxeo llevaba a\xF1os pidiendo", body: "Doce asaltos de puro espect\xE1culo. Tyson Fury y Anthony Joshua dejaron todo en el ring en lo que los expertos ya llaman la mejor pelea del siglo. Dos campeones que se negaron a caer.", stat: "La pelea m\xE1s vista en la historia del boxeo brit\xE1nico", pull: "\xABNunca antes vi nada igual en 30 a\xF1os\xBB" },
      { tag: "OL\xCDMPICO", headline: "Oro ol\xEDmpico para Espa\xF1a en Par\xEDs", subheadline: "El joven boxeador que ha hecho historia para su pa\xEDs", body: "Con solo 22 a\xF1os, el boxeador espa\xF1ol subi\xF3 al podio ol\xEDmpico y se colg\xF3 la medalla de oro ante las l\xE1grimas de orgullo de toda Espa\xF1a. Una victoria que tardar\xE1 generaciones en olvidarse.", stat: "El campe\xF3n ol\xEDmpico m\xE1s joven de Espa\xF1a", pull: "\xABLo dedico a mi familia y a todo mi pa\xEDs\xBB" },
      { tag: "IMBATIBLE", headline: "Usyk: invicto, imparable, inmortal", subheadline: "El ucraniano que redefine lo que significa ser campe\xF3n", body: "Oleksandr Usyk sigue sin perder. Con una t\xE9cnica que los expertos comparan con los grandes de todos los tiempos, el ucraniano se mueve en el ring como si fuera un bailar\xEDn y golpea como un tren.", stat: "22 peleas \u2014 22 victorias \u2014 0 derrotas", pull: "\xABMe preparo para ganar, no para sobrevivir\xBB" }
    ],
    basketball: [
      { tag: "NBA", headline: "LeBron bate el r\xE9cord de la historia", subheadline: "El rey de la NBA escribe el \xFAltimo cap\xEDtulo de su leyenda", body: "A sus 40 a\xF1os, LeBron James sigue rompiendo barreras. En un partido que se detuvo durante cinco minutos para aplaudirle, el jugador de los Lakers super\xF3 el r\xE9cord hist\xF3rico de puntos en la NBA.", stat: "38.392 puntos \u2014 el mejor de todos los tiempos", pull: "\xABEste hombre no es humano\xBB" },
      { tag: "FINAL NBA", headline: "La final m\xE1s emocionante en 20 a\xF1os", subheadline: "Siete partidos, siete noches de infarto, un campe\xF3n", body: "Nadie pod\xEDa creer lo que estaba pasando en el s\xE9ptimo partido. Con el marcador empatado en los \xFAltimos 30 segundos, el base visitante meti\xF3 un triple desde la esquina que silenci\xF3 al estadio.", stat: "Partido 7 \u2014 decidido en los \xFAltimos 3 segundos", pull: "\xABMi coraz\xF3n se par\xF3 en ese momento\xBB" },
      { tag: "EUROBASKET", headline: "Giannis domina Europa con clase total", subheadline: "El griego m\xE1s grande destruye a la competencia", body: "Giannis Antetokounmpo lleg\xF3 al Eurobasket y dej\xF3 claro qui\xE9n manda. Con promedios de 31 puntos y 12 rebotes por partido, el Freak est\xE1 jugando a un nivel inalcanzable.", stat: "31 puntos y 12 rebotes de media", pull: "\xABNo hay defensa que pueda pararlo\xBB" },
      { tag: "SORPRESA", headline: "El equipo sin estrellas que gan\xF3 el torneo", subheadline: "La mayor sorpresa del a\xF1o en el baloncesto mundial", body: "Sin ning\xFAn jugador en el top 50 de la NBA, este equipo lleg\xF3 a la final jugando el mejor baloncesto colectivo que se ha visto en a\xF1os. El trabajo en equipo puede con cualquier estrella.", stat: "El mayor golpe del torneo en 15 a\xF1os", pull: "\xABNadie cre\xEDa en nosotros \u2014 excepto nosotros\xBB" }
    ],
    tennis: [
      { tag: "TENIS", headline: "Alcaraz conquista Roland Garros de nuevo", subheadline: "El murciano es el mejor tenista del planeta, sin duda", body: "Carlos Alcaraz volvi\xF3 a demostrar por qu\xE9 es el n\xFAmero uno del mundo. En una final disputada bajo el sol de Par\xEDs, el espa\xF1ol derrot\xF3 a su rival en cuatro sets con un tenis espectacular.", stat: "4-0 en finales de Grand Slam", pull: "\xABCarlos juega como si hubiera nacido para esto\xBB" },
      { tag: "WIMBLEDON", headline: "Wimbledon: la final que dur\xF3 5 horas", subheadline: "Hierba, blanco y el partido m\xE1s largo de la historia reciente", body: "La Pista Central de Wimbledon fue testigo de algo que no se hab\xEDa visto en d\xE9cadas. Cinco horas y doce minutos de batalla \xE9pica, con el marcador yendo y viniendo hasta la oscuridad.", stat: "5 horas y 12 minutos \u2014 el partido del siglo", pull: "\xABEsto es lo m\xE1s cerca del cielo que he estado\xBB" },
      { tag: "WTA", headline: "Swiatek, la reina que no para de ganar", subheadline: "La polaca domina el tenis femenino con mano de hierro", body: "Iga Swiatek lleva dos a\xF1os sin que nadie le gane en tierra batida. Con una derecha devastadora y una mentalidad de acero, est\xE1 construyendo una carrera legendaria.", stat: "32 victorias consecutivas en tierra batida", pull: "\xABElla no juega al tenis \u2014 lo domina\xBB" },
      { tag: "DAVIS CUP", headline: "Espa\xF1a gana la Copa Davis en casa", subheadline: "M\xE1laga enloquece con la victoria del equipo nacional", body: "El Palacio de los Deportes de M\xE1laga vivi\xF3 una noche que nadie olvidar\xE1. El equipo espa\xF1ol gan\xF3 la Copa Davis ante su p\xFAblico en un ambiente el\xE9ctrico, con miles de aficionados en l\xE1grimas.", stat: "Espa\xF1a, campeona Davis por 6\xAA vez", pull: "\xABEsta noche, toda Espa\xF1a es una\xBB" }
    ]
  };
  var INTERESTS = [
    { id: "football", label: "\u26BD F\xFAtbol" },
    { id: "music", label: "\u{1F3A4} M\xFAsica" },
    { id: "boxing", label: "\u{1F94A} Boxeo" },
    { id: "basketball", label: "\u{1F3C0} Baloncesto" },
    { id: "tennis", label: "\u{1F3BE} Tenis" }
  ];
  function buildPages(mainId) {
    const first = { interestId: mainId, content: MAGAZINE_CONTENT[mainId][0] };
    const others = INTERESTS.filter((i) => i.id !== mainId).sort(() => Math.random() - 0.5).slice(0, 3);
    const rest = others.map((i) => {
      const pool = MAGAZINE_CONTENT[i.id];
      return { interestId: i.id, content: pool[Math.floor(Math.random() * pool.length)] };
    });
    return [first, ...rest];
  }
  function randomPage(excludeId) {
    const others = INTERESTS.filter((i) => i.id !== excludeId);
    const interest = others[Math.floor(Math.random() * others.length)];
    const pool = MAGAZINE_CONTENT[interest.id];
    return { interestId: interest.id, content: pool[Math.floor(Math.random() * pool.length)] };
  }
  function CoverPage({ onSelect }) {
    return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { style: { minHeight: "100vh", background: "#c8e6c0", display: "flex", flexDirection: "column" }, children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("style", { children: `
        @import url('/p/_vendor/fonts/eb-garamond.css'); @import url('/p/_vendor/fonts/oswald.css'); @import url('/p/_vendor/fonts/playfair-display.css');
        * { box-sizing: border-box; margin: 0; padding: 0; }
      ` }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { style: { borderBottom: "3px solid #6b4c2a", padding: "14px 40px", display: "flex", justifyContent: "space-between", alignItems: "baseline" }, children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { style: { fontFamily: "'EB Garamond', serif", fontSize: 13, color: "#2563eb", letterSpacing: "0.15em" }, children: "N\xDAMERO 001" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h1", { style: { fontFamily: "'Playfair Display', serif", fontSize: "clamp(40px,8vw,72px)", fontWeight: 900, color: "#6b4c2a", lineHeight: 1, letterSpacing: "-0.02em" }, children: [
          "EL ",
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("em", { children: "REMIX" })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { style: { fontFamily: "'EB Garamond', serif", fontSize: 13, color: "#2563eb", letterSpacing: "0.15em" }, children: "TU REVISTA" })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { style: { height: 1, background: "#6b4c2a", margin: "0 40px" } }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { style: { padding: "8px 40px", display: "flex", gap: 32, alignItems: "center" }, children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { style: { fontFamily: "'EB Garamond', serif", fontSize: 13, color: "#2563eb", fontStyle: "italic" }, children: "Deporte \xB7 M\xFAsica \xB7 Cultura" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { style: { flex: 1, height: 1, background: "rgba(107,76,42,0.2)" } }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { style: { fontFamily: "'EB Garamond', serif", fontSize: 13, color: "#2563eb", fontStyle: "italic" }, children: "Una revista hecha para ti" })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { style: { flex: 1, display: "grid", gridTemplateColumns: "1fr 2fr", gap: 0, padding: "0 40px 40px" }, children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { style: { borderRight: "1px solid rgba(107,76,42,0.25)", paddingRight: 28, paddingTop: 28, display: "flex", flexDirection: "column", gap: 24 }, children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { style: { fontFamily: "'Oswald', sans-serif", fontSize: 10, letterSpacing: "0.2em", color: "#2563eb", marginBottom: 8 }, children: "EN ESTE N\xDAMERO" }),
            ["El Cl\xE1sico del siglo", "Grammy: Espa\xF1a triunfa", "Canelo, rey eterno", "Alcaraz imparable", "LeBron hace historia"].map((t, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { style: { borderTop: "1px solid rgba(107,76,42,0.2)", padding: "8px 0", fontFamily: "'EB Garamond', serif", fontSize: 14, color: "#6b4c2a" }, children: t }, i))
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { style: { marginTop: "auto" }, children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { style: { fontFamily: "'Oswald', sans-serif", fontSize: 10, letterSpacing: "0.2em", color: "#2563eb", marginBottom: 12 }, children: "\xBFQU\xC9 TE GUSTA?" }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { style: { display: "flex", flexDirection: "column", gap: 8 }, children: INTERESTS.map((i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
              "button",
              {
                onClick: () => onSelect(i),
                style: {
                  border: "1px solid #2563eb",
                  background: "rgba(255,255,255,0.5)",
                  color: "#2563eb",
                  padding: "10px 16px",
                  cursor: "pointer",
                  fontFamily: "'Oswald', sans-serif",
                  fontSize: 13,
                  letterSpacing: "0.08em",
                  textAlign: "left",
                  transition: "all 0.15s"
                },
                onMouseEnter: (e) => {
                  e.target.style.background = "#2563eb";
                  e.target.style.color = "white";
                },
                onMouseLeave: (e) => {
                  e.target.style.background = "rgba(255,255,255,0.5)";
                  e.target.style.color = "#2563eb";
                },
                children: i.label
              },
              i.id
            )) })
          ] })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { style: { paddingLeft: 32, paddingTop: 28, display: "flex", flexDirection: "column" }, children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { style: {
            flex: 1,
            background: "radial-gradient(ellipse at 55% 45%, #2e7d32 0%, #1b5e20 40%, #0a1f0a 100%)",
            position: "relative",
            overflow: "hidden",
            minHeight: 320,
            display: "flex",
            alignItems: "flex-end"
          }, children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { style: { position: "absolute", top: "50%", left: "55%", transform: "translate(-50%,-55%)", fontSize: 120, opacity: 0.25, filter: "blur(2px)" }, children: "\u26BD" }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { style: { position: "absolute", top: "30%", left: "25%", transform: "translate(-50%,-50%)", fontSize: 60, opacity: 0.15 }, children: "\u{1F3A4}" }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { style: { position: "absolute", top: "70%", left: "80%", transform: "translate(-50%,-50%)", fontSize: 50, opacity: 0.15 }, children: "\u{1F94A}" }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { style: { position: "relative", zIndex: 2, padding: "24px 28px", width: "100%", background: "linear-gradient(transparent, rgba(0,0,0,0.85))" }, children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { style: { fontFamily: "'Oswald', sans-serif", fontSize: 10, letterSpacing: "0.25em", color: "#00c853", marginBottom: 8 }, children: "PORTADA \u2014 F\xDATBOL" }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", { style: { fontFamily: "'Playfair Display', serif", fontSize: "clamp(22px,4vw,38px)", fontWeight: 900, color: "white", lineHeight: 1.1, marginBottom: 8 }, children: [
                "El Cl\xE1sico",
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("em", { children: "que par\xF3 el mundo" })
              ] }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { style: { fontFamily: "'EB Garamond', serif", fontSize: 14, color: "rgba(255,255,255,0.75)", fontStyle: "italic" }, children: "Bar\xE7a y Madrid se juegan todo en 90 minutos \xE9picos" })
            ] })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { style: { background: "#6b4c2a", padding: "8px 16px", display: "flex", justifyContent: "space-between", alignItems: "center" }, children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { style: { fontFamily: "'Oswald', sans-serif", fontSize: 11, color: "#c8e6c0", letterSpacing: "0.1em" }, children: "ELIGE UN TEMA PARA LEER TU N\xDAMERO \u2192" }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { style: { fontFamily: "'EB Garamond', serif", fontSize: 12, color: "rgba(200,230,192,0.6)", fontStyle: "italic" }, children: "4 p\xE1ginas \xB7 aleatorio" })
          ] })
        ] })
      ] })
    ] });
  }
  function ArticlePage({ page, pageNum, total, isFirst, onPrev, onNext, onRemix, onBack }) {
    const { interestId, content } = page;
    const isBoxingHero = interestId === "boxing" && isFirst;
    const accent = ACCENT_COLORS[interestId];
    const emoji = EMOJIS[interestId];
    return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { style: { minHeight: "100vh", background: "#f5f0e8", display: "flex", flexDirection: "column", fontFamily: "'EB Garamond', serif" }, children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("style", { children: `
        @import url('/p/_vendor/fonts/eb-garamond.css'); @import url('/p/_vendor/fonts/oswald.css'); @import url('/p/_vendor/fonts/playfair-display.css');
        * { box-sizing: border-box; margin: 0; padding: 0; }
        .art-btn { cursor: pointer; border: none; background: none; transition: opacity 0.15s; }
        .art-btn:hover { opacity: 0.6; }
        .page-anim { animation: pgIn 0.35s ease-out; }
        @keyframes pgIn { from{opacity:0;transform:translateY(12px)} to{opacity:1;transform:translateY(0)} }
      ` }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { style: { borderBottom: `2px solid ${accent}`, padding: "10px 32px", display: "flex", justifyContent: "space-between", alignItems: "center", background: "#f5f0e8" }, children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", { className: "art-btn", onClick: onBack, style: { fontFamily: "'Oswald', sans-serif", fontSize: 11, letterSpacing: "0.15em", color: accent }, children: "\u2190 PORTADA" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { style: { fontFamily: "'Playfair Display', serif", fontSize: 22, fontWeight: 900, color: "#2a1a0a", letterSpacing: "-0.01em" }, children: [
          "EL ",
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("em", { children: "REMIX" })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { style: { fontFamily: "'Oswald', sans-serif", fontSize: 11, letterSpacing: "0.1em", color: "rgba(42,26,10,0.45)" }, children: [
          "P\xC1G ",
          pageNum,
          " / ",
          total
        ] })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { style: { background: accent, padding: "5px 32px", display: "flex", justifyContent: "space-between", alignItems: "center" }, children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { style: { fontFamily: "'Oswald', sans-serif", fontSize: 11, letterSpacing: "0.25em", color: "white" }, children: [
          emoji,
          " ",
          content.tag
        ] }),
        !isFirst && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", { onClick: onRemix, style: { fontFamily: "'Oswald', sans-serif", fontSize: 10, letterSpacing: "0.15em", color: "rgba(255,255,255,0.8)", cursor: "pointer", border: "1px solid rgba(255,255,255,0.4)", background: "none", padding: "3px 10px" }, children: "\u{1F500} CAMBIAR P\xC1GINA" }),
        isFirst && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { style: { fontFamily: "'Oswald', sans-serif", fontSize: 10, letterSpacing: "0.15em", color: "rgba(255,255,255,0.7)" }, children: "\u2726 TU ELECCI\xD3N" })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "page-anim", style: { flex: 1, display: "grid", gridTemplateColumns: "2fr 1fr", gap: 0 }, children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { style: { padding: "32px 36px 32px 32px", borderRight: "1px solid rgba(42,26,10,0.12)" }, children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", { style: {
            fontFamily: "'Playfair Display', serif",
            fontSize: "clamp(32px, 5vw, 58px)",
            fontWeight: 900,
            lineHeight: 1.05,
            color: "#1a0a00",
            marginBottom: 12,
            borderBottom: `3px solid ${accent}`,
            paddingBottom: 16
          }, children: content.headline }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { style: { fontSize: 18, fontStyle: "italic", color: "rgba(42,26,10,0.65)", marginBottom: 24, lineHeight: 1.5, fontFamily: "'EB Garamond', serif" }, children: content.subheadline }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { style: { display: "flex", alignItems: "center", gap: 12, marginBottom: 28, paddingBottom: 16, borderBottom: "1px solid rgba(42,26,10,0.12)" }, children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { style: { width: 28, height: 28, borderRadius: "50%", background: accent, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 14 }, children: emoji }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { style: { fontFamily: "'Oswald', sans-serif", fontSize: 11, letterSpacing: "0.1em", color: "rgba(42,26,10,0.5)" }, children: "REDACCI\xD3N EL REMIX \xB7 EDICI\xD3N 001" })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { style: { columns: "2", columnGap: 24, fontSize: 16, lineHeight: 1.85, color: "#2a1a0a" }, children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { style: { marginBottom: 0 }, children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { style: {
              float: "left",
              fontSize: 64,
              lineHeight: 0.75,
              fontFamily: "'Playfair Display', serif",
              fontWeight: 900,
              color: accent,
              marginRight: 8,
              marginTop: 8
            }, children: content.body[0] }),
            content.body.slice(1)
          ] }) }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("blockquote", { style: {
            margin: "28px 0 0",
            borderLeft: `4px solid ${accent}`,
            paddingLeft: 20,
            fontFamily: "'Playfair Display', serif",
            fontSize: "clamp(17px,2.5vw,22px)",
            fontStyle: "italic",
            color: accent,
            lineHeight: 1.4
          }, children: content.pull })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { style: { padding: "32px 24px", display: "flex", flexDirection: "column", gap: 28 }, children: [
          isBoxingHero ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { style: { position: "relative", overflow: "hidden", height: 240, background: "#0a0000" }, children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { style: { position: "absolute", inset: 0, background: "radial-gradient(ellipse at 50% 100%, #bf360c 0%, #7f1000 35%, #0a0000 75%)" } }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { style: { position: "absolute", bottom: 0, left: "50%", transform: "translateX(-50%)", display: "flex", flexDirection: "column", alignItems: "center" }, children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { style: { width: 36, height: 36, borderRadius: "50%", background: "#1a0800", border: "2px solid rgba(191,54,12,0.4)", marginBottom: 2 } }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { style: { width: 52, height: 60, background: "#1a0800", borderRadius: "8px 8px 4px 4px", position: "relative" }, children: [
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { style: { position: "absolute", top: 4, left: -20, width: 20, height: 14, background: "#bf360c", borderRadius: 6, transform: "rotate(-20deg)" } }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { style: { position: "absolute", top: 12, right: -18, width: 20, height: 14, background: "#bf360c", borderRadius: 6, transform: "rotate(15deg)" } })
              ] }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { style: { display: "flex", gap: 6 }, children: [
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { style: { width: 20, height: 32, background: "#1a0800", borderRadius: "0 0 4px 4px" } }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { style: { width: 20, height: 32, background: "#1a0800", borderRadius: "0 0 4px 4px" } })
              ] })
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { style: { position: "absolute", top: 12, left: "50%", transform: "translateX(-50%)", background: "#bf360c", color: "white", fontFamily: "'Oswald', sans-serif", fontSize: 9, letterSpacing: "0.15em", padding: "3px 10px", whiteSpace: "nowrap" }, children: "\u{1F94A} CAMPE\xD3N MUNDIAL \u{1F94A}" }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { style: { position: "absolute", bottom: 0, left: 0, right: 0, background: "rgba(0,0,0,0.85)", padding: "8px 12px", borderTop: "2px solid #bf360c" }, children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { style: { fontFamily: "'Playfair Display', serif", fontSize: 15, fontWeight: 900, color: "white", letterSpacing: "0.05em" }, children: "ABASS BARAOU" }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { style: { fontFamily: "'Oswald', sans-serif", fontSize: 9, color: "#bf360c", letterSpacing: "0.2em" }, children: "CAMPE\xD3N MUNDIAL \xB7 ILUSTRACI\xD3N EL REMIX" })
            ] })
          ] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { style: { background: PHOTO_BG[interestId], height: 200, display: "flex", alignItems: "center", justifyContent: "center", position: "relative", overflow: "hidden" }, children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { style: { fontSize: 72, opacity: 0.35, filter: "blur(1px)" }, children: emoji }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { style: { position: "absolute", bottom: 0, left: 0, right: 0, background: "rgba(0,0,0,0.5)", padding: "6px 10px" }, children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { style: { fontFamily: "'Oswald', sans-serif", fontSize: 10, color: "rgba(255,255,255,0.7)", letterSpacing: "0.1em" }, children: "FOTO: ARCHIVO EL REMIX" }) })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { style: { border: `1px solid ${accent}`, padding: "20px 16px", background: "white" }, children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { style: { fontFamily: "'Oswald', sans-serif", fontSize: 10, letterSpacing: "0.2em", color: accent, marginBottom: 10 }, children: "EL DATO" }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { style: { fontFamily: "'Playfair Display', serif", fontSize: 20, fontWeight: 700, color: "#1a0a00", lineHeight: 1.3 }, children: content.stat })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { style: { borderTop: `1px solid rgba(42,26,10,0.15)`, paddingTop: 20 }, children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { style: { fontFamily: "'Oswald', sans-serif", fontSize: 10, letterSpacing: "0.2em", color: "rgba(42,26,10,0.45)", marginBottom: 12 }, children: "TAMBI\xC9N EN ESTE N\xDAMERO" }),
            [1, 2, 3].map((n) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { style: { padding: "8px 0", borderBottom: "1px dotted rgba(42,26,10,0.15)", fontFamily: "'EB Garamond', serif", fontSize: 14, color: "#2a1a0a", fontStyle: "italic" }, children: ["El partido que nadie olvidar\xE1", "La voz que conquist\xF3 el mundo", "Campe\xF3n contra todo pron\xF3stico"][n - 1] }, n))
          ] })
        ] })
      ] }, content.headline),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { style: { borderTop: `1px solid rgba(42,26,10,0.15)`, padding: "14px 32px", display: "flex", justifyContent: "space-between", alignItems: "center", background: "#f5f0e8" }, children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", { onClick: onPrev, disabled: pageNum === 1, className: "art-btn", style: { fontFamily: "'Oswald', sans-serif", fontSize: 12, letterSpacing: "0.12em", color: pageNum === 1 ? "rgba(42,26,10,0.2)" : accent }, children: "\u2190 P\xC1GINA ANTERIOR" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { style: { display: "flex", gap: 6 }, children: Array.from({ length: total }).map((_, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { style: { width: 8, height: 8, borderRadius: "50%", background: i === pageNum - 1 ? accent : "rgba(42,26,10,0.2)" } }, i)) }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", { onClick: onNext, disabled: pageNum === total, className: "art-btn", style: { fontFamily: "'Oswald', sans-serif", fontSize: 12, letterSpacing: "0.12em", color: pageNum === total ? "rgba(42,26,10,0.2)" : accent }, children: "P\xC1GINA SIGUIENTE \u2192" })
      ] })
    ] });
  }
  var GS = {
    page: (bg) => ({ minHeight: "100vh", background: bg, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", padding: "24px 20px", userSelect: "none", fontFamily: "'Oswald',sans-serif" }),
    title: { fontFamily: "'Playfair Display',serif", fontWeight: 900, color: "white", textAlign: "center" },
    serif: { fontFamily: "'EB Garamond',serif" },
    bigBtn: (bg) => ({ width: "100%", maxWidth: 380, padding: "20px", background: bg, border: "none", color: "white", fontFamily: "'Oswald',sans-serif", fontSize: 20, fontWeight: 700, letterSpacing: "0.15em", cursor: "pointer" }),
    outBtn: { width: "100%", maxWidth: 380, padding: "13px", background: "transparent", border: "2px solid rgba(255,255,255,0.35)", color: "rgba(255,255,255,0.7)", fontFamily: "'Oswald',sans-serif", fontSize: 13, letterSpacing: "0.12em", cursor: "pointer", marginTop: 10 },
    tag: { fontSize: 11, letterSpacing: "0.3em", color: "rgba(255,255,255,0.4)", marginBottom: 14 }
  };
  var FONTS = `@import url('/p/_vendor/fonts/eb-garamond.css'); @import url('/p/_vendor/fonts/oswald.css'); @import url('/p/_vendor/fonts/playfair-display.css'); *{box-sizing:border-box;margin:0;padding:0}`;
  function EndScreen({ emoji, title, color, msg, onRetry, onDone, barPct }) {
    return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { style: GS.page("linear-gradient(180deg,#111 0%,#000 100%)"), children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("style", { children: FONTS }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { style: { fontSize: 64, marginBottom: 10 }, children: emoji }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { style: { ...GS.title, fontSize: "clamp(26px,6vw,46px)", color, marginBottom: 8 }, children: title }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { style: { ...GS.serif, fontSize: 17, color: "rgba(255,255,255,0.7)", fontStyle: "italic", marginBottom: 20, textAlign: "center", maxWidth: 320 }, children: msg }),
      barPct !== void 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { style: { width: "100%", maxWidth: 340, height: 8, background: "rgba(255,255,255,0.15)", borderRadius: 4, marginBottom: 28, overflow: "hidden" }, children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { style: { height: "100%", width: `${barPct}%`, background: color, borderRadius: 4 } }) }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { style: { display: "flex", flexDirection: "column", gap: 10, width: "100%", maxWidth: 380 }, children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", { style: GS.bigBtn(color), onClick: onRetry, children: "\u{1F504} JUGAR DE NUEVO" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", { style: GS.outBtn, onClick: onDone, children: "VER LA REVISTA \u2192" })
      ] })
    ] });
  }
  function GameFootball({ onDone }) {
    const { useRef, useEffect, useState: useS } = React;
    const SUBGAMES = [
      { num: 1, name: "PENALTI", emoji: "\u26BD", color: "#00c853", desc: "Chuta cuando la pelota est\xE9 en la zona verde" },
      { num: 2, name: "TIRO LIBRE", emoji: "\u{1F3AF}", color: "#64b5f6", desc: "La zona se mueve \u2014 chuta cuando cubra la pelota" },
      { num: 3, name: "CABEZAZO", emoji: "\u{1F938}", color: "#ffd740", desc: "La pelota cae \u2014 chuta cuando llegue abajo" },
      { num: 4, name: "CONTRAATAQUE", emoji: "\u{1F4A8}", color: "#ff6d00", desc: "\xA1Rapid\xEDsimo! Reflejos de crack" },
      { num: 5, name: "PENALTI FINAL", emoji: "\u{1F451}", color: "#e040fb", desc: "Zona m\xEDnima y pelota volando \u2014 casi imposible" }
    ];
    const ROUNDS_PER = [3, 4, 4, 5, 5];
    const SPEEDS = [1.8, 2, 1.8, 5, 6];
    const ZONE_WIDTHS = [26, 20, 26, 14, 8];
    const [screen, setScreen] = useS("menu");
    const [gameIdx, setGameIdx] = useS(0);
    const [cd, setCd] = useS(3);
    const canvasRef = useRef(null);
    const G = useRef({
      running: false,
      kicked: false,
      ballX: 0.1,
      ballY: 0,
      ballDir: 1,
      zoneDir: 1,
      zoneX: 0.05,
      score: 0,
      round: 1,
      rounds: 3,
      result: null,
      gameIdx: 0,
      raf: null
    });
    function stopLoop() {
      cancelAnimationFrame(G.current.raf);
      G.current.running = false;
    }
    function pickGame(i) {
      G.current.gameIdx = i;
      setGameIdx(i);
      startCountdown(i);
    }
    function startCountdown(i) {
      stopLoop();
      setScreen("cd");
      let c = 3;
      setCd(3);
      const iv = setInterval(() => {
        c--;
        if (c <= 0) {
          clearInterval(iv);
          startGame(i);
        } else setCd(c);
      }, 800);
    }
    function startGame(gi) {
      const idx = gi !== void 0 ? gi : G.current.gameIdx;
      G.current.gameIdx = idx;
      G.current.score = 0;
      G.current.round = 1;
      G.current.rounds = ROUNDS_PER[idx];
      startRound();
      setScreen("play");
    }
    function startRound() {
      stopLoop();
      G.current.ballX = 0.05;
      G.current.ballY = 0;
      G.current.zoneX = 0.05;
      G.current.ballDir = 1;
      G.current.zoneDir = 1;
      G.current.kicked = false;
      G.current.result = null;
      G.current.running = true;
      loop();
    }
    function loop() {
      const g2 = G.current;
      if (!g2.running) return;
      const idx = g2.gameIdx;
      const spd = SPEEDS[idx] / 100;
      const zw = ZONE_WIDTHS[idx] / 100;
      if (!g2.kicked) {
        if (idx === 0 || idx === 3 || idx === 4) {
          g2.ballX += g2.ballDir * spd;
          if (g2.ballX >= 0.96) {
            g2.ballX = 0.96;
            g2.ballDir = -1;
          }
          if (g2.ballX <= 0.04) {
            g2.ballX = 0.04;
            g2.ballDir = 1;
          }
        } else if (idx === 1) {
          g2.zoneX += g2.zoneDir * spd * 0.85;
          if (g2.zoneX >= 0.74) {
            g2.zoneX = 0.74;
            g2.zoneDir = -1;
          }
          if (g2.zoneX <= 0.02) {
            g2.zoneX = 0.02;
            g2.zoneDir = 1;
          }
        } else if (idx === 2) {
          g2.ballY += spd * 0.65;
          if (g2.ballY >= 1) g2.ballY = 0;
        }
      }
      draw();
      g2.raf = requestAnimationFrame(loop);
    }
    function draw() {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const ctx = canvas.getContext("2d");
      const W = canvas.width, H = canvas.height;
      const g2 = G.current;
      const idx = g2.gameIdx;
      const sg2 = SUBGAMES[idx];
      const zw = ZONE_WIDTHS[idx] / 100 * W;
      const zLeft = idx === 1 ? g2.zoneX * W : W / 2 - zw / 2;
      ctx.clearRect(0, 0, W, H);
      ctx.fillStyle = "#0a1a0a";
      ctx.fillRect(0, 0, W, H);
      ctx.fillStyle = "#2e7d32";
      ctx.fillRect(0, H - 12, W, 12);
      const gTop = 20, gH = H - 60;
      ctx.strokeStyle = "white";
      ctx.lineWidth = 4;
      ctx.strokeRect(4, gTop, W - 8, gH);
      ctx.fillStyle = "#0a1a0a";
      ctx.fillRect(4, gTop + gH - 2, W - 8, 4);
      ctx.fillStyle = sg2.color + "44";
      if (idx === 2) {
        ctx.fillRect(W * 0.18, gTop + gH * 0.62, W * 0.64, gH * 0.38);
        ctx.strokeStyle = sg2.color + "99";
        ctx.lineWidth = 2;
        ctx.strokeRect(W * 0.18, gTop + gH * 0.62, W * 0.64, gH * 0.38);
        ctx.fillStyle = sg2.color;
        ctx.font = "bold 11px Oswald, sans-serif";
        ctx.textAlign = "center";
        ctx.fillText("ZONA \u2B07", W / 2, gTop + gH * 0.72);
      } else {
        ctx.fillRect(zLeft, gTop, zw, gH);
        ctx.strokeStyle = sg2.color + "cc";
        ctx.lineWidth = 2;
        ctx.setLineDash([6, 4]);
        ctx.beginPath();
        ctx.moveTo(zLeft, gTop);
        ctx.lineTo(zLeft, gTop + gH);
        ctx.moveTo(zLeft + zw, gTop);
        ctx.lineTo(zLeft + zw, gTop + gH);
        ctx.stroke();
        ctx.setLineDash([]);
      }
      ctx.fillStyle = "rgba(255,255,255,0.5)";
      ctx.font = "13px Oswald, sans-serif";
      ctx.textAlign = "left";
      ctx.fillText(`TIRO ${g2.round}/${g2.rounds}`, 10, 14);
      ctx.fillStyle = sg2.color;
      ctx.textAlign = "right";
      ctx.fillText(`\u26BD ${g2.score} GOLES`, W - 10, 14);
      ctx.font = "36px serif";
      ctx.textAlign = "center";
      ctx.fillText("\u{1F9E4}", W / 2, H - 20);
      if (!g2.kicked || g2.result) {
        if (idx === 2) {
          const by = gTop + g2.ballY * gH;
          ctx.fillText("\u26BD", W / 2, Math.min(by, gTop + gH - 20));
        } else if (idx === 1) {
          ctx.fillText("\u26BD", W / 2, H - 24);
        } else {
          ctx.fillText("\u26BD", g2.ballX * W, H - 24);
        }
      }
      if (g2.result) {
        ctx.fillStyle = g2.result === "goal" ? "rgba(0,200,83,0.4)" : "rgba(255,50,50,0.3)";
        ctx.fillRect(0, 0, W, H);
        ctx.fillStyle = g2.result === "goal" ? "#00c853" : "#ff5252";
        ctx.font = "bold 42px 'Playfair Display', Georgia, serif";
        ctx.textAlign = "center";
        ctx.fillText(g2.result === "goal" ? "GOOOOL \u{1F389}" : "PARADO \u{1F613}", W / 2, H / 2);
      }
      const tot = g2.rounds, dotR = 6, gap = 18;
      const startDot = W / 2 - (tot - 1) * gap / 2;
      for (let i = 0; i < tot; i++) {
        ctx.beginPath();
        ctx.arc(startDot + i * gap, H - 4, dotR, 0, Math.PI * 2);
        ctx.fillStyle = i < g2.score ? sg2.color : i < g2.round - 1 ? "#ff5252" : "rgba(255,255,255,0.2)";
        ctx.fill();
        ctx.strokeStyle = "rgba(255,255,255,0.3)";
        ctx.lineWidth = 1.5;
        ctx.stroke();
      }
    }
    function kick() {
      const g2 = G.current;
      if (g2.kicked || !g2.running) return;
      g2.kicked = true;
      stopLoop();
      const idx = g2.gameIdx;
      const zw = ZONE_WIDTHS[idx] / 100;
      let isGoal = false;
      if (idx === 1) {
        isGoal = g2.zoneX <= 0.5 && g2.zoneX + zw >= 0.5;
      } else if (idx === 2) {
        isGoal = g2.ballY >= 0.65;
      } else {
        const zL = 0.5 - zw / 2, zR = 0.5 + zw / 2;
        isGoal = g2.ballX >= zL && g2.ballX <= zR;
      }
      g2.result = isGoal ? "goal" : "miss";
      draw();
      setTimeout(() => {
        const ns = isGoal ? g2.score + 1 : g2.score;
        const nr = g2.round + 1;
        if (nr > g2.rounds) {
          g2.score = ns;
          setScreen("end");
          stopLoop();
        } else {
          g2.score = ns;
          g2.round = nr;
          startRound();
        }
      }, 1100);
    }
    useEffect(() => {
      if (screen === "play") {
        const canvas = canvasRef.current;
        if (canvas) {
          canvas.width = canvas.offsetWidth;
          canvas.height = canvas.offsetHeight;
        }
        draw();
      }
      return () => {
      };
    }, [screen]);
    useEffect(() => () => stopLoop(), []);
    const sg = SUBGAMES[gameIdx];
    const g = G.current;
    if (screen === "menu") return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { style: GS.page("linear-gradient(180deg,#0a2010 0%,#020805 100%)"), children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("style", { children: FONTS }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { style: GS.tag, children: "MINIJUEGO \u26BD F\xDATBOL" }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { style: { fontSize: 52, marginBottom: 4 }, children: "\u26BD" }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { style: { ...GS.title, fontSize: "clamp(24px,6vw,40px)", marginBottom: 4 }, children: "\xA1Elige tu juego!" }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { style: { ...GS.serif, fontSize: 14, color: "rgba(255,255,255,0.4)", fontStyle: "italic", marginBottom: 18, textAlign: "center" }, children: "5 minijuegos de f\xFAtbol diferentes" }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { style: { width: "100%", maxWidth: 420, display: "flex", flexDirection: "column", gap: 9 }, children: SUBGAMES.map((s, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
        "button",
        {
          onClick: () => pickGame(i),
          style: {
            padding: "13px 16px",
            border: `2px solid ${s.color}`,
            background: "rgba(255,255,255,0.04)",
            color: "white",
            cursor: "pointer",
            textAlign: "left",
            fontFamily: "'Oswald',sans-serif"
          },
          onMouseEnter: (e) => e.currentTarget.style.background = `${s.color}28`,
          onMouseLeave: (e) => e.currentTarget.style.background = "rgba(255,255,255,0.04)",
          children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { style: { fontSize: 15, fontWeight: 700, letterSpacing: "0.1em", color: s.color }, children: [
              s.emoji,
              " ",
              s.num,
              ". ",
              s.name
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { style: { fontFamily: "'EB Garamond',serif", fontSize: 13, color: "rgba(255,255,255,0.4)", fontStyle: "italic", marginTop: 2 }, children: s.desc })
          ]
        },
        i
      )) }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", { style: GS.outBtn, onClick: onDone, children: "Saltar juego \u2192" })
    ] });
    if (screen === "cd") return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { style: GS.page("linear-gradient(180deg,#145214 0%,#050d05 100%)"), children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("style", { children: FONTS }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { style: { ...GS.title, fontSize: 120, color: sg.color }, children: cd }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { style: { fontSize: 13, letterSpacing: "0.2em", color: "rgba(255,255,255,0.4)", marginTop: 12 }, children: "PREP\xC1RATE..." })
    ] });
    if (screen === "play") return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { style: { ...GS.page("linear-gradient(180deg,#145214 0%,#050d05 100%)"), padding: "16px 16px" }, children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("style", { children: FONTS }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { style: { ...GS.serif, fontSize: 14, color: sg.color, fontStyle: "italic", marginBottom: 10, textAlign: "center" }, children: [
        sg.emoji,
        " ",
        sg.name,
        " \u2014 ",
        sg.desc
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
        "canvas",
        {
          ref: canvasRef,
          style: { width: "100%", maxWidth: 440, height: 320, display: "block", cursor: "pointer", touchAction: "none" },
          onClick: kick,
          onTouchStart: (e) => {
            e.preventDefault();
            kick();
          }
        }
      ),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
        "button",
        {
          onClick: kick,
          style: { ...GS.bigBtn(sg.color), fontSize: 26, padding: "24px", marginTop: 16, maxWidth: 440, boxShadow: `0 6px 0 rgba(0,0,0,0.5)` },
          children: "\u26BD \xA1CHUTAR!"
        }
      )
    ] });
    const pct = Math.round(g.score / g.rounds * 100);
    return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { style: GS.page("linear-gradient(180deg,#0a2010 0%,#020805 100%)"), children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("style", { children: FONTS }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { style: { fontSize: 64, marginBottom: 10 }, children: g.score === g.rounds ? "\u{1F3C6}" : g.score >= Math.ceil(g.rounds / 2) ? "\u26BD" : "\u{1F605}" }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", { style: { ...GS.title, fontSize: "clamp(26px,6vw,44px)", color: sg.color, marginBottom: 8 }, children: [
        g.score,
        "/",
        g.rounds,
        " GOLES"
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { style: { ...GS.serif, fontSize: 17, color: "rgba(255,255,255,0.7)", fontStyle: "italic", marginBottom: 20, textAlign: "center", maxWidth: 320 }, children: g.score === g.rounds ? `\xA1PERFECTA, Erin! \xA1Eres una crack! \u{1F525}` : g.score >= Math.ceil(g.rounds / 2) ? "\xA1Muy bien! \xA1Sigue practicando!" : "\xA1El portero lo par\xF3 casi todo! Prueba de nuevo." }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { style: { width: "100%", maxWidth: 340, height: 8, background: "rgba(255,255,255,0.15)", borderRadius: 4, marginBottom: 24, overflow: "hidden" }, children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { style: { height: "100%", width: `${pct}%`, background: sg.color, borderRadius: 4 } }) }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { style: { display: "flex", flexDirection: "column", gap: 10, width: "100%", maxWidth: 380 }, children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", { style: GS.bigBtn(sg.color), onClick: () => startCountdown(), children: "\u{1F504} REPETIR" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", { style: { ...GS.bigBtn("rgba(255,255,255,0.1)"), border: "2px solid rgba(255,255,255,0.3)" }, onClick: () => {
          stopLoop();
          setScreen("menu");
        }, children: "\u{1F4CB} ELEGIR OTRO JUEGO" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", { style: GS.outBtn, onClick: onDone, children: "VER LA REVISTA \u2192" })
      ] })
    ] });
  }
  function GameMusic({ onDone }) {
    const artists = [
      { name: "Olivia Rodrigo", clues: ["\u{1F3B8} Mezcla rock con pop", "\u{1F1FA}\u{1F1F8} Es americana", "\xC1lbum llamado SOUR", "Canci\xF3n famosa: drivers license"] },
      { name: "Bad Bunny", clues: ["\u{1F430} Su apodo es un animal", "\u{1F1F5}\u{1F1F7} De Puerto Rico", "Rey del reggaet\xF3n", "Act\xFAo en la Super Bowl"] },
      { name: "Karol G", clues: ["\u{1F98B} Le encanta el azul", "\u{1F1E8}\u{1F1F4} De Colombia", "Su nombre real es Carolina", "Canci\xF3n: Bichota"] },
      { name: "Rosal\xEDa", clues: ["\u{1F483} Mezcla flamenco y electr\xF3nica", "\u{1F1EA}\u{1F1F8} De Barcelona", "Gan\xF3 un Grammy Latino", "Canci\xF3n: Malamente"] },
      { name: "Taylor Swift", clues: ["\u{1F380} Conocida por sus eras", "\u{1F1FA}\u{1F1F8} Americana", "Sus fans se llaman Swifties", "\xC1lbum: 1989"] }
    ];
    const [idx] = (0, import_react.useState)(Math.floor(Math.random() * artists.length));
    const [ci, setCi] = (0, import_react.useState)(0);
    const [guess, setGuess] = (0, import_react.useState)("");
    const [phase, setPhase] = (0, import_react.useState)("play");
    const [tries, setTries] = (0, import_react.useState)(0);
    const artist = artists[idx];
    function check() {
      const g = guess.trim().toLowerCase();
      const ok = artist.name.toLowerCase().split(" ").some((w) => g.includes(w));
      if (ok) {
        setPhase("right");
      } else {
        setTries((t) => t + 1);
        setPhase("wrong");
        setTimeout(() => setPhase("play"), 900);
      }
      setGuess("");
    }
    function restart() {
      setCi(0);
      setGuess("");
      setPhase("play");
      setTries(0);
    }
    return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { style: GS.page("linear-gradient(180deg,#2a0040 0%,#050005 100%)"), children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("style", { children: FONTS }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { style: GS.tag, children: "MINIJUEGO \u{1F3A4} M\xDASICA" }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { style: { fontSize: 56, marginBottom: 6 }, children: "\u{1F3A4}" }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { style: { ...GS.title, fontSize: "clamp(24px,5vw,38px)", marginBottom: 6 }, children: "\xBFQui\xE9n es este artista?" }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { style: { ...GS.serif, fontSize: 15, color: "rgba(255,255,255,0.5)", fontStyle: "italic", marginBottom: 20 }, children: "Lee las pistas y escribe el nombre" }),
      phase !== "right" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { style: { width: "100%", maxWidth: 380, marginBottom: 16 }, children: artist.clues.slice(0, ci + 1).map((c, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { style: { background: "rgba(255,255,255,0.07)", border: "1px solid rgba(255,255,255,0.12)", padding: "12px 16px", marginBottom: 8, fontSize: 17, ...GS.serif, color: "white" }, children: c }, i)) }),
      phase === "play" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
        ci < artist.clues.length - 1 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", { onClick: () => setCi((c) => c + 1), style: { ...GS.outBtn, maxWidth: 380, marginBottom: 12, marginTop: 0 }, children: [
          "+ VER OTRA PISTA (",
          ci + 1,
          "/",
          artist.clues.length,
          ")"
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
          "input",
          {
            value: guess,
            onChange: (e) => setGuess(e.target.value),
            onKeyDown: (e) => e.key === "Enter" && check(),
            placeholder: "Escribe el nombre...",
            style: { width: "100%", maxWidth: 380, padding: "14px", fontSize: 17, border: "2px solid rgba(255,255,255,0.3)", background: "rgba(255,255,255,0.08)", color: "white", ...GS.serif, marginBottom: 10, outline: "none" }
          }
        ),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", { style: GS.bigBtn("#7b1fa2"), onClick: check, children: "\u{1F3A4} \xA1ADIVINAR!" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", { style: GS.outBtn, onClick: onDone, children: "Saltar \u2192" })
      ] }),
      phase === "wrong" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { style: { ...GS.title, fontSize: 36, color: "#ff5252", marginTop: 16 }, children: "\u274C \xA1Incorrecto!" }),
      phase === "right" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { style: { textAlign: "center" }, children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { style: { fontSize: 64, marginBottom: 10 }, children: "\u{1F389}" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { style: { ...GS.title, fontSize: "clamp(26px,5vw,42px)", color: "#e040fb", marginBottom: 8 }, children: "\xA1CORRECTO!" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { style: { ...GS.serif, fontSize: 17, color: "rgba(255,255,255,0.7)", fontStyle: "italic", marginBottom: 8 }, children: [
          "Era ",
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("b", { style: { color: "white" }, children: artist.name }),
          ". \xA1Lo conseguiste en ",
          ci + 1,
          " pistas!"
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { style: { ...GS.serif, fontSize: 15, color: "rgba(255,255,255,0.45)", fontStyle: "italic", marginBottom: 28 }, children: tries === 0 ? "\xA1A la primera! \xA1Eres una experta en m\xFAsica! \u{1F3B5}" : tries === 1 ? "\xA1Muy bien, Erin!" : "\xA1Lo conseguiste!" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", { style: GS.bigBtn("#7b1fa2"), onClick: restart, children: "\u{1F504} OTRO ARTISTA" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", { style: GS.outBtn, onClick: onDone, children: "VER LA REVISTA \u2192" })
      ] })
    ] });
  }
  function GameBoxing({ onDone }) {
    const [screen, setScreen] = (0, import_react.useState)("intro");
    const [health, setHealth] = (0, import_react.useState)(3);
    const [saves, setSaves] = (0, import_react.useState)(0);
    const [incoming, setIncoming] = (0, import_react.useState)(null);
    const [flash, setFlash] = (0, import_react.useState)(null);
    const timerRef = (0, import_react.useState)(null);
    function startGame() {
      setHealth(3);
      setSaves(0);
      setFlash(null);
      setScreen("play");
      schedulePunch(0, 3);
    }
    function schedulePunch(sv, hp) {
      const delay = 400 + Math.random() * 600;
      timerRef[0] = setTimeout(() => {
        const dir = Math.random() < 0.5 ? "izq" : "der";
        setIncoming(dir);
        timerRef[0] = setTimeout(() => {
          setIncoming(null);
          const nhp = hp - 1;
          setHealth(nhp);
          setFlash("hit");
          setTimeout(() => setFlash(null), 600);
          if (nhp <= 0) {
            setScreen("lose");
            return;
          }
          schedulePunch(sv, nhp);
        }, 1400);
      }, delay);
    }
    function dodge(dir) {
      if (!incoming) return;
      clearTimeout(timerRef[0]);
      if (dir === incoming) {
        const ns = saves + 1;
        setSaves(ns);
        setIncoming(null);
        setFlash("saved");
        setTimeout(() => setFlash(null), 600);
        if (ns >= 6) {
          setScreen("win");
          return;
        }
        schedulePunch(ns, health);
      } else {
        setIncoming(null);
        const nhp = health - 1;
        setHealth(nhp);
        setFlash("hit");
        setTimeout(() => setFlash(null), 600);
        if (nhp <= 0) {
          setScreen("lose");
          return;
        }
        schedulePunch(saves, nhp);
      }
    }
    if (screen === "intro") return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { style: GS.page("linear-gradient(180deg,#4a0000 0%,#050000 100%)"), children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("style", { children: FONTS }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { style: GS.tag, children: "MINIJUEGO \u{1F94A} BOXEO" }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { style: { fontSize: 72, marginBottom: 8 }, children: "\u{1F94A}" }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { style: { ...GS.title, fontSize: "clamp(26px,6vw,46px)", marginBottom: 12 }, children: "\xA1Esquiva los golpes!" }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { style: { ...GS.serif, fontSize: 16, color: "rgba(255,255,255,0.65)", fontStyle: "italic", textAlign: "center", maxWidth: 300, marginBottom: 28, lineHeight: 1.6 }, children: [
        "Cuando veas un golpe, pulsa",
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("b", { style: { color: "#ff6d00" }, children: "\u2190 IZQUIERDA" }),
        " o ",
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("b", { style: { color: "#ff6d00" }, children: "DERECHA \u2192" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
        "para esquivarlo. \xA1Esquiva 6 para ganar!"
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", { style: GS.bigBtn("#bf360c"), onClick: startGame, children: "\u{1F94A} \xA1EMPEZAR!" }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", { style: GS.outBtn, onClick: onDone, children: "Saltar \u2192" })
    ] });
    if (screen === "play") return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { style: GS.page("linear-gradient(180deg,#4a0000 0%,#050000 100%)"), children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("style", { children: `${FONTS} @keyframes shake{0%,100%{transform:translateX(0)}25%{transform:translateX(-8px)}75%{transform:translateX(8px)}}` }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { style: { display: "flex", gap: 16, marginBottom: 16 }, children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { style: { fontSize: 14, letterSpacing: "0.1em", color: "rgba(255,255,255,0.6)" }, children: [
          "\u2764\uFE0F".repeat(health),
          "\u{1F5A4}".repeat(3 - health)
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { style: { fontSize: 14, letterSpacing: "0.1em", color: "#ff6d00" }, children: [
          "ESQUIVADOS: ",
          saves,
          "/6"
        ] })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { style: {
        fontSize: 90,
        marginBottom: 20,
        transition: "transform 0.15s",
        transform: incoming === "izq" ? "translateX(-40px) rotate(-25deg)" : incoming === "der" ? "translateX(40px) rotate(25deg)" : "none",
        animation: flash === "hit" ? "shake 0.3s" : void 0
      }, children: "\u{1F94A}" }),
      incoming && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { style: { fontFamily: "'Playfair Display',serif", fontWeight: 900, fontSize: 28, color: "#ff6b6b", marginBottom: 20, letterSpacing: "0.05em" }, children: [
        "\xA1GOLPE POR LA ",
        incoming === "izq" ? "IZQUIERDA" : "DERECHA",
        "!"
      ] }),
      flash === "saved" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { style: { ...GS.title, fontSize: 28, color: "#00c853", marginBottom: 20 }, children: "\xA1ESQUIVADO! \u{1F4A8}" }),
      !incoming && !flash && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { style: { ...GS.serif, fontSize: 16, color: "rgba(255,255,255,0.4)", fontStyle: "italic", marginBottom: 20 }, children: "Preparada..." }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { style: { display: "flex", gap: 12, width: "100%", maxWidth: 380 }, children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", { onClick: () => dodge("izq"), style: { ...GS.bigBtn("#bf360c"), flex: 1, fontSize: 16, padding: "18px 8px" }, children: "\u2190 ESQUIVAR IZQ" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", { onClick: () => dodge("der"), style: { ...GS.bigBtn("#bf360c"), flex: 1, fontSize: 16, padding: "18px 8px" }, children: "ESQUIVAR DER \u2192" })
      ] })
    ] });
    if (screen === "win") return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
      EndScreen,
      {
        emoji: "\u{1F3C6}",
        title: "\xA1CAMPEONA!",
        color: "#ff6d00",
        msg: `\xA1Esquivaste 6 golpes como Abass Baraou, Erin! \u{1F94A}`,
        onRetry: startGame,
        onDone
      }
    );
    return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
      EndScreen,
      {
        emoji: "\u{1F635}",
        title: "\xA1KO!",
        color: "#ff5252",
        msg: `Te golpearon 3 veces. \xA1La pr\xF3xima esquiva m\xE1s r\xE1pido!`,
        onRetry: startGame,
        onDone
      }
    );
  }
  function GameBasketball({ onDone }) {
    const ROUNDS = 5;
    const [screen, setScreen] = (0, import_react.useState)("intro");
    const [round, setRound] = (0, import_react.useState)(1);
    const [score, setScore] = (0, import_react.useState)(0);
    const [barY, setBarY] = (0, import_react.useState)(0);
    const [dirB, setDirB] = (0, import_react.useState)(1);
    const [result, setResult] = (0, import_react.useState)(null);
    const barRef = (0, import_react.useState)(0);
    const dirRef = (0, import_react.useState)(1);
    const shotRef = (0, import_react.useState)(false);
    const rafRef = (0, import_react.useState)(null);
    function startRound(r, s) {
      setRound(r);
      setScore(s);
      barRef[0] = 0;
      dirRef[0] = 1;
      shotRef[0] = false;
      setBarY(0);
      setResult(null);
      setScreen("play");
      const spd = 1.5 + r * 0.35;
      function step() {
        if (shotRef[0]) return;
        let y = barRef[0] + dirRef[0] * spd;
        if (y >= 100) {
          y = 100;
          dirRef[0] = -1;
        }
        if (y <= 0) {
          y = 0;
          dirRef[0] = 1;
        }
        barRef[0] = y;
        setBarY(y);
        rafRef[0] = requestAnimationFrame(step);
      }
      rafRef[0] = requestAnimationFrame(step);
    }
    function shoot() {
      if (shotRef[0] || screen !== "play") return;
      shotRef[0] = true;
      cancelAnimationFrame(rafRef[0]);
      const y = barRef[0], isGoal = y >= 42 && y <= 68;
      setResult(isGoal ? "goal" : "miss");
      setTimeout(() => {
        const ns = isGoal ? score + 1 : score, nr = round + 1;
        if (nr > ROUNDS) {
          setScore(ns);
          setScreen("end");
        } else startRound(nr, ns);
      }, 1e3);
    }
    if (screen === "intro") return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { style: GS.page("linear-gradient(180deg,#3d1a00 0%,#050200 100%)"), children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("style", { children: FONTS }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { style: GS.tag, children: "MINIJUEGO \u{1F3C0} BALONCESTO" }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { style: { fontSize: 72, marginBottom: 8 }, children: "\u{1F3C0}" }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { style: { ...GS.title, fontSize: "clamp(26px,6vw,44px)", marginBottom: 12 }, children: "\xA1Mete la canasta!" }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { style: { ...GS.serif, fontSize: 16, color: "rgba(255,255,255,0.65)", fontStyle: "italic", textAlign: "center", maxWidth: 300, marginBottom: 28, lineHeight: 1.6 }, children: [
        "La barra sube y baja.",
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
        "Pulsa ",
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("b", { style: { color: "#ff6f00" }, children: "\xA1LANZAR!" }),
        " cuando est\xE9 en la zona naranja para meter la canasta."
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", { style: GS.bigBtn("#e65100"), onClick: () => startRound(1, 0), children: "\u{1F3C0} \xA1EMPEZAR!" }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", { style: GS.outBtn, onClick: onDone, children: "Saltar \u2192" })
    ] });
    if (screen === "play" || result) return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { style: GS.page("linear-gradient(180deg,#3d1a00 0%,#050200 100%)"), children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("style", { children: FONTS }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { style: { width: "100%", maxWidth: 440, display: "flex", justifyContent: "space-between", marginBottom: 12 }, children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { style: { fontSize: 13, color: "rgba(255,255,255,0.5)", letterSpacing: "0.1em" }, children: [
          "TIRO ",
          round,
          "/",
          ROUNDS
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { style: { fontSize: 15, color: "#ff6f00" }, children: [
          "\u{1F3C0} ",
          score,
          " CANASTAS"
        ] })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { style: { textAlign: "center", marginBottom: 4 }, children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { style: { display: "inline-block", width: 80, height: 8, border: "4px solid #ff6f00", borderBottom: "none", borderRadius: "3px 3px 0 0", position: "relative" }, children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { style: { position: "absolute", top: 6, left: "15%", width: "70%", height: 36, border: "2px dashed rgba(255,111,0,0.3)", borderTop: "none" } }) }) }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { style: { fontSize: 36, textAlign: "center", marginBottom: 16 }, children: result === "goal" ? "\u{1F3C0}\u{1F3AF}" : result === "miss" ? "\u{1F3C0}\u{1F4A8}" : "\u{1F3C0}" }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { style: { width: "100%", maxWidth: 380, marginBottom: 20 }, children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { style: { fontSize: 12, color: "rgba(255,255,255,0.5)", letterSpacing: "0.12em", marginBottom: 8 }, children: "POTENCIA DE LANZAMIENTO" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { style: { height: 28, background: "rgba(255,255,255,0.1)", borderRadius: 4, position: "relative", overflow: "hidden" }, children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { style: { position: "absolute", left: "42%", width: "26%", height: "100%", background: "rgba(255,111,0,0.35)", borderLeft: "2px solid #ff6f00", borderRight: "2px solid #ff6f00" } }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { style: { position: "absolute", top: 0, left: `${barY}%`, width: 6, height: "100%", background: "white", transform: "translateX(-50%)", transition: "none" } })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { style: { display: "flex", justifyContent: "space-between", fontSize: 11, color: "rgba(255,255,255,0.3)", marginTop: 4, letterSpacing: "0.08em" }, children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "POCO" }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { style: { color: "#ff6f00" }, children: "\u2726 ZONA PERFECTA \u2726" }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "DEMASIADO" })
        ] })
      ] }),
      result === "goal" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { style: { ...GS.title, fontSize: 36, color: "#ff6f00", marginBottom: 16 }, children: "\xA1CANASTA! \u{1F389}" }),
      result === "miss" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { style: { ...GS.title, fontSize: 32, color: "#ff5252", marginBottom: 16 }, children: "\xA1FALLADO! \u{1F613}" }),
      !result && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", { style: { ...GS.bigBtn("#e65100"), fontSize: 22, padding: "22px" }, onClick: shoot, children: "\u{1F3C0} \xA1LANZAR!" }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { style: { display: "flex", gap: 8, justifyContent: "center", marginTop: 16 }, children: Array.from({ length: ROUNDS }).map((_, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { style: { width: 12, height: 12, borderRadius: "50%", background: i < score ? "#ff6f00" : i < round - 1 ? "#ff5252" : "rgba(255,255,255,0.2)", border: "2px solid rgba(255,255,255,0.3)" } }, i)) })
    ] });
    const pct = Math.round(score / ROUNDS * 100);
    return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
      EndScreen,
      {
        emoji: score >= 4 ? "\u{1F3C6}" : score >= 2 ? "\u{1F3C0}" : "\u{1F605}",
        title: `${score}/${ROUNDS} CANASTAS`,
        color: "#ff6f00",
        msg: score === ROUNDS ? "\xA1PERFECTA Erin! \xA1Eres la mejor!" : score >= 3 ? "\xA1Muy bien! \u{1F525}" : score >= 2 ? "\xA1Buen intento!" : "\xA1Practica un poco m\xE1s!",
        barPct: pct,
        onRetry: () => startRound(1, 0),
        onDone
      }
    );
  }
  function GameTennis({ onDone }) {
    const ROUNDS = 5;
    const [screen, setScreen] = (0, import_react.useState)("intro");
    const [round, setRound] = (0, import_react.useState)(1);
    const [score, setScore] = (0, import_react.useState)(0);
    const [ballX, setBallX] = (0, import_react.useState)(5);
    const [result, setResult] = (0, import_react.useState)(null);
    const bRef = (0, import_react.useState)(5);
    const dRef = (0, import_react.useState)(1);
    const hitRef = (0, import_react.useState)(false);
    const rafRef = (0, import_react.useState)(null);
    function startRound(r, s) {
      setRound(r);
      setScore(s);
      bRef[0] = 5;
      dRef[0] = 1;
      hitRef[0] = false;
      setBallX(5);
      setResult(null);
      setScreen("play");
      const spd = 1.4 + r * 0.3;
      function step() {
        if (hitRef[0]) return;
        let x = bRef[0] + dRef[0] * spd;
        if (x >= 95) {
          x = 95;
          dRef[0] = -1;
        }
        if (x <= 5) {
          x = 5;
          dRef[0] = 1;
        }
        bRef[0] = x;
        setBallX(x);
        rafRef[0] = requestAnimationFrame(step);
      }
      rafRef[0] = requestAnimationFrame(step);
    }
    function swing() {
      if (hitRef[0] || screen !== "play") return;
      hitRef[0] = true;
      cancelAnimationFrame(rafRef[0]);
      const x = bRef[0], isGoal = x >= 75 && x <= 95;
      setResult(isGoal ? "goal" : "miss");
      setTimeout(() => {
        const ns = isGoal ? score + 1 : score, nr = round + 1;
        if (nr > ROUNDS) {
          setScore(ns);
          setScreen("end");
        } else startRound(nr, ns);
      }, 1e3);
    }
    if (screen === "intro") return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { style: GS.page("linear-gradient(180deg,#1a3300 0%,#020500 100%)"), children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("style", { children: FONTS }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { style: GS.tag, children: "MINIJUEGO \u{1F3BE} TENIS" }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { style: { fontSize: 72, marginBottom: 8 }, children: "\u{1F3BE}" }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { style: { ...GS.title, fontSize: "clamp(26px,6vw,44px)", marginBottom: 12 }, children: "\xA1Devuelve la pelota!" }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { style: { ...GS.serif, fontSize: 16, color: "rgba(255,255,255,0.65)", fontStyle: "italic", textAlign: "center", maxWidth: 300, marginBottom: 28, lineHeight: 1.6 }, children: [
        "La pelota viene hacia ti.",
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
        "Pulsa ",
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("b", { style: { color: "#c6ff00" }, children: "\xA1GOLPEAR!" }),
        " cuando est\xE9 en la zona verde (derecha) para devolverla."
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", { style: GS.bigBtn("#558b2f"), onClick: () => startRound(1, 0), children: "\u{1F3BE} \xA1EMPEZAR!" }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", { style: GS.outBtn, onClick: onDone, children: "Saltar \u2192" })
    ] });
    if (screen === "play" || result) return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { style: GS.page("linear-gradient(180deg,#1a3300 0%,#020500 100%)"), children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("style", { children: FONTS }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { style: { width: "100%", maxWidth: 440, display: "flex", justifyContent: "space-between", marginBottom: 12 }, children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { style: { fontSize: 13, color: "rgba(255,255,255,0.5)", letterSpacing: "0.1em" }, children: [
          "PELOTA ",
          round,
          "/",
          ROUNDS
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { style: { fontSize: 15, color: "#c6ff00" }, children: [
          "\u{1F3BE} ",
          score,
          " PUNTOS"
        ] })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { style: { width: "100%", maxWidth: 440, height: 100, background: "rgba(85,139,47,0.25)", border: "2px solid rgba(85,139,47,0.5)", position: "relative", marginBottom: 20, overflow: "hidden" }, children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { style: { position: "absolute", top: 0, bottom: 0, right: 0, width: "20%", background: "rgba(198,255,0,0.15)", borderLeft: "2px dashed rgba(198,255,0,0.5)" } }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { style: { position: "absolute", top: 8, right: "5%", fontSize: 11, color: "rgba(198,255,0,0.6)", letterSpacing: "0.08em" }, children: "ZONA \u2726" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { style: { position: "absolute", top: 0, bottom: 0, left: "50%", width: 2, background: "rgba(255,255,255,0.2)" } }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { style: { position: "absolute", top: "35%", left: `${ballX}%`, transform: "translateX(-50%)", fontSize: 28, zIndex: 3 }, children: "\u{1F3BE}" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { style: { position: "absolute", bottom: 8, right: "5%", fontSize: 28 }, children: "\u{1F3F8}" }),
        result === "goal" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { style: { position: "absolute", inset: 0, background: "rgba(198,255,0,0.2)", display: "flex", alignItems: "center", justifyContent: "center" }, children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { style: { ...GS.title, fontSize: 40, color: "#c6ff00" }, children: "\xA1PUNTO! \u{1F389}" }) }),
        result === "miss" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { style: { position: "absolute", inset: 0, background: "rgba(255,50,50,0.2)", display: "flex", alignItems: "center", justifyContent: "center" }, children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { style: { ...GS.title, fontSize: 36, color: "#ff5252" }, children: "FALLADA \u{1F613}" }) })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { style: { ...GS.serif, fontSize: 15, color: "rgba(255,255,255,0.5)", fontStyle: "italic", marginBottom: 16, textAlign: "center" }, children: !result ? "\xA1Golpea cuando la pelota est\xE9 en la zona verde (derecha)!" : "" }),
      !result && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", { style: { ...GS.bigBtn("#558b2f"), fontSize: 22, padding: "22px" }, onClick: swing, children: "\u{1F3F8} \xA1GOLPEAR!" }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { style: { display: "flex", gap: 8, justifyContent: "center", marginTop: 16 }, children: Array.from({ length: ROUNDS }).map((_, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { style: { width: 12, height: 12, borderRadius: "50%", background: i < score ? "#c6ff00" : i < round - 1 ? "#ff5252" : "rgba(255,255,255,0.2)", border: "2px solid rgba(255,255,255,0.3)" } }, i)) })
    ] });
    const pct = Math.round(score / ROUNDS * 100);
    return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
      EndScreen,
      {
        emoji: score >= 4 ? "\u{1F3C6}" : score >= 2 ? "\u{1F3BE}" : "\u{1F605}",
        title: `${score}/${ROUNDS} PUNTOS`,
        color: "#c6ff00",
        msg: score === ROUNDS ? "\xA1PERFECTA Erin! \xA1Juegas como Alcaraz!" : score >= 3 ? "\xA1Muy bien! \u{1F3BE}" : score >= 2 ? "\xA1Buen intento!" : "\xA1La pelota pas\xF3 de largo! Int\xE9ntalo de nuevo.",
        barPct: pct,
        onRetry: () => startRound(1, 0),
        onDone
      }
    );
  }
  var GAMES = { football: GameFootball, music: GameMusic, boxing: GameBoxing, basketball: GameBasketball, tennis: GameTennis };
  function Magazine() {
    const [pages, setPages] = (0, import_react.useState)([]);
    const [current, setCurrent] = (0, import_react.useState)(0);
    const [phase, setPhase] = (0, import_react.useState)("cover");
    const [chosenInterest, setChosenInterest] = (0, import_react.useState)(null);
    function handleSelect(interest) {
      setChosenInterest(interest);
      setPhase("game");
    }
    function handleGameDone() {
      setPages(buildPages(chosenInterest.id));
      setCurrent(0);
      setPhase("article");
    }
    function handleRemix(idx) {
      const updated = [...pages];
      updated[idx] = randomPage(pages[idx].interestId);
      setPages(updated);
    }
    const page = pages[current];
    const GameComponent = chosenInterest ? GAMES[chosenInterest.id] : null;
    if (phase === "cover") return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CoverPage, { onSelect: handleSelect });
    if (phase === "game" && GameComponent) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(GameComponent, { onDone: handleGameDone });
    if (phase === "article" && page) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
      ArticlePage,
      {
        page,
        pageNum: current + 1,
        total: pages.length,
        isFirst: current === 0,
        onPrev: () => setCurrent((c) => c - 1),
        onNext: () => setCurrent((c) => c + 1),
        onRemix: () => handleRemix(current),
        onBack: () => {
          setPhase("cover");
          setPages([]);
        }
      }
    );
    return null;
  }
  return __toCommonJS(El_Remix_exports);
})();
