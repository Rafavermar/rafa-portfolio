/* Own illustrations for private products (no screenshots, no real data). */
const SV='style="position:absolute;inset:0;width:100%;height:100%"';
export function svgReveia(lang: string){const es=lang==="es";const A="hsl(var(--h) 62% 40%)",A2="hsl(var(--h) 70% 50% / .16)";
 const arrow=(x: number)=>`<path d="M${x} 110h16m-6-6l6 6-6 6" style="stroke:var(--ink3);stroke-width:2;fill:none;stroke-linecap:round;stroke-linejoin:round"/>`;
 const label=(x: number,s: string)=>`<text x="${x}" y="240" text-anchor="middle" style="font:600 19px Saira;fill:var(--ink)">${s}</text>`;
 return `<svg ${SV} viewBox="0 0 600 260" preserveAspectRatio="xMidYMid meet" role="img" aria-label="${es?"Ilustración del recorrido: receta, calendario de tomas, aviso «Tu toma de las 08:00» y la cámara, que ayuda a comprobar la caja":"Illustration of the flow: prescription, dose calendar, a “Your 08:00 dose” reminder and the camera, which helps check the box"}">
 <g transform="translate(14 34)"><path d="M12 0h66l30 30v110a12 12 0 0 1-12 12H12a12 12 0 0 1-12-12V12A12 12 0 0 1 12 0z" style="fill:var(--sf);stroke:var(--line);stroke-width:1.5"/><path d="M78 0v22a8 8 0 0 0 8 8h22" style="fill:var(--sf2);stroke:var(--line);stroke-width:1.5"/>
  <rect x="16" y="20" width="44" height="9" rx="4" style="fill:var(--ink3)"/>
  ${[0,1,2].map((i: number)=>`<g transform="translate(16 ${50+i*32})"><rect width="22" height="12" rx="6" style="fill:${A2}"/><path d="M11 0h5a6 6 0 0 1 0 12h-5z" style="fill:${A}"/><rect x="30" y="0" width="${[46,38,44][i]}" height="5" rx="2.5" style="fill:var(--ink3)"/><rect x="30" y="9" width="${[30,24,34][i]}" height="4" rx="2" style="fill:var(--line)"/></g>`).join("")}</g>
 ${arrow(129)}
 <g transform="translate(152 42)"><rect width="130" height="136" rx="14" style="fill:var(--sf);stroke:var(--line);stroke-width:1.5"/><path d="M14 0h102a14 14 0 0 1 14 14v18H0V14A14 14 0 0 1 14 0z" style="fill:${A}"/><path d="M34-8v16M96-8v16" style="stroke:var(--ink3);stroke-width:5;stroke-linecap:round"/>
  ${Array.from({length:20},(_,i)=>{const x=21+(i%5)*22,y=50+Math.floor(i/5)*23;return i<2?`<circle cx="${x}" cy="${y}" r="4" style="fill:var(--line)"/>`:i===7?`<rect x="${x-10}" y="${y-10}" width="20" height="20" rx="6" style="fill:${A2};stroke:${A};stroke-width:2"/><circle cx="${x}" cy="${y}" r="5" style="fill:${A}"/>`:`<circle cx="${x}" cy="${y}" r="5" style="fill:none;stroke:${A};stroke-width:2"/>`}).join("")}</g>
 ${arrow(289)}
 <g transform="translate(312 46)"><rect width="136" height="128" rx="16" style="fill:var(--sf);stroke:var(--line);stroke-width:1.5"/><circle cx="68" cy="36" r="22" style="fill:${A2}"/><path transform="translate(24 -8) scale(1.375)" d="M32 22a7 7 0 0 0-7 7v5l-3 4h20l-3-4v-5a7 7 0 0 0-7-7zm-3 17a3 3 0 0 0 6 0" style="fill:${A}"/>
  <text x="68" y="84" text-anchor="middle" style="font:600 18px Saira;fill:var(--ink)"><tspan x="68">${es?"Tu toma":"Your 08:00"}</tspan><tspan x="68" dy="23">${es?"de las 08:00":"dose"}</tspan></text></g>
 ${arrow(455)}
 <g transform="translate(478 10)"><rect width="108" height="200" rx="22" style="fill:var(--sf);stroke:var(--line);stroke-width:1.5"/>
  <rect x="10" y="22" width="88" height="106" rx="12" style="fill:var(--sf2)"/>
  <g style="stroke:${A};stroke-width:4;fill:none;stroke-linecap:round"><path d="M20 42v-10h10M88 42v-10h-10M20 108v10h10M88 108v10h-10"/></g>
  <rect x="29" y="53" width="50" height="44" rx="4" style="fill:var(--sf);stroke:var(--ink3)"/><rect x="29" y="66" width="50" height="10" style="fill:${A2}"/>
  <circle cx="54" cy="128" r="13" style="fill:${A}"/><path d="M48 128l4 5 8-9" style="stroke:#fff;stroke-width:3;fill:none;stroke-linecap:round;stroke-linejoin:round"/>
  <text text-anchor="middle" style="font:600 17px Saira;fill:var(--ink)"><tspan x="54" y="163">${es?"Parece":"Looks like"}</tspan><tspan x="54" y="184">${es?"tu caja":"your box"}</tspan></text></g>
 ${label(68,es?"Receta":"Prescription")}${label(217,es?"Calendario":"Calendar")}${label(380,es?"Aviso":"Reminder")}${label(532,es?"Caja":"Box")}</svg>`}
export function svgTakt(lang: string){const es=lang==="es";const A="hsl(var(--h) 75% 48%)",A2="hsl(var(--h) 80% 55% / .2)";
 const items=es?["Leche","Pan","Fruta","Detergente"]:["Milk","Bread","Fruit","Detergent"];
 return `<svg ${SV} viewBox="0 0 600 260" preserveAspectRatio="xMidYMid meet" role="img" aria-label="${es?"Ilustración: ticket de compra, historial y lista de la compra":"Illustration: receipt, history and shopping list"}">
 <g transform="translate(40 30) rotate(-4)"><path d="M0 0h120v176l-10-8-10 8-10-8-10 8-10-8-10 8-10-8-10 8-10-8-10 8-10-8-10 8z" style="fill:var(--sf);stroke:var(--line)"/>
  <rect x="16" y="16" width="60" height="8" rx="3" style="fill:var(--ink3)"/>${[0,1,2,3,4].map((i: number)=>`<rect x="16" y="${42+i*20}" width="${[58,44,64,40,52][i]}" height="6" rx="3" style="fill:var(--sf2)"/><rect x="88" y="${42+i*20}" width="18" height="6" rx="3" style="fill:${i%2?A2:A}"/>`).join("")}
  <rect x="16" y="148" width="90" height="2" style="fill:var(--line)"/></g>
 <path d="M178 120h40" style="stroke:var(--ink3);stroke-dasharray:4 4"/><path d="M214 115l6 5-6 5" style="stroke:var(--ink3);fill:none"/>
 <g transform="translate(232 44)"><rect width="140" height="160" rx="14" style="fill:var(--sf);stroke:var(--line)"/><text x="16" y="26" style="font:600 13px Saira;fill:var(--ink)">${es?"Historial":"History"}</text>
  ${[0,1,2,3,4,5].map((i: number)=>`<rect x="${18+i*19}" y="${140-[40,62,50,78,58,90][i]}" width="12" height="${[40,62,50,78,58,90][i]}" rx="3" style="fill:${i===5?A:A2}"/>`).join("")}
  <rect x="16" y="140" width="108" height="1.5" style="fill:var(--line)"/></g>
 <path d="M384 120h40" style="stroke:var(--ink3);stroke-dasharray:4 4"/><path d="M420 115l6 5-6 5" style="stroke:var(--ink3);fill:none"/>
 <g transform="translate(436 30)"><rect width="132" height="188" rx="14" style="fill:var(--sf);stroke:var(--line)"/><text x="16" y="28" style="font:600 13px Saira;fill:var(--ink)">${es?"Lista del hogar":"Household list"}</text>
  ${items.map((t: string,i: number)=>`<g transform="translate(16 ${50+i*32})"><rect width="16" height="16" rx="4" style="fill:${i<2?A:"none"};stroke:${i<2?A:"var(--ink3)"}"/>${i<2?`<path d="M4 8l3 3 6-6" style="stroke:#fff;stroke-width:2;fill:none"/>`:""}<text x="26" y="13" style="font:500 13px 'Inter Tight';fill:${i<2?"var(--ink3)":"var(--ink)"};${i<2?"text-decoration:line-through":""}">${t}</text></g>`).join("")}</g></svg>`}
