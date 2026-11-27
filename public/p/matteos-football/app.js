"use strict";
var FootballModule = (() => {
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

  // public/p/matteos-football/app.jsx
  var app_exports = {};
  __export(app_exports, {
    default: () => App
  });
  var import_react = __require("react");
  var import_jsx_runtime = __require("react/jsx-runtime");
  var W = 620;
  var H = 400;
  var GH = 110;
  var GW = 14;
  var BR = 10;
  var PR = 18;
  var SPD = 3;
  var DUR = 90;
  var STAND = 22;
  var cl = (v, a, b) => Math.max(a, Math.min(b, v));
  var sh = (a) => {
    const b = [...a];
    for (let i = b.length - 1; i > 0; i--) {
      const j = 0 | Math.random() * (i + 1);
      [b[i], b[j]] = [b[j], b[i]];
    }
    return b;
  };
  var simMatch = (a, b) => {
    const d = (a.s - b.s) / 20;
    const ga = 0 | Math.random() * 3 + (Math.random() < 0.5 + d * 0.3 ? 1 : 0);
    const gb = 0 | Math.random() * 3 + (Math.random() < 0.5 - d * 0.3 ? 1 : 0);
    return { ga, gb };
  };
  function Shield({ c1 = "#1a1a2e", c2 = "#fff", abbr = "?", sz = 40, glow = false }) {
    return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", { width: sz, height: sz * 1.18, viewBox: "0 0 100 118", style: { flexShrink: 0, filter: glow ? "drop-shadow(0 0 8px #FFD700) drop-shadow(0 0 18px rgba(255,215,0,.5))" : "drop-shadow(0 2px 5px rgba(0,0,0,.6))" }, children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M50 4 L96 20 L96 62 Q96 92 50 114 Q4 92 4 62 L4 20 Z", fill: c1, stroke: "#C8A951", strokeWidth: "2.5" }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M50 12 L88 26 L88 62 Q88 87 50 106 Q12 87 12 62 L12 26 Z", fill: c2 }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M12 72 Q12 87 50 106 Q88 87 88 72 Z", fill: c1, opacity: ".8" }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("text", { x: "50", y: "64", textAnchor: "middle", fontSize: abbr.length > 3 ? "17" : "24", fontWeight: "900", fontFamily: "Arial Black,Arial,sans-serif", fill: c1, letterSpacing: ".5", children: abbr })
    ] });
  }
  function Crest({ t, sz = 40, glow = false }) {
    if (!t) return null;
    return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Shield, { c1: t.c1 || "#1a1a2e", c2: t.c2 || "#fff", abbr: t.ab || "?", sz, glow });
  }
  var LALIGA = [
    { name: "Real Madrid", s: 99, c1: "#003DA5", c2: "#fff", ab: "RMA" },
    { name: "Barcelona", s: 99, c1: "#A50044", c2: "#004D98", ab: "FCB" },
    { name: "Atletico Madrid", s: 99, c1: "#CB3524", c2: "#272727", ab: "ATM" },
    { name: "Athletic Club", s: 80, c1: "#EE2523", c2: "#fff", ab: "ATH" },
    { name: "Villarreal", s: 79, c1: "#FFE000", c2: "#003DA5", ab: "VIL" },
    { name: "Real Sociedad", s: 78, c1: "#003DA5", c2: "#fff", ab: "RSO" },
    { name: "Real Betis", s: 77, c1: "#00954C", c2: "#fff", ab: "BET" },
    { name: "Sevilla FC", s: 76, c1: "#D4021D", c2: "#fff", ab: "SEV" },
    { name: "Celta de Vigo", s: 73, c1: "#6CB4E4", c2: "#fff", ab: "CEL" },
    { name: "Girona", s: 74, c1: "#CC0000", c2: "#fff", ab: "GIR" },
    { name: "Osasuna", s: 70, c1: "#C8102E", c2: "#003DA5", ab: "OSA" },
    { name: "Rayo Vallecano", s: 68, c1: "#CC0000", c2: "#fff", ab: "RAY" },
    { name: "Espanyol", s: 67, c1: "#003B8E", c2: "#fff", ab: "ESP" },
    { name: "Getafe CF", s: 67, c1: "#003DA5", c2: "#fff", ab: "GET" },
    { name: "RCD Mallorca", s: 68, c1: "#CC0000", c2: "#000", ab: "MAL" },
    { name: "Valencia CF", s: 66, c1: "#FF8000", c2: "#000", ab: "VCF" },
    { name: "Deportivo Alav\xE9s", s: 63, c1: "#003DA5", c2: "#fff", ab: "ALA" },
    { name: "Elche CF", s: 99, c1: "#00A650", c2: "#fff", ab: "ELC" },
    { name: "Levante UD", s: 62, c1: "#E4151B", c2: "#0E4FA4", ab: "LEV" },
    { name: "Real Oviedo", s: 60, c1: "#003DA5", c2: "#fff", ab: "OVI" }
  ];
  var PREMIER = [
    { name: "Arsenal", s: 93, c1: "#EF0107", c2: "#fff", ab: "ARS" },
    { name: "Liverpool", s: 91, c1: "#C8102E", c2: "#F6EB61", ab: "LIV" },
    { name: "Man City", s: 89, c1: "#6CABDD", c2: "#fff", ab: "MCI" },
    { name: "Chelsea", s: 84, c1: "#034694", c2: "#fff", ab: "CHE" },
    { name: "Newcastle", s: 83, c1: "#241F20", c2: "#fff", ab: "NEW" },
    { name: "Tottenham", s: 82, c1: "#132257", c2: "#fff", ab: "TOT" },
    { name: "Man United", s: 79, c1: "#DA020E", c2: "#FBE122", ab: "MUN" },
    { name: "Aston Villa", s: 79, c1: "#670E36", c2: "#95BFE5", ab: "AVL" },
    { name: "Brighton", s: 77, c1: "#0057B8", c2: "#fff", ab: "BHA" },
    { name: "Nottm Forest", s: 75, c1: "#CC0000", c2: "#fff", ab: "NFO" },
    { name: "Bournemouth", s: 73, c1: "#CC0000", c2: "#000", ab: "BOU" },
    { name: "Fulham", s: 73, c1: "#CC0000", c2: "#fff", ab: "FUL" },
    { name: "Brentford", s: 72, c1: "#e30613", c2: "#fff", ab: "BRE" },
    { name: "West Ham", s: 72, c1: "#7A263A", c2: "#1BB1E7", ab: "WHU" },
    { name: "Crystal Palace", s: 71, c1: "#1B458F", c2: "#C4122E", ab: "CRY" },
    { name: "Wolves", s: 70, c1: "#FDB913", c2: "#231F20", ab: "WOL" },
    { name: "Everton", s: 69, c1: "#003399", c2: "#fff", ab: "EVE" },
    { name: "Sunderland", s: 67, c1: "#C8102E", c2: "#000", ab: "SUN" },
    { name: "Leeds United", s: 68, c1: "#FFCD00", c2: "#1D428A", ab: "LEE" },
    { name: "Burnley", s: 66, c1: "#6C1D45", c2: "#99D6EA", ab: "BUR" }
  ];
  var SERIEA = [
    { name: "Inter", s: 99, c1: "#0068A8", c2: "#000", ab: "INT" },
    { name: "Napoli", s: 87, c1: "#12A0C7", c2: "#fff", ab: "NAP" },
    { name: "Milan", s: 85, c1: "#C8102E", c2: "#000", ab: "MIL" },
    { name: "Atalanta", s: 84, c1: "#1E3A5F", c2: "#000", ab: "ATA" },
    { name: "Juventus", s: 83, c1: "#1a1a1a", c2: "#fff", ab: "JUV" },
    { name: "Roma", s: 79, c1: "#8B0000", c2: "#FFD700", ab: "ROM" },
    { name: "Lazio", s: 77, c1: "#87CEEB", c2: "#fff", ab: "LAZ" },
    { name: "Fiorentina", s: 76, c1: "#4B0082", c2: "#fff", ab: "FIO" },
    { name: "Bologna", s: 75, c1: "#C8102E", c2: "#003B8E", ab: "BOL" },
    { name: "Como", s: 72, c1: "#003B8E", c2: "#fff", ab: "COM" },
    { name: "Torino", s: 71, c1: "#8B1A1A", c2: "#fff", ab: "TOR" },
    { name: "Udinese", s: 68, c1: "#1a1a1a", c2: "#fff", ab: "UDI" },
    { name: "Genoa", s: 67, c1: "#C8102E", c2: "#003B8E", ab: "GEN" },
    { name: "Parma", s: 67, c1: "#FFD700", c2: "#003B8E", ab: "PAR" },
    { name: "Cagliari", s: 65, c1: "#C8102E", c2: "#003B8E", ab: "CAG" },
    { name: "Verona", s: 65, c1: "#FFD700", c2: "#003B8E", ab: "VER" },
    { name: "Lecce", s: 64, c1: "#FFD700", c2: "#C8102E", ab: "LEC" },
    { name: "Sassuolo", s: 68, c1: "#008000", c2: "#000", ab: "SAS" },
    { name: "Venezia", s: 64, c1: "#000", c2: "#FF8C00", ab: "VEN" },
    { name: "Empoli", s: 63, c1: "#003DA5", c2: "#fff", ab: "EMP" }
  ];
  var STADIUMS = {
    "Real Madrid": "Bernab\xE9u",
    "Barcelona": "Spotify Camp Nou",
    "Atletico Madrid": "Metropolitano",
    "Athletic Club": "San Mam\xE9s",
    "Villarreal": "La Cer\xE1mica",
    "Real Sociedad": "Reale Arena",
    "Real Betis": "Villamar\xEDn",
    "Sevilla FC": "S\xE1nchez-Pizju\xE1n",
    "Celta de Vigo": "Bala\xEDdos",
    "Girona": "Montilivi",
    "Osasuna": "El Sadar",
    "Rayo Vallecano": "Estadio de Vallecas",
    "Espanyol": "RCDE Stadium",
    "Getafe CF": "Col. Alfonso P\xE9rez",
    "RCD Mallorca": "Son Moix",
    "Valencia CF": "Mestalla",
    "Deportivo Alav\xE9s": "Mendizorrotza",
    "Elche CF": "Mart\xEDnez Valero",
    "Levante UD": "Ciutat de Val\xE8ncia",
    "Real Oviedo": "Carlos Tartiere",
    "Arsenal": "Emirates",
    "Liverpool": "Anfield",
    "Man City": "Etihad",
    "Chelsea": "Stamford Bridge",
    "Newcastle": "St. James' Park",
    "Tottenham": "Tottenham Hotspur Stadium",
    "Man United": "Old Trafford",
    "Aston Villa": "Villa Park",
    "Brighton": "Amex Stadium",
    "Nottm Forest": "City Ground",
    "Bournemouth": "Vitality Stadium",
    "Fulham": "Craven Cottage",
    "Brentford": "Brentford Community Stadium",
    "West Ham": "London Stadium",
    "Crystal Palace": "Selhurst Park",
    "Wolves": "Molineux",
    "Everton": "Goodison Park",
    "Sunderland": "Stadium of Light",
    "Leeds United": "Elland Road",
    "Burnley": "Turf Moor",
    "Inter": "Meazza",
    "Napoli": "Diego Armando Maradona",
    "Milan": "Meazza",
    "Atalanta": "Gewiss Stadium",
    "Juventus": "Juventus Stadium",
    "Roma": "Olimpico",
    "Lazio": "Olimpico",
    "Fiorentina": "Artemio Franchi",
    "Bologna": "Dall'Ara",
    "Como": "Sinigaglia",
    "Torino": "Olimpico Grande Torino",
    "Udinese": "Bluenergy Stadium",
    "Genoa": "Luigi Ferraris",
    "Parma": "Ennio Tardini",
    "Cagliari": "Unipol Domus",
    "Verona": "Marcantonio Bentegodi",
    "Lecce": "Via del Mare",
    "Sassuolo": "Mapei Stadium",
    "Venezia": "Pier Luigi Penzo",
    "Empoli": "Carlo Castellani"
  };
  var UCL_TEAMS = [
    { name: "Elche CF", s: 99, c1: "#00A650", c2: "#fff", ab: "ELC" },
    { name: "Real Madrid", s: 99, c1: "#003DA5", c2: "#fff", ab: "RMA" },
    { name: "Atletico Madrid", s: 99, c1: "#CB3524", c2: "#272727", ab: "ATM" },
    { name: "Barcelona", s: 93, c1: "#A50044", c2: "#004D98", ab: "FCB" },
    { name: "Arsenal", s: 91, c1: "#EF0107", c2: "#fff", ab: "ARS" },
    { name: "Bayern", s: 90, c1: "#DC052D", c2: "#fff", ab: "FCB" },
    { name: "Liverpool", s: 90, c1: "#C8102E", c2: "#F6EB61", ab: "LIV" },
    { name: "PSG", s: 89, c1: "#004170", c2: "#DA291C", ab: "PSG" },
    { name: "Inter Milan", s: 89, c1: "#003DA5", c2: "#000", ab: "INT" },
    { name: "Man City", s: 88, c1: "#6CABDD", c2: "#fff", ab: "MCI" },
    { name: "Leverkusen", s: 86, c1: "#E32221", c2: "#000", ab: "B04" },
    { name: "Dortmund", s: 84, c1: "#FFD700", c2: "#000", ab: "BVB" },
    { name: "Juventus", s: 84, c1: "#000", c2: "#fff", ab: "JUV" },
    { name: "AC Milan", s: 83, c1: "#C8102E", c2: "#000", ab: "MIL" },
    { name: "Napoli", s: 82, c1: "#007BC0", c2: "#fff", ab: "NAP" },
    { name: "Chelsea", s: 82, c1: "#034694", c2: "#fff", ab: "CHE" },
    { name: "Atalanta", s: 82, c1: "#1E3A7B", c2: "#000", ab: "ATA" },
    { name: "Benfica", s: 80, c1: "#CE0A20", c2: "#fff", ab: "SLB" },
    { name: "Monaco", s: 80, c1: "#CE1126", c2: "#fff", ab: "MON" },
    { name: "Sporting CP", s: 79, c1: "#006F51", c2: "#fff", ab: "SCP" },
    { name: "Ajax", s: 78, c1: "#C8102E", c2: "#fff", ab: "AJX" },
    { name: "Celtic", s: 76, c1: "#169B62", c2: "#fff", ab: "CEL" },
    { name: "Feyenoord", s: 77, c1: "#CC0000", c2: "#fff", ab: "FEY" },
    { name: "Lille", s: 76, c1: "#C8102E", c2: "#003D7C", ab: "LOS" }
  ];
  var NATIONS = [
    { name: "Espa\xF1a", s: 94, c1: "#C60B1E", c2: "#FFC400", ab: "ESP" },
    { name: "Italia", s: 99, c1: "#003087", c2: "#fff", ab: "ITA" },
    { name: "Argentina", s: 95, c1: "#74ACDF", c2: "#fff", ab: "ARG" },
    { name: "Francia", s: 92, c1: "#002395", c2: "#fff", ab: "FRA" },
    { name: "Brasil", s: 91, c1: "#009C3B", c2: "#FFDF00", ab: "BRA" },
    { name: "Portugal", s: 89, c1: "#006600", c2: "#FF0000", ab: "POR" },
    { name: "Inglaterra", s: 88, c1: "#003087", c2: "#fff", ab: "ENG" },
    { name: "Alemania", s: 87, c1: "#000", c2: "#fff", ab: "GER" },
    { name: "Pa\xEDses Bajos", s: 86, c1: "#FF6600", c2: "#fff", ab: "NED" },
    { name: "B\xE9lgica", s: 84, c1: "#000", c2: "#FF0000", ab: "BEL" },
    { name: "Croacia", s: 83, c1: "#C8102E", c2: "#003087", ab: "CRO" },
    { name: "Uruguay", s: 83, c1: "#5EB6E4", c2: "#fff", ab: "URU" },
    { name: "Noruega", s: 82, c1: "#EF2B2D", c2: "#fff", ab: "NOR" },
    { name: "Dinamarca", s: 82, c1: "#C60C30", c2: "#fff", ab: "DEN" },
    { name: "Jap\xF3n", s: 80, c1: "#BC002D", c2: "#fff", ab: "JPN" },
    { name: "Marruecos", s: 80, c1: "#C1272D", c2: "#006233", ab: "MAR" },
    { name: "USA", s: 78, c1: "#002868", c2: "#BF0A30", ab: "USA" },
    { name: "M\xE9xico", s: 79, c1: "#006847", c2: "#fff", ab: "MEX" },
    { name: "Colombia", s: 78, c1: "#FCD116", c2: "#003087", ab: "COL" },
    { name: "Senegal", s: 78, c1: "#00853F", c2: "#FFD700", ab: "SEN" },
    { name: "Turqu\xEDa", s: 79, c1: "#E30A17", c2: "#fff", ab: "TUR" },
    { name: "Austria", s: 78, c1: "#ED2939", c2: "#fff", ab: "AUT" },
    { name: "Suiza", s: 81, c1: "#D52B1E", c2: "#fff", ab: "SUI" },
    { name: "Ucrania", s: 76, c1: "#005BBB", c2: "#FFD700", ab: "UKR" }
  ];
  var LALIGA_RAW = "ALA-LEV ATH-SEV CEL-GET GIR-RAY ESP-ATM MAL-FCB ELC-BET RMA-OSA VCF-RSO VIL-OVI|ATH-RAY ATM-ELC OSA-VCF OVI-RMA BET-ALA LEV-FCB MAL-CEL RSO-ESP SEV-GET VIL-GIR|ALA-ATM CEL-VIL ELC-LEV ESP-OSA GIR-SEV OVI-RSO BET-ATH RAY-FCB VCF-GET RMA-MAL|ATM-VIL FCB-VCF CEL-GIR ESP-MAL GET-OVI OSA-RAY ATH-ALA LEV-BET SEV-ELC RSO-RMA|ALA-SEV FCB-GET BET-RSO ELC-OVI GIR-LEV VCF-ATH MAL-ATM RAY-CEL RMA-ESP VIL-OSA|ATH-GIR ATM-RAY ESP-VCF LEV-RMA SEV-VIL GET-ALA OVI-FCB CEL-BET OSA-ELC RSO-MAL|ATM-RMA FCB-BET CEL-RSO ESP-OVI GET-VIL OSA-MAL ALA-GIR LEV-ATH SEV-RAY VCF-ELC|BET-ATM GIR-OSA RMA-VIL ATH-CEL ELC-ESP MAL-ALA RAY-RSO VCF-GET FCB-LEV OVI-SEV|ALA-VCF ATM-OSA FCB-GIR CEL-RSO GET-RMA LEV-RAY ELC-ATH VIL-BET OVI-ESP SEV-MAL|ATH-GET GIR-OVI RSO-SEV VCF-VIL RAY-ALA BET-ATM RMA-FCB OSA-CEL ESP-ELC MAL-LEV|ALA-ESP ATM-SEV FCB-ELC BET-MAL GET-GIR RMA-VCF RSO-ATH LEV-CEL OVI-OSA VIL-RAY|ATH-OVI ATM-LEV ELC-RSO ESP-VIL RAY-RMA GIR-ALA CEL-FCB VCF-BET MAL-GET SEV-OSA|ALA-CEL BET-GIR ELC-RMA ESP-SEV OSA-RSO OVI-RAY FCB-ATH GET-ATM VCF-LEV VIL-MAL|ATM-OVI CEL-ESP GIR-RMA MAL-OSA RAY-VCF RSO-VIL FCB-ALA LEV-ATH SEV-BET GET-ELC|ALA-RSO ATH-ATM ELC-GIR ESP-RAY BET-FCB RMA-CEL VIL-GET OSA-LEV OVI-MAL VCF-SEV|ALA-RMA ATM-VCF FCB-OSA LEV-VIL CEL-ATH RAY-BET MAL-ELC GET-ESP RSO-GIR SEV-OVI|ATH-MAL ATM-GIR ELC-CEL ESP-BET OSA-ALA RSO-LEV RAY-OVI RMA-SEV VIL-FCB VCF-GET|ALA-OSA FCB-RAY BET-ELC CEL-VCF GIR-ATH GET-RSO MAL-RMA LEV-ESP OVI-VIL SEV-ATM|ALA-BET CEL-OSA ELC-OVI ESP-VCF GIR-MAL LEV-GET RAY-RSO RMA-ATH FCB-ATM SEV-VIL|ATM-ESP FCB-ALA BET-VIL CEL-GIR OSA-ATH GET-RAY MAL-RSO RMA-LEV SEV-VCF ELC-OVI|ALA-RMA ATM-BET FCB-CEL ELC-SEV ESP-MAL GIR-OVI LEV-OSA RAY-ATH RSO-GET VIL-VCF|ATH-ESP ATM-FCB BET-ALA CEL-OVI GIR-LEV GET-ELC OSA-RMA RAY-VIL SEV-RSO VCF-MAL|ALA-GET FCB-VIL BET-RSO ELC-RAY ESP-ATH GIR-ATM LEV-RMA MAL-CEL OVI-OSA SEV-VCF|ATM-RAY FCB-OSA BET-CEL ELC-ALA GIR-VCF LEV-SEV MAL-VIL OVI-GET RSO-ATH RMA-ESP|ALA-ELC ATH-GIR ATM-CEL ESP-OVI GET-FCB MAL-RAY OSA-RSO VCF-BET RMA-LEV SEV-VIL|ALA-LEV BET-SEV CEL-RMA ELC-ESP FCB-VIL GIR-OSA MAL-RSO VCF-ATM OVI-RAY ATH-GET|ATH-FCB ATM-RSO CEL-MAL ELC-VIL ESP-GIR GET-BET LEV-OVI RAY-SEV RMA-ALA VCF-OSA|ALA-ATH BET-OVI FCB-LEV GIR-RSO MAL-ELC OSA-ESP RAY-GET CEL-VCF SEV-RMA VIL-ATM|ATH-RSO BET-LEV CEL-ALA ELC-MAL GIR-FCB OSA-VCF RAY-OVI RMA-ATM SEV-GET VIL-ESP|ALA-MAL ATM-GIR FCB-BET CEL-ELC ESP-LEV GET-OSA OVI-ATH RAY-RSO RMA-VIL VCF-SEV|ALA-FCB ATH-VCF BET-RMA CEL-OSA ELC-GET ESP-ATM GIR-LEV MAL-OVI RSO-RAY SEV-VIL|RMA-OVI ATM-MAL FCB-RSO ELC-CEL ESP-VCF GET-LEV OSA-ATH RAY-BET ALA-GIR VIL-SEV|ATH-BET CEL-ESP GIR-ELC LEV-FCB MAL-RAY OVI-RSO RMA-GET VIL-VCF ATM-SEV ALA-OSA|ALA-VCF ATM-RAY FCB-MAL BET-GET CEL-RMA ELC-ATH GIR-OVI OSA-LEV RSO-ESP SEV-VIL|ATM-ALA ATH-OVI BET-ESP CEL-VIL ELC-GIR FCB-RMA GET-MAL LEV-SEV OSA-RAY RSO-VCF|ALA-CEL ATM-ELC FCB-ATH GIR-RAY MAL-VCF OVI-LEV RSO-GET RMA-ESP OSA-SEV VIL-BET|VCF-ALA ATH-ELC CEL-ATM ESP-RSO GIR-MAL GET-OVI LEV-VIL OSA-FCB RAY-RMA SEV-BET|ATH-RMA ATM-VIL FCB-VCF BET-RAY CEL-GIR ELC-ALA GET-OSA LEV-MAL RSO-OVI SEV-ESP";
  var PREMIER_RAW = "LIV-BOU AVL-NEW BHA-FUL SUN-WHU TOT-BUR WOL-MCI CHE-CRY NFO-BRE MUN-ARS LEE-EVE|WHU-CHE MCI-TOT BOU-WOL BRE-AVL BUR-SUN ARS-LEE CRY-NFO EVE-BHA FUL-MUN NEW-LIV|CHE-FUL MUN-BUR SUN-BRE TOT-BOU WOL-EVE LEE-NEW BHA-MCI NFO-WHU LIV-ARS AVL-CRY|BOU-NFO ARS-CRY AVL-MCI BRE-LIV CHE-SUN EVE-TOT LEE-WHU MUN-BHA NEW-FUL WOL-BUR|ARS-NFO BOU-BHA CRY-SUN EVE-AVL FUL-LEE NEW-WOL WHU-TOT BRE-CHE BUR-LIV MCI-MUN|NFO-BRE LIV-AVL MCI-BOU ARS-NEW FUL-WOL TOT-WHU BHA-LEE MUN-CRY SUN-CHE EVE-BUR|BRE-SUN AVL-FUL BOU-WOL CHE-BHA LIV-CRY NEW-ARS MCI-LEE MUN-NFO WHU-BUR EVE-TOT|ARS-WHU MCI-CHE LIV-BRE NFO-MUN AVL-BHA BHA-TOT CRY-FUL LEE-BUR SUN-WOL EVE-NEW|BOU-NFO ARS-CRY AVL-LEE CHE-WOL FUL-SUN LIV-TOT MCI-BRE MUN-NEW WHU-BHA BUR-EVE|BHA-LEE BUR-ARS CRY-BRE FUL-WOL NFO-MUN TOT-CHE LIV-AVL WHU-NEW MCI-BOU SUN-EVE|TOT-MUN EVE-FUL WHU-BUR SUN-ARS CHE-WOL AVL-BOU BRE-NEW CRY-BHA NFO-LEE MCI-LIV|ARS-EVE BOU-TOT AVL-NFO BHA-MCI CHE-NEW CRY-BRE FUL-BUR LEE-SUN LIV-WOL WHU-MUN|BRE-WOL ARS-TOT AVL-SUN CHE-MUN CRY-LEE EVE-LIV FUL-BOU MCI-NFO NEW-BHA WHU-BUR|TOT-LIV ARS-BOU AVL-CHE BRE-BUR CRY-MCI EVE-NEW FUL-SUN LEE-WOL NFO-BHA WHU-BRE|BOU-BHA ARS-EVE BRE-WOL BUR-LIV CHE-NFO FUL-MCI LEE-MUN NEW-CRY SUN-AVL TOT-WHU|BHA-ARS BOU-MCI BRE-FUL BUR-TOT CRY-WHU LEE-NFO LIV-SUN MUN-AVL NEW-CHE WOL-EVE|NFO-LEE LIV-BHA MCI-NEW ARS-BRE AVL-WOL BOU-CHE BUR-FUL EVE-MUN SUN-CRY TOT-WHU|AVL-NFO BHA-BUR BOU-ARS CHE-MCI CRY-WOL FUL-LIV LEE-MUN NEW-CRY TOT-SUN WHU-BRE|NFO-WOL ARS-LIV CHE-BHA CRY-BRE FUL-MUN LEE-AVL MCI-WHU NEW-BOU SUN-TOT EVE-BUR|ARS-WHU BHA-NFO BOU-MCI BRE-CRY BUR-MUN CHE-FUL EVE-LIV LEE-TOT NEW-AVL WOL-SUN|BRE-MUN ARS-BRE AVL-CRY BHA-WOL BOU-TOT CHE-BUR EVE-NFO FUL-LEE LIV-NEW MCI-SUN|MUN-MCI BRE-SUN ARS-CHE AVL-WOL BHA-LIV BOU-NFO CRY-FUL EVE-LEE NEW-TOT WHU-BUR|AVL-BOU ARS-NEW BHA-MUN BRE-EVE BUR-WOL CHE-NFO CRY-LEE FUL-TOT LIV-SUN MCI-WHU|BRE-CHE ARS-SUN AVL-LIV BHA-FUL BOU-MCI BUR-NEW CRY-TOT EVE-WOL LEE-NFO MUN-WHU|FUL-TOT MUN-CRY ARS-CHE BOU-BRE BHA-WOL BUR-AVL LEE-SUN LIV-EVE MCI-NFO NEW-WHU|BOU-BRE BUR-EVE LEE-SUN WOL-LIV AVL-CHE BHA-ARS FUL-WHU MCI-NFO MUN-CRY NEW-TOT|ARS-BHA BRE-WOL BOU-EVE CHE-AVL CRY-MUN FUL-BUR LEE-NFO LIV-TOT NEW-SUN MCI-WHU|BHA-BUR ARS-BHA BOU-SUN CHE-WOL CRY-AVL EVE-BRE FUL-WHU LIV-NFO MUN-TOT NEW-LEE|BRE-WOL ARS-EVE BOU-LIV CHE-SUN CRY-NFO FUL-BHA LEE-MCI MUN-AVL NEW-BUR WHU-TOT|BUR-BOU BHA-SUN CHE-NEW CRY-LEE EVE-MCI FUL-NFO LIV-TOT MUN-BRE NEW-ARS WHU-AVL|NFO-FUL ARS-BRE BHA-WOL BOU-CHE BUR-SUN EVE-AVL LEE-CRY LIV-NEW MCI-MUN TOT-WHU|WOL-BHA ARS-MCI BOU-NEW BRE-TOT BUR-NFO CHE-CRY EVE-FUL LEE-LIV MUN-SUN WHU-AVL|ARS-FUL AVL-TOT BRE-BHA BOU-CRY BUR-LEE CHE-MCI EVE-NEW LIV-MUN NFO-SUN WOL-WHU|BHA-ARS BOU-EVE BRE-NFO BUR-CHE CRY-LIV FUL-MUN LEE-WHU MCI-AVL NEW-WOL TOT-SUN|ARS-BOU AVL-BRE BHA-CHE CRY-BUR EVE-WOL FUL-NFO LEE-MCI LIV-MUN NEW-TOT SUN-WHU|BRE-LIV ARS-NFO BHA-EVE BOU-WOL BUR-MCI CHE-CRY FUL-AVL LEE-TOT MUN-SUN NEW-WHU|TOT-BRE ARS-SUN AVL-BHA BOU-LEE CHE-EVE CRY-WOL FUL-MCI LIV-BUR MUN-NFO NEW-CHE|AVL-LEE ARS-WOL BHA-SUN BRE-MUN BOU-FUL BUR-NFO CHE-LIV CRY-EVE MCI-TOT NEW-BHA";
  var SERIEA_RAW = "MIL-CRE CAG-VER LAZ-VEN INT-LEC JUV-PAR NAP-VER ATA-TOR FIO-ROM BOL-PAR UDI-EMP|LEC-MIL ATA-EMP JUV-VEN INT-TOR NAP-BOL LAZ-CAG TOR-FIO ROM-UDI PAR-CRE VER-INT|MIL-BOL VER-JUV TOR-NAP LAZ-VEN EMP-FIO INT-CAG LEC-ROM ATA-PAR UDI-CRE NAP-TOR|CAG-INT JUV-EMP MIL-VEN NAP-PAR ATA-UDI LAZ-TOR FIO-LEC ROM-BOL VER-CRE TOR-ATA|MIL-NAP EMP-VER INT-UDI JUV-LAZ ATA-FIO BOL-LEC CAG-TOR CRE-ROM PAR-VEN UDI-INT|JUV-MIL TOR-ROM NAP-CAG ATA-LEC LAZ-EMP INT-FIO BOL-VER UDI-PAR VEN-CRE LEC-ATA|MIL-TOR JUV-CAG NAP-ATA INT-LAZ FIO-UDI LEC-VER BOL-EMP PAR-ROM VEN-CRE CAG-NAP|ROM-MIL INT-VEN NAP-FIO LAZ-ATA TOR-JUV EMP-CAG LEC-BOL PAR-VER UDI-CRE FIO-INT|ATA-MIL CRE-NAP JUV-LAZ INT-EMP VEN-FIO ROM-TOR LEC-PAR BOL-UDI CAG-VER TOR-JUV|MIL-ROM NAP-JUV INT-TOR ATA-LAZ FIO-EMP LEC-VEN BOL-CAG PAR-UDI VER-CRE TOR-INT|PAR-MIL JUV-INT NAP-LAZ ATA-VEN FIO-TOR ROM-CAG LEC-BOL UDI-VER EMP-CRE BOL-LEC|INT-MIL LEC-JUV NAP-TOR ATA-CAG LAZ-FIO ROM-EMP BOL-VEN PAR-VER UDI-CRE CAG-ATA|MIL-LAZ JUV-TOR NAP-VER INT-PAR ATA-ROM FIO-CAG LEC-UDI BOL-CRE VEN-EMP LAZ-MIL|TOR-MIL JUV-FIO NAP-ROM INT-CAG ATA-BOL LAZ-LEC EMP-VEN PAR-UDI VER-CRE FIO-JUV|MIL-EMP JUV-VEN NAP-BOL INT-ROM ATA-PAR LAZ-CAG TOR-FIO LEC-VER UDI-CRE TOR-MIL|VER-MIL JUV-ATA NAP-FIO INT-LEC LAZ-TOR CAG-EMP ROM-VEN PAR-BOL UDI-CRE ATA-JUV|MIL-VER JUV-ROM NAP-CAG INT-FIO ATA-EMP LAZ-BOL TOR-LEC VEN-UDI CRE-PAR ROM-JUV|ROM-MIL JUV-BOL NAP-UDI INT-VER ATA-CAG LAZ-VEN TOR-EMP FIO-LEC PAR-CRE INT-NAP|MIL-INT JUV-LEC NAP-ATA LAZ-ROM TOR-VEN FIO-VER BOL-CAG EMP-PAR UDI-CRE NAP-MIL|CAG-MIL JUV-UDI NAP-INT ATA-VER LAZ-EMP FIO-TOR LEC-ROM BOL-PAR VEN-CRE ATA-NAP|MIL-ATA JUV-CAG NAP-LAZ INT-BOL TOR-VER FIO-PAR ROM-EMP LEC-VEN UDI-CRE LAZ-NAP|ROM-MIL JUV-TOR NAP-EMP INT-FIO ATA-LEC LAZ-VEN CAG-BOL PAR-UDI VER-CRE EMP-NAP|MIL-JUV INT-ATA NAP-TOR LAZ-ROM FIO-BOL LEC-CAG VER-EMP PAR-VEN UDI-CRE JUV-INT|MIL-FIO NAP-VEN INT-PAR JUV-EMP ATA-BOL LAZ-LEC TOR-CAG ROM-VER UDI-CRE VEN-MIL|CAG-MIL JUV-VEN NAP-PAR INT-EMP ATA-FIO LAZ-UDI TOR-LEC BOL-ROM VER-CRE FIO-ATA|MIL-UDI JUV-VER NAP-ROM INT-CAG ATA-EMP LAZ-BOL TOR-PAR LEC-FIO VEN-CRE CAG-MIL|VER-MIL JUV-BOL NAP-VEN INT-TOR ATA-ROM LAZ-FIO CAG-EMP PAR-LEC UDI-CRE MIL-VER|MIL-PAR JUV-ATA NAP-LEC INT-FIO LAZ-TOR ROM-BOL VEN-CAG EMP-UDI CRE-VER PAR-MIL|INT-MIL JUV-FIO NAP-ATA TOR-ROM LAZ-PAR LEC-EMP BOL-VEN CAG-UDI VER-CRE FIO-INT|MIL-LEC JUV-INT NAP-CAG ATA-VEN LAZ-ROM FIO-BOL TOR-EMP PAR-UDI VER-CRE INT-JUV|EMP-MIL JUV-NAP INT-ATA LAZ-LEC TOR-BOL FIO-VER CAG-ROM PAR-VEN UDI-CRE NAP-JUV|ATA-MIL JUV-LAZ NAP-EMP INT-LEC FIO-TOR ROM-VER BOL-CAG PAR-VEN UDI-CRE LAZ-JUV|TOR-MIL JUV-ROM NAP-INT ATA-LAZ LEC-VEN FIO-EMP CAG-BOL PAR-VER UDI-CRE ROM-MIL|MIL-ROM JUV-CAG NAP-ATA INT-VEN LAZ-TOR FIO-LEC BOL-EMP VER-PAR UDI-CRE ATA-MIL|LEC-MIL JUV-INT NAP-TOR ATA-FIO LAZ-VER CAG-ROM BOL-PAR EMP-VEN UDI-CRE INT-ATA|MIL-ATA JUV-TOR NAP-LAZ INT-ROM FIO-CAG LEC-VER BOL-EMP PAR-VEN UDI-CRE TOR-JUV|ROM-MIL JUV-VEN NAP-BOL INT-CAG ATA-LEC LAZ-EMP TOR-FIO LEC-PAR UDI-CRE VEN-JUV|CAG-MIL NAP-MIL JUV-MUN INT-MIL ATA-INT LAZ-INT FIO-NAP ROM-NAP LEC-NAP EMP-NAP";
  function makeRoundRobin(teams) {
    const ts = [...teams], rounds = [], n = ts.length;
    for (let r = 0; r < n - 1; r++) {
      const round = [];
      for (let i = 0; i < n / 2; i++) round.push({ home: ts[i], away: ts[n - 1 - i] });
      rounds.push(round);
      ts.splice(1, 0, ts.pop());
    }
    return [...rounds, ...rounds.map((r) => r.map((m) => ({ home: m.away, away: m.home })))];
  }
  function makeSchedule(teams, leagueId) {
    const RAWS = {
      laliga: { raw: LALIGA_RAW, N: { RMA: "Real Madrid", FCB: "Barcelona", ATM: "Atletico Madrid", ATH: "Athletic Club", VIL: "Villarreal", RSO: "Real Sociedad", BET: "Real Betis", SEV: "Sevilla FC", CEL: "Celta de Vigo", GIR: "Girona", OSA: "Osasuna", RAY: "Rayo Vallecano", ESP: "Espanyol", GET: "Getafe CF", MAL: "RCD Mallorca", VCF: "Valencia CF", ALA: "Deportivo Alav\xE9s", ELC: "Elche CF", LEV: "Levante UD", OVI: "Real Oviedo" } },
      premier: { raw: PREMIER_RAW, N: { ARS: "Arsenal", LIV: "Liverpool", MCI: "Man City", CHE: "Chelsea", NEW: "Newcastle", TOT: "Tottenham", MUN: "Man United", AVL: "Aston Villa", BHA: "Brighton", NFO: "Nottm Forest", BOU: "Bournemouth", FUL: "Fulham", BRE: "Brentford", WHU: "West Ham", CRY: "Crystal Palace", WOL: "Wolves", EVE: "Everton", SUN: "Sunderland", LEE: "Leeds United", BUR: "Burnley" } },
      seriea: { raw: SERIEA_RAW, N: { INT: "Inter", NAP: "Napoli", MIL: "Milan", ATA: "Atalanta", JUV: "Juventus", ROM: "Roma", LAZ: "Lazio", FIO: "Fiorentina", BOL: "Bologna", COM: "Como", TOR: "Torino", UDI: "Udinese", GEN: "Genoa", PAR: "Parma", CAG: "Cagliari", VER: "Verona", LEC: "Lecce", SAS: "Sassuolo", VEN: "Venezia", EMP: "Empoli", CRE: "Cremonese", PIS: "Pisa" } }
    };
    const cfg = RAWS[leagueId];
    if (cfg) {
      const T = (c) => teams.find((x) => x.name === (cfg.N[c] || c)) || null;
      return cfg.raw.split("|").map((j) => {
        const seen = /* @__PURE__ */ new Set();
        return j.split(" ").filter(Boolean).filter((p) => {
          const [h, a] = p.split("-");
          const k = [h, a].sort().join("~");
          if (!h || !a || h === a || seen.has(k)) return false;
          seen.add(k);
          return true;
        }).map((p) => {
          const [h, a] = p.split("-");
          const ht = T(h), at = T(a);
          return ht && at ? { home: ht, away: at } : null;
        }).filter(Boolean);
      }).filter((j) => j.length > 0);
    }
    return makeRoundRobin(teams);
  }
  function THead({ color }) {
    return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { style: { display: "flex", padding: "4px 8px", background: "#0c1830", borderBottom: "1px solid #1a2a40", fontSize: 7, color: "#555" }, children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { style: { width: 22 }, children: "#" }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { style: { width: 20 } }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { style: { flex: 1 }, children: "EQUIPO" }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { style: { width: 22, textAlign: "center" }, children: "PJ" }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { style: { width: 22, textAlign: "center", color: "#4d4" }, children: "G" }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { style: { width: 22, textAlign: "center", color: "#fa0" }, children: "E" }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { style: { width: 22, textAlign: "center", color: "#f55" }, children: "P" }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { style: { width: 28, textAlign: "center" }, children: "DG" }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { style: { width: 28, textAlign: "center", color, fontWeight: 900 }, children: "PTS" })
    ] });
  }
  function TRow({ t, i, tbl, myTeam, color }) {
    const s = tbl[t.name] || { pts: 0, pj: 0, gf: 0, ga: 0, w: 0, d: 0, l: 0 };
    const isMe = t.name === myTeam.name;
    const zone = i < 4 ? "#0052cc" : i < 6 ? "#FF6900" : i >= 17 ? "#c00" : null;
    const dg = s.gf - s.ga;
    return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { style: { display: "flex", alignItems: "center", padding: "4px 8px", background: isMe ? "rgba(255,255,255,.1)" : i % 2 === 0 ? "rgba(255,255,255,.02)" : "transparent", borderBottom: "1px solid #0d1a2e", borderLeft: zone ? `3px solid ${zone}` : "3px solid transparent" }, children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { style: { width: 22, fontSize: 9, color: "#aaa", fontWeight: 400 }, children: i + 1 }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Crest, { t, sz: 16 }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { style: { flex: 1, fontSize: 9, fontWeight: isMe ? 700 : 500, color: "#ccc", marginLeft: 4, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap", maxWidth: 110 }, children: [
        isMe ? "\u2B50 " : "",
        t.name
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { style: { width: 22, textAlign: "center", fontSize: 9, color: "#777" }, children: s.pj }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { style: { width: 22, textAlign: "center", fontSize: 9, color: "#4d4" }, children: s.w }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { style: { width: 22, textAlign: "center", fontSize: 9, color: "#fa0" }, children: s.d }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { style: { width: 22, textAlign: "center", fontSize: 9, color: "#f55" }, children: s.l }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { style: { width: 28, textAlign: "center", fontSize: 9, color: dg > 0 ? "#4d4" : dg < 0 ? "#f55" : "#777" }, children: [
        dg > 0 ? "+" : "",
        dg
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { style: { width: 28, textAlign: "center", fontSize: 11, fontWeight: 900, color: "#fff" }, children: s.pts })
    ] });
  }
  var FAN_CSS = `
.fan-idle{animation:fanIdle 2.4s ease-in-out infinite alternate;transform-box:fill-box;transform-origin:bottom center}
.fan-idle-alt{animation:fanIdle 2.4s ease-in-out infinite alternate-reverse;transform-box:fill-box;transform-origin:bottom center}
.fan-goal{animation:fanGoal 0.5s ease-in-out infinite alternate;transform-box:fill-box;transform-origin:bottom center}
.fan-sad{animation:fanSad 3s ease-in-out infinite alternate;transform-box:fill-box;transform-origin:bottom center}
@keyframes fanIdle{from{transform:scaleY(1) translateY(0)}to{transform:scaleY(0.82) translateY(3px)}}
@keyframes fanGoal{from{transform:scaleY(1.45) translateY(-7px)}to{transform:scaleY(0.88) translateY(2px)}}
@keyframes fanSad{from{transform:scaleY(0.9) translateY(1px)}to{transform:scaleY(0.85) translateY(3px)}}
`;
  function Fan({ x, y, col, cls, delay, flip = false }) {
    return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("g", { className: cls, style: { animationDelay: `${delay}s` }, children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", { cx: x, cy: y + (flip ? 6 : 0), r: 3.2, fill: col, opacity: ".95" }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("line", { x1: x, y1: y + (flip ? 9.2 : 3.2), x2: x, y2: y + (flip ? 14 : 10), stroke: col, strokeWidth: "1.8" }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("line", { x1: x, y1: y + (flip ? 11 : 5.5), x2: x - 2.5, y2: y + (flip ? 9 : 3.5), stroke: col, strokeWidth: "1.3" }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("line", { x1: x, y1: y + (flip ? 11 : 5.5), x2: x + 2.5, y2: y + (flip ? 9 : 3.5), stroke: col, strokeWidth: "1.3" })
    ] });
  }
  function Fans({ lTeam, rTeam, goalBy }) {
    if (!lTeam || !rTeam) return null;
    const fanClass = (isLeft, idx) => {
      if (!goalBy) return idx % 2 === 0 ? "fan-idle" : "fan-idle-alt";
      const celebrating = goalBy === "my" && isLeft || goalBy === "opp" && !isLeft;
      return celebrating ? "fan-goal" : "fan-sad";
    };
    return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
      [...Array(40)].map((_, i) => {
        const x = 8 + i * 15, isLeft = i < 20;
        const col = i % 3 === 0 ? isLeft ? lTeam.c2 : rTeam.c2 : isLeft ? lTeam.c1 : rTeam.c1;
        return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Fan, { x, y: 4, col, cls: fanClass(isLeft, i), delay: i * 0.08 % 0.6 }, `t${i}`);
      }),
      [...Array(40)].map((_, i) => {
        const x = 8 + i * 15, isLeft = i < 20;
        const col = i % 3 === 0 ? isLeft ? lTeam.c2 : rTeam.c2 : isLeft ? lTeam.c1 : rTeam.c1;
        return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Fan, { x, y: H - 14, col, cls: fanClass(isLeft, i), delay: i * 0.09 % 0.6, flip: true }, `b${i}`);
      }),
      [...Array(14)].map((_, i) => {
        const col = i % 2 === 0 ? lTeam.c1 : lTeam.c2;
        return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Fan, { x: 7, y: 26 + i * 26, col, cls: fanClass(true, i), delay: i * 0.11 % 0.6 }, `l${i}`);
      }),
      [...Array(14)].map((_, i) => {
        const col = i % 2 === 0 ? rTeam.c1 : rTeam.c2;
        return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Fan, { x: W - 7, y: 26 + i * 26, col, cls: fanClass(false, i), delay: i * 0.13 % 0.6 }, `r${i}`);
      })
    ] });
  }
  function Game({ my, opp, color, round, isHome = false, allowDraw = false, prevScore = null, onDone }) {
    const gt = (H - GH) / 2;
    const iH = isHome;
    const initS = () => {
      const px = iH ? 80 : W - 80, ax = iH ? W - 80 : 80;
      return { bx: W / 2, by: H / 2, bvx: iH ? 2.5 : -2.5, bvy: 1.2, px, py: H / 2, ax, ay: H / 2, sp: 0, sa: 0, t: 0, paused: false, msg: "", over: false, gm: null, half: 1, hDone: false, goalBy: null, gg: false };
    };
    const [s, setS] = (0, import_react.useState)(initS);
    const K = (0, import_react.useRef)({});
    const R = (0, import_react.useRef)();
    const L = (0, import_react.useRef)(null);
    const AI = 1.1 + opp.s / 100 * 1.4;
    (0, import_react.useEffect)(() => {
      const dn = (e) => {
        K.current[e.key] = true;
        if (["ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight"].includes(e.key)) e.preventDefault();
      };
      const up = (e) => {
        K.current[e.key] = false;
      };
      window.addEventListener("keydown", dn);
      window.addEventListener("keyup", up);
      return () => {
        window.removeEventListener("keydown", dn);
        window.removeEventListener("keyup", up);
      };
    }, []);
    const rb = (0, import_react.useCallback)((who, half) => {
      const h2 = half || 1, pl = iH && h2 === 1 || !iH && h2 === 2;
      return { bx: W / 2, by: H / 2, bvx: who === "p" ? pl ? -2.8 : 2.8 : pl ? 2.8 : -2.8, bvy: 1.5, px: pl ? 80 : W - 80, py: H / 2, ax: pl ? W - 80 : 80, ay: H / 2 };
    }, [iH]);
    (0, import_react.useEffect)(() => {
      const onVis = () => {
        if (!document.hidden) L.current = null;
      };
      document.addEventListener("visibilitychange", onVis);
      return () => document.removeEventListener("visibilitychange", onVis);
    }, []);
    const tick = (0, import_react.useCallback)((ts) => {
      if (!L.current || ts - L.current > 500) {
        L.current = ts;
        R.current = requestAnimationFrame(tick);
        return;
      }
      const dt = Math.min((ts - L.current) / 1e3, 0.032);
      L.current = ts;
      setS((p) => {
        if (p.paused || p.over) return p;
        const nt = p.t + dt;
        if (p.half === 1 && !p.gg && nt >= DUR / 2) return { ...p, t: DUR / 2, paused: true, hDone: true, msg: "DESCANSO" };
        if (!p.gg && nt >= DUR) {
          if (p.sp !== p.sa) return { ...p, t: DUR, over: true, paused: true, msg: p.sp > p.sa ? "\xA1GANASTE! \u{1F389}" : "DERROTA \u{1F494}" };
          if (allowDraw) return { ...p, t: DUR, over: true, paused: true, msg: "EMPATE" };
          return { ...p, t: 0, gg: true, paused: true, msg: "\u26A1 GOLDEN GOAL \u26A1", ...rb("p", p.half) };
        }
        if (p.gg && nt >= 30) {
          return { ...p, t: 30, over: true, paused: true, msg: p.sp > p.sa ? "\xA1GANASTE! \u{1F389}" : p.sp < p.sa ? "DERROTA \u{1F494}" : "PENALTIS" };
        }
        let { bx, by, bvx, bvy, px, py, ax, ay, sp, sa } = p;
        const h2 = p.half;
        const myLeft2 = iH && h2 === 1 || !iH && h2 === 2;
        if (K.current.ArrowUp || K.current.w) py -= SPD;
        if (K.current.ArrowDown || K.current.s) py += SPD;
        if (K.current.ArrowLeft || K.current.a) px -= SPD;
        if (K.current.ArrowRight || K.current.d) px += SPD;
        if (myLeft2) {
          px = cl(px, PR + STAND, W / 2 - PR);
        } else {
          px = cl(px, W / 2 + PR, W - PR - STAND);
        }
        py = cl(py, PR + STAND + 4, H - PR - STAND - 4);
        if (Math.abs(by - ay) > 3) ay += Math.sign(by - ay) * AI;
        if (myLeft2) {
          if (bx > W / 2 && Math.abs(bx - ax) > 3) ax += Math.sign(bx - ax) * AI * 0.7;
          ax = cl(ax, W / 2 + PR, W - PR - STAND);
        } else {
          if (bx < W / 2 && Math.abs(bx - ax) > 3) ax += Math.sign(bx - ax) * AI * 0.7;
          ax = cl(ax, PR + STAND, W / 2 - PR);
        }
        ay = cl(ay, PR + STAND + 4, H - PR - STAND - 4);
        bx += bvx;
        by += bvy;
        if (by < STAND + BR) {
          by = STAND + BR;
          bvy = Math.abs(bvy);
        }
        if (by > H - STAND - BR) {
          by = H - STAND - BR;
          bvy = -Math.abs(bvy);
        }
        if (bx < BR + GW + STAND) {
          if (by > gt && by < gt + GH) {
            const sc = !myLeft2;
            if (p.gg) return { ...p, ...rb(sc ? "p" : "a", h2), sp: sc ? sp + 1 : sp, sa: sc ? sa : sa + 1, over: true, paused: true, t: nt, msg: sc ? "\xA1GANASTE! \u{1F389}" : "DERROTA \u{1F494}", gm: 0 | nt, goalBy: sc ? "my" : "opp" };
            return { ...p, ...rb(sc ? "p" : "a", h2), sp: sc ? sp + 1 : sp, sa: sc ? sa : sa + 1, paused: true, t: nt, msg: sc ? "\xA1Marcas t\xFA!" : opp.name + " marca!", gm: 0 | nt, goalBy: sc ? "my" : "opp" };
          }
          bx = BR + GW + STAND;
          bvx = Math.abs(bvx);
        }
        if (bx > W - BR - GW - STAND) {
          if (by > gt && by < gt + GH) {
            const sc = myLeft2;
            if (p.gg) return { ...p, ...rb(sc ? "p" : "a", h2), sp: sc ? sp + 1 : sp, sa: sc ? sa : sa + 1, over: true, paused: true, t: nt, msg: sc ? "\xA1GANASTE! \u{1F389}" : "DERROTA \u{1F494}", gm: 0 | nt, goalBy: sc ? "my" : "opp" };
            return { ...p, ...rb(sc ? "p" : "a", h2), sp: sc ? sp + 1 : sp, sa: sc ? sa : sa + 1, paused: true, t: nt, msg: sc ? "\xA1Marcas t\xFA!" : opp.name + " marca!", gm: 0 | nt, goalBy: sc ? "my" : "opp" };
          }
          bx = W - BR - GW - STAND;
          bvx = -Math.abs(bvx);
        }
        const dp = Math.hypot(bx - px, by - py);
        if (dp < PR + BR) {
          const a2 = Math.atan2(by - py, bx - px), v2 = Math.hypot(bvx, bvy) + 0.5;
          bvx = Math.cos(a2) * v2;
          bvy = Math.sin(a2) * v2;
          bx = px + Math.cos(a2) * (PR + BR + 1);
          by = py + Math.sin(a2) * (PR + BR + 1);
        }
        const da = Math.hypot(bx - ax, by - ay);
        if (da < PR + BR) {
          const a2 = Math.atan2(by - ay, bx - ax), v2 = Math.hypot(bvx, bvy) + 0.5;
          bvx = Math.cos(a2) * v2;
          bvy = Math.sin(a2) * v2;
          bx = ax + Math.cos(a2) * (PR + BR + 1);
          by = ay + Math.sin(a2) * (PR + BR + 1);
        }
        const v = Math.hypot(bvx, bvy);
        if (v > 8) {
          bvx = bvx / v * 8;
          bvy = bvy / v * 8;
        }
        if (v < 1.6 && v > 0) {
          bvx = bvx / v * 1.6;
          bvy = bvy / v * 1.6;
        }
        return { ...p, bx, by, bvx, bvy, px, py, ax, ay, t: nt };
      });
      R.current = requestAnimationFrame(tick);
    }, [AI, allowDraw, iH, opp.name, rb]);
    (0, import_react.useEffect)(() => {
      L.current = null;
      R.current = requestAnimationFrame(tick);
      return () => cancelAnimationFrame(R.current);
    }, [tick]);
    const resume = () => {
      L.current = null;
      setS((p) => ({ ...p, paused: false, msg: "", goalBy: null }));
    };
    const start2nd = () => {
      L.current = null;
      setS((p) => ({ ...p, ...rb("p", 2), half: 2, hDone: false, paused: false, msg: "", t: DUR / 2, goalBy: null }));
    };
    const finish = () => {
      let res;
      if (prevScore) {
        const a1 = s.sp + prevScore.my, a2 = s.sa + prevScore.opp;
        res = a1 > a2 ? "win" : a1 < a2 ? "loss" : "win";
      } else if (allowDraw && s.sp === s.sa) res = "draw";
      else res = s.sp > s.sa ? "win" : s.sp < s.sa ? "loss" : Math.random() > 0.5 ? "win" : "loss";
      onDone(res, s.sp, s.sa);
    };
    const mn = s.gg ? 90 + Math.min(30, 0 | s.t) : s.half === 1 ? Math.min(45, 0 | s.t) : Math.min(90, 45 + (0 | s.t - DUR / 2));
    const tc = s.gg ? "#FFD700" : mn >= 80 ? "#f44" : mn >= 60 ? "#fa0" : "#fff";
    if (!opp) return null;
    const h = s.half;
    const myLeft = iH && h === 1 || !iH && h === 2;
    const lTeam = myLeft ? my : opp, rTeam = myLeft ? opp : my;
    const myDisp = my;
    const homeTeam = isHome ? my : opp;
    const awayTeam = isHome ? opp : my;
    return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { style: { display: "flex", flexDirection: "column", alignItems: "center", background: "#060912", minHeight: "100vh", padding: "8px", fontFamily: "Arial,sans-serif", color: "#fff", userSelect: "none" }, children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("style", { children: FAN_CSS }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { style: { width: W, display: "flex", background: "#0c1220", borderRadius: "10px 10px 0 0", border: "1px solid #1a2a40", borderBottom: "none" }, children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { style: { flex: 1, display: "flex", alignItems: "center", gap: 8, padding: "8px 12px" }, children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Crest, { t: homeTeam, sz: 40, glow: isHome }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("b", { style: { fontSize: 12 }, children: homeTeam.name }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { style: { fontSize: 8, color: "#4af" }, children: [
              "Local \u{1F3E0}",
              isHome ? " \u2328" : ""
            ] })
          ] })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { style: { display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", padding: "4px 10px", minWidth: 130, background: "rgba(0,0,0,.5)", borderLeft: "1px solid #1a2a40", borderRight: "1px solid #1a2a40" }, children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { style: { fontSize: 7, color: "#aaa", letterSpacing: 1 }, children: round }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { style: { fontSize: 7, color: "#0af", maxWidth: 128, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }, children: [
            "\u{1F3DF} ",
            STADIUMS[homeTeam.name] || "Estadio"
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { style: { display: "flex", alignItems: "center", gap: 4 }, children: [
            !s.paused && !s.over && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { style: { width: 6, height: 6, borderRadius: "50%", background: "#0f0", animation: "bl 1s infinite" } }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { style: { color: tc, fontSize: 18, fontWeight: 900 }, children: s.over ? "90'" : mn + "'" })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { style: { display: "flex", alignItems: "center", gap: 6 }, children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { style: { fontSize: 40, fontWeight: 900, lineHeight: 1 }, children: isHome ? s.sp : s.sa }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { style: { fontSize: 18, color: "#333" }, children: "\u2013" }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { style: { fontSize: 40, fontWeight: 900, lineHeight: 1 }, children: isHome ? s.sa : s.sp })
          ] })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { style: { flex: 1, display: "flex", alignItems: "center", justifyContent: "flex-end", gap: 8, padding: "8px 12px" }, children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { style: { textAlign: "right" }, children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("b", { style: { fontSize: 12 }, children: awayTeam.name }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { style: { fontSize: 8, color: "#f74" }, children: [
              "Visitante \u2708\uFE0F",
              !isHome ? " \u2328" : ""
            ] })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Crest, { t: awayTeam, sz: 40, glow: !isHome })
        ] })
      ] }),
      prevScore && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { style: { width: W, background: "rgba(255,165,0,.1)", padding: "3px 12px", fontSize: 9, color: "#fa0", textAlign: "center", borderLeft: "1px solid #1a2a40", borderRight: "1px solid #1a2a40" }, children: [
        "Ida ",
        prevScore.my,
        "\u2013",
        prevScore.opp
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { style: { width: W, height: 4, background: "#111" }, children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { style: { height: "100%", width: Math.min(s.t, DUR) / DUR * 100 + "%", background: mn >= 80 ? "#f44" : mn >= 45 ? "#4af" : "#2d2" } }) }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", { width: W, height: H, style: { border: "3px solid #fff", borderTop: "none", borderRadius: "0 0 8px 8px", display: "block", overflow: "hidden" }, children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", { x: 0, y: 0, width: W, height: H, fill: "#110820" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Fans, { lTeam: homeTeam, rTeam: awayTeam, goalBy: s.goalBy }),
        [0, 1, 2, 3, 4, 5].map((i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", { x: STAND + i * 96, y: STAND, width: 96, height: H - STAND * 2, fill: i % 2 === 0 ? "#287028" : "#246224" }, i)),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("line", { x1: W / 2, y1: STAND, x2: W / 2, y2: H - STAND, stroke: "rgba(255,255,255,.5)", strokeWidth: "2" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", { cx: W / 2, cy: H / 2, r: 50, fill: "none", stroke: "rgba(255,255,255,.4)", strokeWidth: "2" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", { cx: W / 2, cy: H / 2, r: 4, fill: "white", opacity: "0.6" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", { x: STAND, y: H / 2 - 64, width: 54, height: 128, fill: "none", stroke: "rgba(255,255,255,.3)", strokeWidth: "1.5" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", { x: W - STAND - 54, y: H / 2 - 64, width: 54, height: 128, fill: "none", stroke: "rgba(255,255,255,.3)", strokeWidth: "1.5" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", { x: STAND, y: gt, width: GW, height: GH, fill: "rgba(255,255,255,.12)", stroke: "white", strokeWidth: "2" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", { x: W - GW - STAND, y: gt, width: GW, height: GH, fill: "rgba(255,255,255,.12)", stroke: "white", strokeWidth: "2" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("g", { transform: `translate(${s.px - 20},${s.py - 24})`, children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", { cx: 20, cy: 20, r: 23, fill: "#FFD700", opacity: ".95" }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", { cx: 20, cy: 20, r: 21, fill: "white" }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("foreignObject", { x: "1", y: "0", width: "38", height: "45", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { xmlns: "http://www.w3.org/1999/xhtml", style: { width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }, children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Crest, { t: myDisp, sz: 34 }) }) })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("g", { transform: `translate(${s.ax - 20},${s.ay - 24})`, children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", { cx: 20, cy: 20, r: 23, fill: "#ff3300", opacity: ".9" }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", { cx: 20, cy: 20, r: 21, fill: "white" }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("foreignObject", { x: "1", y: "0", width: "38", height: "45", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { xmlns: "http://www.w3.org/1999/xhtml", style: { width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }, children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Crest, { t: opp, sz: 34 }) }) })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", { cx: s.bx, cy: s.by, r: 7, fill: "white", stroke: "#aaa", strokeWidth: "1.5" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("text", { x: s.bx, y: s.by + 4, textAnchor: "middle", fontSize: "10", children: "\u26BD" })
      ] }),
      s.paused && s.msg && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { style: { position: "fixed", inset: 0, background: "rgba(0,0,0,.85)", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 10, zIndex: 10 }, children: [
        s.hDone && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { style: { fontSize: 11, color: "#aaa", letterSpacing: 4 }, children: "DESCANSO" }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { style: { fontSize: 28, fontWeight: 900 }, children: "\u23F8 MEDIO TIEMPO" }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { style: { display: "flex", alignItems: "center", gap: 14 }, children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Crest, { t: my, sz: 52, glow: true }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { style: { fontSize: 36, fontWeight: 900 }, children: [
              s.sp,
              "\u2013",
              s.sa
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Crest, { t: opp, sz: 52 })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { style: { fontSize: 9, color: "#fa0" }, children: "\u26A0\uFE0F Cambian de lado" }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", { onClick: start2nd, style: { padding: "11px 28px", fontSize: 14, fontWeight: "bold", background: "linear-gradient(135deg,#1a6b1a,#4af)", color: "#fff", border: "none", borderRadius: 9, cursor: "pointer" }, children: "\u25B6 2\xAA PARTE" })
        ] }),
        !s.hDone && s.over && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { style: { fontSize: 9, color: "#aaa", letterSpacing: 3 }, children: "FINAL" }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { style: { display: "flex", alignItems: "center", gap: 14 }, children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Crest, { t: my, sz: 60, glow: true }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { style: { fontSize: 40, fontWeight: 900 }, children: [
              s.sp,
              "\u2013",
              s.sa
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Crest, { t: opp, sz: 60 })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { style: { fontSize: 32, fontWeight: 900 }, children: s.msg }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", { onClick: finish, style: { padding: "11px 30px", fontSize: 14, fontWeight: "bold", background: `linear-gradient(135deg,${color},#09f)`, color: "#fff", border: "none", borderRadius: 9, cursor: "pointer" }, children: "Continuar \u2192" })
        ] }),
        !s.hDone && !s.over && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { style: { color: "#ff0", fontSize: 11, letterSpacing: 3 }, children: [
            s.gm,
            "'"
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { style: { fontSize: 44, fontWeight: 900, textShadow: "0 0 30px rgba(255,220,0,.9)" }, children: "\xA1GOL!" }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { style: { fontSize: 13, color: "#ddd" }, children: s.msg }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { style: { fontSize: 28, fontWeight: "bold" }, children: [
            s.sp,
            "\u2013",
            s.sa
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", { onClick: resume, style: { padding: "9px 26px", fontSize: 13, fontWeight: "bold", background: "#4af", color: "#000", border: "none", borderRadius: 8, cursor: "pointer" }, children: "\u25B6 Saque" })
        ] })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { style: { marginTop: 6, color: "#555", fontSize: 10 }, children: "\u2328\uFE0F Flechas / WASD" }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("style", { children: `@keyframes bl{0%,100%{opacity:1}50%{opacity:.2}}` })
    ] });
  }
  function League({ teams, myTeam, color, leagueName, leagueId, saveKey, onBack }) {
    const initTbl = () => Object.fromEntries(teams.map((t) => [t.name, { pts: 0, pj: 0, gf: 0, ga: 0, w: 0, d: 0, l: 0 }]));
    const [tbl, setTbl] = (0, import_react.useState)(initTbl);
    const [jornada, setJornada] = (0, import_react.useState)(0);
    const [phase, setPhase] = (0, import_react.useState)("table");
    const [lastRes, setLastRes] = (0, import_react.useState)([]);
    const [pending, setPending] = (0, import_react.useState)(null);
    const [msg, setMsg] = (0, import_react.useState)("");
    const schedule = (0, import_react.useState)(() => makeSchedule(teams, leagueId))[0];
    (0, import_react.useEffect)(() => {
      (async () => {
        try {
          const sv = await window.storage.get(saveKey);
          if (sv) {
            const d = JSON.parse(sv.value);
            setTbl(d.t || initTbl());
            setJornada(d.j || 0);
            setMsg("\u2705 Cargado J" + (d.j + 1));
            setTimeout(() => setMsg(""), 3e3);
          }
        } catch (e) {
        }
      })();
    }, []);
    const sorted = [...teams].sort((a, b) => {
      const ta = (pending || tbl)[a.name] || { pts: 0, gf: 0, ga: 0 }, tb = (pending || tbl)[b.name] || { pts: 0, gf: 0, ga: 0 };
      return tb.pts - ta.pts || tb.gf - tb.ga - (ta.gf - ta.ga) || tb.gf - ta.gf;
    });
    if (jornada >= schedule.length) {
      const pos = sorted.findIndex((t) => t.name === myTeam.name) + 1;
      return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { style: { minHeight: "100vh", background: "radial-gradient(ellipse at top,#0c1a3a,#04070f)", display: "flex", flexDirection: "column", alignItems: "center", color: "#fff", fontFamily: "Arial,sans-serif", padding: "16px 10px" }, children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { style: { fontSize: 28, fontWeight: 900, marginBottom: 12 }, children: pos === 1 ? "\u{1F3C6} \xA1CAMPE\xD3N!" : pos <= 4 ? "\u{1F389} Top 4" : pos >= 18 ? "\u{1F614} Descenso" : "#" + pos }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { style: { width: "100%", maxWidth: 480, borderRadius: 10, overflow: "hidden", border: "1px solid #1a2a40", marginBottom: 16 }, children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(THead, { color }),
          sorted.map((t, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TRow, { t, i, tbl, myTeam, color }, t.name))
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", { onClick: async () => {
          try {
            await window.storage.delete(saveKey);
          } catch (e) {
          }
          onBack();
        }, style: { padding: "10px 28px", fontSize: 13, fontWeight: "bold", background: color, color: "#fff", border: "none", borderRadius: 8, cursor: "pointer" }, children: "\u2190 Men\xFA" })
      ] });
    }
    const jMatches = schedule[jornada] || [];
    const rawMyMatch = jMatches.find((m) => m.home && m.away && (m.home.name === myTeam.name || m.away.name === myTeam.name));
    const isHome = rawMyMatch ? rawMyMatch.home.name === myTeam.name : jornada % 2 === 0;
    const otherTeams = teams.filter((t) => t.name !== myTeam.name);
    const fallbackOpp = otherTeams[jornada % otherTeams.length] || otherTeams[0];
    const myMatch = rawMyMatch || { home: isHome ? myTeam : fallbackOpp, away: isHome ? fallbackOpp : myTeam };
    const opp = (isHome ? myMatch.away : myMatch.home) || fallbackOpp;
    function applyResults(sp, sa) {
      const newTbl = JSON.parse(JSON.stringify(tbl));
      const upd = (nm, gf, ga) => {
        const r = newTbl[nm] || { pts: 0, pj: 0, gf: 0, ga: 0, w: 0, d: 0, l: 0 };
        newTbl[nm] = { pts: r.pts + (gf > ga ? 3 : gf === ga ? 1 : 0), pj: r.pj + 1, gf: r.gf + gf, ga: r.ga + ga, w: r.w + (gf > ga ? 1 : 0), d: r.d + (gf === ga ? 1 : 0), l: r.l + (gf < ga ? 1 : 0) };
      };
      const allRes = [];
      for (const m of jMatches) {
        const mine = m.home.name === myTeam.name || m.away.name === myTeam.name;
        let hg, ag;
        if (mine) {
          hg = isHome ? sp : sa;
          ag = isHome ? sa : sp;
        } else {
          const sc = simMatch(m.home, m.away);
          hg = sc.ga;
          ag = sc.gb;
        }
        upd(m.home.name, hg, ag);
        upd(m.away.name, ag, hg);
        allRes.push({ home: m.home, away: m.away, hg, ag, isMe: mine });
      }
      return { newTbl, allRes };
    }
    function handleDone(res, sp, sa) {
      const { newTbl, allRes } = applyResults(sp, sa);
      setPending(newTbl);
      setLastRes(allRes);
      setPhase("post");
    }
    function next() {
      const nj = jornada + 1;
      setTbl(pending);
      setJornada(nj);
      setPhase("table");
      setPending(null);
      (async () => {
        try {
          await window.storage.set(saveKey, JSON.stringify({ t: pending, j: nj }));
          setMsg("\u{1F4BE} Guardado");
          setTimeout(() => setMsg(""), 2e3);
        } catch (e) {
        }
      })();
    }
    if (phase === "play" && opp) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Game, { my: myTeam, opp, color, round: `J${jornada + 1} \xB7 ${leagueName}`, isHome, allowDraw: true, onDone: handleDone });
    if (!opp) return null;
    return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { style: { minHeight: "100vh", background: "radial-gradient(ellipse at top,#0c1a3a,#04070f)", display: "flex", flexDirection: "column", alignItems: "center", color: "#fff", fontFamily: "Arial,sans-serif", padding: "12px 8px" }, children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { style: { fontSize: 9, color, letterSpacing: 3, marginBottom: 2 }, children: leagueName.toUpperCase() }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { style: { fontSize: 14, fontWeight: 900, marginBottom: 4 }, children: [
        "JORNADA ",
        jornada + 1,
        " / ",
        schedule.length
      ] }),
      msg && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { style: { fontSize: 9, color: "#4af", marginBottom: 6 }, children: msg }),
      phase === "table" && myMatch && opp && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { style: { width: "100%", maxWidth: 460, background: "rgba(255,255,255,.05)", border: `1px solid ${color}`, borderRadius: 10, padding: "12px", marginBottom: 10, display: "flex", flexDirection: "column", alignItems: "center", gap: 6 }, children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { style: { fontSize: 8, color: "#aaa" }, children: [
          "\u{1F3DF} ",
          STADIUMS[isHome ? myTeam.name : opp.name] || "Estadio"
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { style: { display: "flex", alignItems: "center", gap: 16 }, children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { style: { display: "flex", flexDirection: "column", alignItems: "center", gap: 4 }, children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Crest, { t: isHome ? myTeam : opp, sz: 48, glow: isHome }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { style: { fontSize: 10, fontWeight: 900 }, children: isHome ? myTeam.name : opp.name }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { style: { fontSize: 8, color: "#4af" }, children: [
              "Local \u{1F3E0}",
              isHome ? " \u2B50" : ""
            ] })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { style: { fontSize: 18, color: "#444", fontWeight: 900 }, children: "VS" }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { style: { display: "flex", flexDirection: "column", alignItems: "center", gap: 4 }, children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Crest, { t: isHome ? opp : myTeam, sz: 48, glow: !isHome }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { style: { fontSize: 10, fontWeight: 900 }, children: isHome ? opp.name : myTeam.name }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { style: { fontSize: 8, color: "#f74" }, children: [
              "Visitante \u2708\uFE0F",
              !isHome ? " \u2B50" : ""
            ] })
          ] })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", { onClick: () => setPhase("play"), style: { marginTop: 4, padding: "10px 32px", fontSize: 14, fontWeight: "bold", background: `linear-gradient(135deg,${color},#fa0)`, color: "#000", border: "none", borderRadius: 8, cursor: "pointer" }, children: "\u25B6 JUGAR" })
      ] }),
      phase === "post" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { style: { width: "100%", maxWidth: 460, marginBottom: 10 }, children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { style: { fontSize: 9, color, marginBottom: 6, fontWeight: 900 }, children: [
          "RESULTADOS J",
          jornada + 1
        ] }),
        lastRes.map((r, i) => {
          const myW = r.isMe && (isHome && r.hg > r.ag || !isHome && r.ag > r.hg);
          const myD = r.isMe && r.hg === r.ag;
          const c2 = r.isMe ? myD ? "#fa0" : myW ? "#4d4" : "#f44" : "#444";
          return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { style: { display: "flex", alignItems: "center", gap: 6, padding: "5px 8px", borderRadius: 6, marginBottom: 3, background: r.isMe ? "rgba(255,255,255,.07)" : "rgba(255,255,255,.02)", border: `1px solid ${r.isMe ? c2 + "44" : "#ffffff08"}` }, children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Crest, { t: r.home, sz: 16 }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { style: { flex: 1, fontSize: 9, color: r.isMe ? "#fff" : "#666", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap", maxWidth: 90 }, children: r.home.name }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { style: { fontSize: 12, fontWeight: 900, color: r.isMe ? c2 : "#888", minWidth: 36, textAlign: "center" }, children: [
              r.hg,
              "\u2013",
              r.ag
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { style: { flex: 1, fontSize: 9, color: r.isMe ? "#fff" : "#666", textAlign: "right", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap", maxWidth: 90 }, children: r.away.name }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Crest, { t: r.away, sz: 16 })
          ] }, i);
        }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", { onClick: next, style: { width: "100%", marginTop: 6, padding: "10px", fontSize: 13, fontWeight: "bold", background: `linear-gradient(135deg,${color},#fa0)`, color: "#000", border: "none", borderRadius: 8, cursor: "pointer" }, children: "Ver clasificaci\xF3n \u2192" })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { style: { width: "100%", maxWidth: 460, borderRadius: 10, overflow: "hidden", border: "1px solid #1a2a40" }, children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(THead, { color }),
        sorted.map((t, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TRow, { t, i, tbl: pending || tbl, myTeam, color }, t.name))
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { style: { display: "flex", gap: 8, marginTop: 10 }, children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", { onClick: async () => {
          try {
            await window.storage.set(saveKey, JSON.stringify({ t: tbl, j: jornada }));
            setMsg("\u{1F4BE} Guardado");
            setTimeout(() => setMsg(""), 2e3);
          } catch (e) {
          }
        }, style: { padding: "5px 14px", fontSize: 9, background: "rgba(0,170,255,.15)", color: "#4af", border: "1px solid #4af4", borderRadius: 5, cursor: "pointer" }, children: "\u{1F4BE} Guardar" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", { onClick: onBack, style: { padding: "5px 14px", fontSize: 9, background: "transparent", color: "#444", border: "1px solid #222", borderRadius: 5, cursor: "pointer" }, children: "\u2190 Volver" })
      ] })
    ] });
  }
  function Cup({ teams, name, icon, color, rounds, my, onBack }) {
    const [bk, setBk] = (0, import_react.useState)(() => {
      const p = sh([...teams]);
      if (!p.find((t) => t.name === my.name)) p[0] = my;
      const n = p.length, half = Math.floor(n / 2), pool = p.slice(0, half * 2), matches = [];
      let mi = 0;
      for (let i = 0; i < half; i++) {
        const m = { a: pool[i], b: pool[i + half] };
        if (m.a.name === my.name || m.b.name === my.name) mi = i;
        matches.push(m);
      }
      return { rounds: [matches], ri: 0, mi, leg1: null };
    });
    const [scr, setScr] = (0, import_react.useState)("pre");
    const cur = bk.rounds[bk.ri], myM = cur?.[bk.mi];
    const opp = myM ? myM.a.name === my.name ? myM.b : myM.a : null;
    const rnd = rounds[Math.min(bk.ri, rounds.length - 1)];
    const isL1 = rnd?.includes("Ida"), isL2 = rnd?.includes("Vuelta"), isH = bk.ri % 2 === 0;
    function done(res, sp, sa) {
      if (isL1) {
        setBk((b) => ({ ...b, rounds: [...b.rounds, b.rounds[b.ri]], ri: b.ri + 1, leg1: { my: sp, opp: sa } }));
        setScr("pre");
        return;
      }
      let won;
      if (isL2 && bk.leg1) {
        won = bk.leg1.my + sp >= bk.leg1.opp + sa;
      } else won = res === "win";
      if (!won) {
        setScr("out");
        return;
      }
      const src = bk.rounds[isL2 ? bk.ri - 1 : bk.ri];
      const winners = [my];
      for (let i = 0; i < src.length; i++) {
        if (i === bk.mi) continue;
        const { a, b } = src[i];
        winners.push(Math.random() < 0.5 + (a.s - b.s) / 20 * 0.3 ? a : b);
      }
      if (winners.length === 1) {
        setScr("win");
        return;
      }
      const sw = sh(winners), next = [];
      let nmi = 0;
      for (let i = 0; i < sw.length; i += 2) {
        const m = { a: sw[i], b: sw[i + 1] || sw[i] };
        if (m.a.name === my.name || m.b.name === my.name) nmi = next.length;
        next.push(m);
      }
      setBk((b) => ({ ...b, rounds: [...b.rounds, next], ri: b.ri + 1, mi: nmi, leg1: null }));
      setScr("pre");
    }
    if (scr === "out") return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { style: { minHeight: "100vh", background: "radial-gradient(ellipse at top,#180404,#04070f)", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", fontFamily: "Arial,sans-serif", color: "#fff", padding: 24, textAlign: "center" }, children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { style: { fontSize: 60 }, children: "\u{1F494}" }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { style: { fontSize: 28, fontWeight: 900, marginBottom: 16 }, children: "ELIMINADO" }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", { onClick: onBack, style: { padding: "10px 24px", fontSize: 13, background: color, color: "#fff", border: "none", borderRadius: 8, cursor: "pointer" }, children: "\u2190 Men\xFA" })
    ] });
    if (scr === "win") return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { style: { minHeight: "100vh", background: "radial-gradient(ellipse at top,#1a1400,#04070f)", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", fontFamily: "Arial,sans-serif", color: "#fff", padding: 24, textAlign: "center" }, children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { style: { fontSize: 80 }, children: "\u{1F3C6}" }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { style: { fontSize: 28, fontWeight: 900, marginBottom: 4 }, children: "\xA1CAMPE\xD3N!" }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { style: { fontSize: 14, color, marginBottom: 16 }, children: [
        icon,
        " ",
        name
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", { onClick: onBack, style: { padding: "10px 24px", fontSize: 13, background: color, color: "#fff", border: "none", borderRadius: 8, cursor: "pointer" }, children: "\u2190 Men\xFA" })
    ] });
    if (scr === "match" && opp) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Game, { my, opp, color, round: rnd, isHome: isH, allowDraw: false, prevScore: isL2 ? bk.leg1 : null, onDone: done });
    return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { style: { minHeight: "100vh", background: "radial-gradient(ellipse at top,#0c1a3a,#04070f)", display: "flex", flexDirection: "column", alignItems: "center", fontFamily: "Arial,sans-serif", color: "#fff", padding: "20px 12px" }, children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { style: { fontSize: 9, color, letterSpacing: 3, marginBottom: 2 }, children: [
        icon,
        " ",
        name.toUpperCase()
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { style: { fontSize: 20, fontWeight: 900, color, marginBottom: 16 }, children: rnd }),
      isL2 && bk.leg1 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { style: { fontSize: 11, color: "#fa0", background: "rgba(255,165,0,.1)", border: "1px solid rgba(255,165,0,.3)", borderRadius: 8, padding: "6px 14px", marginBottom: 16 }, children: [
        "Ida: ",
        my.name,
        " ",
        bk.leg1.my,
        "\u2013",
        bk.leg1.opp,
        " ",
        opp?.name
      ] }),
      opp && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { style: { width: "100%", maxWidth: 500, background: "rgba(255,255,255,.03)", border: `2px solid ${color}`, borderRadius: 14, padding: "20px", marginBottom: 20 }, children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { style: { display: "flex", alignItems: "center", justifyContent: "space-between" }, children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { style: { display: "flex", flexDirection: "column", alignItems: "center", gap: 8 }, children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Crest, { t: my, sz: 76, glow: true }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { style: { fontSize: 12, fontWeight: "bold" }, children: my.name })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { style: { fontSize: 12, color: "#555", fontWeight: 900 }, children: "VS" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { style: { display: "flex", flexDirection: "column", alignItems: "center", gap: 8 }, children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Crest, { t: opp, sz: 76 }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { style: { fontSize: 12, fontWeight: "bold" }, children: opp.name })
        ] })
      ] }) }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", { onClick: () => setScr("match"), style: { padding: "13px 44px", fontSize: 16, fontWeight: "bold", background: `linear-gradient(135deg,${color},#fa0)`, color: "#000", border: "none", borderRadius: 11, cursor: "pointer" }, children: "\u25B6 JUGAR" }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", { onClick: onBack, style: { marginTop: 12, padding: "5px 14px", fontSize: 9, background: "transparent", color: "#444", border: "1px solid #222", borderRadius: 5, cursor: "pointer" }, children: "\u2190 Volver" })
    ] });
  }
  var LEAGUES = [
    { id: "laliga", name: "La Liga", icon: "\u26BD\u{1F1EA}\u{1F1F8}", color: "#EE8100", teams: LALIGA, subtitle: "Espa\xF1a 2025/26" },
    { id: "premier", name: "Premier League", icon: "\u{1F3F4}\u{E0067}\u{E0062}\u{E0065}\u{E006E}\u{E0067}\u{E007F}", color: "#3D195B", teams: PREMIER, subtitle: "England 2025/26" },
    { id: "seriea", name: "Serie A", icon: "\u{1F1EE}\u{1F1F9}", color: "#0066B2", teams: SERIEA, subtitle: "Italy 2025/26" }
  ];
  var CUPS = [
    { id: "copa", name: "Copa del Rey", icon: "\u{1F3C6}\u{1F1EA}\u{1F1F8}", color: "#AA151B", teams: LALIGA, rounds: ["Dieciseisavos", "Octavos", "Cuartos", "Semifinal (Ida)", "Semifinal (Vuelta)", "Final"] },
    { id: "ucl", name: "Champions League", icon: "\u2B50\u{1F1EA}\u{1F1FA}", color: "#0052cc", teams: UCL_TEAMS, rounds: ["Octavos", "Cuartos", "Semifinal (Ida)", "Semifinal (Vuelta)", "Final"] },
    { id: "wc", name: "Mundial 2026", icon: "\u{1F30D}", color: "#1a6b1a", teams: NATIONS, rounds: ["Octavos", "Cuartos", "Semifinal", "Final"] },
    { id: "euro", name: "UEFA Euro 2028", icon: "\u{1F1EA}\u{1F1FA}", color: "#003399", teams: NATIONS.slice(0, 16), rounds: ["Cuartos", "Semifinal", "Final"] }
  ];
  function App() {
    const [scr, setScr] = (0, import_react.useState)("menu");
    const [my, setMy] = (0, import_react.useState)(null);
    const [cfg, setCfg] = (0, import_react.useState)(null);
    const [search, setSearch] = (0, import_react.useState)("");
    if (scr === "league" && my && cfg) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(League, { teams: cfg.teams, myTeam: my, color: cfg.color, leagueName: cfg.name, leagueId: cfg.id, saveKey: `lg-${cfg.id}-${my.name}`, onBack: () => setScr("menu") });
    if (scr === "cup" && my && cfg) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Cup, { teams: cfg.teams, name: cfg.name, icon: cfg.icon, color: cfg.color, rounds: cfg.rounds, my, onBack: () => setScr("menu") });
    if (scr === "pick") {
      const teams = cfg?.teams || [];
      const ft = teams.filter((t) => t.name.toLowerCase().includes(search.toLowerCase()));
      return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { style: { minHeight: "100vh", background: "radial-gradient(ellipse at top,#0c1a3a,#04070f)", display: "flex", flexDirection: "column", alignItems: "center", fontFamily: "Arial,sans-serif", color: "#fff", padding: "20px 10px" }, children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { style: { fontSize: 30, marginBottom: 4 }, children: cfg?.icon }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { style: { fontSize: 16, fontWeight: 900, marginBottom: 12 }, children: cfg?.name }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", { value: search, onChange: (e) => setSearch(e.target.value), placeholder: "\u{1F50D} Buscar equipo...", style: { width: "100%", maxWidth: 460, padding: "8px 14px", background: "rgba(255,255,255,.07)", border: "1px solid rgba(255,255,255,.12)", borderRadius: 8, color: "#fff", fontSize: 13, outline: "none", marginBottom: 12, boxSizing: "border-box" } }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { style: { display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(140px,1fr))", gap: 6, width: "100%", maxWidth: 700 }, children: ft.map((t) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", { onClick: () => {
          setMy(t);
          setScr(cfg.isLeague ? "league" : "cup");
        }, style: { display: "flex", alignItems: "center", gap: 8, padding: "9px 11px", background: "rgba(255,255,255,.04)", border: `1px solid ${cfg?.color || "#fff"}44`, borderRadius: 10, cursor: "pointer", color: "#fff", textAlign: "left" }, children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Crest, { t, sz: 36 }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { style: { minWidth: 0 }, children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { style: { fontSize: 10, fontWeight: "bold", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }, children: t.name }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { style: { fontSize: 8, color: "#666" }, children: t.s >= 90 ? "\u2B50\u2B50\u2B50\u2B50\u2B50" : t.s >= 80 ? "\u2B50\u2B50\u2B50\u2B50" : "\u2B50\u2B50\u2B50" })
          ] })
        ] }, t.name)) }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", { onClick: () => setScr("menu"), style: { marginTop: 16, padding: "5px 14px", fontSize: 9, background: "transparent", color: "#444", border: "1px solid #222", borderRadius: 5, cursor: "pointer" }, children: "\u2190 Volver" })
      ] });
    }
    return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { style: { minHeight: "100vh", background: "radial-gradient(ellipse at top,#0c1a3a,#04070f)", display: "flex", flexDirection: "column", alignItems: "center", fontFamily: "Arial,sans-serif", color: "#fff", padding: "24px 14px" }, children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { style: { fontSize: 48, marginBottom: 4 }, children: "\u26BD" }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { style: { fontSize: 22, fontWeight: 900, letterSpacing: 3, marginBottom: 2 }, children: "MATTEO'S GAME OF FOOTBALL" }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { style: { fontSize: 10, color: "#444", marginBottom: 20 }, children: "Ligas \xB7 Copas \xB7 Selecciones" }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { style: { fontSize: 8, color: "#555", letterSpacing: 3, marginBottom: 8, alignSelf: "flex-start" }, children: "\u{1F3C6} LIGAS" }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { style: { display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 10, width: "100%", maxWidth: 540, marginBottom: 20 }, children: LEAGUES.map((lg) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", { onClick: () => {
        setCfg({ ...lg, isLeague: true });
        setSearch("");
        setScr("pick");
      }, style: { display: "flex", flexDirection: "column", alignItems: "center", gap: 6, padding: "14px 8px", background: "rgba(255,255,255,.04)", border: `2px solid ${lg.color}`, borderRadius: 12, cursor: "pointer", color: "#fff" }, children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { style: { fontSize: 26 }, children: lg.icon }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { style: { fontSize: 11, fontWeight: 900 }, children: lg.name }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { style: { fontSize: 8, color: "#666" }, children: lg.subtitle }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { style: { fontSize: 7, color: lg.color }, children: "\u{1F4CB} 38 jornadas" })
      ] }, lg.id)) }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { style: { fontSize: 8, color: "#555", letterSpacing: 3, marginBottom: 8, alignSelf: "flex-start" }, children: "\u{1F3DF} TORNEOS" }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { style: { display: "grid", gridTemplateColumns: "repeat(2,1fr)", gap: 10, width: "100%", maxWidth: 540 }, children: CUPS.map((c) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", { onClick: () => {
        setCfg(c);
        setSearch("");
        setScr("pick");
      }, style: { display: "flex", alignItems: "center", gap: 12, padding: "14px", background: "rgba(255,255,255,.04)", border: `2px solid ${c.color}`, borderRadius: 12, cursor: "pointer", color: "#fff", textAlign: "left" }, children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { style: { fontSize: 30 }, children: c.icon }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { style: { fontSize: 12, fontWeight: 900 }, children: c.name }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { style: { fontSize: 9, color: "#666" }, children: c.id === "copa" ? "Espa\xF1a 2025/26" : c.id === "ucl" ? "UEFA Champions" : c.id === "wc" ? "USA/CAN/MEX 2026" : "UK/Irlanda 2028" })
        ] })
      ] }, c.id)) })
    ] });
  }
  return __toCommonJS(app_exports);
})();
