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
      <g class="gu-flag"><line x1="62" y1="150" x2="62" y2="86" class="an-pole"/><path d="M62 88 L98 92 L96 110 L62 108 Z" class="an-white gu-cloth"/></g>`
  };
  const svg = (key, label) => S[key] ? `<svg class="an an-${key}" viewBox="0 0 320 180" role="img" aria-label="${label || key.replace("-", " ")}">${S[key]}</svg>` : "";
  window.LINGUA_ANIM = { svg, keys: Object.keys(S) };
})();
