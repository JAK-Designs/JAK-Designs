const palettes = {
  cards: ['#dce9d3', '#c2d6b9'],
  flex: ['#e0ebe2', '#c8d9cd'],
  stickers: ['#eee6c9', '#ded2ae'],
  invites: ['#efe2d7', '#e0c8ba'],
  awards: ['#dfebe6', '#c6d8d1'],
  design: ['#e9e8d8', '#d6d6b8'],
  brochures: ['#e3e8ef', '#c9d3e3'],
  ids: ['#e0ebdf', '#c3d9c2'],
  bills: ['#eee8d7', '#dfd3b4'],
  frames: ['#eee4dc', '#dac9ba'],
  bags: ['#e3ead9', '#c9d7b9'],
  calendars: ['#e7e7eb', '#cfcfda'],
  signboards: ['#dce8df', '#bbd0c0'],
  certificates: ['#f0e7d5', '#e1d2b6'],
  stationery: ['#e1e9eb', '#c4d3db'],
  posters: ['#ede4e0', '#d9c8c1'],
  danglers: ['#e6ead7', '#cbd8b3'],
  wrappers: ['#eae3ed', '#d7c8de'],
};
const artwork = {
  cards: `<g transform="rotate(-11 160 88)">
    <rect x="53" y="47" width="152" height="86" rx="5" fill="#a9c1a5"/>
    <rect x="49" y="41" width="152" height="86" rx="5" fill="#124337"/>
    <path d="M66 55h17m-17 0v12m119 47h-17m17 0v-12" fill="none" stroke="#d4ef70" stroke-width="2"/>
    <path d="M91 76v24m-12-12h24m-20-8 16 16m-16 0 16-16" stroke="#d4ef70" stroke-width="2.5"/>
    <text x="111" y="86" fill="#fffef4" font-size="9" font-weight="700" letter-spacing="1">STUDIO</text>
    <text x="111" y="98" fill="#d4ef70" font-size="6" letter-spacing="1">PRINT SAMPLE</text>
  </g>
  <g transform="rotate(12 207 98)">
    <rect x="152" y="75" width="119" height="65" rx="5" fill="#afc3a9"/>
    <rect x="149" y="71" width="119" height="65" rx="5" fill="#fbfae8"/>
    <path d="M163 92h38m-38 10h64m-64 8h46" stroke="#376754" stroke-width="2" stroke-linecap="round"/>
    <circle cx="243" cy="113" r="10" fill="#d4ef70"/>
  </g>`,
  flex: `<path d="M54 134h212" stroke="#adc3b2" stroke-width="2"/>
  <path d="M79 49v84m162-84v84m-173 0h23m137 0h24" fill="none" stroke="#355e50" stroke-width="4" stroke-linecap="round"/>
  <rect x="81" y="50" width="158" height="75" rx="4" fill="#abc0b0"/>
  <rect x="80" y="46" width="159" height="74" rx="4" fill="#155342"/>
  <path d="M191 46h48v74h-62l27-40Z" fill="#d4ef70"/>
  <path d="M218 63v25m-12-12h24m-20-8 16 16m-16 0 16-16" stroke="#1a4d3d" stroke-width="2"/>
  <text x="98" y="78" fill="#fffdf2" font-size="12" font-weight="800" letter-spacing=".8">BIG IDEAS</text>
  <text x="98" y="94" fill="#d4ef70" font-size="11" font-weight="700" letter-spacing=".7">ON DISPLAY</text>
  <circle cx="88" cy="54" r="2" fill="#fff"/><circle cx="231" cy="54" r="2" fill="#fff"/>`,
  stickers: `<g transform="rotate(-12 132 81)">
    <rect x="60" y="34" width="143" height="105" rx="8" fill="#d7c9a5"/>
    <rect x="57" y="29" width="143" height="105" rx="8" fill="#fffaf0"/>
    <g stroke="#fffaf0" stroke-width="3"><circle cx="83" cy="59" r="14" fill="#0e4c3f"/><circle cx="129" cy="59" r="14" fill="#e88d72"/><circle cx="175" cy="59" r="14" fill="#d3eb73"/><circle cx="83" cy="104" r="14" fill="#d3eb73"/><circle cx="129" cy="104" r="14" fill="#8ba9d8"/><circle cx="175" cy="104" r="14" fill="#0e4c3f"/></g>
    <path d="M83 51v16m-8-8h16m38 37v16m-8-8h16m30-45h16m-8-8v16" stroke="#fffaf0" stroke-width="2"/>
  </g>
  <circle cx="223" cy="103" r="40" fill="#ccbe9b"/>
  <circle cx="221" cy="98" r="40" fill="#fffdf3"/>
  <circle cx="221" cy="98" r="34" fill="#d4ef70"/>
  <path d="M221 79v38m-19-19h38m-32-13 26 26m-26 0 26-26" stroke="#235945" stroke-width="3" stroke-linecap="round"/>`,
  invites: `<g transform="rotate(10 202 101)"><rect x="126" y="62" width="139" height="80" rx="4" fill="#d4aa9d"/><rect x="124" y="58" width="139" height="80" rx="4" fill="#bb7865"/><path d="m125 60 68 46 69-46" fill="none" stroke="#e2ac95" stroke-width="2"/></g>
  <g transform="rotate(-10 124 79)">
    <rect x="74" y="24" width="105" height="120" rx="3" fill="#cfb1a2"/>
    <rect x="71" y="20" width="105" height="120" rx="3" fill="#fff7e8"/>
    <rect x="78" y="27" width="91" height="106" rx="3" fill="none" stroke="#b98270"/>
    <path d="M123 40v17m-8-8h16m-14-6 12 12m-12 0 12-12" stroke="#b98270" stroke-width="1.2"/>
    <text x="124" y="76" text-anchor="middle" fill="#825043" font-size="10" font-family="Georgia, serif" letter-spacing="1">YOU ARE</text>
    <text x="124" y="89" text-anchor="middle" fill="#825043" font-size="11" font-family="Georgia, serif" letter-spacing="1">INVITED</text>
    <path d="M101 104h46m-39 8h32" stroke="#bd9183" stroke-width="1.5"/>
  </g>`,
  awards: `<ellipse cx="163" cy="139" rx="108" ry="7" fill="#c0d4ca"/>
  <path d="M93 35h28l19 47H115Z" fill="#28705b"/><path d="M116 35h25l-12 47h-26Z" fill="#7d9c84"/>
  <circle cx="122" cy="105" r="31" fill="#98722b"/><circle cx="121" cy="102" r="31" fill="#e9c96a"/><circle cx="121" cy="102" r="24" fill="none" stroke="#9b7130" stroke-width="1.4"/>
  <path d="m121 88 4 8 9 2-7 6 1 10-7-5-8 5 2-10-7-6 9-2Z" fill="#9b7130"/>
  <path d="M191 34h33l13 15-20 72h-22l-20-72Z" fill="#8aae9f"/><path d="M188 31h33l13 15-20 72h-22l-20-72Z" fill="#f2f6de" stroke="#4c8071" stroke-width="2"/>
  <path d="M203 51v26m-13-13h26m-22-9 18 18m-18 0 18-18" stroke="#b98c3d" stroke-width="2"/>
  <rect x="177" y="116" width="52" height="20" rx="4" fill="#194d42"/><path d="M189 126h28" stroke="#d0e4ab" stroke-width="2"/>`,
  design: `<g transform="rotate(-9 146 81)">
    <rect x="58" y="36" width="169" height="102" rx="6" fill="#c8cbae"/>
    <rect x="55" y="31" width="169" height="102" rx="6" fill="#fdfbee"/>
    <rect x="70" y="45" width="78" height="73" rx="3" fill="#164637"/>
    <path d="M108 60v44m-22-22h44M92 66l32 32m-32 0 32-32" stroke="#d4ef70" stroke-width="3.5" stroke-linecap="round"/>
    <path d="M160 59h47m-47 10h36" stroke="#497261" stroke-width="2" stroke-linecap="round"/>
    <rect x="160" y="83" width="15" height="23" fill="#d4ef70"/><rect x="177" y="83" width="15" height="23" fill="#eea27f"/><rect x="194" y="83" width="15" height="23" fill="#164637"/>
  </g>
  <g transform="rotate(18 223 93)"><rect x="211" y="72" width="52" height="66" rx="4" fill="#c2c7a7"/><rect x="209" y="69" width="52" height="66" rx="4" fill="#d4ef70"/><path d="M223 93h24m-12-12v24m-8-20 16 16m-16 0 16-16" stroke="#164637" stroke-width="2"/><path d="M219 117h32" stroke="#164637" stroke-width="1.4"/></g>`,
  brochures: `<g transform="rotate(-12 126 80)">
    <rect x="61" y="34" width="127" height="96" rx="4" fill="#b7c5d9"/>
    <rect x="58" y="29" width="127" height="96" rx="4" fill="#fdfaf0"/>
    <path d="M60 31h40v92H60z" fill="#225b52"/>
    <path d="M100 30v94m43-94v94" stroke="#bccbbf" stroke-width="1.5"/>
    <path d="M109 46h24v26h-24z" fill="#d4ef70"/>
    <path d="M108 83h27m-27 7h20m20-38h27m-27 7h19m-19 16h27m-27 7h20m-20 7h25" stroke="#3e675e" stroke-width="1.5"/>
  </g>
  <g transform="rotate(13 208 92)">
    <rect x="164" y="50" width="91" height="90" rx="4" fill="#b4c2d7"/>
    <rect x="161" y="46" width="91" height="90" rx="4" fill="#365e99"/>
    <circle cx="208" cy="80" r="23" fill="#d4ef70"/>
    <path d="M190 107h36m-30 8h24" stroke="#fdfaf0" stroke-width="2" stroke-linecap="round"/>
    <path d="m201 79 5 5 9-11" fill="none" stroke="#254868" stroke-width="2"/>
  </g>`,
  ids: `<path d="M74 20c22 3 32 15 47 30l20 18m12-4 12-22c10-17 14-23 25-27" fill="none" stroke="#3a6d59" stroke-width="7" stroke-linecap="round"/>
  <path d="M143 62h11v14h-11z" fill="#638a77"/>
  <g transform="rotate(-9 144 104)">
    <rect x="82" y="70" width="126" height="68" rx="7" fill="#b2cab6"/>
    <rect x="80" y="66" width="126" height="68" rx="7" fill="#fffcef"/>
    <path d="M81 78a12 12 0 0 1 12-12h101a12 12 0 0 1 12 12v7H81z" fill="#205447"/>
    <rect x="92" y="93" width="30" height="28" rx="4" fill="#d2e3cd"/>
    <circle cx="107" cy="103" r="5" fill="#598775"/><path d="M97 119a10 9 0 0 1 20 0z" fill="#598775"/>
    <path d="M132 96h57m-57 8h43m-43 8h27" stroke="#4f7866" stroke-width="2" stroke-linecap="round"/>
  </g>
  <circle cx="223" cy="104" r="30" fill="#d4ef70" stroke="#56805e" stroke-width="2"/>
  <path d="m223 88 5 10 11 2-8 8 2 11-10-5-10 5 2-11-8-8 11-2Z" fill="#245b49"/>`,
  bills: `<g transform="rotate(-10 146 85)">
    <rect x="63" y="43" width="151" height="92" rx="5" fill="#ceb894"/>
    <rect x="61" y="36" width="151" height="92" rx="5" fill="#f0dfb4"/>
    <rect x="58" y="30" width="151" height="92" rx="5" fill="#fffcf0"/>
    <path d="M60 35a5 5 0 0 1 5-5h137a7 7 0 0 1 7 7v10H60z" fill="#225749"/>
    <text x="72" y="42" fill="#f9f6e6" font-size="8" font-weight="600" letter-spacing="1.2">BILL BOOK</text>
    <path d="M70 59h46m48 0h31M70 70h127v37H70zM70 82h127M70 94h127m-38-24v37m21-37v37" fill="none" stroke="#759887" stroke-width="1.3"/>
  </g>
  <g transform="rotate(20 228 106)"><rect x="215" y="55" width="11" height="80" rx="3" fill="#b39e79"/><path d="M214 52h10v74l-5 11-5-11z" fill="#2e6554"/><path d="m215 128 4 9 4-9" fill="#eac994"/><path d="M216 55h6" stroke="#d4ef70" stroke-width="2"/></g>`,
  frames: `<path d="M59 136h205" stroke="#d5c3b6" stroke-width="2"/>
  <g transform="rotate(-10 132 88)">
    <rect x="64" y="37" width="125" height="99" rx="4" fill="#ba9b83"/>
    <rect x="61" y="32" width="125" height="99" rx="4" fill="#583e38"/>
    <rect x="70" y="41" width="107" height="81" fill="#f8efe0"/>
    <path d="M84 52h79v59H84z" fill="#afc2b5"/>
    <circle cx="113" cy="71" r="11" fill="#efbd94"/>
    <path d="M86 108 114 82l17 16 13-25 18 35z" fill="#476e5c"/>
  </g>
  <g transform="rotate(12 210 84)">
    <rect x="169" y="39" width="79" height="102" rx="4" fill="#beaa92"/>
    <rect x="165" y="34" width="79" height="102" rx="4" fill="#a76d4e"/>
    <rect x="172" y="41" width="65" height="88" fill="#fff4db"/>
    <circle cx="204" cy="78" r="17" fill="#e3b17e"/>
    <path d="M183 112q21-38 42 0z" fill="#547967"/>
  </g>`,
  bags: `<path d="M52 137h215" stroke="#bfd0b3" stroke-width="2"/>
  <g transform="rotate(-9 130 89)">
    <path d="M64 54h106l9 84H56z" fill="#b6c7aa"/>
    <path d="M63 48h106l9 84H55z" fill="#e6c58f"/>
    <path d="M82 49V38a30 20 0 0 1 60 0v11" fill="none" stroke="#675945" stroke-width="4"/>
    <path d="M169 49h12l-3 83z" fill="#c5a571"/>
    <circle cx="112" cy="88" r="20" fill="#f5e6c5"/>
    <path d="M102 88h20m-10-10v20m-7-17 14 14m-14 0 14-14" stroke="#245649" stroke-width="1.7"/>
  </g>
  <g transform="rotate(12 210 92)">
    <path d="M171 69h72l9 70h-86z" fill="#a7be9f"/>
    <path d="M169 63h72l9 70h-86z" fill="#205647"/>
    <path d="M181 65v-9a23 14 0 0 1 46 0v9" fill="none" stroke="#316d5c" stroke-width="4"/>
    <path d="M185 87h47m-39 9h30m-25 8h20" stroke="#d4ef70" stroke-width="2" stroke-linecap="round"/>
  </g>`,
  calendars: `<g transform="rotate(-11 114 97)">
    <rect x="64" y="55" width="111" height="86" rx="4" fill="#bcb7cc"/>
    <rect x="61" y="50" width="111" height="86" rx="4" fill="#f9f4e9"/>
    <rect x="58" y="46" width="111" height="86" rx="4" fill="#456b68"/>
    <path d="M73 59h42m-42 8h30" stroke="#fdf8ed" stroke-width="2" stroke-linecap="round"/>
    <path d="m79 115 21-36 18 25 14-18 19 29z" fill="#d4ef70"/>
  </g>
  <path d="m177 48 68 4 26 77h-96z" fill="#aeacc2"/>
  <rect x="161" y="39" width="95" height="89" rx="5" fill="#fffaf0"/>
  <path d="M161 44a5 5 0 0 1 5-5h85a5 5 0 0 1 5 5v18h-95z" fill="#3f5379"/>
  <path d="M179 35v13m57-13v13" stroke="#8d9db2" stroke-width="4" stroke-linecap="round"/>
  <path d="M173 72h71v43h-71zM173 86h71m-71 14h71m-53-28v43m18-43v43m18-43v43" fill="none" stroke="#8f9aae" stroke-width="1.2"/>
  <rect x="211" y="87" width="15" height="12" fill="#d4ef70"/>`,
  signboards: `<rect x="57" y="36" width="208" height="58" rx="6" fill="#b3c8ba"/>
  <rect x="54" y="31" width="208" height="58" rx="6" fill="#204e43"/>
  <rect x="61" y="38" width="194" height="44" rx="3" fill="none" stroke="#91ac8f"/>
  <circle cx="70" cy="47" r="2" fill="#d4ef70"/><circle cx="246" cy="74" r="2" fill="#d4ef70"/>
  <text x="158" y="67" text-anchor="middle" fill="#f6f6e6" font-size="16" font-weight="600" letter-spacing="2">STUDIO</text>
  <rect x="99" y="104" width="123" height="27" rx="4" fill="#a8bdac"/>
  <rect x="96" y="100" width="123" height="27" rx="4" fill="#faf4e4"/>
  <text x="157" y="118" text-anchor="middle" fill="#245649" font-size="10" font-weight="600" letter-spacing=".8">MAIN OFFICE</text>`,
  certificates: `<g transform="rotate(-9 153 82)">
    <rect x="63" y="36" width="189" height="100" rx="4" fill="#ccbba0"/>
    <rect x="60" y="30" width="189" height="100" rx="4" fill="#fff9eb"/>
    <rect x="68" y="38" width="173" height="84" rx="2" fill="none" stroke="#a78858"/>
    <path d="M75 46h15m-15 0v11m159-11h-15m15 0v11M75 114h15m-15 0v-11m159 11h-15m15 0v-11" stroke="#a78858" fill="none"/>
    <text x="155" y="66" text-anchor="middle" fill="#214d41" font-size="12" font-family="Georgia,serif" letter-spacing="1.2">CERTIFICATE</text>
    <path d="M108 82h93m-78 9h63m-48 9h34" stroke="#80988a" stroke-width="1.4"/>
    <circle cx="210" cy="98" r="10" fill="#e4c46f"/><path d="m204 105-3 13 8-4 5 4 2-13" fill="#bc8b44"/>
  </g>`,
  stationery: `<g transform="rotate(-12 121 77)">
    <rect x="69" y="24" width="109" height="115" rx="4" fill="#b1c5cd"/>
    <rect x="65" y="19" width="109" height="115" rx="4" fill="#fdfaf0"/>
    <rect x="77" y="32" width="15" height="15" rx="3" fill="#235649"/>
    <path d="M84.5 35v9m-4.5-4.5h9m14-4h52m-52 8h34M77 62h80m-80 9h66m-66 8h76" stroke="#4f7c72" stroke-width="1.3" stroke-linecap="round"/>
    <path d="M78 117h68" stroke="#a0b7ac" stroke-width="1.4"/>
  </g>
  <g transform="rotate(12 205 103)">
    <rect x="146" y="78" width="123" height="61" rx="4" fill="#a8bbc6"/>
    <rect x="143" y="74" width="123" height="61" rx="4" fill="#d9e7d6"/>
    <path d="m145 76 59 35 60-35" fill="none" stroke="#769b87" stroke-width="1.4"/>
    <circle cx="204" cy="108" r="10" fill="#235649"/>
    <path d="M199 108h10m-5-5v10" stroke="#d4ef70"/>
  </g>`,
  posters: `<g transform="rotate(-12 124 78)">
    <rect x="73" y="23" width="103" height="120" rx="4" fill="#c5a9a0"/>
    <rect x="69" y="18" width="103" height="120" rx="4" fill="#a7564e"/>
    <circle cx="120" cy="69" r="27" fill="#f1b78b"/>
    <path d="M86 111h68m-50 9h33" stroke="#ffe4cb" stroke-width="2.3" stroke-linecap="round"/>
    <path d="m105 72 11 12 21-28" fill="none" stroke="#87483f" stroke-width="2"/>
  </g>
  <g transform="rotate(10 208 83)">
    <rect x="167" y="34" width="91" height="108" rx="4" fill="#c7b1a7"/>
    <rect x="163" y="29" width="91" height="108" rx="4" fill="#235649"/>
    <path d="M177 43h63v59h-63z" fill="#d4ef70"/>
    <circle cx="221" cy="61" r="9" fill="#f5f4dd"/>
    <path d="m177 99 21-33 15 23 11-14 16 24" fill="#62946f"/>
    <path d="M178 115h48m-48 9h32" stroke="#f3f0dd" stroke-width="1.6"/>
  </g>`,
  danglers: `<path d="M103 17v32m109-32v27" stroke="#547967" stroke-width="2.5"/>
  <g transform="rotate(-9 103 85)">
    <path d="M69 53h69v61l-34 24-35-24z" fill="#b4c8a2"/>
    <path d="M66 48h69v61l-34 24-35-24z" fill="#285b4d"/>
    <circle cx="101" cy="55" r="3" fill="#e6ead7"/>
    <path d="M101 66v27M87 80h28M91 70l20 20m-20 0 20-20" stroke="#d4ef70" stroke-width="2"/>
    <path d="M86 103h30m-22 8h14" stroke="#f9f6e8" stroke-width="1.6"/>
  </g>
  <g transform="rotate(11 211 83)">
    <circle cx="213" cy="87" r="48" fill="#b9c6a4"/>
    <circle cx="210" cy="82" r="48" fill="#d4ef70"/>
    <circle cx="210" cy="82" r="40" fill="none" stroke="#61865d"/>
    <circle cx="210" cy="41" r="3" fill="#e6ead7"/>
    <text x="210" y="86" text-anchor="middle" fill="#204e43" font-size="15" font-weight="700" letter-spacing="1">OFFER</text>
    <path d="M192 98h36m-27 8h18" stroke="#3a6d54" stroke-width="1.5"/>
  </g>`,
  wrappers: `<g transform="rotate(-11 125 81)">
    <path d="m51 59 8-5 5 5h126l5-5 8 5v48l-8 5-5-5H64l-5 5-8-5z" fill="#bdabcc"/>
    <path d="m48 54 8-5 5 5h126l5-5 8 5v48l-8 5-5-5H61l-5 5-8-5z" fill="#705086"/>
    <path d="M61 55v46m126-46v46" stroke="#b098c1" stroke-width="1.3"/>
    <rect x="72" y="61" width="104" height="33" rx="5" fill="#fbebd5"/>
    <text x="124" y="81" text-anchor="middle" fill="#644a72" font-size="10" font-weight="700" letter-spacing=".9">SWEET MOMENTS</text>
  </g>
  <g transform="rotate(11 207 101)">
    <path d="m147 83 7-4 5 4h99l5-4 7 4v39l-7 4-5-4h-99l-5 4-7-4z" fill="#beafce"/>
    <path d="m145 78 7-4 5 4h99l5-4 7 4v39l-7 4-5-4h-99l-5 4-7-4z" fill="#225649"/>
    <path d="M158 80v35m97-35v35" stroke="#7da394" stroke-width="1.2"/>
    <circle cx="206" cy="98" r="15" fill="#d4ef70"/>
    <path d="M206 90v16m-8-8h16m-13-5 10 10m-10 0 10-10" stroke="#245649" stroke-width="1.5"/>
  </g>`,
};

export function serviceArt(id) {
  const [base, lines] = palettes[id];
  return `<svg viewBox="0 0 320 160" aria-hidden="true" xmlns="http://www.w3.org/2000/svg">
    <path d="M0 0h320v160H0z" fill="${base}"/>
    <path d="M0 40h320M0 80h320M0 120h320M40 0v160M80 0v160M120 0v160M160 0v160M200 0v160M240 0v160M280 0v160" stroke="${lines}" stroke-opacity=".5"/>
    <path d="M14 26V14h12m268 0h12v12M14 134v12h12m280-12v12h-12" fill="none" stroke="#597b6c" stroke-opacity=".68"/>
    <g font-family="system-ui,sans-serif">${artwork[id]}</g>
  </svg>`;
}

export const categories = {
  business: 'Business',
  display: 'Display',
  events: 'Events',
  design: 'Design',
};
export const services = [
  { id: 'cards', category: 'business', title: 'Visiting cards & stationery', short: 'Cards, letterheads and envelopes.', description: 'Print the everyday essentials for your business. Share your finished size and quantity, and tell us if you already have artwork.', options: ['Single- or double-sided visiting cards', 'Matte or gloss lamination for visiting cards', 'Letterheads and envelopes'], aliases: 'business cards stationery offset print விசிட்டிங் கார்டு' },
  { id: 'flex', category: 'display', title: 'Flex banners & signs', short: 'Flex, posters, sign boards and large displays.', description: 'Make your message visible at a shop, event or venue. Measure the available space and tell us where the print will be used.', options: ['Normal, Star or UV flex', 'Wall posters and promotional displays', 'Sign boards and shop boards'], aliases: 'banner banners board boards hoarding signage wall large format பேனர் பிளக்ஸ்' },
  { id: 'stickers', category: 'business', title: 'Stickers & labels', short: 'Vinyl stickers, product labels and branding.', description: 'Label products, personalise packaging or add your branding to a surface. Share the size, quantity and where the sticker will go.', options: ['Vinyl stickers', 'Product and packaging labels', 'Gloss lamination for stickers'], aliases: 'sticker stickers labels label vinyl packaging school labels ஸ்டிக்கர் லேபிள்' },
  { id: 'invites', category: 'events', title: 'Invitations & event print', short: 'Invitations and certificates for special events.', description: 'Bring together the printed pieces for a celebration, school function or community event. Share your event date and wording when you have them.', options: ['Invitation cards', 'Certificates for schools and events'], aliases: 'invitation invitations wedding birthday church card certificate அழைப்பிதழ் திருமணம் சான்றிதழ்' },
  { id: 'awards', category: 'events', title: 'Medals & mementos', short: 'Medals, trophies and plaques.', description: 'Create a keepsake for a school event, sports meet or special occasion. Include the names, event title and quantity for a quote.', options: ['Custom medals and trophies', 'Mementos and plaques'], aliases: 'trophy trophies award awards momentos medal medals plaque sports பதக்கம் நினைவுப்பரிசு' },
  { id: 'design', category: 'design', title: 'Logo & graphic design', short: 'Logos, brand artwork and custom layouts.', description: 'Start with an idea, reference or existing artwork. Tell us where the design will be used so we can discuss the right layout and format.', options: ['Logo and visual identity design', 'Artwork for print and promotions', 'Custom design layouts'], aliases: 'logo logos graphic design branding artwork creative layout லோகோ வடிவமைப்பு' },
  {
    id: 'brochures', category: 'business', title: 'Brochures & flyers',
    short: 'Folded brochures, handbills and promotional flyers.',
    description: 'Share your business details, event programme or promotion in print. Tell us the finished size, quantity and whether you need help laying out the artwork.',
    options: ['Single-sheet flyers and handbills', 'Folded brochures', 'Business or event artwork layout'],
    aliases: 'brochure brochures leaflet leaflets flyer flyers pamphlet pamphlets handbill handbills துண்டுப் பிரசுரம் பிரசுரம்',
  },
  {
    id: 'ids', category: 'business', title: 'ID cards & school badges',
    short: 'Student IDs, staff cards and school badges.',
    description: 'Prepare identification for your school, business or team. Tell us how many cards you need and which details, photos or logos should appear.',
    options: ['Student and staff ID cards', 'School badges', 'Layouts with names, photos and logos'],
    aliases: 'identity card identification idcard school badge staff employee student name tag அடையாள அட்டை பள்ளி பேட்ஜ்',
  },
  {
    id: 'bills', category: 'business', title: 'Bill books',
    short: 'Custom bill books with your shop details.',
    description: 'Set up a printed bill book for everyday sales. Share the shop details and fields you want on each bill, along with the finished size and number of books.',
    options: ['Shop name and logo', 'Custom billing fields', 'Layout based on your current bill'],
    aliases: 'billbook billing invoice invoice pad receipt receipt book cash memo பில் புத்தகம் ரசீது',
  },
  {
    id: 'frames', category: 'events', title: 'Photo frames',
    short: 'Framed photos for gifts, events and keepsakes.',
    description: 'Share the photo, the size you have in mind and any names or dates you want on the design. We can discuss the frame and layout when preparing your quote.',
    options: ['Photo prints with frames', 'Family and event photo layouts', 'Custom sizes by request'],
    aliases: 'photo frame frames framing picture frame portrait framed photograph போட்டோ ஃப்ரேம் புகைப்பட சட்டம்',
    gallery: 'jak-photo-frames-gallery.webp',
  },
  {
    id: 'bags', category: 'events', title: 'Printed bags',
    short: 'Wedding bags and branded bags for your business.',
    description: 'Add your names, event date or shop branding to a printed bag. Tell us the quantity, bag size and the material you prefer so we can discuss available options.',
    options: ['Wedding and gift bags', 'Shop and promotional bags', 'Print with names, artwork or your logo'],
    aliases: 'bag bags carry bag wedding bag return gift packaging branded tote பை பைகள் திருமண பை',
    gallery: 'jak-printed-bags-gallery.webp',
  },
  {
    id: 'calendars', category: 'business', title: 'Calendars & booklets',
    short: 'Custom calendars, programmes and small books.',
    description: 'Print a calendar for your business or a booklet for an event. Share the year or page count, finished size, quantity and any photos or artwork.',
    options: ['Custom calendars', 'Event programmes and booklets', 'Small books and printed covers'],
    aliases: 'calendar calendars planner booklet booklets books programme program diary காலண்டர் நாள்காட்டி புத்தகம்',
  },
  {
    id: 'signboards', category: 'display', title: 'Name boards & signboards',
    short: 'Shop boards, office nameplates and direction signs.',
    description: 'Share the exact wording, logo, board dimensions and where the sign will go. We can help arrange the design so the text is easy to read.',
    options: ['Shop name boards', 'Office and room nameplates', 'Direction signs and arrow layouts'],
    aliases: 'signboard nameboard signage name board shop board office board name plate direction board பெயர்ப்பலகை கடை பலகை',
    gallery: 'jak-name-boards-gallery.webp',
  },
  {
    id: 'certificates', category: 'events', title: 'Certificates',
    short: 'Certificates for schools, events and awards.',
    description: 'Send the certificate wording, logo, names and signature requirements. Include the finished size and tell us whether each certificate needs a different name.',
    options: ['Participation certificates', 'Achievement and appreciation certificates', 'Custom school and event layouts'],
    aliases: 'certificate certificates award certificate participation achievement appreciation சான்றிதழ் பாராட்டு',
  },
  {
    id: 'stationery', category: 'business', title: 'Letterheads & envelopes',
    short: 'Coordinated stationery with your name and logo.',
    description: 'Share your logo, business address, contact details and the quantities you need. Tell us your preferred letterhead and envelope sizes.',
    options: ['Printed letterheads and letter pads', 'Office envelopes', 'Matching stationery design'],
    aliases: 'letterhead letter head letter pad letterpad envelope envelopes business stationery லெட்டர்ஹெட் கவர்',
  },
  {
    id: 'posters', category: 'display', title: 'Wall posters',
    short: 'Posters for walls, offers, events and announcements.',
    description: 'Tell us where you plan to display the poster and how much space is available. Share the headline, photos or artwork and the number of copies you need.',
    options: ['Shop offer posters', 'Event and announcement posters', 'Custom layouts for wall displays'],
    aliases: 'poster posters wall poster retail offer promotional announcement போஸ்டர் சுவரொட்டி',
  },
  {
    id: 'danglers', category: 'display', title: 'Promotional danglers',
    short: 'Hanging signs for shop offers and festive promotions.',
    description: 'Share the offer text, preferred shape, finished size and quantity. Let us know whether the artwork needs to be readable from both directions.',
    options: ['Retail offer danglers', 'Festival and event danglers', 'Custom shapes and layouts'],
    aliases: 'dangler danglers hanging sign hanging display ceiling offer festive diwali டேங்லர் தொங்கும் விளம்பரம்',
  },
  {
    id: 'wrappers', category: 'events', title: 'Chocolate wrappers',
    short: 'Personalised wrappers for birthdays and return gifts.',
    description: 'Share the chocolate size, the name or message to print and any photo you would like to use. Tell us how many wrappers you need so we can quote for the right layout.',
    options: ['Birthday and return-gift wrappers', 'Name, photo and message layouts', 'Custom sizes based on your chocolate'],
    aliases: 'chocolate chocolates wrapper wrappers birthday party return gift sweet packaging சாக்லேட் ரேப்பர்',
  },
];
