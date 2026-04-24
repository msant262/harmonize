/* global React */
// ============================================================
// Harmonize — Shared data + utils for landing page
// ============================================================

window.HARM_WHATSAPP = '5573999999999'; // placeholder — trocar pelo real

window.HARM_PRODUCTS = [
  {
    id: 'pimenta-abacaxi',
    cat: 'Geleia',
    name: 'Pimenta com abacaxi',
    desc: 'Doçura tropical equilibrada por um ardor discreto.',
    story: 'Abacaxi maduro cozido lentamente com pimenta dedo-de-moça em pequenos pedaços. Perfeita com queijos curados.',
    size: '240g',
    price: 'R$ 32',
    priceNum: 32,
    c1: '#E88B36',
    c2: '#C94F14',
    tag: 'Mais vendida',
  },
  {
    id: 'morango-manjericao',
    cat: 'Geleia',
    name: 'Morango com manjericão',
    desc: 'Fruta madura, toque herbal, textura rústica.',
    story: 'Morangos inteiros macerados e reduzidos com folhas frescas de manjericão. Ideal em pães rústicos.',
    size: '240g',
    price: 'R$ 34',
    priceNum: 34,
    c1: '#8C2B3A',
    c2: '#6A1E2B',
    tag: 'Novidade',
  },
  {
    id: 'figo-calda',
    cat: 'Compota',
    name: 'Figo em calda',
    desc: 'Figos inteiros em calda rala, aromatizada com cravo.',
    story: 'Figos roxos colhidos no ponto, cozidos em calda com cravo-da-índia e canela em pau.',
    size: '320g',
    price: 'R$ 38',
    priceNum: 38,
    c1: '#5C3D25',
    c2: '#2E1E12',
  },
  {
    id: 'goiaba-rustica',
    cat: 'Geleia',
    name: 'Goiaba rústica',
    desc: 'Goiaba vermelha com pedaços — como a da avó.',
    story: 'Goiabas maduras da região, com pedaços preservados. Sem corante, sem conservante.',
    size: '240g',
    price: 'R$ 30',
    priceNum: 30,
    c1: '#C96B1F',
    c2: '#8C2B3A',
  },
  {
    id: 'cebola-roxa',
    cat: 'Condimento',
    name: 'Geleia de cebola roxa',
    desc: 'Cebolas caramelizadas lentamente com vinho tinto.',
    story: 'Três horas de cozimento lento. Vinho tinto seco, açúcar mascavo e alecrim fresco.',
    size: '180g',
    price: 'R$ 36',
    priceNum: 36,
    c1: '#7A5838',
    c2: '#5C3D25',
  },
  {
    id: 'maracuja-pimenta-rosa',
    cat: 'Geleia',
    name: 'Maracujá com pimenta rosa',
    desc: 'Perfume tropical com pontadas aromáticas.',
    story: 'Polpa de maracujá amarelo com pimenta rosa levemente macerada. Finaliza queijos de cabra.',
    size: '240g',
    price: 'R$ 34',
    priceNum: 34,
    c1: '#1E9E5A',
    c2: '#E88B36',
  },
];

window.harmWhatsappLink = function (productName) {
  const base = `https://wa.me/${window.HARM_WHATSAPP}`;
  const msg = productName
    ? `Olá! Tenho interesse em "${productName}". Pode me passar mais informações?`
    : 'Olá! Gostaria de saber mais sobre os produtos Harmonize.';
  return `${base}?text=${encodeURIComponent(msg)}`;
};

// ============================================================
// Stylized SVG jar — reusable
// ============================================================
window.HarmJar = function HarmJar({ c1, c2, label, script, size = 180, style = {} }) {
  return (
    <svg viewBox="0 0 160 200" width={size} height={size * 200 / 160} style={{ display: 'block', ...style }}>
      <defs>
        <radialGradient id={`sheen-${c1.replace('#', '')}`} cx="35%" cy="25%" r="60%">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.45"/>
          <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0"/>
        </radialGradient>
      </defs>
      {/* shadow */}
      <ellipse cx="80" cy="192" rx="50" ry="4" fill="#2E1E12" opacity="0.18"/>
      {/* lid */}
      <rect x="32" y="14" width="96" height="22" rx="3" fill="#2A1F14"/>
      <rect x="30" y="10" width="100" height="8" rx="2" fill="#3F2A1A"/>
      {/* glass */}
      <rect x="24" y="34" width="112" height="154" rx="10" fill="#FBF8F2" opacity="0.96"/>
      {/* jam */}
      <rect x="30" y="62" width="100" height="122" rx="6" fill={c2}/>
      <rect x="30" y="62" width="100" height="52" fill={c1}/>
      {/* sheen */}
      <rect x="30" y="62" width="100" height="122" rx="6" fill={`url(#sheen-${c1.replace('#', '')})`}/>
      {/* label band */}
      <rect x="30" y="104" width="100" height="60" fill="#FBF8F2" opacity="0.08"/>
      {/* text */}
      <text x="80" y="120" textAnchor="middle" fontFamily="'Jost','Sora',sans-serif" fontWeight="300" letterSpacing="2" fontSize="8" fill="#FBF8F2">HARMONIZE</text>
      {script && <text x="80" y="142" textAnchor="middle" fontFamily="'Allura','Great Vibes',cursive" fontSize="20" fill="#FBF8F2">{script}</text>}
      <text x="80" y="160" textAnchor="middle" fontFamily="'Cormorant Garamond',serif" fontStyle="italic" fontSize="10" fill="#FBF8F2" opacity="0.92">{label}</text>
    </svg>
  );
};

// ============================================================
// Ornament — curva fina Harmonize (assinatura visual)
// ============================================================
window.HarmOrnament = function HarmOrnament({ color = 'var(--harm-orange)', width = 120, stroke = 1.5 }) {
  return (
    <svg viewBox="0 0 120 14" width={width} height={14} style={{ display: 'block' }}>
      <path d="M2 11 Q 30 -2 60 7 T 118 3" fill="none" stroke={color} strokeWidth={stroke} strokeLinecap="round"/>
    </svg>
  );
};

window.HarmCurvesMark = function HarmCurvesMark({ size = 44, color1 = 'var(--harm-green)', color2 = 'var(--harm-orange)' }) {
  return (
    <svg viewBox="0 0 60 60" width={size} height={size}>
      <path d="M6 22 Q 30 -4 54 22" fill="none" stroke={color1} strokeWidth="3.5" strokeLinecap="round"/>
      <path d="M6 38 Q 30 64 54 38" fill="none" stroke={color2} strokeWidth="3.5" strokeLinecap="round"/>
    </svg>
  );
};

window.HarmLeaf = function HarmLeaf({ color = 'var(--harm-green)', size = 18, rotate = 0 }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} style={{ transform: `rotate(${rotate}deg)` }}>
      <path d="M 2 12 Q 8 2 22 4 Q 20 18 10 22 Q 4 18 2 12 Z" fill={color}/>
      <path d="M 3 13 Q 11 10 21 5" stroke="rgba(255,255,255,0.35)" strokeWidth="0.6" fill="none"/>
    </svg>
  );
};

window.WhatsAppIcon = function WhatsAppIcon({ size = 18, color = 'currentColor' }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill={color} style={{ display: 'block' }}>
      <path d="M20.52 3.48A11.86 11.86 0 0 0 12 0C5.37 0 .02 5.37.02 12c0 2.12.56 4.17 1.62 5.99L0 24l6.19-1.62A11.93 11.93 0 0 0 12 24c6.63 0 11.98-5.37 11.98-12 0-3.2-1.25-6.2-3.46-8.52zM12 21.8c-1.82 0-3.6-.49-5.15-1.41l-.37-.22-3.67.96.98-3.58-.24-.37A9.84 9.84 0 0 1 2.2 12C2.2 6.58 6.58 2.2 12 2.2c2.61 0 5.06 1.02 6.9 2.86A9.7 9.7 0 0 1 21.8 12c0 5.42-4.38 9.8-9.8 9.8zm5.45-7.35c-.3-.15-1.78-.88-2.06-.98-.28-.1-.48-.15-.68.15-.2.3-.78.98-.95 1.18-.17.2-.35.22-.65.08s-1.26-.47-2.4-1.48a9 9 0 0 1-1.66-2.07c-.17-.3-.02-.46.13-.61.14-.14.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.68-1.63-.93-2.23-.24-.58-.49-.5-.68-.51h-.58c-.2 0-.52.07-.8.37-.27.3-1.04 1.02-1.04 2.5s1.07 2.9 1.22 3.1c.15.2 2.1 3.2 5.08 4.48.71.3 1.27.49 1.7.63.72.23 1.37.2 1.88.12.57-.08 1.78-.73 2.03-1.43.25-.7.25-1.3.17-1.43-.07-.12-.27-.2-.57-.35z"/>
    </svg>
  );
};

// Export names explicitly for clarity
Object.assign(window, {
  HARM_PRODUCTS: window.HARM_PRODUCTS,
  HARM_WHATSAPP: window.HARM_WHATSAPP,
  harmWhatsappLink: window.harmWhatsappLink,
  HarmJar: window.HarmJar,
  HarmOrnament: window.HarmOrnament,
  HarmCurvesMark: window.HarmCurvesMark,
  HarmLeaf: window.HarmLeaf,
  WhatsAppIcon: window.WhatsAppIcon,
});
