"use strict";
var PlushModule = (() => {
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

  // public/p/plush-studio.jsx
  var plush_studio_exports = {};
  __export(plush_studio_exports, {
    default: () => PlushStudio
  });
  var import_react = __require("react");
  var import_jsx_runtime = __require("react/jsx-runtime");
  var PLUSHIES = [
    { id: 1, name: "Bunny", color: "#FFB3C6", ear: "bunny", cat: "animal" },
    { id: 2, name: "Bear", color: "#FFDAB9", ear: "bear", cat: "animal" },
    { id: 3, name: "Cat", color: "#C8B6FF", ear: "cat", cat: "animal" },
    { id: 4, name: "Frog", color: "#B5EAD7", ear: "round", cat: "animal" },
    { id: 5, name: "Duck", color: "#FDFD96", ear: "none", cat: "animal" },
    { id: 6, name: "Dog", color: "#FFD6A5", ear: "floppy", cat: "animal" },
    { id: 7, name: "Strawberry", color: "#FF9AA2", ear: "seed", cat: "food" },
    { id: 8, name: "Donut", color: "#FFB7B2", ear: "none", cat: "food" },
    { id: 9, name: "Watermelon", color: "#CAFFBF", ear: "none", cat: "food" },
    { id: 10, name: "Ice Cream", color: "#FFC8DD", ear: "none", cat: "food" },
    { id: 11, name: "Cupcake", color: "#E8C8FF", ear: "none", cat: "food" },
    { id: 12, name: "Avocado", color: "#C9E8A0", ear: "none", cat: "food" }
  ];
  var YARN_COLORS = ["#FF6EB4", "#c084fc", "#FF6B35", "#FFD700", "#00CED1", "#7C3AED", "#FF8C00", "#5CB85C", "#FF1493", "#1E90FF"];
  var BODY_COLORS = ["#FFB3C6", "#FFDAB9", "#C8B6FF", "#B5EAD7", "#FDFD96", "#FFD6A5", "#FF9AA2", "#FFC8DD", "#CAFFBF", "#E8C8FF", "#C9E8A0", "#f5c5e7"];
  var BORDER_COLORS = ["#FF6EB4", "#c084fc", "#FFD700", "#52b788", "#1E90FF", "#7C3AED", "#FF6B35", "#FF1493", "#00CED1", "#FF8C00", "#222", "#fff"];
  var ACCS = [
    { id: "bow", label: "Bow", color: "#FF6EB4" },
    { id: "star", label: "Star", color: "#FFD700" },
    { id: "flower", label: "Flower", color: "#FF9AA2" },
    { id: "heart", label: "Heart", color: "#FF4466" },
    { id: "crown", label: "Crown", color: "#FFD700" },
    { id: "ribbon", label: "Ribbon", color: "#c084fc" }
  ];
  var BG = "linear-gradient(160deg,#fce4ec 0%,#f3e5f5 50%,#e8eaf6 100%)";
  var STEPS = ["Pick", "Sew", "Stuff", "Decorate", "Done!"];
  var COIN_VALUE = 50;
  var SHOP_ITEMS = [
    { id: "needle_silver", name: "Silver Needle", desc: "Sew faster \u2014 only 6 stitches!", icon: "\u{1FAA1}", price: 80, category: "needle", effect: "stitches_6" },
    { id: "needle_gold", name: "Golden Needle", desc: "Super fast \u2014 only 4 stitches!", icon: "\u2728", price: 150, category: "needle", effect: "stitches_4" },
    { id: "cotton_soft", name: "Fluffy Cotton", desc: "Extra soft \u2014 only 5 handfuls!", icon: "\u2601\uFE0F", price: 60, category: "cotton", effect: "stuffs_5" },
    { id: "cotton_cloud", name: "Cloud Cotton", desc: "Sooo fluffy \u2014 only 3 handfuls!", icon: "\u{1F324}\uFE0F", price: 120, category: "cotton", effect: "stuffs_3" },
    { id: "yarn_gold", name: "Gold Yarn", desc: "Shiny gold yarn for sewing!", icon: "\u{1F31F}", price: 40, category: "yarn", color: "#FFD700" },
    { id: "yarn_silver", name: "Silver Yarn", desc: "Shimmery silver yarn!", icon: "\u{1F4AB}", price: 40, category: "yarn", color: "#C0C0C0" },
    { id: "yarn_black", name: "Black Yarn", desc: "Sleek and cool black yarn!", icon: "\u{1F5A4}", price: 30, category: "yarn", color: "#222222" },
    { id: "acc_sunglasses", name: "Sunglasses", desc: "Cool shades for your plushie!", icon: "\u{1F60E}", price: 90, category: "acc", accId: "sunglasses", accColor: "#222" },
    { id: "acc_halo", name: "Halo", desc: "A shiny halo on top!", icon: "\u{1F607}", price: 100, category: "acc", accId: "halo", accColor: "#FFD700" },
    { id: "acc_scarf", name: "Cozy Scarf", desc: "A cute scarf around the neck!", icon: "\u{1F9E3}", price: 80, category: "acc", accId: "scarf", accColor: "#FF6EB4" }
  ];
  function PlushSVG({ color, ear, border = "#ddd", accessory = null, size = 100, showFace = true, puff = 1, isDonut = false, isWatermelon = false, isAvocado = false, isDuck = false, isIceCream = false, coneColor = "#D4A96A", uid = "" }) {
    const cx = size / 2, cy = size / 2 + size * 0.04;
    const r = size * 0.38 * puff;
    const gradId = `fg${size}${uid}`;
    const shadowId = `shadow${size}${uid}`;
    const maskId = `donutmask${size}${uid}`;
    const earShapes = {
      bunny: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ellipse", { cx: cx - r * 0.55, cy: cy - r * 1.05, rx: r * 0.22, ry: r * 0.48, fill: color, stroke: border, strokeWidth: size * 0.025 }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ellipse", { cx: cx - r * 0.55, cy: cy - r * 1.05, rx: r * 0.1, ry: r * 0.3, fill: "#ffb3c9" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ellipse", { cx: cx + r * 0.55, cy: cy - r * 1.05, rx: r * 0.22, ry: r * 0.48, fill: color, stroke: border, strokeWidth: size * 0.025 }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ellipse", { cx: cx + r * 0.55, cy: cy - r * 1.05, rx: r * 0.1, ry: r * 0.3, fill: "#ffb3c9" })
      ] }),
      bear: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", { cx: cx - r * 0.65, cy: cy - r * 0.75, r: r * 0.28, fill: color, stroke: border, strokeWidth: size * 0.025 }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", { cx: cx + r * 0.65, cy: cy - r * 0.75, r: r * 0.28, fill: color, stroke: border, strokeWidth: size * 0.025 })
      ] }),
      cat: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("polygon", { points: `${cx - r * 0.8},${cy - r * 0.6} ${cx - r * 0.4},${cy - r * 1.05} ${cx - r * 0.1},${cy - r * 0.55}`, fill: color, stroke: border, strokeWidth: size * 0.022 }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("polygon", { points: `${cx + r * 0.8},${cy - r * 0.6} ${cx + r * 0.4},${cy - r * 1.05} ${cx + r * 0.1},${cy - r * 0.55}`, fill: color, stroke: border, strokeWidth: size * 0.022 })
      ] }),
      round: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", { cx: cx - r * 0.6, cy: cy - r * 0.82, r: r * 0.25, fill: color, stroke: border, strokeWidth: size * 0.02 }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", { cx: cx + r * 0.6, cy: cy - r * 0.82, r: r * 0.25, fill: color, stroke: border, strokeWidth: size * 0.02 })
      ] }),
      floppy: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ellipse", { cx: cx - r * 0.75, cy: cy - r * 0.25, rx: r * 0.22, ry: r * 0.5, fill: color, stroke: border, strokeWidth: size * 0.02, transform: `rotate(-30 ${cx - r * 0.75} ${cy - r * 0.25})` }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ellipse", { cx: cx + r * 0.75, cy: cy - r * 0.25, rx: r * 0.22, ry: r * 0.5, fill: color, stroke: border, strokeWidth: size * 0.02, transform: `rotate(30 ${cx + r * 0.75} ${cy - r * 0.25})` })
      ] }),
      seed: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ellipse", { cx: cx - r * 0.3, cy: cy - r * 1, rx: r * 0.08, ry: r * 0.2, fill: "#5a8a3c", transform: `rotate(-10 ${cx - r * 0.3} ${cy - r * 1})` }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ellipse", { cx, cy: cy - r * 1.05, rx: r * 0.08, ry: r * 0.22, fill: "#5a8a3c" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ellipse", { cx: cx + r * 0.3, cy: cy - r * 1, rx: r * 0.08, ry: r * 0.2, fill: "#5a8a3c", transform: `rotate(10 ${cx + r * 0.3} ${cy - r * 1})` })
      ] }),
      none: null
    };
    const accShapes = {
      bow: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("g", { transform: `translate(${cx},${cy - r * 1.1})`, children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ellipse", { cx: "-8", cy: "0", rx: "8", ry: "5", fill: "#FF6EB4" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ellipse", { cx: "8", cy: "0", rx: "8", ry: "5", fill: "#FF6EB4" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", { r: "4", fill: "#ff3d8a" })
      ] }),
      star: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("g", { transform: `translate(${cx},${cy - r * 1.18})`, children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("polygon", { points: "0,-11 3,-4 11,-4 5,2 7,10 0,6 -7,10 -5,2 -11,-4 -3,-4", fill: "#FFD700" }) }),
      flower: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("g", { transform: `translate(${cx},${cy - r * 1.18})`, children: [
        [0, 60, 120, 180, 240, 300].map((a) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ellipse", { cx: Math.cos(a * Math.PI / 180) * 7, cy: Math.sin(a * Math.PI / 180) * 7, rx: "5", ry: "4", fill: "#FF9AA2", opacity: "0.9" }, a)),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", { r: "4", fill: "#FFD700" })
      ] }),
      heart: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("g", { transform: `translate(${cx},${cy - r * 1.1})`, children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M0,4 C0,-3 -10,-3 -10,4 C-10,11 0,17 0,17 C0,17 10,11 10,4 C10,-3 0,-3 0,4", fill: "#FF4466", transform: "translate(0,-9)" }) }),
      crown: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("g", { transform: `translate(${cx - 10},${cy - r * 1.22})`, children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", { x: "0", y: "7", width: "20", height: "7", rx: "2", fill: "#FFD700" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("polygon", { points: "0,7 4,-2 10,3 16,-2 20,7", fill: "#FFD700" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", { cx: "4", cy: "-2", r: "2", fill: "white" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", { cx: "10", cy: "3", r: "2", fill: "white" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", { cx: "16", cy: "-2", r: "2", fill: "white" })
      ] }),
      ribbon: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("g", { transform: `translate(${cx},${cy + r * 0.9})`, children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ellipse", { cx: "-6", cy: "0", rx: "6", ry: "4", fill: "#c084fc" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ellipse", { cx: "6", cy: "0", rx: "6", ry: "4", fill: "#c084fc" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", { r: "3", fill: "#9b50e0" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("line", { x1: "-2", y1: "4", x2: "-4", y2: "12", stroke: "#c084fc", strokeWidth: "2", strokeLinecap: "round" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("line", { x1: "2", y1: "4", x2: "4", y2: "12", stroke: "#c084fc", strokeWidth: "2", strokeLinecap: "round" })
      ] }),
      scarf: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("g", { transform: `translate(${cx},${cy + r * 0.62})`, children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", { x: -r * 0.85, y: "-7", width: r * 1.7, height: "14", rx: "7", fill: "#FF6EB4" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", { x: -r * 0.85, y: "-7", width: r * 1.7, height: "14", rx: "7", fill: "none", stroke: "#ff3d8a", strokeWidth: "2", strokeDasharray: "6 4" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", { x: r * 0.4, y: "4", width: "10", height: "22", rx: "5", fill: "#FF6EB4", transform: "rotate(10)" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", { x: r * 0.55, y: "4", width: "10", height: "18", rx: "5", fill: "#ff3d8a", opacity: "0.7", transform: "rotate(18)" })
      ] }),
      sunglasses: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("g", { transform: `translate(${cx},${cy - r * 0.18})`, children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", { x: "-22", y: "-7", width: "18", height: "13", rx: "6", fill: "#222", opacity: "0.85" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", { x: "4", y: "-7", width: "18", height: "13", rx: "6", fill: "#222", opacity: "0.85" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("line", { x1: "-4", y1: "-1", x2: "4", y2: "-1", stroke: "#444", strokeWidth: "2.5" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("line", { x1: "-22", y1: "-1", x2: "-28", y2: "0", stroke: "#444", strokeWidth: "2" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("line", { x1: "22", y1: "-1", x2: "28", y2: "0", stroke: "#444", strokeWidth: "2" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", { x: "-22", y: "-7", width: "18", height: "13", rx: "6", fill: "none", stroke: "#555", strokeWidth: "1.5" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", { x: "4", y: "-7", width: "18", height: "13", rx: "6", fill: "none", stroke: "#555", strokeWidth: "1.5" })
      ] }),
      halo: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("g", { transform: `translate(${cx},${cy - r * 1.28})`, children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ellipse", { cx: "0", cy: "0", rx: "18", ry: "6", fill: "none", stroke: "#FFD700", strokeWidth: "4" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ellipse", { cx: "0", cy: "0", rx: "18", ry: "6", fill: "none", stroke: "#fff8a0", strokeWidth: "2", opacity: "0.6" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ellipse", { cx: "0", cy: "-2", rx: "3", ry: "8", fill: "#FFD700", opacity: "0.3" })
      ] })
    };
    const seamAngle = 45;
    const seamR = r * 0.92;
    return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", { viewBox: `0 0 ${size} ${size}`, width: size, height: size, style: { display: "block" }, children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("defs", { children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("radialGradient", { id: gradId, cx: "38%", cy: "30%", r: "65%", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", { offset: "0%", stopColor: "white", stopOpacity: "0.35" }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", { offset: "100%", stopColor: "black", stopOpacity: "0.08" })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("filter", { id: shadowId, children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("feDropShadow", { dx: "0", dy: size * 0.03, stdDeviation: size * 0.04, floodOpacity: "0.18" }) }),
        isDonut && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("mask", { id: maskId, children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", { width: size, height: size, fill: "white" }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", { cx, cy, r: r * 0.32, fill: "black" })
        ] })
      ] }),
      earShapes[ear],
      isIceCream ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("g", { filter: `url(#${shadowId})`, children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
          "polygon",
          {
            points: `${cx - r * 0.65},${cy + r * 0.15} ${cx + r * 0.65},${cy + r * 0.15} ${cx},${cy + r * 1.2}`,
            fill: coneColor,
            stroke: border,
            strokeWidth: size * 0.025,
            strokeLinejoin: "round"
          }
        ),
        [0.3, 0.55, 0.8].map((t, i) => {
          const y = cy + r * 0.15 + r * 1.05 * t;
          const w = r * 1.3 * (1 - t * 0.85);
          return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("line", { x1: cx - w, y1: y, x2: cx + w, y2: y, stroke: border, strokeWidth: size * 0.012, strokeOpacity: "0.4" }, i);
        }),
        [-r * 0.35, -r * 0.1, r * 0.15, r * 0.4].map((x, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("line", { x1: cx + x, y1: cy + r * 0.15, x2: cx + x * 0.1, y2: cy + r * 1.18, stroke: border, strokeWidth: size * 0.012, strokeOpacity: "0.3" }, i)),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ellipse", { cx, cy: cy - r * 0.22, rx: r * 0.72, ry: r * 0.68, fill: color, stroke: border, strokeWidth: size * 0.028 }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ellipse", { cx: cx - r * 0.12, cy: cy - r * 0.78, rx: r * 0.42, ry: r * 0.38, fill: color, stroke: border, strokeWidth: size * 0.022 }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ellipse", { cx, cy: cy - r * 0.22, rx: r * 0.72, ry: r * 0.68, fill: `url(#${gradId})` }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ellipse", { cx: cx - r * 0.12, cy: cy - r * 0.78, rx: r * 0.42, ry: r * 0.38, fill: `url(#${gradId})` })
      ] }) : isAvocado ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("g", { filter: `url(#${shadowId})`, children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ellipse", { cx, cy: cy + r * 0.25, rx: r * 0.92, ry: r * 0.78, fill: color, stroke: border, strokeWidth: size * 0.03 }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ellipse", { cx, cy: cy - r * 0.4, rx: r * 0.6, ry: r * 0.55, fill: color, stroke: border, strokeWidth: size * 0.03 }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ellipse", { cx, cy: cy + r * 0.28, rx: r * 0.65, ry: r * 0.55, fill: "#e8f5c8", opacity: "0.7" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ellipse", { cx, cy: cy - r * 0.38, rx: r * 0.42, ry: r * 0.38, fill: "#e8f5c8", opacity: "0.7" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ellipse", { cx, cy: cy + r * 0.22, rx: r * 0.28, ry: r * 0.36, fill: "#8B4513" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ellipse", { cx, cy: cy + r * 0.22, rx: r * 0.18, ry: r * 0.24, fill: "#a0522d" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ellipse", { cx: cx - r * 0.06, cy: cy + r * 0.1, rx: r * 0.06, ry: r * 0.1, fill: "#c8844a", opacity: "0.5" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ellipse", { cx, cy: cy + r * 0.25, rx: r * 0.92, ry: r * 0.78, fill: `url(#${gradId})` }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ellipse", { cx, cy: cy - r * 0.4, rx: r * 0.6, ry: r * 0.55, fill: `url(#${gradId})` })
      ] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
          "ellipse",
          {
            cx,
            cy,
            rx: r,
            ry: r * 0.96,
            fill: color,
            stroke: border,
            strokeWidth: size * 0.03,
            filter: `url(#${shadowId})`,
            mask: isDonut ? `url(#${maskId})` : void 0
          }
        ),
        isDonut && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", { cx, cy, r: r * 0.32, fill: "none", stroke: border, strokeWidth: size * 0.025 }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
          "ellipse",
          {
            cx,
            cy,
            rx: r,
            ry: r * 0.96,
            fill: `url(#${gradId})`,
            mask: isDonut ? `url(#${maskId})` : void 0
          }
        )
      ] }),
      isWatermelon && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("g", { children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("defs", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("clipPath", { id: `wm${size}${uid}`, children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ellipse", { cx, cy, rx: r, ry: r * 0.96 }) }) }),
        [-r * 0.55, -r * 0.2, r * 0.2, r * 0.55].map((x, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
          "rect",
          {
            x: cx + x - r * 0.07,
            y: cy - r,
            width: r * 0.12,
            height: r * 2,
            fill: "#2d8a3e",
            opacity: "0.35",
            rx: r * 0.04,
            clipPath: `url(#wm${size}${uid})`
          },
          i
        ))
      ] }),
      Array.from({ length: 16 }).map((_, i) => {
        const a = i / 16 * Math.PI * 2;
        const x1 = cx + Math.cos(a) * seamR;
        const y1 = cy + Math.sin(a) * seamR * 0.96;
        const x2 = cx + Math.cos(a + 0.15) * seamR;
        const y2 = cy + Math.sin(a + 0.15) * seamR * 0.96;
        return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("line", { x1, y1, x2, y2, stroke: border, strokeWidth: size * 0.015, strokeLinecap: "round", opacity: "0.6" }, i);
      }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ellipse", { cx: cx - r * 0.2, cy: cy + r * 0.1, rx: r * 0.55, ry: r * 0.45, fill: "white", fillOpacity: "0.1" }),
      showFace && (ear !== "none" || isDuck) && ear !== "seed" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", { cx: cx - r * 0.3, cy: cy - r * 0.15, r: r * 0.15, fill: "white", opacity: "0.9" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", { cx: cx + r * 0.3, cy: cy - r * 0.15, r: r * 0.15, fill: "white", opacity: "0.9" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", { cx: cx - r * 0.28, cy: cy - r * 0.13, r: r * 0.08, fill: "#333" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", { cx: cx + r * 0.3, cy: cy - r * 0.13, r: r * 0.08, fill: "#333" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", { cx: cx - r * 0.25, cy: cy - r * 0.16, r: r * 0.03, fill: "white" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", { cx: cx + r * 0.33, cy: cy - r * 0.16, r: r * 0.03, fill: "white" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ellipse", { cx, cy: cy + r * 0.15, rx: r * 0.13, ry: r * 0.1, fill: "#ffaac0" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: `M${cx - r * 0.18},${cy + r * 0.28} Q${cx},${cy + r * 0.38} ${cx + r * 0.18},${cy + r * 0.28}`, fill: "none", stroke: "#cc5577", strokeWidth: size * 0.022, strokeLinecap: "round" })
      ] }),
      accessory && accShapes[accessory.id]
    ] });
  }
  function BigBtn({ active, label, onClick }) {
    return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", { onClick: () => active && onClick(), style: {
      background: active ? "linear-gradient(135deg,#ff6eb4,#c084fc)" : "#ede0f7",
      color: active ? "white" : "#c4a8d8",
      border: "none",
      borderRadius: 50,
      padding: "15px 40px",
      fontSize: 18,
      fontWeight: 900,
      fontFamily: "'Nunito',sans-serif",
      cursor: active ? "pointer" : "not-allowed",
      boxShadow: active ? "0 6px 20px rgba(255,110,180,.35)" : "none",
      transition: "all .2s"
    }, children: label });
  }
  function SmBtn({ label, onClick, color }) {
    return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", { onClick, style: {
      background: color || "linear-gradient(135deg,#ff6eb4,#c084fc)",
      color: "white",
      border: "none",
      borderRadius: 50,
      padding: "11px 20px",
      fontSize: 14,
      fontWeight: 900,
      fontFamily: "'Nunito',sans-serif",
      cursor: "pointer",
      boxShadow: "0 4px 14px rgba(255,110,180,.3)"
    }, children: label });
  }
  function ProgBar({ value, max, color }) {
    return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { style: { background: "#f0e0f8", borderRadius: 50, height: 14, marginBottom: 16, overflow: "hidden" }, children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { style: { width: `${value / max * 100}%`, height: "100%", background: color || "linear-gradient(90deg,#ff6eb4,#c084fc)", borderRadius: 50, transition: "width .3s ease" } }) });
  }
  function CoinBadge({ coins, onShopOpen }) {
    return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { style: { position: "fixed", top: 12, left: "50%", transform: "translateX(-50%)", zIndex: 100, display: "flex", gap: 8, alignItems: "center" }, children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", { onClick: onShopOpen, style: {
        background: "linear-gradient(135deg,#ff6eb4,#c084fc)",
        border: "none",
        borderRadius: 50,
        padding: "7px 16px",
        fontWeight: 900,
        fontSize: 14,
        fontFamily: "'Nunito',sans-serif",
        color: "white",
        cursor: "pointer",
        boxShadow: "0 3px 12px rgba(255,110,180,.3)",
        display: "flex",
        alignItems: "center",
        gap: 6
      }, children: "\u{1F6D2} Shop" }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { style: {
        background: "linear-gradient(135deg,#fffbe6,#fff3c4)",
        border: "2px solid #FFD700",
        borderRadius: 50,
        padding: "7px 16px",
        fontWeight: 900,
        fontSize: 15,
        fontFamily: "'Nunito',sans-serif",
        color: "#b8860b",
        boxShadow: "0 3px 12px rgba(255,215,0,.3)",
        display: "flex",
        alignItems: "center",
        gap: 6
      }, children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", { width: "18", height: "18", viewBox: "0 0 18 18", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", { cx: "9", cy: "9", r: "9", fill: "#FFD700" }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", { cx: "9", cy: "9", r: "7", fill: "#FFC200" }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("text", { x: "9", y: "13", textAnchor: "middle", fontSize: "9", fontWeight: "bold", fill: "#b8860b", children: "$" })
        ] }),
        coins
      ] })
    ] });
  }
  function ShopView({ coins, owned, onBuy, onBack }) {
    const categories = ["needle", "cotton", "yarn", "acc"];
    const catLabels = { needle: "Needles", cotton: "Cotton", yarn: "Yarn Colors", acc: "Accessories" };
    return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { style: { minHeight: "100vh", background: BG, fontFamily: "'Nunito',sans-serif", paddingBottom: 40 }, children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { style: { textAlign: "center", padding: "28px 24px 16px" }, children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", { style: {
          fontFamily: "'Pacifico',cursive",
          fontSize: 36,
          background: "linear-gradient(135deg,#ff6eb4,#c084fc)",
          WebkitBackgroundClip: "text",
          WebkitTextFillColor: "transparent",
          margin: "0 0 6px"
        }, children: "The Shop" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { style: {
          display: "inline-flex",
          alignItems: "center",
          gap: 6,
          background: "linear-gradient(135deg,#fffbe6,#fff3c4)",
          border: "2px solid #FFD700",
          borderRadius: 50,
          padding: "6px 16px",
          fontWeight: 900,
          fontSize: 15,
          color: "#b8860b",
          fontFamily: "'Nunito',sans-serif"
        }, children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", { width: "16", height: "16", viewBox: "0 0 18 18", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", { cx: "9", cy: "9", r: "9", fill: "#FFD700" }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", { cx: "9", cy: "9", r: "7", fill: "#FFC200" }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("text", { x: "9", y: "13", textAnchor: "middle", fontSize: "9", fontWeight: "bold", fill: "#b8860b", children: "$" })
          ] }),
          coins,
          " coins"
        ] })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { style: { maxWidth: 680, margin: "0 auto", padding: "0 20px" }, children: categories.map((cat) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { style: { marginBottom: 28 }, children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { style: { fontWeight: 900, fontSize: 18, color: "#c084fc", marginBottom: 12, fontFamily: "'Nunito',sans-serif" }, children: catLabels[cat] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { style: { display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(160px,1fr))", gap: 12 }, children: SHOP_ITEMS.filter((i) => i.category === cat).map((item) => {
          const isOwned = owned.includes(item.id);
          const canAfford = coins >= item.price;
          return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { style: {
            background: isOwned ? "linear-gradient(135deg,#e8f8ee,#d0f0e0)" : "white",
            borderRadius: 20,
            padding: "16px 14px",
            textAlign: "center",
            border: isOwned ? "2px solid #52b788" : "2px solid #f0e0ff",
            boxShadow: "0 4px 14px rgba(200,150,220,.12)"
          }, children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { style: { fontSize: 36, marginBottom: 6 }, children: item.icon }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { style: { fontWeight: 900, fontSize: 14, color: "#7c3aed", marginBottom: 4 }, children: item.name }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { style: { fontSize: 11, color: "#aaa", marginBottom: 10, lineHeight: 1.4 }, children: item.desc }),
            isOwned ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { style: { fontWeight: 900, fontSize: 13, color: "#52b788" }, children: "\u2713 Owned!" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", { onClick: () => canAfford && onBuy(item), style: {
              background: canAfford ? "linear-gradient(135deg,#FFD700,#FF8C00)" : "#eee",
              color: canAfford ? "white" : "#bbb",
              border: "none",
              borderRadius: 50,
              padding: "8px 18px",
              fontWeight: 900,
              fontSize: 13,
              fontFamily: "'Nunito',sans-serif",
              cursor: canAfford ? "pointer" : "not-allowed"
            }, children: [
              "\u{1FA99} ",
              item.price
            ] })
          ] }, item.id);
        }) })
      ] }, cat)) }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { style: { textAlign: "center", marginTop: 10 }, children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", { onClick: onBack, style: {
        background: "linear-gradient(135deg,#ff6eb4,#c084fc)",
        color: "white",
        border: "none",
        borderRadius: 50,
        padding: "13px 32px",
        fontWeight: 900,
        fontSize: 16,
        fontFamily: "'Nunito',sans-serif",
        cursor: "pointer"
      }, children: "Back to Studio" }) })
    ] });
  }
  function SewScene({ stitches, total, yarnColor, onTap, done, plushie }) {
    const [pop, setPop] = (0, import_react.useState)(false);
    const prog = stitches / total;
    const pts = Array.from({ length: stitches }).map((_, i) => {
      const a = i / total * Math.PI * 2 - Math.PI / 2;
      return { x: 200 + Math.cos(a) * 62, y: 185 + Math.sin(a) * 58 };
    });
    return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
      "div",
      {
        onClick: () => {
          if (!done) {
            setPop(true);
            setTimeout(() => setPop(false), 100);
            onTap();
          }
        },
        style: { cursor: done ? "default" : "pointer", userSelect: "none", maxWidth: 400, margin: "0 auto" },
        children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", { viewBox: "0 0 400 320", style: { width: "100%", height: "auto" }, children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", { x: "0", y: "248", width: "400", height: "72", fill: "#e8d5b0" }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", { x: "0", y: "244", width: "400", height: "10", fill: "#d4b896" }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", { x: "20", y: "258", width: "360", height: "3", rx: "1", fill: "#c8a878", opacity: "0.5" }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ellipse", { cx: "200", cy: "188", rx: "82", ry: "76", fill: "#fff8fc", stroke: "#ffd0e8", strokeWidth: "2.5", strokeDasharray: "8 5" }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ellipse", { cx: "200", cy: "188", rx: "65", ry: "60", fill: "none", stroke: "#ffe0f0", strokeWidth: "1" }),
          pts.map((p, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("g", { children: [
            i > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("line", { x1: pts[i - 1].x, y1: pts[i - 1].y, x2: p.x, y2: p.y, stroke: yarnColor, strokeWidth: "2.8", strokeLinecap: "round", opacity: "0.8" }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", { cx: p.x, cy: p.y, r: "4", fill: yarnColor, opacity: "0.9" })
          ] }, i)),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", { cx: "318", cy: "222", r: "26", fill: yarnColor }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ellipse", { cx: "318", cy: "222", rx: "26", ry: "10", fill: "none", stroke: "white", strokeWidth: "2", strokeOpacity: "0.4" }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ellipse", { cx: "318", cy: "222", rx: "26", ry: "10", fill: "none", stroke: "white", strokeWidth: "2", strokeOpacity: "0.4", transform: "rotate(60 318 222)" }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ellipse", { cx: "318", cy: "222", rx: "26", ry: "10", fill: "none", stroke: "white", strokeWidth: "2", strokeOpacity: "0.4", transform: "rotate(120 318 222)" }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", { cx: "308", cy: "212", r: "7", fill: "white", fillOpacity: "0.15" }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: `M318 197 Q280 155 ${pop ? 198 : 196} ${pop ? 145 : 135}`, fill: "none", stroke: yarnColor, strokeWidth: "2.5", strokeLinecap: "round" }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("g", { transform: `translate(82,${pop ? 152 : 148}) rotate(-18)`, children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ellipse", { cx: "30", cy: "68", rx: "20", ry: "18", fill: "#FDDBB4" }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", { x: "18", y: "68", width: "22", height: "52", rx: "11", fill: "#FDDBB4" }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", { x: "8", y: "40", width: "11", height: "32", rx: "5.5", fill: "#FDDBB4", stroke: "#f0c090", strokeWidth: "1" }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", { x: "21", y: "33", width: "11", height: "38", rx: "5.5", fill: "#FDDBB4", stroke: "#f0c090", strokeWidth: "1" }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", { x: "34", y: "35", width: "11", height: "36", rx: "5.5", fill: "#FDDBB4", stroke: "#f0c090", strokeWidth: "1" }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", { x: "46", y: "40", width: "10", height: "30", rx: "5", fill: "#FDDBB4", stroke: "#f0c090", strokeWidth: "1" }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ellipse", { cx: "4", cy: "62", rx: "7", ry: "11", fill: "#FDDBB4", stroke: "#f0c090", strokeWidth: "1", transform: "rotate(-22 4 62)" })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("g", { transform: `translate(${pop ? 152 : 150},${pop ? 90 : 78}) rotate(12)`, children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ellipse", { cx: "30", cy: "68", rx: "20", ry: "18", fill: "#FDDBB4" }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", { x: "18", y: "68", width: "22", height: "52", rx: "11", fill: "#FDDBB4" }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", { x: "8", y: "40", width: "11", height: "32", rx: "5.5", fill: "#FDDBB4", stroke: "#f0c090", strokeWidth: "1" }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", { x: "21", y: "33", width: "11", height: "38", rx: "5.5", fill: "#FDDBB4", stroke: "#f0c090", strokeWidth: "1" }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", { x: "34", y: "35", width: "11", height: "36", rx: "5.5", fill: "#FDDBB4", stroke: "#f0c090", strokeWidth: "1" }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", { x: "46", y: "40", width: "10", height: "30", rx: "5", fill: "#FDDBB4", stroke: "#f0c090", strokeWidth: "1" }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ellipse", { cx: "4", cy: "62", rx: "7", ry: "11", fill: "#FDDBB4", stroke: "#f0c090", strokeWidth: "1", transform: "rotate(-22 4 62)" }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("g", { transform: "translate(28,5) rotate(28)", children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", { x: "-2", y: "-38", width: "4", height: "46", rx: "2", fill: "#c8c8c8" }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ellipse", { cx: "0", cy: "-38", rx: "3", ry: "5", fill: "#a0a0a0" }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ellipse", { cx: "0", cy: "8", rx: "2.5", ry: "3.5", fill: "#a0a0a0" })
            ] })
          ] }),
          done && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ellipse", { cx: "200", cy: "188", rx: "82", ry: "76", fill: "#b5ead7", fillOpacity: "0.45" }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("polyline", { points: "162,188 182,212 240,158", fill: "none", stroke: "#52b788", strokeWidth: "7", strokeLinecap: "round", strokeLinejoin: "round" })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("text", { x: "200", y: "300", textAnchor: "middle", fill: done ? "#52b788" : "#c084fc", fontSize: "14", fontWeight: "bold", fontFamily: "Nunito,sans-serif", children: done ? "Perfectly stitched!" : "tap to add a stitch!" })
        ] })
      }
    );
  }
  function StuffScene({ stuffed, total, onTap, done, plushie }) {
    const [pop, setPop] = (0, import_react.useState)(false);
    const puff = 0.7 + stuffed / total * 0.45;
    return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
      "div",
      {
        onClick: () => {
          if (!done) {
            setPop(true);
            setTimeout(() => setPop(false), 100);
            onTap();
          }
        },
        style: { cursor: done ? "default" : "pointer", userSelect: "none", maxWidth: 400, margin: "0 auto" },
        children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", { viewBox: "0 0 400 320", style: { width: "100%", height: "auto" }, children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", { x: "0", y: "248", width: "400", height: "72", fill: "#e8d5b0" }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", { x: "0", y: "244", width: "400", height: "10", fill: "#d4b896" }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ellipse", { cx: "200", cy: "190", rx: 52 + stuffed * 6, ry: 48 + stuffed * 6, fill: plushie.color, stroke: "#ffd0e8", strokeWidth: "3" }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ellipse", { cx: "200", cy: "190", rx: 52 + stuffed * 6, ry: 48 + stuffed * 6, fill: "white", fillOpacity: "0.15" }),
          Array.from({ length: 12 }).map((_, i) => {
            const a = i / 12 * Math.PI * 2;
            const rx = 52 + stuffed * 6, ry = 48 + stuffed * 6;
            const x1 = 200 + Math.cos(a) * rx * 0.94, y1 = 190 + Math.sin(a) * ry * 0.94;
            const x2 = 200 + Math.cos(a + 0.2) * rx * 0.94, y2 = 190 + Math.sin(a + 0.2) * ry * 0.94;
            return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("line", { x1, y1, x2, y2, stroke: "#ffc0d8", strokeWidth: "2", strokeLinecap: "round", opacity: "0.7" }, i);
          }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ellipse", { cx: "200", cy: 190 - (48 + stuffed * 6), rx: "18", ry: "6", fill: plushie.color, stroke: "#ff9abc", strokeWidth: "2" }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ellipse", { cx: "68", cy: "215", rx: "38", ry: "30", fill: "#f8f4ff", stroke: "#e0d0ff", strokeWidth: "2" }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ellipse", { cx: "68", cy: "190", rx: "14", ry: "8", fill: "#e8d8ff", stroke: "#d0bfff", strokeWidth: "1.5" }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("text", { x: "68", y: "218", textAnchor: "middle", fill: "#b09ad0", fontSize: "10", fontWeight: "bold", fontFamily: "Nunito,sans-serif", children: "cotton" }),
          stuffed > 0 && Array.from({ length: Math.min(stuffed, 4) }).map((_, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("g", { transform: `translate(${155 + i * 12},${175 - i * 8})`, children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", { cx: "12", cy: "10", r: 11 - i, fill: "white", opacity: 0.75 - i * 0.1 }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", { cx: "0", cy: "15", r: 9 - i, fill: "white", opacity: 0.65 - i * 0.1 }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", { cx: "22", cy: "15", r: 8 - i, fill: "white", opacity: 0.65 - i * 0.1 }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", { cx: "12", cy: "2", r: 7 - i, fill: "white", opacity: 0.55 - i * 0.1 })
          ] }, i)),
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("g", { transform: `translate(${pop ? 92 : 88},${pop ? 138 : 132}) rotate(-14)`, children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ellipse", { cx: "30", cy: "68", rx: "20", ry: "18", fill: "#FDDBB4" }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", { x: "18", y: "68", width: "22", height: "50", rx: "11", fill: "#FDDBB4" }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", { x: "8", y: "40", width: "11", height: "32", rx: "5.5", fill: "#FDDBB4", stroke: "#f0c090", strokeWidth: "1" }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", { x: "21", y: "33", width: "11", height: "38", rx: "5.5", fill: "#FDDBB4", stroke: "#f0c090", strokeWidth: "1" }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", { x: "34", y: "35", width: "11", height: "36", rx: "5.5", fill: "#FDDBB4", stroke: "#f0c090", strokeWidth: "1" }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", { x: "46", y: "40", width: "10", height: "30", rx: "5", fill: "#FDDBB4", stroke: "#f0c090", strokeWidth: "1" }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ellipse", { cx: "4", cy: "62", rx: "7", ry: "11", fill: "#FDDBB4", stroke: "#f0c090", strokeWidth: "1", transform: "rotate(-22 4 62)" }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("g", { transform: "translate(8,-32)", children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", { cx: "16", cy: "16", r: "14", fill: "white", opacity: "0.85" }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", { cx: "4", cy: "22", r: "10", fill: "white", opacity: "0.75" }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", { cx: "28", cy: "22", r: "9", fill: "white", opacity: "0.75" })
            ] })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("g", { transform: `translate(${pop ? 262 : 260},${pop ? 136 : 130}) rotate(14) scale(-1,1)`, children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ellipse", { cx: "30", cy: "68", rx: "20", ry: "18", fill: "#FDDBB4" }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", { x: "18", y: "68", width: "22", height: "50", rx: "11", fill: "#FDDBB4" }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", { x: "8", y: "40", width: "11", height: "32", rx: "5.5", fill: "#FDDBB4", stroke: "#f0c090", strokeWidth: "1" }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", { x: "21", y: "33", width: "11", height: "38", rx: "5.5", fill: "#FDDBB4", stroke: "#f0c090", strokeWidth: "1" }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", { x: "34", y: "35", width: "11", height: "36", rx: "5.5", fill: "#FDDBB4", stroke: "#f0c090", strokeWidth: "1" }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", { x: "46", y: "40", width: "10", height: "30", rx: "5", fill: "#FDDBB4", stroke: "#f0c090", strokeWidth: "1" }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ellipse", { cx: "4", cy: "62", rx: "7", ry: "11", fill: "#FDDBB4", stroke: "#f0c090", strokeWidth: "1", transform: "rotate(-22 4 62)" }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("g", { transform: "translate(8,-32)", children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", { cx: "16", cy: "16", r: "14", fill: "white", opacity: "0.85" }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", { cx: "4", cy: "22", r: "10", fill: "white", opacity: "0.75" }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", { cx: "28", cy: "22", r: "9", fill: "white", opacity: "0.75" })
            ] })
          ] }),
          done && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ellipse", { cx: "200", cy: "190", rx: 52 + stuffed * 6, ry: 48 + stuffed * 6, fill: "#b5ead7", fillOpacity: "0.4" }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("polyline", { points: "162,190 182,214 240,160", fill: "none", stroke: "#52b788", strokeWidth: "7", strokeLinecap: "round", strokeLinejoin: "round" })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("text", { x: "200", y: "300", textAnchor: "middle", fill: done ? "#52b788" : "#c084fc", fontSize: "14", fontWeight: "bold", fontFamily: "Nunito,sans-serif", children: done ? "So fluffy!" : "tap to stuff it!" })
        ] })
      }
    );
  }
  function DecorateScene({ plushie, bodyColor, border, accessory, coneColor = "#D4A96A" }) {
    return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", { viewBox: "0 0 400 300", style: { width: "100%", height: "auto", maxWidth: 400, display: "block", margin: "0 auto" }, children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", { x: "0", y: "240", width: "400", height: "60", fill: "#e8d5b0" }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", { x: "0", y: "236", width: "400", height: "10", fill: "#d4b896" }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("g", { transform: "translate(150,95)", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PlushSVG, { color: bodyColor, ear: plushie.ear, border, accessory, size: 100, showFace: true, isDonut: plushie.id === 8, isWatermelon: plushie.id === 9, isAvocado: plushie.id === 12, isDuck: plushie.id === 5, isIceCream: plushie.id === 10, coneColor, uid: "done" }) }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ellipse", { cx: "75", cy: "218", rx: "36", ry: "24", fill: "white", stroke: "#ddd", strokeWidth: "2" }),
      [["#FF6EB4", 52, 210], ["#FFD700", 70, 206], ["#00CED1", 88, 207], ["#7C3AED", 62, 222], ["#5CB85C", 82, 224]].map(([c, x, y]) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", { cx: x, cy: y, r: "7", fill: c }, c)),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("g", { transform: "translate(100,128) rotate(-28)", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ellipse", { cx: "30", cy: "68", rx: "20", ry: "18", fill: "#FDDBB4" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", { x: "18", y: "68", width: "22", height: "50", rx: "11", fill: "#FDDBB4" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", { x: "8", y: "40", width: "11", height: "32", rx: "5.5", fill: "#FDDBB4", stroke: "#f0c090", strokeWidth: "1" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", { x: "21", y: "33", width: "11", height: "38", rx: "5.5", fill: "#FDDBB4", stroke: "#f0c090", strokeWidth: "1" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", { x: "34", y: "35", width: "11", height: "36", rx: "5.5", fill: "#FDDBB4", stroke: "#f0c090", strokeWidth: "1" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", { x: "46", y: "40", width: "10", height: "30", rx: "5", fill: "#FDDBB4", stroke: "#f0c090", strokeWidth: "1" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ellipse", { cx: "4", cy: "62", rx: "7", ry: "11", fill: "#FDDBB4", stroke: "#f0c090", strokeWidth: "1", transform: "rotate(-22 4 62)" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("g", { transform: "translate(28,6) rotate(22)", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", { x: "-3", y: "-46", width: "6", height: "36", rx: "3", fill: "#b8832a" }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", { x: "-4", y: "-14", width: "8", height: "6", rx: "1", fill: "#888" }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ellipse", { cx: "0", cy: "-46", rx: "5", ry: "12", fill: bodyColor, stroke: border, strokeWidth: "1" })
        ] })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("g", { transform: "translate(268,140) rotate(18) scale(-1,1)", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ellipse", { cx: "30", cy: "68", rx: "20", ry: "18", fill: "#FDDBB4" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", { x: "18", y: "68", width: "22", height: "50", rx: "11", fill: "#FDDBB4" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", { x: "8", y: "40", width: "11", height: "32", rx: "5.5", fill: "#FDDBB4", stroke: "#f0c090", strokeWidth: "1" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", { x: "21", y: "33", width: "11", height: "38", rx: "5.5", fill: "#FDDBB4", stroke: "#f0c090", strokeWidth: "1" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", { x: "34", y: "35", width: "11", height: "36", rx: "5.5", fill: "#FDDBB4", stroke: "#f0c090", strokeWidth: "1" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", { x: "46", y: "40", width: "10", height: "30", rx: "5", fill: "#FDDBB4", stroke: "#f0c090", strokeWidth: "1" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ellipse", { cx: "4", cy: "62", rx: "7", ry: "11", fill: "#FDDBB4", stroke: "#f0c090", strokeWidth: "1", transform: "rotate(-22 4 62)" })
      ] })
    ] });
  }
  function DoneScene({ plushie, deco }) {
    return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", { viewBox: "0 0 400 260", style: { width: "100%", height: "auto", maxWidth: 400, display: "block", margin: "0 auto" }, children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", { x: "0", y: "220", width: "400", height: "40", fill: "#e8d5b0" }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", { x: "0", y: "216", width: "400", height: "8", fill: "#d4b896" }),
      [[55, 45], [335, 38], [348, 130], [48, 160], [318, 165], [190, 20]].map(([x, y], i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("g", { transform: `translate(${x},${y})`, children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("line", { x1: "-9", y1: "0", x2: "9", y2: "0", stroke: "#FFD700", strokeWidth: "2.5", strokeLinecap: "round" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("line", { x1: "0", y1: "-9", x2: "0", y2: "9", stroke: "#FFD700", strokeWidth: "2.5", strokeLinecap: "round" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("line", { x1: "-5", y1: "-5", x2: "5", y2: "5", stroke: "#FFD700", strokeWidth: "1.5", strokeLinecap: "round" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("line", { x1: "5", y1: "-5", x2: "-5", y2: "5", stroke: "#FFD700", strokeWidth: "1.5", strokeLinecap: "round" })
      ] }, i)),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("g", { transform: "translate(150,35)", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PlushSVG, { color: deco.bodyColor, ear: plushie.ear, border: deco.border, accessory: deco.accessory, size: 100, showFace: true, isDonut: plushie.id === 8, isWatermelon: plushie.id === 9, isAvocado: plushie.id === 12, isDuck: plushie.id === 5, isIceCream: plushie.id === 10, coneColor: deco.coneColor || "#D4A96A", uid: "done" }) }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("g", { transform: "translate(86,160) rotate(-35)", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ellipse", { cx: "30", cy: "68", rx: "20", ry: "18", fill: "#FDDBB4" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", { x: "18", y: "68", width: "22", height: "55", rx: "11", fill: "#FDDBB4" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", { x: "8", y: "40", width: "11", height: "32", rx: "5.5", fill: "#FDDBB4", stroke: "#f0c090", strokeWidth: "1" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", { x: "21", y: "33", width: "11", height: "38", rx: "5.5", fill: "#FDDBB4", stroke: "#f0c090", strokeWidth: "1" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", { x: "34", y: "35", width: "11", height: "36", rx: "5.5", fill: "#FDDBB4", stroke: "#f0c090", strokeWidth: "1" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", { x: "46", y: "40", width: "10", height: "30", rx: "5", fill: "#FDDBB4", stroke: "#f0c090", strokeWidth: "1" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ellipse", { cx: "4", cy: "62", rx: "7", ry: "11", fill: "#FDDBB4", stroke: "#f0c090", strokeWidth: "1", transform: "rotate(-22 4 62)" })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("g", { transform: "translate(282,158) rotate(35) scale(-1,1)", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ellipse", { cx: "30", cy: "68", rx: "20", ry: "18", fill: "#FDDBB4" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", { x: "18", y: "68", width: "22", height: "55", rx: "11", fill: "#FDDBB4" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", { x: "8", y: "40", width: "11", height: "32", rx: "5.5", fill: "#FDDBB4", stroke: "#f0c090", strokeWidth: "1" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", { x: "21", y: "33", width: "11", height: "38", rx: "5.5", fill: "#FDDBB4", stroke: "#f0c090", strokeWidth: "1" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", { x: "34", y: "35", width: "11", height: "36", rx: "5.5", fill: "#FDDBB4", stroke: "#f0c090", strokeWidth: "1" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", { x: "46", y: "40", width: "10", height: "30", rx: "5", fill: "#FDDBB4", stroke: "#f0c090", strokeWidth: "1" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ellipse", { cx: "4", cy: "62", rx: "7", ry: "11", fill: "#FDDBB4", stroke: "#f0c090", strokeWidth: "1", transform: "rotate(-22 4 62)" })
      ] })
    ] });
  }
  function ShelfView({ collection, coins, onBack, onSell }) {
    const [selling, setSelling] = (0, import_react.useState)(null);
    return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { style: { minHeight: "100vh", background: BG, fontFamily: "'Nunito',sans-serif", padding: "24px" }, children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("link", { href: "/p/_vendor/fonts/bundles/nunito-pacifico.css", rel: "stylesheet" }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CoinBadge, { coins }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { style: { textAlign: "center", marginBottom: 24, paddingTop: 44 }, children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { style: { fontFamily: "'Pacifico',cursive", fontSize: 32, background: "linear-gradient(135deg,#ff6eb4,#c084fc)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", margin: "0 0 6px" }, children: "My Shelf" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { style: { color: "#b06aad", fontWeight: 700, fontSize: 15 }, children: [
          collection.length,
          " plushie",
          collection.length !== 1 ? "s" : "",
          " \u2014 tap one to sell it!"
        ] })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { style: { maxWidth: 680, margin: "0 auto" }, children: [
        collection.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { style: { textAlign: "center", color: "#cca0dd", fontWeight: 700, fontSize: 16, padding: "40px 0" }, children: "Your shelf is empty \u2014 go make some plushies!" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { style: { background: "linear-gradient(180deg,#e8d5b0,#d4b896)", borderRadius: 16, padding: "18px 24px 12px", border: "3px solid #c8a878", boxShadow: "0 8px 24px rgba(180,140,80,.25)", display: "flex", flexWrap: "wrap", gap: 16, justifyContent: "flex-start", minHeight: 140 }, children: collection.map((item, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { style: { textAlign: "center", position: "relative" }, children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { onClick: () => setSelling(selling === i ? null : i), style: { cursor: "pointer", transform: selling === i ? "scale(1.08)" : "scale(1)", transition: "transform .15s" }, children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PlushSVG, { color: item.deco.bodyColor, ear: item.plushie.ear, border: item.deco.border, accessory: item.deco.accessory, size: 80, showFace: true, isDonut: item.plushie.id === 8, isWatermelon: item.plushie.id === 9, isAvocado: item.plushie.id === 12, isDuck: item.plushie.id === 5, isIceCream: item.plushie.id === 10, coneColor: item.deco.coneColor || "#D4A96A", uid: `shelf${i}` }) }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { style: { fontWeight: 900, fontSize: 11, color: "#8a5c3a", marginTop: 2 }, children: item.name ? item.name : item.plushie.name }),
          item.name && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { style: { fontWeight: 700, fontSize: 10, color: "#b08060", marginTop: 1 }, children: item.plushie.name }),
          selling === i && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { style: { position: "absolute", bottom: "105%", left: "50%", transform: "translateX(-50%)", background: "white", borderRadius: 16, padding: "12px 14px", boxShadow: "0 8px 24px rgba(200,150,220,.3)", border: "2px solid #f0e0ff", zIndex: 10, minWidth: 130, whiteSpace: "nowrap" }, children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { style: { fontWeight: 900, fontSize: 13, color: "#7c3aed", marginBottom: 8 }, children: [
              "Sell for ",
              COIN_VALUE,
              " \u{1FA99}?"
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { style: { display: "flex", gap: 6, justifyContent: "center" }, children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", { onClick: () => {
                onSell(i);
                setSelling(null);
              }, style: { background: "linear-gradient(135deg,#FFD700,#FF8C00)", color: "white", border: "none", borderRadius: 50, padding: "6px 14px", fontSize: 12, fontWeight: 900, fontFamily: "'Nunito',sans-serif", cursor: "pointer" }, children: "Sell!" }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", { onClick: () => setSelling(null), style: { background: "#f0e0ff", color: "#c084fc", border: "none", borderRadius: 50, padding: "6px 12px", fontSize: 12, fontWeight: 900, fontFamily: "'Nunito',sans-serif", cursor: "pointer" }, children: "Keep" })
            ] })
          ] })
        ] }, i)) }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { style: { background: "#c8a070", height: 12, borderRadius: "0 0 10px 10px", boxShadow: "0 4px 8px rgba(140,90,20,.3)" } })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { style: { textAlign: "center", marginTop: 28 }, children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SmBtn, { label: "Back to Studio", onClick: onBack }) })
    ] });
  }
  function PickStep({ onNext }) {
    const [selected, setSelected] = (0, import_react.useState)(null);
    const [filter, setFilter] = (0, import_react.useState)("all");
    const filtered = PLUSHIES.filter((p) => filter === "all" || p.cat === filter);
    return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { style: { padding: "20px 24px 28px", maxWidth: 720, margin: "0 auto" }, children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { style: { textAlign: "center", color: "#b06aad", fontSize: 17, fontWeight: 700, marginBottom: 18 }, children: "What do you want to make?" }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { style: { display: "flex", justifyContent: "center", gap: 12, marginBottom: 22 }, children: ["all", "animal", "food"].map((f) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", { onClick: () => {
        setFilter(f);
        setSelected(null);
      }, style: {
        background: filter === f ? "linear-gradient(135deg,#ff6eb4,#c084fc)" : "white",
        color: filter === f ? "white" : "#b06aad",
        border: "2px solid",
        borderColor: filter === f ? "transparent" : "#e8c8f8",
        borderRadius: 50,
        padding: "9px 22px",
        fontSize: 14,
        fontWeight: 900,
        fontFamily: "'Nunito',sans-serif",
        cursor: "pointer"
      }, children: f === "all" ? "All" : f === "animal" ? "Animals" : "Food" }, f)) }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { style: { display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(110px,1fr))", gap: 12, marginBottom: 26 }, children: filtered.map((p) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { onClick: () => setSelected(p), style: {
        background: selected?.id === p.id ? `linear-gradient(135deg,${p.color},white)` : "white",
        borderRadius: 20,
        padding: "14px 8px",
        textAlign: "center",
        cursor: "pointer",
        border: `3px solid ${selected?.id === p.id ? p.color : "transparent"}`,
        boxShadow: selected?.id === p.id ? `0 8px 22px ${p.color}99` : "0 3px 12px rgba(200,150,220,.13)",
        transform: selected?.id === p.id ? "scale(1.07)" : "scale(1)",
        transition: "all .2s ease"
      }, children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PlushSVG, { color: p.color, ear: p.ear, size: 60, showFace: true, isDonut: p.id === 8, isWatermelon: p.id === 9, isAvocado: p.id === 12, isDuck: p.id === 5, isIceCream: p.id === 10, uid: `pick${p.id}` }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { style: { fontWeight: 900, fontSize: 12, color: selected?.id === p.id ? "#7c3aed" : "#aaa", marginTop: 4 }, children: [
          p.name,
          selected?.id === p.id ? " \u2713" : ""
        ] })
      ] }, p.id)) }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { style: { textAlign: "center" }, children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BigBtn, { active: !!selected, label: selected ? `Make my ${selected.name}!` : "Pick a plushie first!", onClick: () => onNext(selected) }) })
    ] });
  }
  function SewStep({ plushie, onNext, stitchTotal = 10, extraYarns = [] }) {
    const TOTAL = stitchTotal;
    const [stitches, setStitches] = (0, import_react.useState)(0);
    const [yarnColor, setYarnColor] = (0, import_react.useState)("#FF6EB4");
    const done = stitches >= TOTAL;
    const allYarns = [...YARN_COLORS, ...extraYarns.filter((c) => !YARN_COLORS.includes(c))];
    return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { style: { padding: "14px 24px 26px", maxWidth: 480, margin: "0 auto", textAlign: "center" }, children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { style: { color: "#b06aad", fontSize: 16, fontWeight: 700, marginBottom: 4 }, children: [
        "Sew your ",
        plushie.name,
        " with yarn!"
      ] }),
      stitchTotal < 10 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { style: { background: "linear-gradient(135deg,#fffbe6,#fff3c4)", border: "2px solid #FFD700", borderRadius: 50, padding: "4px 14px", display: "inline-block", fontSize: 12, fontWeight: 900, color: "#b8860b", marginBottom: 6 }, children: [
        "\u2728 Upgraded needle \u2014 only ",
        TOTAL,
        " stitches!"
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { style: { color: "#cca0dd", fontSize: 13, marginBottom: 10 }, children: done ? "All stitched up!" : `${stitches} / ${TOTAL} stitches` }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { style: { fontWeight: 900, color: "#c084fc", fontSize: 13, marginBottom: 8, fontFamily: "'Nunito',sans-serif" }, children: "Pick your yarn color" }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { style: { display: "flex", flexWrap: "wrap", justifyContent: "center", gap: 8, marginBottom: 12 }, children: allYarns.map((c) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { onClick: () => setYarnColor(c), style: {
        width: 26,
        height: 26,
        borderRadius: "50%",
        background: c,
        cursor: "pointer",
        border: `3px solid ${yarnColor === c ? "#7c3aed" : "transparent"}`,
        transform: yarnColor === c ? "scale(1.3)" : "scale(1)",
        transition: "all .15s",
        outline: !YARN_COLORS.includes(c) ? "2px dashed #FFD700" : "none"
      } }, c)) }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ProgBar, { value: stitches, max: TOTAL }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SewScene, { stitches, total: TOTAL, yarnColor, onTap: () => setStitches((s) => Math.min(s + 1, TOTAL)), done, plushie }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BigBtn, { active: done, label: "Next: Stuff it!", onClick: onNext })
    ] });
  }
  function StuffStep({ plushie, onNext, stuffTotal = 8 }) {
    const TOTAL = stuffTotal;
    const [stuffed, setStuffed] = (0, import_react.useState)(0);
    const done = stuffed >= TOTAL;
    return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { style: { padding: "14px 24px 26px", maxWidth: 480, margin: "0 auto", textAlign: "center" }, children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { style: { color: "#b06aad", fontSize: 16, fontWeight: 700, marginBottom: 4 }, children: [
        "Stuff your ",
        plushie.name,
        " with cotton!"
      ] }),
      stuffTotal < 8 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { style: { background: "linear-gradient(135deg,#fffbe6,#fff3c4)", border: "2px solid #FFD700", borderRadius: 50, padding: "4px 14px", display: "inline-block", fontSize: 12, fontWeight: 900, color: "#b8860b", marginBottom: 6 }, children: [
        "\u2728 Premium cotton \u2014 only ",
        TOTAL,
        " handfuls!"
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { style: { color: "#cca0dd", fontSize: 13, marginBottom: 14 }, children: done ? "So fluffy!" : `${stuffed} / ${TOTAL} handfuls` }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ProgBar, { value: stuffed, max: TOTAL, color: "linear-gradient(90deg,#ffd6a5,#ffb3c6)" }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)(StuffScene, { stuffed, total: TOTAL, onTap: () => setStuffed((s) => Math.min(s + 1, TOTAL)), done, plushie }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BigBtn, { active: done, label: "Next: Decorate!", onClick: onNext })
    ] });
  }
  function DecorateStep({ plushie, onNext, extraAccs = [] }) {
    const [bodyColor, setBodyColor] = (0, import_react.useState)(plushie.color);
    const [border, setBorder] = (0, import_react.useState)("#FF6EB4");
    const [coneColor, setConeColor] = (0, import_react.useState)("#D4A96A");
    const allAccs = [...ACCS, ...extraAccs.filter((a) => !ACCS.find((x) => x.id === a.id))];
    const [accessory, setAccessory] = (0, import_react.useState)(allAccs[0]);
    const isIC = plushie.id === 10;
    return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { style: { padding: "14px 24px 26px", maxWidth: 520, margin: "0 auto", textAlign: "center" }, children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { style: { color: "#b06aad", fontSize: 16, fontWeight: 700, marginBottom: 10 }, children: [
        "Decorate your ",
        plushie.name,
        "!"
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DecorateScene, { plushie, bodyColor, border, accessory, coneColor }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { style: { fontWeight: 900, color: "#c084fc", margin: "10px 0 7px", fontFamily: "'Nunito',sans-serif" }, children: isIC ? "Scoop Color" : "Body Color" }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { style: { display: "flex", flexWrap: "wrap", justifyContent: "center", gap: 7, marginBottom: 12 }, children: BODY_COLORS.map((c) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { onClick: () => setBodyColor(c), style: {
        width: 26,
        height: 26,
        borderRadius: "50%",
        background: c,
        cursor: "pointer",
        border: `3px solid ${bodyColor === c ? "#7c3aed" : "transparent"}`,
        transform: bodyColor === c ? "scale(1.25)" : "scale(1)",
        transition: "all .15s"
      } }, c)) }),
      isIC && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { style: { fontWeight: 900, color: "#c084fc", margin: "0 0 7px", fontFamily: "'Nunito',sans-serif" }, children: "Cone Color" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { style: { display: "flex", flexWrap: "wrap", justifyContent: "center", gap: 7, marginBottom: 12 }, children: ["#D4A96A", "#C8864A", "#E8C89A", "#A0724A", "#FFD700", "#c084fc", "#FF6EB4", "#52b788", "#1E90FF", "#FF6B35"].map((c) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { onClick: () => setConeColor(c), style: {
          width: 26,
          height: 26,
          borderRadius: "50%",
          background: c,
          cursor: "pointer",
          border: `3px solid ${coneColor === c ? "#7c3aed" : "transparent"}`,
          transform: coneColor === c ? "scale(1.25)" : "scale(1)",
          transition: "all .15s"
        } }, c)) })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { style: { fontWeight: 900, color: "#c084fc", margin: "0 0 7px", fontFamily: "'Nunito',sans-serif" }, children: "Stitch Color" }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { style: { display: "flex", flexWrap: "wrap", justifyContent: "center", gap: 7, marginBottom: 12 }, children: BORDER_COLORS.map((c) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { onClick: () => setBorder(c), style: {
        width: 26,
        height: 26,
        borderRadius: "50%",
        background: c,
        cursor: "pointer",
        border: `3px solid ${border === c ? "#7c3aed" : "transparent"}`,
        transform: border === c ? "scale(1.25)" : "scale(1)",
        transition: "all .15s",
        outline: c === "#fff" ? "1px solid #ddd" : "none"
      } }, c)) }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { style: { fontWeight: 900, color: "#c084fc", margin: "0 0 7px", fontFamily: "'Nunito',sans-serif" }, children: "Accessory" }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { style: { display: "flex", justifyContent: "center", gap: 8, marginBottom: 18, flexWrap: "wrap" }, children: allAccs.map((a) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { onClick: () => setAccessory(a), style: {
        padding: "7px 14px",
        borderRadius: 12,
        cursor: "pointer",
        background: accessory?.id === a.id ? "#f0e0ff" : "white",
        border: `2px solid ${accessory?.id === a.id ? "#c084fc" : "transparent"}`,
        fontWeight: 900,
        fontSize: 13,
        color: "#b06aad",
        fontFamily: "'Nunito',sans-serif"
      }, children: [
        a.label,
        extraAccs.find((x) => x.id === a.id) ? " \u2728" : ""
      ] }, a.id)) }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { style: { display: "flex", gap: 10, justifyContent: "center", flexWrap: "wrap" }, children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BigBtn, { active: true, label: "Finish my plushie!", onClick: () => onNext({ bodyColor, border, accessory, coneColor }) }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", { onClick: () => onNext({ bodyColor: plushie.color, border: "#ddd", accessory: null, coneColor: "#D4A96A" }), style: {
          background: "white",
          color: "#c084fc",
          border: "2px solid #e0c8ff",
          borderRadius: 50,
          padding: "14px 24px",
          fontSize: 15,
          fontWeight: 900,
          fontFamily: "'Nunito',sans-serif",
          cursor: "pointer"
        }, children: "Skip decorating" })
      ] })
    ] });
  }
  var BOY_NAMES = ["Bubbles", "Biscuit", "Peanut", "Mochi", "Chip", "Waddle", "Boba", "Pudding", "Snuggles", "Cheddar", "Dumplin", "Pretzel", "Noodle", "S'mores", "Gummy", "Pickles", "Waffles", "Cobbler", "Jellybean", "Caramel"];
  var GIRL_NAMES = ["Daisy", "Cupcake", "Marshmallow", "Peaches", "Cinnamon", "Maple", "Cotton", "Sprinkle", "Buttercup", "Lollipop", "Honey", "Petal", "Truffle", "Blossom", "Sugar", "Rosie", "Twinkle", "Vanilla", "Starberry", "Fudge"];
  function DoneStep({ plushie, deco, onRestart, onCollect, onShelf, alreadySaved, coins }) {
    const [saved, setSaved] = (0, import_react.useState)(alreadySaved);
    const [gender, setGender] = (0, import_react.useState)(null);
    const [chosenName, setChosen] = (0, import_react.useState)(null);
    const [customName, setCustom] = (0, import_react.useState)("");
    const displayName = customName.trim() || chosenName;
    const names = gender === "boy" ? BOY_NAMES : gender === "girl" ? GIRL_NAMES : [];
    return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { style: { padding: "24px 24px 32px", maxWidth: 460, margin: "0 auto", textAlign: "center" }, children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { style: { fontFamily: "'Pacifico',cursive", color: "#e91e8c", fontSize: 28, margin: "0 0 6px" }, children: "You did it!" }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { style: { color: "#b06aad", fontWeight: 700, fontSize: 14, marginBottom: 14 }, children: [
        "Your ",
        displayName ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { style: { color: "#7c3aed" }, children: displayName }),
          " the"
        ] }) : "",
        " ",
        plushie.name,
        " plushie is ready!"
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DoneScene, { plushie, deco }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { style: { background: "white", borderRadius: 20, padding: "16px", margin: "14px 0", border: "2px solid #f0e0ff" }, children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { style: { fontWeight: 900, color: "#c084fc", fontSize: 14, margin: "0 0 10px", fontFamily: "'Nunito',sans-serif" }, children: "Give your plushie a name!" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { style: { display: "flex", justifyContent: "center", gap: 10, marginBottom: 12 }, children: ["boy", "girl"].map((g) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", { onClick: () => {
          setGender(g);
          setChosen(null);
        }, style: {
          background: gender === g ? "linear-gradient(135deg,#ff6eb4,#c084fc)" : "white",
          color: gender === g ? "white" : "#b06aad",
          border: "2px solid",
          borderColor: gender === g ? "transparent" : "#e8c8f8",
          borderRadius: 50,
          padding: "8px 22px",
          fontSize: 14,
          fontWeight: 900,
          fontFamily: "'Nunito',sans-serif",
          cursor: "pointer"
        }, children: g === "boy" ? "Boy names" : "Girl names" }, g)) }),
        gender && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { style: { display: "flex", flexWrap: "wrap", justifyContent: "center", gap: 6, maxHeight: 130, overflowY: "auto" }, children: names.map((n) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { onClick: () => setChosen(n), style: {
          padding: "5px 12px",
          borderRadius: 50,
          cursor: "pointer",
          fontSize: 13,
          fontWeight: 900,
          background: chosenName === n ? "linear-gradient(135deg,#ff6eb4,#c084fc)" : "#f8f0ff",
          color: chosenName === n ? "white" : "#7c3aed",
          border: `2px solid ${chosenName === n ? "transparent" : "#e8d8ff"}`,
          transition: "all .15s"
        }, children: n }, n)) }),
        chosenName && !customName.trim() && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { style: { color: "#52b788", fontWeight: 900, fontSize: 14, margin: "10px 0 0", fontFamily: "'Nunito',sans-serif" }, children: "Perfect name! \u{1F9F8}" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { style: { marginTop: 12, display: "flex", gap: 8, justifyContent: "center", alignItems: "center" }, children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
            "input",
            {
              value: customName,
              onChange: (e) => {
                setCustom(e.target.value);
                setChosen(null);
              },
              placeholder: "Or type your own name...",
              style: {
                border: "2px solid #e8d8ff",
                borderRadius: 50,
                padding: "8px 16px",
                fontSize: 14,
                fontWeight: 700,
                fontFamily: "'Nunito',sans-serif",
                color: "#7c3aed",
                outline: "none",
                width: "100%",
                maxWidth: 220,
                background: "#faf5ff"
              }
            }
          ),
          customName.trim() && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", { onClick: () => setCustom(""), style: {
            background: "#f0e0ff",
            border: "none",
            borderRadius: 50,
            padding: "8px 12px",
            fontSize: 13,
            fontWeight: 900,
            fontFamily: "'Nunito',sans-serif",
            color: "#c084fc",
            cursor: "pointer"
          }, children: "\u2715" })
        ] }),
        customName.trim() && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { style: { color: "#52b788", fontWeight: 900, fontSize: 14, margin: "10px 0 0", fontFamily: "'Nunito',sans-serif" }, children: "Love that name! \u{1F9F8}" })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { style: {
        background: "linear-gradient(135deg,#fffbe6,#fff3c4)",
        borderRadius: 18,
        padding: "12px 26px",
        margin: "14px auto",
        border: "2px solid #FFD700",
        display: "inline-flex",
        alignItems: "center",
        gap: 10
      }, children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", { width: "28", height: "28", viewBox: "0 0 28 28", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", { cx: "14", cy: "14", r: "14", fill: "#FFD700" }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", { cx: "14", cy: "14", r: "11", fill: "#FFC200" }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("text", { x: "14", y: "18", textAnchor: "middle", fontSize: "12", fontWeight: "bold", fill: "#b8860b", children: "$" })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { style: { fontWeight: 900, fontSize: 16, color: "#b8860b", fontFamily: "'Nunito',sans-serif" }, children: [
            "+",
            COIN_VALUE,
            " coins"
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { style: { fontSize: 11, color: "#d4a020", fontFamily: "'Nunito',sans-serif" }, children: [
            "Total: ",
            coins,
            " coins"
          ] })
        ] })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { style: { display: "flex", gap: 10, justifyContent: "center", flexWrap: "wrap", marginTop: 14 }, children: [
        !saved ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
          SmBtn,
          {
            label: "Save to shelf",
            onClick: () => {
              onCollect(displayName || "");
              setSaved(true);
            },
            color: "linear-gradient(135deg,#c084fc,#7C3AED)"
          }
        ) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
          SmBtn,
          {
            label: "View my shelf",
            onClick: onShelf,
            color: "linear-gradient(135deg,#c084fc,#7C3AED)"
          }
        ),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SmBtn, { label: "Make another!", onClick: onRestart })
      ] })
    ] });
  }
  function PlushStudio() {
    const [screen, setScreen] = (0, import_react.useState)("game");
    const [step, setStep] = (0, import_react.useState)(0);
    const [plushie, setPlushie] = (0, import_react.useState)(null);
    const [deco, setDeco] = (0, import_react.useState)(null);
    const [coins, setCoins] = (0, import_react.useState)(0);
    const [collection, setCollection] = (0, import_react.useState)([]);
    const [savedThis, setSavedThis] = (0, import_react.useState)(false);
    const [owned, setOwned] = (0, import_react.useState)([]);
    const [loaded, setLoaded] = (0, import_react.useState)(false);
    (0, import_react.useEffect)(() => {
      try {
        const saved = localStorage.getItem("plushstudio_save");
        if (saved) {
          const data = JSON.parse(saved);
          if (data.collection) setCollection(data.collection);
          if (data.coins) setCoins(data.coins);
          if (data.owned) setOwned(data.owned);
        }
      } catch (e) {
      }
      setLoaded(true);
    }, []);
    (0, import_react.useEffect)(() => {
      if (!loaded) return;
      try {
        localStorage.setItem("plushstudio_save", JSON.stringify({ collection, coins, owned }));
      } catch (e) {
      }
    }, [collection, coins, owned, loaded]);
    const reset = () => {
      setStep(0);
      setPlushie(null);
      setDeco(null);
      setSavedThis(false);
    };
    const stitchTotal = owned.includes("needle_gold") ? 4 : owned.includes("needle_silver") ? 6 : 10;
    const stuffTotal = owned.includes("cotton_cloud") ? 3 : owned.includes("cotton_soft") ? 5 : 8;
    const extraYarns = SHOP_ITEMS.filter((i) => i.category === "yarn" && owned.includes(i.id)).map((i) => i.color);
    const extraAccs = SHOP_ITEMS.filter((i) => i.category === "acc" && owned.includes(i.id)).map((i) => ({ id: i.accId, label: i.name, color: i.accColor }));
    const handleBuy = (item) => {
      if (coins >= item.price && !owned.includes(item.id)) {
        setCoins((c) => c - item.price);
        setOwned((o) => [...o, item.id]);
      }
    };
    if (screen === "shelf") return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShelfView, { collection, coins, onBack: () => setScreen("game"), onSell: (i) => {
      setCoins((c) => c + COIN_VALUE);
      setCollection((col) => col.filter((_, idx) => idx !== i));
    } });
    if (screen === "shop") return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShopView, { coins, owned, onBuy: handleBuy, onBack: () => setScreen("game") });
    return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { style: { minHeight: "100vh", background: BG, fontFamily: "'Nunito',sans-serif" }, children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("link", { href: "/p/_vendor/fonts/bundles/nunito-pacifico.css", rel: "stylesheet" }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CoinBadge, { coins, onShopOpen: () => setScreen("shop") }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { style: { textAlign: "center", padding: "60px 24px 10px" }, children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { style: { position: "relative", display: "inline-block" }, children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", { style: {
            fontFamily: "'Pacifico',cursive",
            fontSize: 40,
            background: "linear-gradient(135deg,#ff6eb4,#c084fc)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            margin: "0 0 10px"
          }, children: "Plush Studio" }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
            "div",
            {
              onClick: () => {
                const allIds = SHOP_ITEMS.map((i) => i.id);
                const hasAll = allIds.every((id) => owned.includes(id));
                setOwned(hasAll ? [] : allIds);
              },
              style: {
                position: "absolute",
                bottom: 8,
                right: -18,
                width: 12,
                height: 12,
                borderRadius: "50%",
                background: "transparent",
                cursor: "pointer",
                opacity: 0.15
              },
              title: ""
            }
          )
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { style: { display: "flex", justifyContent: "center", gap: 5, flexWrap: "wrap", marginBottom: 4 }, children: STEPS.map((s, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { style: {
          padding: "5px 13px",
          borderRadius: 50,
          fontSize: 12,
          fontWeight: 900,
          background: i === step ? "linear-gradient(135deg,#ff6eb4,#c084fc)" : i < step ? "#f0e0ff" : "white",
          color: i === step ? "white" : i < step ? "#c084fc" : "#ccc",
          border: `2px solid ${i <= step ? "#c084fc" : "#eee"}`
        }, children: [
          i < step ? "\u2713 " : "",
          s
        ] }, s)) }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", { onClick: () => setScreen("shelf"), style: {
          background: "white",
          color: "#c084fc",
          border: "2px solid #e0c8ff",
          borderRadius: 50,
          padding: "5px 16px",
          fontSize: 12,
          fontWeight: 900,
          fontFamily: "'Nunito',sans-serif",
          cursor: "pointer",
          marginTop: 6
        }, children: [
          "My Shelf (",
          collection.length,
          ")"
        ] })
      ] }),
      step === 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PickStep, { onNext: (p) => {
        setPlushie(p);
        setStep(1);
      } }),
      step === 1 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SewStep, { plushie, stitchTotal, extraYarns, onNext: () => setStep(2) }),
      step === 2 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(StuffStep, { plushie, stuffTotal, onNext: () => setStep(3) }),
      step === 3 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DecorateStep, { plushie, extraAccs, onNext: (d) => {
        setDeco(d);
        setStep(4);
      } }),
      step === 4 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
        DoneStep,
        {
          plushie,
          deco,
          coins,
          alreadySaved: savedThis,
          onCollect: (name) => {
            setCollection((col) => [...col, { plushie, deco, name }]);
            setSavedThis(true);
          },
          onShelf: () => setScreen("shelf"),
          onRestart: reset
        }
      )
    ] });
  }
  return __toCommonJS(plush_studio_exports);
})();
