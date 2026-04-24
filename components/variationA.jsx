/* global React, HARM_PRODUCTS, HarmJar, HarmOrnament, HarmCurvesMark, WhatsAppIcon, harmWhatsappLink */
// ============================================================
// Variação A — Editorial Clean
// Bastante whitespace, tipografia grande, off-white dominante,
// verde como acento. Hero: carrossel de sabores em destaque.
// ============================================================

const { useState, useEffect } = React;

// ---------- Header ----------
function EditorialHeader({ palette = 'green' }) {
  const primary = palette === 'orange' ? 'var(--harm-orange)' : palette === 'berry' ? 'var(--harm-berry)' : 'var(--harm-green)';
  const primaryDeep = palette === 'orange' ? 'var(--harm-orange-deep)' : palette === 'berry' ? 'var(--harm-berry-deep)' : 'var(--harm-green-deep)';
  const links = [['inicio', 'Início'], ['produtos', 'Produtos'], ['historia', 'Nossa história'], ['processo', 'Processo'], ['contato', 'Contato']];
  return (
    <header style={{ position: 'sticky', top: 0, zIndex: 50, background: 'rgba(251,248,242,0.92)', backdropFilter: 'blur(14px)', borderBottom: '1px solid var(--divider)' }}>
      <div style={{ maxWidth: 1280, margin: '0 auto', padding: '18px 40px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 32 }}>
        <img src="assets/logo-harmonize.png" alt="Harmonize" style={{ height: 56 }}/>
        <nav style={{ display: 'flex', gap: 36 }}>
          {links.map(([k, l]) => (
            <a key={k} href={`#${k}`} style={{ fontSize: 13, fontWeight: 500, letterSpacing: '0.06em', textTransform: 'uppercase', color: 'var(--harm-brown-800)', borderBottom: 0 }}>{l}</a>
          ))}
        </nav>
        <a href={harmWhatsappLink()} target="_blank" rel="noreferrer" style={{ display: 'inline-flex', alignItems: 'center', gap: 8, background: primary, color: '#fff', border: 0, fontFamily: 'var(--font-body)', fontWeight: 600, fontSize: 13, letterSpacing: '0.04em', padding: '11px 20px', borderRadius: 10, cursor: 'pointer', borderBottom: 0 }}>
          <WhatsAppIcon size={16}/> Fale com a gente
        </a>
      </div>
    </header>
  );
}

// ---------- Hero: carrossel editorial ----------
function EditorialHero({ palette = 'green' }) {
  const [idx, setIdx] = useState(0);
  const featured = HARM_PRODUCTS.slice(0, 4);
  useEffect(() => {
    const t = setInterval(() => setIdx(i => (i + 1) % featured.length), 5200);
    return () => clearInterval(t);
  }, [featured.length]);
  const p = featured[idx];
  const primary = palette === 'orange' ? 'var(--harm-orange)' : palette === 'berry' ? 'var(--harm-berry)' : 'var(--harm-green)';
  return (
    <section id="inicio" style={{ padding: '72px 40px 96px', background: 'var(--bg)' }}>
      <div style={{ maxWidth: 1280, margin: '0 auto' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1.15fr 1fr', gap: 80, alignItems: 'center' }}>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 14, marginBottom: 28 }}>
              <span style={{ width: 36, height: 1, background: primary }}/>
              <span style={{ fontSize: 11, fontWeight: 600, letterSpacing: '0.2em', textTransform: 'uppercase', color: 'var(--harm-brown-700)' }}>Jequié · Bahia · desde 2022</span>
            </div>
            <h1 style={{ fontFamily: 'var(--font-display)', fontWeight: 400, fontSize: 80, lineHeight: 1.05, letterSpacing: '-0.02em', color: 'var(--harm-brown-900)', margin: '0 0 72px' }}>
              A arte de combinar
              <span style={{ display: 'block', fontFamily: 'var(--font-script)', fontWeight: 400, color: primary, fontSize: 104, fontStyle: 'normal', lineHeight: 1.5, marginTop: 16, paddingBottom: 24 }}>melhores sabores.</span>
            </h1>
            <p style={{ fontSize: 19, lineHeight: 1.65, color: 'var(--harm-brown-700)', maxWidth: 520, margin: '0 0 40px' }}>
              Geleias, compotas e condimentos elaborados em pequenos lotes. Ingredientes selecionados, receitas caseiras e cuidado em cada detalhe — da colheita à finalização da embalagem.
            </p>
            <div style={{ display: 'flex', gap: 14, alignItems: 'center' }}>
              <a href={harmWhatsappLink()} target="_blank" rel="noreferrer" style={{ display: 'inline-flex', alignItems: 'center', gap: 10, background: primary, color: '#fff', border: 0, fontFamily: 'var(--font-body)', fontWeight: 600, fontSize: 14, letterSpacing: '0.04em', padding: '16px 28px', borderRadius: 10, borderBottom: 0 }}>
                <WhatsAppIcon size={18}/> Fale com a gente
              </a>
              <a href="#produtos" style={{ fontFamily: 'var(--font-body)', fontWeight: 600, fontSize: 14, letterSpacing: '0.04em', color: 'var(--harm-brown-900)', padding: '16px 8px', borderBottom: '1px solid var(--harm-brown-900)' }}>
                Ver todos os sabores →
              </a>
            </div>

            {/* Carousel indicators */}
            <div style={{ marginTop: 56, display: 'flex', gap: 24, alignItems: 'center' }}>
              <div style={{ display: 'flex', gap: 8 }}>
                {featured.map((_, i) => (
                  <button key={i} onClick={() => setIdx(i)} style={{ width: i === idx ? 32 : 8, height: 2, border: 0, background: i === idx ? 'var(--harm-brown-900)' : 'var(--harm-brown-300)', padding: 0, cursor: 'pointer', transition: 'all 240ms' }}/>
                ))}
              </div>
              <div style={{ fontSize: 12, fontFamily: 'var(--font-mono)', color: 'var(--harm-brown-600)' }}>
                {String(idx + 1).padStart(2, '0')} / {String(featured.length).padStart(2, '0')}
              </div>
            </div>
          </div>

          {/* Featured product */}
          <div style={{ position: 'relative' }}>
            <div style={{ aspectRatio: '4/5', background: `linear-gradient(160deg, ${p.c1} 0%, ${p.c2} 100%)`, borderRadius: 4, position: 'relative', overflow: 'hidden', boxShadow: 'var(--shadow-lg)', transition: 'background 600ms ease' }}>
              <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <div key={p.id} style={{ animation: 'harmFadeIn 600ms ease' }}>
                  <HarmJar c1={p.c1} c2={p.c2} label={p.name.split(' ').slice(-2).join(' ')} script={p.name.split(' ')[0].toLowerCase()} size={220}/>
                </div>
              </div>
              <div style={{ position: 'absolute', top: 24, left: 24, right: 24, display: 'flex', justifyContent: 'space-between', color: '#FBF8F2' }}>
                <span style={{ fontSize: 10, fontWeight: 700, letterSpacing: '0.2em', textTransform: 'uppercase', opacity: 0.85 }}>{p.cat} · {p.size}</span>
                {p.tag && <span style={{ background: 'rgba(251,248,242,0.95)', color: 'var(--harm-brown-900)', fontSize: 10, fontWeight: 700, letterSpacing: '0.14em', textTransform: 'uppercase', padding: '5px 10px', borderRadius: 999 }}>{p.tag}</span>}
              </div>
              <div style={{ position: 'absolute', bottom: 24, left: 24, right: 24, color: '#FBF8F2' }}>
                <div key={p.id + 'c'} style={{ animation: 'harmFadeIn 600ms ease' }}>
                  <div style={{ fontFamily: 'var(--font-display)', fontSize: 28, fontWeight: 500, lineHeight: 1.1, marginBottom: 6 }}>{p.name}</div>
                  <div style={{ fontFamily: 'var(--font-display)', fontStyle: 'italic', fontSize: 14, opacity: 0.88, maxWidth: 280 }}>{p.desc}</div>
                </div>
              </div>
            </div>
            <div style={{ position: 'absolute', top: -24, right: -24, background: 'var(--harm-off-white)', border: '1px solid var(--border)', padding: '14px 18px', borderRadius: 8, boxShadow: 'var(--shadow-md)', minWidth: 140 }}>
              <div style={{ fontSize: 10, fontWeight: 700, letterSpacing: '0.16em', textTransform: 'uppercase', color: 'var(--harm-brown-600)', marginBottom: 4 }}>Em destaque</div>
              <div style={{ fontFamily: 'var(--font-display)', fontSize: 24, fontWeight: 500, color: 'var(--harm-brown-900)' }}>{p.price}</div>
            </div>
          </div>
        </div>
      </div>
      <style>{`@keyframes harmFadeIn { from { opacity: 0; transform: translateY(8px); } to { opacity: 1; transform: translateY(0); } }`}</style>
    </section>
  );
}

// ---------- Feature strip ----------
function FeatureStrip() {
  const items = [
    ['Pequenos lotes', 'Produção limitada, para preservar o sabor de cada fruta da estação.'],
    ['Ingredientes selecionados', 'Frutas colhidas no ponto, temperos frescos, sem corantes ou conservantes.'],
    ['Feito à mão em Jequié', 'Na nossa cozinha, uma receita por vez — do fogão ao vidro.'],
  ];
  return (
    <section style={{ padding: '40px 40px', borderTop: '1px solid var(--divider)', borderBottom: '1px solid var(--divider)', background: 'var(--bg)' }}>
      <div style={{ maxWidth: 1280, margin: '0 auto', display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 48 }}>
        {items.map(([t, d], i) => (
          <div key={t} style={{ display: 'flex', gap: 20 }}>
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: 12, color: 'var(--harm-brown-500)', letterSpacing: '0.1em' }}>0{i + 1}</div>
            <div>
              <div style={{ fontFamily: 'var(--font-display)', fontWeight: 500, fontSize: 20, color: 'var(--harm-brown-900)', marginBottom: 4 }}>{t}</div>
              <div style={{ fontSize: 14, lineHeight: 1.55, color: 'var(--harm-brown-700)' }}>{d}</div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

// ---------- Product catalog ----------
function EditorialCatalog({ palette = 'green', cols = 3 }) {
  const [filter, setFilter] = useState('Todos');
  const cats = ['Todos', 'Geleia', 'Compota', 'Condimento'];
  const shown = filter === 'Todos' ? HARM_PRODUCTS : HARM_PRODUCTS.filter(p => p.cat === filter);
  const primary = palette === 'orange' ? 'var(--harm-orange)' : palette === 'berry' ? 'var(--harm-berry)' : 'var(--harm-green)';
  return (
    <section id="produtos" style={{ padding: '120px 40px', background: 'var(--bg)' }}>
      <div style={{ maxWidth: 1280, margin: '0 auto' }}>
        <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', marginBottom: 56, flexWrap: 'wrap', gap: 24 }}>
          <div style={{ maxWidth: 640 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 14, marginBottom: 20 }}>
              <span style={{ width: 24, height: 1, background: primary }}/>
              <span style={{ fontSize: 11, fontWeight: 600, letterSpacing: '0.2em', textTransform: 'uppercase', color: 'var(--harm-brown-700)' }}>Catálogo completo</span>
            </div>
            <h2 style={{ fontFamily: 'var(--font-display)', fontWeight: 400, fontSize: 56, lineHeight: 1.05, letterSpacing: '-0.01em', color: 'var(--harm-brown-900)', margin: 0 }}>
              Sabores da nossa cozinha.
            </h2>
          </div>
          <div style={{ display: 'flex', gap: 4 }}>
            {cats.map(c => (
              <button key={c} onClick={() => setFilter(c)} style={{ fontFamily: 'var(--font-body)', fontSize: 13, fontWeight: 500, padding: '10px 18px', border: filter === c ? `1px solid var(--harm-brown-900)` : '1px solid var(--border)', borderRadius: 999, background: filter === c ? 'var(--harm-brown-900)' : 'transparent', color: filter === c ? 'var(--harm-off-white)' : 'var(--harm-brown-800)', cursor: 'pointer', transition: 'all 140ms' }}>{c}</button>
            ))}
          </div>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: `repeat(${cols}, 1fr)`, gap: 32, rowGap: 56 }}>
          {shown.map(p => (
            <article key={p.id} style={{ cursor: 'pointer' }}>
              <div style={{ aspectRatio: '1/1', background: `linear-gradient(145deg, ${p.c1}, ${p.c2})`, borderRadius: 4, display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative', overflow: 'hidden', transition: 'transform 240ms var(--ease-out)' }} onMouseEnter={e => e.currentTarget.style.transform = 'translateY(-4px)'} onMouseLeave={e => e.currentTarget.style.transform = 'translateY(0)'}>
                <HarmJar c1={p.c1} c2={p.c2} label={p.name.split(' ').slice(-2).join(' ')} script={p.name.split(' ')[0].toLowerCase()} size={180}/>
                {p.tag && <span style={{ position: 'absolute', top: 14, left: 14, background: 'var(--harm-off-white)', color: 'var(--harm-brown-900)', fontSize: 10, fontWeight: 700, letterSpacing: '0.14em', textTransform: 'uppercase', padding: '5px 10px', borderRadius: 999 }}>{p.tag}</span>}
              </div>
              <div style={{ padding: '18px 2px 0' }}>
                <div style={{ fontSize: 10, fontWeight: 600, letterSpacing: '0.18em', textTransform: 'uppercase', color: 'var(--harm-brown-600)', marginBottom: 6 }}>{p.cat} · {p.size}</div>
                <h4 style={{ fontFamily: 'var(--font-display)', fontWeight: 500, fontSize: 24, lineHeight: 1.15, margin: '0 0 8px', color: 'var(--harm-brown-900)' }}>{p.name}</h4>
                <div style={{ fontSize: 14, color: 'var(--harm-brown-700)', lineHeight: 1.55, marginBottom: 16 }}>{p.desc}</div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingTop: 14, borderTop: '1px solid var(--divider)' }}>
                  <span style={{ fontFamily: 'var(--font-display)', fontWeight: 500, fontSize: 22, color: 'var(--harm-brown-900)' }}>{p.price}</span>
                  <a href={harmWhatsappLink(p.name)} target="_blank" rel="noreferrer" style={{ display: 'inline-flex', alignItems: 'center', gap: 6, fontSize: 12, fontWeight: 600, color: primary, borderBottom: `1px solid ${primary}`, paddingBottom: 2 }}>
                    <WhatsAppIcon size={14}/> Encomendar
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

window.EditorialHeader = EditorialHeader;
window.EditorialHero = EditorialHero;
window.FeatureStrip = FeatureStrip;
window.EditorialCatalog = EditorialCatalog;
