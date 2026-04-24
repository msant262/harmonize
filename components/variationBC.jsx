/* global React, HARM_PRODUCTS, HarmJar, HarmCurvesMark, HarmLeaf, WhatsAppIcon, harmWhatsappLink,
         StorySection, ProcessSection, PairingsSection, TestimonialsSection, StockistsSection, FaqSection, ContactCta, SiteFooterShared,
         EditorialHeader, EditorialHero, FeatureStrip, EditorialCatalog */

// ============================================================
// Variação B — Rústico Aconchegante (kraft paper, textura)
// ============================================================
const { useState: useStB, useEffect: useEfB } = React;

function RusticHeader() {
  const links = [['inicio', 'Início'], ['produtos', 'Produtos'], ['historia', 'História'], ['processo', 'Processo'], ['contato', 'Contato']];
  return (
    <header style={{ position: 'sticky', top: 0, zIndex: 50, background: 'var(--harm-brown-100)', borderBottom: '1px solid var(--border)' }}>
      <div style={{ maxWidth: 1280, margin: '0 auto', padding: '14px 40px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 32 }}>
        <img src="assets/logo-harmonize.png" alt="Harmonize" style={{ height: 58 }}/>
        <nav style={{ display: 'flex', gap: 32 }}>
          {links.map(([k, l]) => (
            <a key={k} href={`#${k}`} style={{ fontFamily: 'var(--font-display)', fontSize: 17, fontWeight: 500, color: 'var(--harm-brown-900)', borderBottom: 0 }}>{l}</a>
          ))}
        </nav>
        <a href={harmWhatsappLink()} target="_blank" rel="noreferrer" style={{ display: 'inline-flex', alignItems: 'center', gap: 8, background: 'var(--harm-green)', color: '#fff', fontWeight: 600, fontSize: 13, letterSpacing: '0.04em', padding: '11px 18px', borderRadius: 999, borderBottom: 0 }}>
          <WhatsAppIcon size={16}/> Encomendar
        </a>
      </div>
    </header>
  );
}

// Full-bleed warm hero with headline overlay and side carousel of jars
function RusticHero() {
  const [idx, setIdx] = useStB(0);
  const featured = HARM_PRODUCTS.slice(0, 5);
  useEfB(() => { const t = setInterval(() => setIdx(i => (i + 1) % featured.length), 4800); return () => clearInterval(t); }, [featured.length]);
  return (
    <section id="inicio" style={{ background: 'var(--harm-brown-100)', padding: '40px 40px 80px', position: 'relative', overflow: 'hidden' }}>
      {/* decorative texture */}
      <svg style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', opacity: 0.12, pointerEvents: 'none' }} preserveAspectRatio="none">
        <defs>
          <pattern id="paper" width="180" height="180" patternUnits="userSpaceOnUse">
            <path d="M0,60 Q 45,55 90,60 T 180,60" stroke="#5C3D25" strokeWidth="0.5" fill="none"/>
            <path d="M0,120 Q 45,115 90,122 T 180,118" stroke="#5C3D25" strokeWidth="0.5" fill="none"/>
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#paper)"/>
      </svg>

      <div style={{ maxWidth: 1280, margin: '0 auto', position: 'relative', display: 'grid', gridTemplateColumns: '1.1fr 1fr', gap: 56, alignItems: 'center', paddingTop: 40 }}>
        <div>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: 10, background: 'var(--harm-off-white)', padding: '6px 14px', borderRadius: 999, marginBottom: 28, border: '1px solid var(--border)' }}>
            <span style={{ width: 6, height: 6, borderRadius: 99, background: 'var(--harm-green)' }}/>
            <span style={{ fontSize: 11, fontWeight: 600, letterSpacing: '0.14em', textTransform: 'uppercase', color: 'var(--harm-brown-800)' }}>Novidades da estação disponíveis</span>
          </div>
          <h1 style={{ fontFamily: 'var(--font-display)', fontWeight: 400, fontSize: 96, lineHeight: 0.98, letterSpacing: '-0.025em', color: 'var(--harm-brown-900)', margin: '0 0 16px' }}>
            Feito no fogão,<br/>com o tempo<br/>que a fruta pede.
          </h1>
          <div style={{ fontFamily: 'var(--font-script)', fontSize: 44, color: 'var(--harm-orange-deep)', lineHeight: 1, marginBottom: 32, marginLeft: 8 }}>
            arte em combinar melhores sabores
          </div>
          <p style={{ fontSize: 18, lineHeight: 1.7, color: 'var(--harm-brown-800)', maxWidth: 500, margin: '0 0 36px' }}>
            Geleias, compotas e condimentos nascidos em Jequié, na Bahia. Receitas de família, ingredientes selecionados e zero atalhos — pequenos lotes para levar o prazer do caseiro à sua mesa.
          </p>
          <div style={{ display: 'flex', gap: 14, alignItems: 'center' }}>
            <a href={harmWhatsappLink()} target="_blank" rel="noreferrer" style={{ display: 'inline-flex', alignItems: 'center', gap: 10, background: 'var(--harm-green)', color: '#fff', fontFamily: 'var(--font-body)', fontWeight: 600, fontSize: 15, letterSpacing: '0.03em', padding: '16px 28px', borderRadius: 999, borderBottom: 0 }}>
              <WhatsAppIcon size={18}/> Fale com a gente
            </a>
            <a href="#produtos" style={{ fontFamily: 'var(--font-display)', fontSize: 17, fontWeight: 500, color: 'var(--harm-brown-900)', padding: '16px 4px', borderBottom: '1px solid var(--harm-brown-900)' }}>
              Ver os sabores →
            </a>
          </div>
        </div>

        {/* Jar "shelf" carousel */}
        <div style={{ position: 'relative', padding: '20px 20px 56px', background: 'linear-gradient(180deg, rgba(251,248,242,0) 0%, rgba(251,248,242,0.4) 100%)', borderRadius: 24 }}>
          <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'end', gap: 20, minHeight: 400 }}>
            {featured.map((p, i) => {
              const dist = i - idx;
              const scale = dist === 0 ? 1 : 0.7;
              const opacity = Math.abs(dist) <= 2 ? (dist === 0 ? 1 : 0.55) : 0;
              return (
                <div key={p.id} onClick={() => setIdx(i)} style={{ transform: `scale(${scale})`, opacity, transition: 'all 480ms var(--ease-out)', cursor: 'pointer', flexShrink: 0 }}>
                  <div style={{ filter: dist === 0 ? 'drop-shadow(0 20px 30px rgba(46,30,18,0.25))' : 'drop-shadow(0 6px 10px rgba(46,30,18,0.18))' }}>
                    <HarmJar c1={p.c1} c2={p.c2} label={p.name.split(' ').slice(-2).join(' ')} script={p.name.split(' ')[0].toLowerCase()} size={200}/>
                  </div>
                </div>
              );
            })}
          </div>
          {/* shelf line */}
          <div style={{ position: 'absolute', left: 24, right: 24, bottom: 48, height: 1, background: 'rgba(46,30,18,0.25)' }}/>
          <div style={{ position: 'absolute', left: 24, right: 24, bottom: 36, height: 8, background: 'linear-gradient(180deg, rgba(46,30,18,0.18) 0%, transparent 100%)', borderRadius: 4 }}/>
          {/* current label */}
          <div style={{ textAlign: 'center', marginTop: 12, position: 'relative', zIndex: 2 }}>
            <div style={{ fontSize: 10, fontWeight: 700, letterSpacing: '0.2em', textTransform: 'uppercase', color: 'var(--harm-orange-deep)', marginBottom: 6 }}>{featured[idx].cat} · {featured[idx].size} · {featured[idx].price}</div>
            <div style={{ fontFamily: 'var(--font-display)', fontSize: 24, fontWeight: 500, color: 'var(--harm-brown-900)' }}>{featured[idx].name}</div>
          </div>
        </div>
      </div>
    </section>
  );
}

// Rustic catalog — cards on kraft
function RusticCatalog({ cols = 3 }) {
  const [filter, setFilter] = useStB('Todos');
  const cats = ['Todos', 'Geleia', 'Compota', 'Condimento'];
  const shown = filter === 'Todos' ? HARM_PRODUCTS : HARM_PRODUCTS.filter(p => p.cat === filter);
  return (
    <section id="produtos" style={{ padding: '120px 40px', background: 'var(--bg)' }}>
      <div style={{ maxWidth: 1280, margin: '0 auto' }}>
        <div style={{ textAlign: 'center', marginBottom: 56 }}>
          <div style={{ fontFamily: 'var(--font-script)', fontSize: 40, color: 'var(--harm-orange-deep)', lineHeight: 1, marginBottom: 12 }}>da cozinha</div>
          <h2 style={{ fontFamily: 'var(--font-display)', fontWeight: 400, fontSize: 64, color: 'var(--harm-brown-900)', margin: '0 0 20px', letterSpacing: '-0.02em' }}>Nossos sabores.</h2>
          <div style={{ display: 'inline-flex', gap: 4, background: 'var(--harm-brown-100)', padding: 6, borderRadius: 999, border: '1px solid var(--border)' }}>
            {cats.map(c => (
              <button key={c} onClick={() => setFilter(c)} style={{ fontFamily: 'var(--font-body)', fontSize: 13, fontWeight: 600, padding: '9px 20px', border: 0, borderRadius: 999, background: filter === c ? 'var(--harm-brown-900)' : 'transparent', color: filter === c ? 'var(--harm-off-white)' : 'var(--harm-brown-800)', cursor: 'pointer' }}>{c}</button>
            ))}
          </div>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: `repeat(${cols}, 1fr)`, gap: 24 }}>
          {shown.map(p => (
            <article key={p.id} style={{ background: 'var(--harm-brown-100)', borderRadius: 16, overflow: 'hidden', border: '1px solid var(--border)' }}>
              <div style={{ background: `linear-gradient(160deg, ${p.c1} 0%, ${p.c2} 100%)`, aspectRatio: '5/4', position: 'relative', display: 'flex', alignItems: 'flex-end', justifyContent: 'center', padding: '0 0 12px' }}>
                {p.tag && <span style={{ position: 'absolute', top: 14, left: 14, background: 'var(--harm-off-white)', color: 'var(--harm-brown-900)', fontSize: 10, fontWeight: 700, letterSpacing: '0.14em', textTransform: 'uppercase', padding: '5px 10px', borderRadius: 999 }}>{p.tag}</span>}
                <HarmJar c1={p.c1} c2={p.c2} label={p.name.split(' ').slice(-2).join(' ')} script={p.name.split(' ')[0].toLowerCase()} size={160}/>
              </div>
              <div style={{ padding: '22px 24px 24px', background: 'var(--harm-brown-100)' }}>
                <div style={{ fontSize: 10, fontWeight: 700, letterSpacing: '0.18em', textTransform: 'uppercase', color: 'var(--harm-orange-deep)', marginBottom: 6 }}>{p.cat}</div>
                <h4 style={{ fontFamily: 'var(--font-display)', fontWeight: 500, fontSize: 26, lineHeight: 1.1, margin: '0 0 10px', color: 'var(--harm-brown-900)' }}>{p.name}</h4>
                <div style={{ fontFamily: 'var(--font-display)', fontStyle: 'italic', fontSize: 15, color: 'var(--harm-brown-700)', lineHeight: 1.5, marginBottom: 18 }}>{p.desc}</div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingTop: 14, borderTop: '1px solid var(--border-strong)' }}>
                  <div>
                    <div style={{ fontFamily: 'var(--font-display)', fontWeight: 500, fontSize: 22, color: 'var(--harm-brown-900)', lineHeight: 1 }}>{p.price}</div>
                    <div style={{ fontSize: 11, color: 'var(--harm-brown-600)', marginTop: 4 }}>{p.size}</div>
                  </div>
                  <a href={harmWhatsappLink(p.name)} target="_blank" rel="noreferrer" style={{ display: 'inline-flex', alignItems: 'center', gap: 6, background: 'var(--harm-green)', color: '#fff', fontSize: 12, fontWeight: 700, padding: '10px 16px', borderRadius: 999, borderBottom: 0, letterSpacing: '0.03em' }}>
                    <WhatsAppIcon size={14}/> Pedir
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

// ============================================================
// Variação C — Moderno Premium Boutique
// Assimétrico, detalhes marrom escuro, destaques dourados
// ============================================================

function PremiumHeader() {
  const links = [['produtos', 'Coleção'], ['historia', 'Atelier'], ['processo', 'Método'], ['receitas', 'Harmonizações'], ['contato', 'Contato']];
  return (
    <header style={{ position: 'sticky', top: 0, zIndex: 50, background: 'rgba(46,30,18,0.92)', backdropFilter: 'blur(14px)', borderBottom: '1px solid rgba(251,248,242,0.08)' }}>
      <div style={{ maxWidth: 1400, margin: '0 auto', padding: '16px 48px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 32 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
          <img src="assets/logo-harmonize-cream.png" alt="Harmonize" style={{ height: 52 }}/>
        </div>
        <nav style={{ display: 'flex', gap: 36 }}>
          {links.map(([k, l]) => (
            <a key={k} href={`#${k}`} style={{ fontSize: 12, fontWeight: 500, letterSpacing: '0.16em', textTransform: 'uppercase', color: 'var(--harm-brown-300)', borderBottom: 0 }}>{l}</a>
          ))}
        </nav>
        <a href={harmWhatsappLink()} target="_blank" rel="noreferrer" style={{ display: 'inline-flex', alignItems: 'center', gap: 8, background: 'transparent', color: 'var(--harm-off-white)', border: '1px solid rgba(251,248,242,0.3)', fontWeight: 500, fontSize: 12, letterSpacing: '0.14em', textTransform: 'uppercase', padding: '11px 20px', borderRadius: 0, borderBottom: '1px solid rgba(251,248,242,0.3)' }}>
          <WhatsAppIcon size={14}/> Encomendar
        </a>
      </div>
    </header>
  );
}

// Premium hero — asymmetric, large editorial headline, off-center jar carousel
function PremiumHero() {
  const [idx, setIdx] = useStB(0);
  const featured = HARM_PRODUCTS.slice(0, 4);
  useEfB(() => { const t = setInterval(() => setIdx(i => (i + 1) % featured.length), 5400); return () => clearInterval(t); }, [featured.length]);
  const p = featured[idx];
  return (
    <section id="inicio" style={{ background: 'var(--harm-brown-900)', color: 'var(--harm-off-white)', padding: '80px 48px 120px', position: 'relative', overflow: 'hidden' }}>
      {/* decorative berry circle */}
      <div style={{ position: 'absolute', top: -200, right: -200, width: 600, height: 600, borderRadius: '50%', background: 'radial-gradient(circle, rgba(140,43,58,0.35) 0%, transparent 70%)' }}/>
      <div style={{ maxWidth: 1400, margin: '0 auto', position: 'relative' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 0.9fr', gap: 80, alignItems: 'center' }}>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 14, marginBottom: 32 }}>
              <span style={{ width: 40, height: 1, background: 'var(--harm-orange)' }}/>
              <span style={{ fontSize: 11, fontWeight: 500, letterSpacing: '0.24em', textTransform: 'uppercase', color: 'var(--harm-orange)' }}>Edição 2026 · Lote limitado</span>
            </div>
            <h1 style={{ fontFamily: 'var(--font-display)', fontWeight: 300, fontSize: 108, lineHeight: 0.96, letterSpacing: '-0.03em', color: 'var(--harm-off-white)', margin: '0 0 24px' }}>
              A mesa posta,<br/>
              <span style={{ fontStyle: 'italic', color: 'var(--harm-orange)' }}>como arte.</span>
            </h1>
            <p style={{ fontSize: 18, lineHeight: 1.65, color: 'var(--harm-brown-300)', maxWidth: 480, margin: '0 0 40px' }}>
              Harmonize é uma casa artesanal de Jequié, Bahia. Elaboramos geleias, compotas e condimentos em pequenos lotes, com ingredientes selecionados e receitas pensadas para a mesa contemporânea.
            </p>
            <div style={{ display: 'flex', gap: 20, alignItems: 'center' }}>
              <a href={harmWhatsappLink()} target="_blank" rel="noreferrer" style={{ display: 'inline-flex', alignItems: 'center', gap: 10, background: 'var(--harm-orange)', color: 'var(--harm-brown-900)', fontFamily: 'var(--font-body)', fontWeight: 700, fontSize: 12, letterSpacing: '0.2em', textTransform: 'uppercase', padding: '18px 32px', borderBottom: 0 }}>
                <WhatsAppIcon size={16}/> Fale com a gente
              </a>
              <a href="#produtos" style={{ fontSize: 12, fontWeight: 500, letterSpacing: '0.2em', textTransform: 'uppercase', color: 'var(--harm-off-white)', padding: '18px 4px', borderBottom: '1px solid var(--harm-off-white)' }}>
                Ver coleção
              </a>
            </div>
          </div>

          <div style={{ position: 'relative' }}>
            <div style={{ aspectRatio: '3/4', position: 'relative' }}>
              {featured.map((fp, i) => (
                <div key={fp.id} style={{ position: 'absolute', inset: 0, opacity: i === idx ? 1 : 0, transition: 'opacity 600ms var(--ease-out)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <div style={{ filter: 'drop-shadow(0 30px 60px rgba(0,0,0,0.5))', transform: 'scale(1.3)' }}>
                    <HarmJar c1={fp.c1} c2={fp.c2} label={fp.name.split(' ').slice(-2).join(' ')} script={fp.name.split(' ')[0].toLowerCase()} size={260}/>
                  </div>
                </div>
              ))}
            </div>
            {/* meta chip */}
            <div style={{ position: 'absolute', bottom: 0, right: 0, background: 'var(--harm-off-white)', color: 'var(--harm-brown-900)', padding: '20px 24px', minWidth: 240 }}>
              <div style={{ fontSize: 10, fontWeight: 700, letterSpacing: '0.2em', textTransform: 'uppercase', color: 'var(--harm-brown-600)', marginBottom: 6 }}>{String(idx + 1).padStart(2, '0')} / {String(featured.length).padStart(2, '0')} · {p.cat}</div>
              <div style={{ fontFamily: 'var(--font-display)', fontSize: 24, fontWeight: 500, lineHeight: 1.15, marginBottom: 6 }}>{p.name}</div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', paddingTop: 10, borderTop: '1px solid var(--border)' }}>
                <span style={{ fontFamily: 'var(--font-display)', fontWeight: 500, fontSize: 22 }}>{p.price}</span>
                <span style={{ fontSize: 11, color: 'var(--harm-brown-600)' }}>{p.size}</span>
              </div>
            </div>
            {/* carousel dots */}
            <div style={{ position: 'absolute', top: 0, left: -40, display: 'flex', flexDirection: 'column', gap: 12 }}>
              {featured.map((_, i) => (
                <button key={i} onClick={() => setIdx(i)} style={{ width: 2, height: i === idx ? 32 : 8, border: 0, background: i === idx ? 'var(--harm-orange)' : 'rgba(251,248,242,0.3)', padding: 0, cursor: 'pointer', transition: 'all 240ms' }}/>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function PremiumCatalog({ cols = 3 }) {
  const [filter, setFilter] = useStB('Todos');
  const cats = ['Todos', 'Geleia', 'Compota', 'Condimento'];
  const shown = filter === 'Todos' ? HARM_PRODUCTS : HARM_PRODUCTS.filter(p => p.cat === filter);
  return (
    <section id="produtos" style={{ padding: '140px 48px', background: 'var(--bg)' }}>
      <div style={{ maxWidth: 1400, margin: '0 auto' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr auto', alignItems: 'end', marginBottom: 72, gap: 32 }}>
          <div>
            <div style={{ fontSize: 11, fontWeight: 500, letterSpacing: '0.24em', textTransform: 'uppercase', color: 'var(--harm-orange-deep)', marginBottom: 20 }}>A coleção</div>
            <h2 style={{ fontFamily: 'var(--font-display)', fontWeight: 300, fontSize: 80, lineHeight: 0.98, letterSpacing: '-0.03em', color: 'var(--harm-brown-900)', margin: 0 }}>
              Seis sabores,<br/><span style={{ fontStyle: 'italic' }}>uma mesa inteira.</span>
            </h2>
          </div>
          <div style={{ display: 'flex', gap: 0 }}>
            {cats.map((c, i) => (
              <button key={c} onClick={() => setFilter(c)} style={{ fontSize: 11, fontWeight: 600, letterSpacing: '0.2em', textTransform: 'uppercase', padding: '12px 18px', border: 0, borderBottom: filter === c ? '2px solid var(--harm-brown-900)' : '2px solid transparent', background: 'transparent', color: filter === c ? 'var(--harm-brown-900)' : 'var(--harm-brown-500)', cursor: 'pointer' }}>{c}</button>
            ))}
          </div>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: `repeat(${cols}, 1fr)`, gap: 2, background: 'var(--border)', border: '1px solid var(--border)' }}>
          {shown.map(p => (
            <article key={p.id} style={{ background: 'var(--bg)', padding: 40, display: 'flex', flexDirection: 'column' }}>
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: 10, letterSpacing: '0.2em', color: 'var(--harm-brown-500)', marginBottom: 24 }}>
                {p.cat.toUpperCase()} · {p.size}
              </div>
              <div style={{ aspectRatio: '1/1', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 28, background: `radial-gradient(circle at 50% 60%, ${p.c1}22 0%, transparent 70%)` }}>
                <div style={{ filter: 'drop-shadow(0 16px 24px rgba(46,30,18,0.18))' }}>
                  <HarmJar c1={p.c1} c2={p.c2} label={p.name.split(' ').slice(-2).join(' ')} script={p.name.split(' ')[0].toLowerCase()} size={190}/>
                </div>
              </div>
              <h4 style={{ fontFamily: 'var(--font-display)', fontWeight: 400, fontSize: 28, lineHeight: 1.1, margin: '0 0 12px', color: 'var(--harm-brown-900)', letterSpacing: '-0.01em' }}>{p.name}</h4>
              <div style={{ fontFamily: 'var(--font-display)', fontStyle: 'italic', fontSize: 15, color: 'var(--harm-brown-700)', lineHeight: 1.5, marginBottom: 24, flex: 1 }}>{p.desc}</div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', paddingTop: 20, borderTop: '1px solid var(--border)' }}>
                <span style={{ fontFamily: 'var(--font-display)', fontWeight: 500, fontSize: 26, color: 'var(--harm-brown-900)' }}>{p.price}</span>
                <a href={harmWhatsappLink(p.name)} target="_blank" rel="noreferrer" style={{ fontSize: 11, fontWeight: 600, letterSpacing: '0.18em', textTransform: 'uppercase', color: 'var(--harm-brown-900)', borderBottom: '1px solid var(--harm-brown-900)', paddingBottom: 2 }}>
                  Encomendar →
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

// ---------- Sticky WhatsApp floating button ----------
function FloatingWhatsApp({ color = 'var(--harm-green)' }) {
  return (
    <a href={harmWhatsappLink()} target="_blank" rel="noreferrer" style={{ position: 'fixed', bottom: 24, right: 24, zIndex: 40, background: color, color: '#fff', width: 56, height: 56, borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: 'var(--shadow-lg)', borderBottom: 0 }}>
      <WhatsAppIcon size={28} color="#fff"/>
    </a>
  );
}

// ---------- Sticky Scroll-up button ----------
function ScrollUpButton() {
  const [visible, setVisible] = React.useState(false);
  React.useEffect(() => {
    // scroll can be in window or in the artboard container. Listen broadly.
    const onScroll = () => {
      const y = window.scrollY || document.documentElement.scrollTop || 0;
      setVisible(y > 400);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    // Also listen on the canvas scroll container if present
    const dc = document.querySelector('[data-dc-scroll], .dc-scroll, body');
    if (dc && dc !== document.body) dc.addEventListener('scroll', () => setVisible((dc.scrollTop || 0) > 400), { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
  const goTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    document.documentElement.scrollTo({ top: 0, behavior: 'smooth' });
    // also climb up through parents to find scrolled ancestors
    let el = document.querySelector('[data-screen-label]');
    while (el) {
      if (el.scrollTop > 0) el.scrollTo({ top: 0, behavior: 'smooth' });
      el = el.parentElement;
    }
  };
  return (
    <button onClick={goTop} aria-label="Voltar ao topo" style={{
      position: 'fixed', bottom: 92, right: 24, zIndex: 40,
      background: 'var(--harm-brown-900)', color: 'var(--harm-off-white)',
      width: 48, height: 48, borderRadius: '50%', border: 0, cursor: 'pointer',
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      boxShadow: 'var(--shadow-md)',
      opacity: visible ? 1 : 0, pointerEvents: visible ? 'auto' : 'none',
      transform: visible ? 'translateY(0)' : 'translateY(12px)',
      transition: 'all 240ms var(--ease-out)',
    }}>
      <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 19V5"/><path d="m5 12 7-7 7 7"/></svg>
    </button>
  );
}

Object.assign(window, { RusticHeader, RusticHero, RusticCatalog, PremiumHeader, PremiumHero, PremiumCatalog, FloatingWhatsApp, ScrollUpButton });
