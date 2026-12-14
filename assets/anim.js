// Little animated scenes that show what a phrasal verb means (racing theme).
// LINGUA_ANIM.svg(key) returns an <svg> that plays once; re-insert it to replay.
(function () {
  const CAR = `<g class="an-carb">
      <rect x="2" y="102" width="13" height="18" rx="2" class="an-dk"/>
      <path d="M10 133 L14 118 L46 112 L58 101 L82 101 L92 112 L120 118 L135 127 L135 133 Z" class="an-red"/>
      <rect x="118" y="127" width="22" height="6" rx="2" class="an-dk"/>
      <circle cx="36" cy="136" r="14" class="an-tyre"/><circle cx="36" cy="136" r="5" class="an-hub"/>
      <circle cx="108" cy="136" r="14" class="an-tyre"/><circle cx="108" cy="136" r="5" class="an-hub"/></g>`;
  const HELMET = `<g class="an-helm"><circle cx="0" cy="83" r="13" class="an-hel"/><rect x="-2" y="78" width="13" height="7" rx="3" class="an-visor"/></g>`;
  const BODY = `<line x1="-5" y1="150" x2="-4" y2="125" class="an-leg"/><line x1="5" y1="150" x2="4" y2="125" class="an-leg"/>
      <rect x="-11" y="96" width="22" height="32" rx="8" class="an-suit"/>`;
  const HEAD = `<circle cx="0" cy="84" r="11" class="an-skin"/><circle cx="4" cy="82" r="1.6" class="an-eye"/>`;
  const GROUND = `<line x1="0" y1="150.5" x2="320" y2="150.5" class="an-gr"/>`;
  const GAUGE = (cls) => `<g transform="translate(272 46)"><path d="M-26 8 A26 26 0 1 1 26 8" class="an-arc"/><g class="an-needle ${cls}"><line x1="0" y1="0" x2="0" y2="-21" class="an-ndl"/></g><circle r="3.5" class="an-dk"/><text y="22" text-anchor="middle" class="an-km">km/h</text></g>`;
  const TROPHY = `<path d="M-12 -34 H12 V-24 A12 12 0 0 1 -12 -24 Z" class="an-gold"/><rect x="-2.5" y="-14" width="5" height="8" class="an-gold"/><rect x="-9" y="-6" width="18" height="6" rx="1.5" class="an-gold"/>
      <path d="M-12 -31 H-17 A5 5 0 0 0 -12 -22 M12 -31 H17 A5 5 0 0 1 12 -22" class="an-handle"/>`;
  const FUEL = (cls) => `<g transform="translate(272 46)"><path d="M-26 8 A26 26 0 1 1 26 8" class="an-arc"/><text x="-27" y="22" class="an-ef">E</text><text x="21" y="22" class="an-ef">F</text><g class="${cls}"><line x1="0" y1="0" x2="0" y2="-21" class="an-ndl"/></g><circle r="3.5" class="an-dk"/></g>`;
  const LEFT = (inner) => `<g transform="scale(-1 1)">${inner}</g>`;
  const SIT = `<line x1="2" y1="118" x2="-20" y2="118" class="an-leg"/><line x1="-20" y1="118" x2="-20" y2="150" class="an-leg"/><rect x="-5" y="86" width="22" height="34" rx="8" class="an-suit"/><circle cx="6" cy="74" r="11" class="an-skin"/><circle cx="2" cy="72" r="1.6" class="an-eye"/>`;
  const CHAIR = `<rect x="-14" y="120" width="40" height="6" rx="2" class="an-wood"/><rect x="20" y="84" width="6" height="42" rx="2" class="an-wood"/><line x1="-10" y1="126" x2="-10" y2="150" class="an-chl"/><line x1="22" y1="126" x2="22" y2="150" class="an-chl"/>`;
  const BUS = `<rect x="0" y="78" width="170" height="60" rx="10" class="an-bus"/>${[12, 44, 76, 108].map(x => `<rect x="${x}" y="88" width="26" height="22" rx="3" class="an-win"/>`).join("")}
      <rect x="140" y="88" width="22" height="46" rx="2" class="an-door2"/><rect x="164" y="118" width="6" height="8" rx="1" class="an-gold"/>
      <circle cx="36" cy="140" r="12" class="an-tyre"/><circle cx="36" cy="140" r="4" class="an-hub"/><circle cx="128" cy="140" r="12" class="an-tyre"/><circle cx="128" cy="140" r="4" class="an-hub"/>`;
  const HOUSE = `<rect x="16" y="88" width="76" height="62" class="an-wall"/><path d="M8 91 L54 56 L100 91 Z" class="an-roof"/><rect x="58" y="112" width="20" height="38" class="an-door"/><rect x="26" y="100" width="20" height="16" class="an-win"/>`;
  const SPEAKER = `<rect x="40" y="52" width="64" height="98" rx="8" class="an-dk"/><circle cx="72" cy="80" r="13" class="an-cone"/><circle cx="72" cy="80" r="5" class="an-dk"/><circle cx="72" cy="120" r="20" class="an-cone"/><circle cx="72" cy="120" r="8" class="an-dk"/>`;
  const WAVES = (p) => [["M116 106 Q126 120 116 134", 1], ["M130 96 Q146 120 130 144", 2], ["M144 86 Q166 120 144 154", 3]].map(([d, i]) => `<path d="${d}" class="an-wave ${p}w${i}"/>`).join("");
  const METER = (p) => [0, 1, 2, 3, 4, 5].map(i => { const h = 14 + 11 * i, x = 196 + 17 * i; return `<rect x="${x}" y="${140 - h}" width="12" height="${h}" rx="2" class="an-bardim"/><rect x="${x}" y="${140 - h}" width="12" height="${h}" rx="2" class="${i > 3 ? "an-red" : "an-bar"} ${p}b${i + 1}"/>`; }).join("") + `<text x="238" y="158" text-anchor="middle" class="an-km">VOLUME</text>`;
  const S = {
    "wake-up": `<rect width="320" height="180" class="an-room"/>
      <g class="wu-win"><rect x="196" y="22" width="74" height="54" rx="3" class="an-sky"/><circle cx="233" cy="60" r="13" class="an-sun wu-sun"/><rect x="196" y="22" width="74" height="54" rx="3" class="an-frame"/></g>
      <rect x="54" y="96" width="10" height="54" rx="2" class="an-wood"/><rect x="60" y="122" width="190" height="20" rx="4" class="an-bed"/><rect x="244" y="118" width="8" height="32" rx="2" class="an-wood"/>
      <ellipse cx="90" cy="118" rx="22" ry="7" class="an-pillow"/>
      <rect x="84" y="112" width="20" height="16" rx="6" class="an-suit wu-torso"/>
      <g class="wu-head"><circle cx="92" cy="106" r="12" class="an-skin"/><path d="M90 105 h5" class="an-eyel wu-shut"/><circle cx="94" cy="104" r="1.7" class="an-eye wu-open"/></g>
      <rect x="100" y="112" width="140" height="16" rx="6" class="an-red"/>
      <g class="wu-z"><text x="114" y="92" class="an-z">Z</text><text x="128" y="78" class="an-z s">z</text><text x="140" y="66" class="an-z s">z</text></g>
      <rect x="270" y="132" width="34" height="18" rx="2" class="an-wood"/>
      <g class="wu-clock"><circle cx="287" cy="117" r="12" class="an-clock"/><path d="M287 117 V110 M287 117 H292" class="an-hands"/><circle cx="278" cy="105" r="4" class="an-dk"/><circle cx="296" cy="105" r="4" class="an-dk"/></g>
      <rect width="320" height="180" class="an-dark wu-dark"/>`,
    "put-on": `${GROUND}<g transform="translate(160 0)">${BODY}${HEAD}<g class="po-helm">${HELMET}</g></g><path d="M160 26 V44 M154 38 L160 44 L166 38" class="an-arrow po-arr"/>`,
    "take-off": `${GROUND}<g transform="translate(160 0)">${BODY}${HEAD}<g class="to-helm">${HELMET}</g></g><path d="M160 44 V26 M154 32 L160 26 L166 32" class="an-arrow to-arr"/>`,
    "get-in": `${GROUND}<g class="gi-drv"><g transform="translate(0 0)">${BODY}${HEAD}${HELMET}</g></g>
      <g transform="translate(160 0)"><g class="gi-seat"><g transform="translate(68 13)">${HELMET}</g></g>${CAR}</g>`,
    "get-out": `${GROUND}<g class="go-drv"><g transform="translate(0 0)">${BODY}${HEAD}${HELMET}</g></g>
      <g transform="translate(160 0)"><g class="go-seat"><g transform="translate(68 13)">${HELMET}</g></g>${CAR}</g>`,
    "turn-on": `<rect width="320" height="180" class="an-room"/><polygon points="194,40 226,40 290,150 130,150" class="an-beam tn-beam"/>${GROUND}<g transform="translate(150 0)">${CAR}</g>
      <line x1="210" y1="0" x2="210" y2="28" class="an-cord"/><path d="M192 40 L228 40 L218 28 L202 28 Z" class="an-dk"/><circle cx="210" cy="43" r="6" class="an-bulb tn-bulb"/>
      <rect x="52" y="70" width="22" height="34" rx="4" class="an-plate"/><rect x="58" y="76" width="10" height="22" rx="3" class="an-slot"/><rect x="58" y="88" width="10" height="10" rx="2" class="an-knob tn-knob"/>
      <rect width="320" height="180" class="an-dark tn-dark"/>`,
    "turn-off": `<rect width="320" height="180" class="an-room"/><polygon points="194,40 226,40 290,150 130,150" class="an-beam tf-beam"/>${GROUND}<g transform="translate(150 0)">${CAR}</g>
      <line x1="210" y1="0" x2="210" y2="28" class="an-cord"/><path d="M192 40 L228 40 L218 28 L202 28 Z" class="an-dk"/><circle cx="210" cy="43" r="6" class="an-bulb tf-bulb"/>
      <rect x="52" y="70" width="22" height="34" rx="4" class="an-plate"/><rect x="58" y="76" width="10" height="22" rx="3" class="an-slot"/><rect x="58" y="76" width="10" height="10" rx="2" class="an-knob tf-knob"/>
      <rect width="320" height="180" class="an-dark tf-dark"/>`,
    "speed-up": `${GROUND}<line x1="0" y1="165" x2="320" y2="165" class="an-lane su-lane"/>${GAUGE("su-n")}
      <g class="su-car"><g class="su-lines"><line x1="-40" y1="112" x2="-6" y2="112" class="an-sp"/><line x1="-56" y1="124" x2="-6" y2="124" class="an-sp"/><line x1="-34" y1="136" x2="-8" y2="136" class="an-sp"/></g>${CAR}</g>`,
    "slow-down": `${GROUND}<line x1="0" y1="165" x2="320" y2="165" class="an-lane sd-lane"/>${GAUGE("sd-n")}
      <g class="sd-car"><g class="sd-lines"><line x1="-40" y1="112" x2="-6" y2="112" class="an-sp"/><line x1="-56" y1="124" x2="-6" y2="124" class="an-sp"/><line x1="-34" y1="136" x2="-8" y2="136" class="an-sp"/></g>${CAR}</g>`,
    "break-down": `${GROUND}<g class="bd-car"><g class="bd-shake">${CAR}</g></g>
      <g class="bd-smoke"><circle cx="168" cy="98" r="9" class="an-smoke s1"/><circle cx="178" cy="92" r="11" class="an-smoke s2"/><circle cx="160" cy="88" r="10" class="an-smoke s3"/></g>
      <g class="bd-warn"><path d="M262 148 L280 116 L298 148 Z" class="an-warn"/><path d="M280 128 V138 M280 142 V143" class="an-warnx"/></g>`,
    "pick-up": `${GROUND}<g transform="translate(140 0)">${BODY}${HEAD}<g transform="translate(9 102)"><g class="pu-arm"><line x1="0" y1="0" x2="0" y2="26" class="an-armln"/></g></g></g>
      <g class="pu-tro">${TROPHY}</g><g class="pu-conf"><rect x="150" y="36" width="5" height="5" class="an-red"/><rect x="190" y="30" width="5" height="5" class="an-gold"/><rect x="212" y="48" width="5" height="5" class="an-red"/><rect x="132" y="52" width="5" height="5" class="an-gold"/></g>`,
    "give-up": `${GROUND}<g transform="translate(150 6)"><g class="gu-stuck">${CAR}</g></g><path d="M150 150 Q190 140 230 150 Q270 140 300 150 Z" class="an-gravel"/>
      <g class="gu-drv"><g transform="translate(126 0)"><g class="gu-lean">${BODY}${HEAD}${HELMET}</g></g></g>
      <g class="gu-flag"><line x1="62" y1="150" x2="62" y2="86" class="an-pole"/><path d="M62 88 L98 92 L96 110 L62 108 Z" class="an-white gu-cloth"/></g>`,
    "look-for": `<rect width="320" height="180" class="an-room"/>${GROUND}
      <rect x="26" y="104" width="76" height="22" rx="9" class="an-sofa2"/><rect x="26" y="118" width="76" height="32" rx="6" class="an-sofa"/>
      <rect x="230" y="112" width="66" height="6" rx="2" class="an-wood"/><line x1="238" y1="118" x2="238" y2="150" class="an-chl"/><line x1="288" y1="118" x2="288" y2="150" class="an-chl"/>
      <g transform="translate(160 0)">${BODY}<circle cx="0" cy="84" r="11" class="an-skin"/><g class="lf-eye"><circle cx="0" cy="82" r="1.6" class="an-eye"/></g><g class="lf-q"><text x="0" y="62" text-anchor="middle" class="an-q">?</text></g></g>
      <g class="lf-mag"><circle cx="0" cy="0" r="11" class="an-mag"/><line x1="8" y1="8" x2="17" y2="17" class="an-maghd"/></g>`,
    "run-out-of": `${GROUND}<line x1="0" y1="165" x2="320" y2="165" class="an-lane"/>${FUEL("ro-n")}<circle cx="272" cy="78" r="5" class="an-warnl ro-w"/>
      <g class="ro-car">${CAR}<circle cx="-6" cy="126" r="7" class="an-smoke ro-puff"/></g>`,
    "fill-up": `${GROUND}${FUEL("fu-n")}<rect x="34" y="64" width="44" height="86" rx="6" class="an-pump"/><rect x="42" y="74" width="28" height="34" rx="3" class="an-screen"/>
      <rect x="47" y="78" width="18" height="26" rx="1" class="an-lvlbg"/><rect x="47" y="78" width="18" height="26" rx="1" class="an-lvl fu-lvl"/>
      <path d="M78 96 C 112 96, 118 140, 150 118" class="an-hose"/><rect x="146" y="112" width="12" height="7" rx="2" class="an-dk"/><g transform="translate(140 0)">${CAR}</g>`,
    "go-away": `<rect width="320" height="180" class="an-room"/>${GROUND}${HOUSE}<path d="M196 40 H252 M244 32 L252 40 L244 48" class="an-arrow ga-arr"/><g class="ga-drv">${BODY}${HEAD}</g>`,
    "come-back": `<rect width="320" height="180" class="an-room"/>${GROUND}${HOUSE}<path d="M252 40 H196 M204 32 L196 40 L204 48" class="an-arrow cb-arr"/><g class="cb-drv">${LEFT(BODY + HEAD)}</g>`,
    "turn-up": `<rect width="320" height="180" class="an-room"/>${SPEAKER}${WAVES("tu-")}${METER("tu-")}`,
    "turn-down": `<rect width="320" height="180" class="an-room"/>${SPEAKER}${WAVES("td-")}${METER("td-")}`,
    "sit-down": `<rect width="320" height="180" class="an-room"/>${GROUND}<g transform="translate(170 0)">${CHAIR}<g class="sd-si">${SIT}</g></g><g transform="translate(146 0)"><g class="sd-st">${LEFT(BODY + HEAD)}</g></g>
      <path d="M232 60 V90 M225 83 L232 90 L239 83" class="an-arrow sd-arr"/>`,
    "stand-up": `<rect width="320" height="180" class="an-room"/>${GROUND}<g transform="translate(170 0)">${CHAIR}<g class="su2-si">${SIT}</g></g><g transform="translate(146 0)"><g class="su2-st">${LEFT(BODY + HEAD)}</g></g>
      <path d="M232 90 V60 M225 67 L232 60 L239 67" class="an-arrow su2-arr"/>`,
    "get-on": `${GROUND}<g class="gn-bus">${BUS}</g><g class="gn-drv">${BODY}${HEAD}</g>`,
    "get-off": `${GROUND}<g class="gf-bus">${BUS}</g><g class="gf-drv">${LEFT(BODY + HEAD)}</g>`,
    "throw-away": `<rect width="320" height="180" class="an-room"/>${GROUND}<g transform="translate(80 0)">${BODY}${HEAD}<g transform="translate(9 102)"><g class="ta-arm"><line x1="0" y1="0" x2="0" y2="24" class="an-armln"/></g></g></g>
      <path d="M236 112 L276 112 L270 150 L242 150 Z" class="an-bin"/><g class="ta-lid"><rect x="232" y="105" width="48" height="7" rx="2" class="an-dk"/></g>
      <g class="ta-x"><g class="ta-y"><g class="ta-r"><rect x="-3.5" y="-8" width="7" height="16" rx="2" class="an-bottle"/><rect x="-1.5" y="-12" width="3" height="4" class="an-bottle"/></g></g></g>`
  };
  const svg = (key, label) => S[key] ? `<svg class="an an-${key}" viewBox="0 0 320 180" role="img" aria-label="${label || key.replace("-", " ")}">${S[key]}</svg>` : "";
  window.LINGUA_ANIM = { svg, keys: Object.keys(S) };
})();
