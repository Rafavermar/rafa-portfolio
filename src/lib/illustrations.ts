/* Own illustrations for private products (no screenshots, no real data). */
const SV='style="position:absolute;inset:0;width:100%;height:100%"';
export function svgReveia(lang: string){const es=lang==="es";const A="hsl(var(--h) 62% 40%)",A2="hsl(var(--h) 70% 50% / .16)";
 return `<svg ${SV} viewBox="0 0 600 260" preserveAspectRatio="xMidYMid meet" role="img" aria-label="${es?"Ilustración: aviso, la cámara ayuda a comprobar la caja y botón Hecho":"Illustration: reminder, the camera helps check the box and a Done button"}">
 <g transform="translate(30 56)"><rect width="216" height="64" rx="16" style="fill:var(--sf);stroke:var(--line)"/><circle cx="32" cy="32" r="16" style="fill:${A2}"/><path d="M32 22a7 7 0 0 0-7 7v5l-3 4h20l-3-4v-5a7 7 0 0 0-7-7zm-3 17a3 3 0 0 0 6 0" style="fill:${A}"/>
  <text x="58" y="28" style="font:600 15px Saira;fill:var(--ink)">${es?"Es la hora":"It’s time"}</text><text x="58" y="47" style="font:500 12px 'JetBrains Mono';fill:var(--ink3)">08:00 · ${es?"toma de mañana":"morning dose"}</text></g>
 <path d="M252 88 h30" style="stroke:var(--ink3);stroke-dasharray:4 4"/>
 <g transform="translate(290 14)"><rect width="150" height="236" rx="24" style="fill:var(--sf);stroke:var(--line);stroke-width:1.5"/>
  <rect x="14" y="30" width="122" height="112" rx="12" style="fill:var(--sf2)"/>
  <g style="stroke:${A};stroke-width:4;fill:none;stroke-linecap:round"><path d="M28 50v-10h12M122 50v-10h-12M28 122v10h12M122 122v10h-12"/></g>
  <rect x="44" y="62" width="62" height="48" rx="4" style="fill:var(--sf);stroke:var(--ink3)"/><rect x="44" y="76" width="62" height="10" style="fill:${A2}"/>
  <circle cx="118" cy="38" r="14" style="fill:${A}"/><path d="M111 38l5 5 9-10" style="stroke:#fff;stroke-width:3;fill:none;stroke-linecap:round;stroke-linejoin:round"/>
  <text x="75" y="166" text-anchor="middle" style="font:600 14px Saira;fill:var(--ink)">${es?"Parece tu caja":"Looks like your box"}</text>
  <rect x="14" y="180" width="122" height="40" rx="12" style="fill:${A}"/><text x="75" y="206" text-anchor="middle" style="font:700 18px Saira;fill:#fff">${es?"Hecho":"Done"}</text></g>
 <g transform="translate(460 96)"><text style="font:500 12px 'JetBrains Mono';fill:var(--ink3)"><tspan x="0" y="0">${es?"Tu tamaño de letra":"Your font size"}</tspan><tspan x="0" y="22">${es?"Sin conexión":"Offline"}</tspan><tspan x="0" y="44">${es?"Para cuidadores":"For caregivers"}</tspan></text></g></svg>`}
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
