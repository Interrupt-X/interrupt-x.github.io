(() => {
  "use strict";
  const board = document.querySelector(".board");
  if (!board) return;

  const dialog = document.getElementById("assembly");
  const instruction = document.querySelector(".instruction");
  if (typeof dialog?.showModal === "function") {
    instruction.hidden = false;
    instruction.addEventListener("click", () => dialog.showModal());
    dialog.addEventListener("click", e => {
      if (e.target !== dialog) return;
      const box = dialog.getBoundingClientRect();
      if (e.clientX < box.left || e.clientX > box.right ||
          e.clientY < box.top || e.clientY > box.bottom) dialog.close();
    });
  }

  // A circuit on each side of the wordmark. Coordinates use the same 45° routing grid.
  const tracks = [
    "M-4 15 H97 L147 65 H228 L302 139 H401",
    "M-4 26 H92 L143 77 H217 L289 149 H443",
    "M-4 38 H87 L113 64",
    "M-4 65 H57 L113 121 H203 L242 160 H399",
    "M-4 79 H52 L106 133 H194 L222 161 H266",
    "M-4 109 H66 L102 145 H160 L189 174 H327",
    "M-4 120 H61 L97 156 H153 L182 185 H404",
    "M-4 143 H56 L89 176 H147",
    "M-4 160 H52 L80 188 H123",
    "M-4 198 H111 L136 223 H245 L271 197 H487",
    "M-4 209 H102 L126 233 H252 L277 208 H381",
    "M-4 222 H95 L124 251 H186",
    "M-4 252 H57 L84 279 H177 L211 245 H265 L291 219 H413",
    "M-4 264 H52 L79 291 H185 L219 257 H271",
    "M-4 303 H183 L216 270 H282 L321 231 H377",
    "M-4 314 H100 L143 357 H182",
    "M-4 350 H81 L107 376 H208 L299 285 H356",
    "M72 8 L112 48 H154",
    "M199 18 L233 52 H261 L330 121 H369",
    "M22 235 H57 L74 252",
    "M82 91 H166 L183 108 H213",
    "M121 188 H140 L162 210 H223",
    "M300 261 H342 L361 242 H410",
    "M18 332 H73 L101 360"
  ];
  const svgNS = "http://www.w3.org/2000/svg";
  function append(root, tag, attributes) {
    const el = document.createElementNS(svgNS, tag);
    for (const [key, value] of Object.entries(attributes)) el.setAttribute(key, value);
    root.append(el);
    return el;
  }
  for (const side of ["left", "right"]) {
    const svg = append(board, "svg", {class: side, viewBox:"0 0 500 390", preserveAspectRatio:"none"});
    // Put animated segments only on the longer traces.
    tracks.forEach((d, i) => {
      const live = [1, 5, 9, 12, 16].includes(i);
      const line = append(svg, "path", {d, class:"route", opacity:live ? .57 : .18 + (i % 4) * .05});
      const point = line.getPointAtLength(line.getTotalLength());
      append(svg, "circle", {cx:point.x, cy:point.y, r:live ? 3.4 : 2.3, class:"via", opacity:live ? .96 : .62});
      if (!live) return;
      const pulse = append(svg, "path", {d, class:"route signal", pathLength:100, opacity:.98});
      pulse.style.animationDuration = (5 + (i % 3) * 1.2) + "s";
      pulse.style.animationDelay = (-i * 1.4 - (side === "right" ? 2 : 0)) + "s";
    });
  }
})();
