/* global React, HARM_PRODUCTS, HarmJar, WhatsAppIcon, harmWhatsappLink */
// ============================================================
// Harmonize — Mobile Landing (mobile-first, standalone)
// Purpose-built for 320-480px viewports. Not a retrofit.
// ============================================================

const { useState: useMS, useEffect: useME, useRef: useMR } = React;

// ---------- Hamburger menu ----------
function MobileHeader({ onOpenMenu, palette = 'green' }) {
  const primary = palette === 'orange' ? 'var(--harm-orange)' : palette === 'berry' ? 'var(--harm-berry)' : 'var(--harm-green)';
  return (
    <header style={{
      position: 'sticky', top: 0, zIndex: 40,
      background: 'rgba(251,248,242,0.95)',
      backdropFilter: 'blur(12px)',
      borderBottom: '1px solid var(--divider)',
      padding: '10px 16px',
      display: 'flex', alignItems: 'center', justifyContent: 'space-between',
    }}>
      <img src="assets/logo-harmonize.png" alt="Harmonize" style={{ height: 40, display: 'block' }}/>
      <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
        <a href={harmWhatsappLink()} target="_blank" rel="noreferrer" aria-label="WhatsApp" style={{
          display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
          background: primary, color: '#fff', width: 40, height: 40, borderRadius: '50%', borderBottom: 0,
        }}>
          <WhatsAppIcon size={18} color="#fff"/>
        </a>
        <button onClick={onOpenMenu} aria-label="Menu" style={{
          width: 40, height: 40, background: 'transparent', border: 0, cursor: 'pointer',
          display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 5,
        }}>
          <span style={{ width: 20, height: 2, background: 'var(--harm-brown-900)', display: 'block', borderRadius: 2 }}/>
          <span style={{ width: 20, height: 2, background: 'var(--harm-brown-900)', display: 'block', borderRadius: 2 }}/>
          <span style={{ width: 20, height: 2, background: 'var(--harm-brown-900)', display: 'block', borderRadius: 2 }}/>
        </button>
      </div>
    </header>
  );
}

// ---------- Overlay menu ----------
function MobileMenu({ open, onClose }) {
  const links = [['inicio', 'Início'], ['produtos', 'Produtos'], ['historia', 'Nossa história'], ['processo', 'Processo'], ['receitas', 'Harmonizações'], ['faq', 'Perguntas'], ['contato', 'Contato']];
  if (!open) return null;
  return (
    <div style={{
      position: 'fixed', inset: 0, zIndex: 100,
      background: 'var(--harm-brown-900)', color: 'var(--harm-off-white)',
      display: 'flex', flexDirection: 'column',
      animation: 'mobileMenuIn 280ms var(--ease-out)',
    }}>
      <div style={{ padding: '14px 16px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', borderBottom: '1px solid rgba(251,248,242,0.12)' }}>
        <img src="assets/logo-harmonize-cream.png" alt="Harmonize" style={{ height: 40 }}/>
        <button onClick={onClose} aria-label="Fechar" style={{
          width: 40, height: 40, background: 'transparent', border: 0, cursor: 'pointer',
          color: 'var(--harm-off-white)', fontSize: 28, fontWeight: 300, lineHeight: 1,
        }}>×</button>
      </div>
      <nav style={{ flex: 1, padding: '24px 24px 40px', display: 'flex', flexDirection: 'column', gap: 4 }}>
        {links.map(([id, label], i) => (
          <a
            key={id}
            href={`#${id}`}
            onClick={onClose}
            style={{
              fontFamily: 'var(--font-display)', fontSize: 32, fontWeight: 400,
              color: 'var(--harm-off-white)', padding: '16px 0',
              borderBottom: i === links.length - 1 ? 0 : '1px solid rgba(251,248,242,0.12)',
              display: 'flex', alignItems: 'center', justifyContent: 'space-between',
            }}
          >
            {label}
            <span style={{ color: 'var(--harm-orange)', fontSize: 20 }}>→</span>
          </a>
        ))}
      </nav>
      <div style={{ padding: '20px 24px 32px', borderTop: '1px solid rgba(251,248,242,0.12)' }}>
        <a href={harmWhatsappLink()} target="_blank" rel="noreferrer" style={{
          display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 10,
          background: 'var(--harm-green)', color: '#fff', fontWeight: 600, fontSize: 15,
          padding: '16px 24px', borderRadius: 12, borderBottom: 0, letterSpacing: '0.02em',
        }}>
          <WhatsAppIcon size={20}/> Fale com a gente no WhatsApp
        </a>
        <div style={{ textAlign: 'center', marginTop: 16, fontSize: 12, color: 'var(--harm-brown-300)', letterSpacing: '0.06em' }}>
          contato@harmonizeartesanais.com.br
        </div>
      </div>
      <style>{`@keyframes mobileMenuIn { from { opacity: 0; transform: translateY(-8px);} to { opacity: 1; transform: translateY(0);} }`}</style>
    </div>
  );
}

// ---------- Mobile Hero ----------
function MobileHero({ palette = 'green' }) {
  const [idx, setIdx] = useMS(0);
  const featured = HARM_PRODUCTS.slice(0, 4);
  useME(() => {
    const t = setInterval(() => setIdx(i => (i + 1) % featured.length), 5200);
    return () => clearInterval(t);
  }, [featured.length]);
  const p = featured[idx];
  const primary = palette === 'orange' ? 'var(--harm-orange)' : palette === 'berry' ? 'var(--harm-berry)' : 'var(--harm-green)';
  return (
    <section id="inicio" style={{ padding: '28px 20px 48px', background: 'var(--bg)' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 18 }}>
        <span style={{ width: 24, height: 1, background: primary }}/>
        <span style={{ fontSize: 10, fontWeight: 600, letterSpacing: '0.18em', textTransform: 'uppercase', color: 'var(--harm-brown-700)' }}>Jequié · Bahia · desde 2022</span>
      </div>
      <h1 style={{
        fontFamily: 'var(--font-display)', fontWeight: 400,
        fontSize: 42, lineHeight: 1.02, letterSpacing: '-0.02em',
        color: 'var(--harm-brown-900)', margin: '0 0 8px',
      }}>
        A arte de combinar
      </h1>
      <div style={{
        fontFamily: 'var(--font-script)', fontWeight: 400, fontStyle: 'normal',
        color: primary, fontSize: 52, lineHeight: 1, marginBottom: 20, paddingBottom: 8,
      }}>
        melhores sabores.
      </div>
      <p style={{ fontSize: 15.5, lineHeight: 1.6, color: 'var(--harm-brown-700)', margin: '0 0 24px' }}>
        Geleias, compotas e condimentos elaborados em pequenos lotes. Ingredientes selecionados, receitas caseiras — da colheita à finalização.
      </p>

      {/* Featured product image card */}
      <div style={{
        aspectRatio: '4/5', background: `linear-gradient(160deg, ${p.c1} 0%, ${p.c2} 100%)`,
        borderRadius: 4, position: 'relative', overflow: 'hidden',
        boxShadow: 'var(--shadow-lg)', transition: 'background 600ms ease', marginBottom: 20,
      }}>
        <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <div key={p.id} style={{ animation: 'harmFadeInM 600ms ease' }}>
            <HarmJar c1={p.c1} c2={p.c2} label={p.name.split(' ').slice(-2).join(' ')} script={p.name.split(' ')[0].toLowerCase()} size={180}/>
          </div>
        </div>
        <div style={{ position: 'absolute', top: 16, left: 16, right: 16, display: 'flex', justifyContent: 'space-between', color: '#FBF8F2' }}>
          <span style={{ fontSize: 9, fontWeight: 700, letterSpacing: '0.18em', textTransform: 'uppercase', opacity: 0.85 }}>{p.cat} · {p.size}</span>
          {p.tag && <span style={{ background: 'rgba(251,248,242,0.95)', color: 'var(--harm-brown-900)', fontSize: 9, fontWeight: 700, letterSpacing: '0.12em', textTransform: 'uppercase', padding: '4px 8px', borderRadius: 999 }}>{p.tag}</span>}
        </div>
        <div style={{ position: 'absolute', bottom: 16, left: 16, right: 16, color: '#FBF8F2' }}>
          <div key={p.id + 'c'} style={{ animation: 'harmFadeInM 600ms ease' }}>
            <div style={{ fontFamily: 'var(--font-display)', fontSize: 22, fontWeight: 500, lineHeight: 1.1, marginBottom: 4 }}>{p.name}</div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
              <span style={{ fontFamily: 'var(--font-display)', fontStyle: 'italic', fontSize: 13, opacity: 0.92 }}>{p.desc.length > 60 ? p.desc.slice(0, 60) + '…' : p.desc}</span>
              <span style={{ fontFamily: 'var(--font-display)', fontWeight: 500, fontSize: 18, whiteSpace: 'nowrap', marginLeft: 8 }}>{p.price}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Carousel dots */}
      <div style={{ display: 'flex', justifyContent: 'center', gap: 6, marginBottom: 24 }}>
        {featured.map((_, i) => (
          <button key={i} onClick={() => setIdx(i)} aria-label={`Sabor ${i + 1}`} style={{
            width: i === idx ? 24 : 6, height: 6, border: 0, borderRadius: 3,
            background: i === idx ? 'var(--harm-brown-900)' : 'var(--harm-brown-300)',
            padding: 0, cursor: 'pointer', transition: 'all 240ms',
          }}/>
        ))}
      </div>

      {/* CTAs */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
        <a href={harmWhatsappLink()} target="_blank" rel="noreferrer" style={{
          display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: 10,
          background: primary, color: '#fff', fontWeight: 600, fontSize: 15, letterSpacing: '0.02em',
          padding: '16px 24px', borderRadius: 12, borderBottom: 0,
        }}>
          <WhatsAppIcon size={18}/> Fale com a gente
        </a>
        <a href="#produtos" style={{
          display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
          fontWeight: 600, fontSize: 14, color: 'var(--harm-brown-900)',
          padding: '14px 24px', border: '1px solid var(--harm-brown-900)', borderRadius: 12, borderBottom: '1px solid var(--harm-brown-900)',
        }}>
          Ver todos os sabores →
        </a>
      </div>
      <style>{`@keyframes harmFadeInM { from { opacity: 0; transform: translateY(6px);} to { opacity: 1; transform: translateY(0);} }`}</style>
    </section>
  );
}

// ---------- Features (3 stacked rows) ----------
function MobileFeatures() {
  const items = [
    ['01', 'Pequenos lotes', 'Produção limitada, para preservar o sabor de cada fruta da estação.'],
    ['02', 'Ingredientes selecionados', 'Frutas colhidas no ponto, sem corantes nem conservantes.'],
    ['03', 'Feito à mão em Jequié', 'Uma receita por vez — do fogão ao vidro.'],
  ];
  return (
    <section style={{ padding: '32px 20px', borderTop: '1px solid var(--divider)', borderBottom: '1px solid var(--divider)', background: 'var(--bg)' }}>
      {items.map(([n, t, d], i) => (
        <div key={n} style={{ display: 'flex', gap: 14, padding: i === 0 ? '0 0 20px' : i === items.length - 1 ? '20px 0 0' : '20px 0', borderTop: i === 0 ? 0 : '1px solid var(--divider)' }}>
          <div style={{ fontFamily: 'var(--font-mono)', fontSize: 11, color: 'var(--harm-brown-500)', letterSpacing: '0.1em', minWidth: 24 }}>{n}</div>
          <div>
            <div style={{ fontFamily: 'var(--font-display)', fontWeight: 500, fontSize: 18, color: 'var(--harm-brown-900)', marginBottom: 4 }}>{t}</div>
            <div style={{ fontSize: 14, lineHeight: 1.55, color: 'var(--harm-brown-700)' }}>{d}</div>
          </div>
        </div>
      ))}
    </section>
  );
}

// ---------- Mobile Catalog ----------
// Strategy: show 3 featured products in a compact horizontal snap-scroll,
// then a "Ver todos os sabores" button that expands to the full catalog
// (with category filter chips). Keeps the landing short by default.
function MobileCatalog({ palette = 'green' }) {
  const [showAll, setShowAll] = useMS(false);
  const [filter, setFilter] = useMS('Todos');
  const cats = ['Todos', 'Geleia', 'Compota', 'Condimento'];
  const featured = HARM_PRODUCTS.slice(0, 3);
  const shown = filter === 'Todos' ? HARM_PRODUCTS : HARM_PRODUCTS.filter(p => p.cat === filter);
  const primary = palette === 'orange' ? 'var(--harm-orange)' : palette === 'berry' ? 'var(--harm-berry)' : 'var(--harm-green)';

  return (
    <section id="produtos" style={{ padding: '56px 0 64px', background: 'var(--bg)' }}>
      <div style={{ padding: '0 20px', marginBottom: 24 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 14 }}>
          <span style={{ width: 20, height: 1, background: primary }}/>
          <span style={{ fontSize: 10, fontWeight: 600, letterSpacing: '0.18em', textTransform: 'uppercase', color: 'var(--harm-brown-700)' }}>{showAll ? 'Catálogo completo' : 'Em destaque'}</span>
        </div>
        <h2 style={{ fontFamily: 'var(--font-display)', fontWeight: 400, fontSize: 34, lineHeight: 1.05, color: 'var(--harm-brown-900)', margin: 0, letterSpacing: '-0.015em' }}>
          {showAll ? 'Todos os sabores.' : 'Sabores da nossa cozinha.'}
        </h2>
      </div>

      {!showAll && (
        <>
          {/* Featured — horizontal snap-scroll carousel */}
          <div style={{
            display: 'flex', gap: 14, overflowX: 'auto', WebkitOverflowScrolling: 'touch',
            padding: '0 20px 14px', scrollSnapType: 'x mandatory',
            scrollbarWidth: 'none',
          }}>
            <style>{`section#produtos > div[style*="scroll-snap"]::-webkit-scrollbar, section#produtos div::-webkit-scrollbar { display: none; }`}</style>
            {featured.map(p => (
              <article key={p.id} style={{
                flexShrink: 0, width: 260, scrollSnapAlign: 'start',
                background: 'var(--bg-raised)', borderRadius: 14, overflow: 'hidden',
                border: '1px solid var(--border)', boxShadow: 'var(--shadow-md)',
              }}>
                <div style={{
                  aspectRatio: '1/1', background: `linear-gradient(155deg, ${p.c1} 0%, ${p.c2} 100%)`,
                  position: 'relative', display: 'flex', alignItems: 'center', justifyContent: 'center',
                }}>
                  <HarmJar c1={p.c1} c2={p.c2} label={p.name.split(' ').slice(-2).join(' ')} script={p.name.split(' ')[0].toLowerCase()} size={170}/>
                  {p.tag && (
                    <span style={{
                      position: 'absolute', top: 12, left: 12,
                      background: 'var(--harm-off-white)', color: 'var(--harm-brown-900)',
                      fontSize: 9, fontWeight: 700, letterSpacing: '0.14em', textTransform: 'uppercase',
                      padding: '4px 9px', borderRadius: 999,
                    }}>{p.tag}</span>
                  )}
                </div>
                <div style={{ padding: 16 }}>
                  <div style={{ fontSize: 10, fontWeight: 600, letterSpacing: '0.14em', textTransform: 'uppercase', color: 'var(--harm-brown-600)', marginBottom: 5 }}>
                    {p.cat} · {p.size}
                  </div>
                  <h4 style={{ fontFamily: 'var(--font-display)', fontWeight: 500, fontSize: 19, lineHeight: 1.15, margin: '0 0 10px', color: 'var(--harm-brown-900)' }}>{p.name}</h4>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 8 }}>
                    <span style={{ fontFamily: 'var(--font-display)', fontWeight: 500, fontSize: 20, color: 'var(--harm-brown-900)' }}>{p.price}</span>
                    <a href={harmWhatsappLink(p.name)} target="_blank" rel="noreferrer" style={{
                      display: 'inline-flex', alignItems: 'center', gap: 6,
                      background: 'var(--harm-green)', color: '#fff', fontWeight: 600, fontSize: 12,
                      padding: '9px 14px', borderRadius: 999, borderBottom: 0, letterSpacing: '0.02em',
                    }}>
                      <WhatsAppIcon size={13}/> Pedir
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div>

          {/* CTA to expand */}
          <div style={{ padding: '14px 20px 0' }}>
            <button onClick={() => setShowAll(true)} style={{
              width: '100%', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: 10,
              background: 'transparent', color: 'var(--harm-brown-900)',
              border: '1px solid var(--harm-brown-900)', borderRadius: 12,
              fontFamily: 'var(--font-body)', fontWeight: 600, fontSize: 14, letterSpacing: '0.02em',
              padding: '14px 20px', cursor: 'pointer',
            }}>
              Ver todos os {HARM_PRODUCTS.length} sabores
              <span aria-hidden style={{ color: 'var(--harm-orange-deep)' }}>→</span>
            </button>
          </div>
        </>
      )}

      {showAll && (
        <>
          {/* Filter chips (horizontal scroll) */}
          <div style={{
            display: 'flex', gap: 6, overflowX: 'auto', WebkitOverflowScrolling: 'touch',
            padding: '0 20px 4px', marginBottom: 20,
            scrollbarWidth: 'none',
          }}>
            {cats.map(c => (
              <button key={c} onClick={() => setFilter(c)} style={{
                fontFamily: 'var(--font-body)', fontSize: 13, fontWeight: 500,
                padding: '10px 16px', flexShrink: 0,
                border: filter === c ? '1px solid var(--harm-brown-900)' : '1px solid var(--border)',
                borderRadius: 999,
                background: filter === c ? 'var(--harm-brown-900)' : 'transparent',
                color: filter === c ? 'var(--harm-off-white)' : 'var(--harm-brown-800)',
                cursor: 'pointer', transition: 'all 140ms', whiteSpace: 'nowrap',
              }}>{c}</button>
            ))}
          </div>

          {/* Full catalog — dense stacked cards */}
          <div style={{ padding: '0 20px', display: 'flex', flexDirection: 'column', gap: 12 }}>
            {shown.map(p => (
              <article key={p.id} style={{
                display: 'grid', gridTemplateColumns: '110px 1fr', gap: 14,
                background: 'var(--bg-raised)', borderRadius: 12, overflow: 'hidden',
                border: '1px solid var(--border)', boxShadow: 'var(--shadow-sm)',
              }}>
                <div style={{
                  background: `linear-gradient(155deg, ${p.c1} 0%, ${p.c2} 100%)`,
                  position: 'relative', display: 'flex', alignItems: 'center', justifyContent: 'center',
                  minHeight: 130,
                }}>
                  <HarmJar c1={p.c1} c2={p.c2} label={p.name.split(' ').slice(-2).join(' ')} script={p.name.split(' ')[0].toLowerCase()} size={96}/>
                  {p.tag && (
                    <span style={{
                      position: 'absolute', top: 8, left: 8,
                      background: 'var(--harm-off-white)', color: 'var(--harm-brown-900)',
                      fontSize: 8, fontWeight: 700, letterSpacing: '0.12em', textTransform: 'uppercase',
                      padding: '3px 7px', borderRadius: 999,
                    }}>{p.tag}</span>
                  )}
                </div>
                <div style={{ padding: '14px 14px 14px 0', display: 'flex', flexDirection: 'column', justifyContent: 'center', minWidth: 0 }}>
                  <div style={{ fontSize: 9, fontWeight: 600, letterSpacing: '0.14em', textTransform: 'uppercase', color: 'var(--harm-brown-600)', marginBottom: 4 }}>
                    {p.cat} · {p.size}
                  </div>
                  <h4 style={{ fontFamily: 'var(--font-display)', fontWeight: 500, fontSize: 17, lineHeight: 1.15, margin: '0 0 6px', color: 'var(--harm-brown-900)' }}>{p.name}</h4>
                  <div style={{ fontSize: 12.5, color: 'var(--harm-brown-700)', lineHeight: 1.45, margin: '0 0 10px', display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>{p.desc}</div>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 8 }}>
                    <span style={{ fontFamily: 'var(--font-display)', fontWeight: 500, fontSize: 18, color: 'var(--harm-brown-900)' }}>{p.price}</span>
                    <a href={harmWhatsappLink(p.name)} target="_blank" rel="noreferrer" aria-label={`Pedir ${p.name}`} style={{
                      display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
                      background: 'var(--harm-green)', color: '#fff',
                      width: 36, height: 36, borderRadius: '50%', borderBottom: 0,
                    }}>
                      <WhatsAppIcon size={15}/>
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div>

          {/* Collapse CTA */}
          <div style={{ padding: '18px 20px 0' }}>
            <button onClick={() => { setShowAll(false); setFilter('Todos'); }} style={{
              width: '100%', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: 8,
              background: 'transparent', color: 'var(--harm-brown-700)',
              border: 0, fontFamily: 'var(--font-body)', fontWeight: 500, fontSize: 13,
              padding: '10px 20px', cursor: 'pointer', letterSpacing: '0.04em',
            }}>
              ← Recolher
            </button>
          </div>
        </>
      )}
    </section>
  );
}

// ---------- Mobile Story ----------
function MobileStory() {
  return (
    <section id="historia" data-mobile-section style={{ padding: '56px 20px', background: 'var(--harm-brown-50)', borderTop: '1px solid var(--divider)' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 14 }}>
        <span style={{ width: 20, height: 1, background: 'var(--harm-orange)' }}/>
        <span style={{ fontSize: 10, fontWeight: 600, letterSpacing: '0.18em', textTransform: 'uppercase', color: 'var(--harm-brown-700)' }}>Nossa história</span>
      </div>
      <h2 style={{ fontFamily: 'var(--font-display)', fontWeight: 400, fontSize: 32, lineHeight: 1.08, color: 'var(--harm-brown-900)', margin: '0 0 20px', letterSpacing: '-0.015em' }}>
        Resgatar o prazer na alimentação artesanal.
      </h2>
      <div style={{ aspectRatio: '4/3', borderRadius: 12, overflow: 'hidden', background: 'linear-gradient(180deg, #EADFC8 0%, #D4BFA3 55%, #9C7A55 100%)', boxShadow: 'var(--shadow-md)', marginBottom: 24 }}>
        <svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" style={{ width: '100%', height: '100%' }}>
          <g transform="translate(100 130)">
            <ellipse cx="0" cy="100" rx="42" ry="5" fill="#2E1E12" opacity="0.22"/>
            <rect x="-36" y="-6" width="72" height="16" rx="3" fill="#2A1F14"/>
            <rect x="-40" y="8" width="80" height="110" rx="7" fill="#FBF8F2" opacity="0.96"/>
            <rect x="-36" y="26" width="72" height="88" rx="4" fill="#F26522"/>
            <rect x="-36" y="26" width="72" height="38" fill="#C94F14"/>
            <text y="58" textAnchor="middle" fontFamily="'Jost',sans-serif" fontWeight="300" letterSpacing="1.6" fontSize="7" fill="#FBF8F2">HARMONIZE</text>
            <text y="78" textAnchor="middle" fontFamily="'Allura',cursive" fontSize="14" fill="#FBF8F2">pimenta</text>
          </g>
          <g transform="translate(220 110)">
            <ellipse cx="0" cy="120" rx="48" ry="6" fill="#2E1E12" opacity="0.22"/>
            <rect x="-40" y="-4" width="80" height="18" rx="3" fill="#2A1F14"/>
            <rect x="-44" y="12" width="88" height="128" rx="8" fill="#FBF8F2" opacity="0.96"/>
            <rect x="-40" y="36" width="80" height="100" rx="4" fill="#00A651"/>
            <rect x="-40" y="36" width="80" height="40" fill="#007F3E"/>
            <text y="68" textAnchor="middle" fontFamily="'Jost',sans-serif" fontWeight="300" letterSpacing="1.6" fontSize="7" fill="#FBF8F2">HARMONIZE</text>
            <text y="90" textAnchor="middle" fontFamily="'Allura',cursive" fontSize="16" fill="#FBF8F2">limão</text>
          </g>
          <g transform="translate(320 145)">
            <ellipse cx="0" cy="90" rx="36" ry="5" fill="#2E1E12" opacity="0.22"/>
            <rect x="-32" y="-4" width="64" height="14" rx="3" fill="#2A1F14"/>
            <rect x="-36" y="8" width="72" height="96" rx="6" fill="#FBF8F2" opacity="0.96"/>
            <rect x="-32" y="24" width="64" height="76" rx="3" fill="#8C2B3A"/>
            <rect x="-32" y="24" width="64" height="30" fill="#6A1E2B"/>
            <text y="52" textAnchor="middle" fontFamily="'Jost',sans-serif" fontWeight="300" letterSpacing="1.4" fontSize="6" fill="#FBF8F2">HARMONIZE</text>
            <text y="72" textAnchor="middle" fontFamily="'Allura',cursive" fontSize="12" fill="#FBF8F2">morango</text>
          </g>
        </svg>
      </div>
      <p style={{ fontFamily: 'var(--font-display)', fontStyle: 'italic', fontSize: 19, lineHeight: 1.45, color: 'var(--harm-brown-800)', margin: '0 0 16px' }}>
        "Cada alimento é elaborado com carinho e dedicação, trazendo à mesa uma mescla de texturas, aromas e sabores únicos."
      </p>
      <p style={{ fontSize: 15, lineHeight: 1.65, color: 'var(--harm-brown-700)', margin: '0 0 24px' }}>
        A Harmonize nasceu em Jequié, na Bahia, com a vontade de preservar tradições culinárias que nos remetem à infância. Cada detalhe é feito manualmente — da seleção dos insumos à finalização das embalagens.
      </p>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 12, paddingTop: 20, borderTop: '1px solid var(--border)' }}>
        <div>
          <div style={{ fontFamily: 'var(--font-display)', fontWeight: 500, fontSize: 26, color: 'var(--harm-green-deep)', lineHeight: 1 }}>100%</div>
          <div style={{ fontSize: 11, color: 'var(--harm-brown-700)', marginTop: 6, lineHeight: 1.35 }}>Artesanal, sem atalhos.</div>
        </div>
        <div>
          <div style={{ fontFamily: 'var(--font-display)', fontWeight: 500, fontSize: 26, color: 'var(--harm-orange-deep)', lineHeight: 1 }}>0</div>
          <div style={{ fontSize: 11, color: 'var(--harm-brown-700)', marginTop: 6, lineHeight: 1.35 }}>Conservantes.</div>
        </div>
        <div>
          <div style={{ fontFamily: 'var(--font-script)', fontWeight: 400, fontSize: 28, color: 'var(--harm-berry)', lineHeight: 1 }}>Bahia</div>
          <div style={{ fontSize: 11, color: 'var(--harm-brown-700)', marginTop: 6, lineHeight: 1.35 }}>Jequié, BA.</div>
        </div>
      </div>
    </section>
  );
}

// ---------- Mobile Process ----------
function MobileProcess() {
  const steps = [
    { n: '01', t: 'Seleção', d: 'Frutas colhidas no ponto — da estação, da região.' },
    { n: '02', t: 'Preparo', d: 'Lavagem, corte e pesagem manuais. Do zero, na cozinha.' },
    { n: '03', t: 'Cocção lenta', d: 'Fogo baixo em panelas de fundo grosso. O tempo é o ingrediente.' },
    { n: '04', t: 'Envase', d: 'Vidros esterilizados, selagem a vácuo. Sem conservantes.' },
  ];
  return (
    <section id="processo" style={{ padding: '56px 20px', background: 'var(--harm-brown-900)', color: 'var(--harm-off-white)' }}>
      <div style={{ fontSize: 10, fontWeight: 600, letterSpacing: '0.18em', textTransform: 'uppercase', color: 'var(--harm-orange)', marginBottom: 14 }}>Processo artesanal</div>
      <h2 style={{ fontFamily: 'var(--font-display)', fontWeight: 400, fontSize: 32, lineHeight: 1.05, color: 'var(--harm-off-white)', margin: '0 0 28px', letterSpacing: '-0.015em' }}>
        Quatro etapas, zero pressa.
      </h2>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
        {steps.map((s, i) => (
          <div key={s.n} style={{ display: 'flex', gap: 16, paddingTop: i === 0 ? 0 : 20, borderTop: i === 0 ? 0 : '1px solid rgba(251,248,242,0.14)' }}>
            <div style={{ fontFamily: 'var(--font-display)', fontWeight: 500, fontSize: 38, color: 'var(--harm-orange)', lineHeight: 1, minWidth: 48, opacity: 0.95 }}>{s.n}</div>
            <div>
              <h4 style={{ fontFamily: 'var(--font-display)', fontWeight: 500, fontSize: 19, color: 'var(--harm-off-white)', margin: '0 0 6px' }}>{s.t}</h4>
              <p style={{ fontSize: 14, lineHeight: 1.55, color: 'var(--harm-brown-300)', margin: 0 }}>{s.d}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

// ---------- Mobile Pairings ----------
function MobilePairings() {
  const pairs = [
    { jam: 'Pimenta com abacaxi', with: 'Queijo brie · carnes brancas · tábua de frios', c: 'var(--harm-orange)' },
    { jam: 'Morango com manjericão', with: 'Cheesecake · queijo de cabra · risoto de gorgonzola', c: 'var(--harm-berry)' },
    { jam: 'Geleia de cebola roxa', with: 'Hambúrguer artesanal · pastrami · picanha', c: 'var(--harm-brown-700)' },
  ];
  return (
    <section id="receitas" style={{ padding: '56px 20px', background: 'var(--bg)' }}>
      <div style={{ fontSize: 10, fontWeight: 600, letterSpacing: '0.18em', textTransform: 'uppercase', color: 'var(--harm-brown-700)', marginBottom: 14 }}>Harmonizações</div>
      <h2 style={{ fontFamily: 'var(--font-display)', fontWeight: 400, fontSize: 32, lineHeight: 1.05, color: 'var(--harm-brown-900)', margin: '0 0 14px', letterSpacing: '-0.015em' }}>
        Combinações para sua mesa.
      </h2>
      <p style={{ fontFamily: 'var(--font-display)', fontStyle: 'italic', fontSize: 16, color: 'var(--harm-brown-700)', margin: '0 0 28px' }}>
        Sugestões simples para fazer nossas geleias encontrarem o prato certo.
      </p>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
        {pairs.map(p => (
          <div key={p.jam} style={{ background: 'var(--bg-raised)', border: '1px solid var(--border)', borderRadius: 12, padding: 20, boxShadow: 'var(--shadow-sm)' }}>
            <div style={{ width: 36, height: 3, background: p.c, borderRadius: 2, marginBottom: 14 }}/>
            <h4 style={{ fontFamily: 'var(--font-display)', fontWeight: 500, fontSize: 20, lineHeight: 1.2, color: 'var(--harm-brown-900)', margin: '0 0 10px' }}>{p.jam}</h4>
            <div style={{ fontSize: 10, fontWeight: 700, letterSpacing: '0.16em', textTransform: 'uppercase', color: 'var(--harm-brown-500)', marginBottom: 6 }}>Combina com</div>
            <div style={{ fontSize: 14, lineHeight: 1.55, color: 'var(--harm-brown-700)' }}>{p.with}</div>
          </div>
        ))}
      </div>
    </section>
  );
}

// ---------- Mobile FAQ ----------
function MobileFaq() {
  const [open, setOpen] = useMS(0);
  const qs = [
    { q: 'Vocês entregam para todo o Brasil?', a: 'Sim. Enviamos para todo o território nacional pelos Correios ou transportadora, com embalagem térmica quando necessário. O frete é calculado no atendimento pelo WhatsApp.' },
    { q: 'Por quanto tempo as geleias duram?', a: 'Validade de 12 meses a partir do envase, lacradas em local fresco. Depois de abertas, refrigerar e consumir em até 30 dias.' },
    { q: 'Contém conservantes ou corantes?', a: 'Nenhum. Só fruta, açúcar, especiarias e, em alguns casos, vinagre ou limão. A conservação vem do processo: cocção, envase a quente e selagem a vácuo.' },
    { q: 'Fazem kits para presentes corporativos?', a: 'Sim, a partir de 24 unidades. Rótulos sob medida. Entre em contato pelo WhatsApp.' },
    { q: 'Têm opções sem açúcar?', a: 'Ainda não. Usamos açúcar cristal em quantidade equilibrada, suficiente para conservação e realce do sabor da fruta.' },
  ];
  return (
    <section id="faq" style={{ padding: '56px 20px', background: 'var(--harm-brown-50)' }}>
      <div style={{ fontSize: 10, fontWeight: 600, letterSpacing: '0.18em', textTransform: 'uppercase', color: 'var(--harm-brown-700)', marginBottom: 14 }}>Perguntas frequentes</div>
      <h2 style={{ fontFamily: 'var(--font-display)', fontWeight: 400, fontSize: 32, lineHeight: 1.05, color: 'var(--harm-brown-900)', margin: '0 0 24px', letterSpacing: '-0.015em' }}>
        Dúvidas comuns.
      </h2>
      {qs.map((item, i) => (
        <div key={i} style={{ borderTop: '1px solid var(--border-strong)', borderBottom: i === qs.length - 1 ? '1px solid var(--border-strong)' : 0 }}>
          <button onClick={() => setOpen(open === i ? -1 : i)} style={{
            width: '100%', textAlign: 'left', background: 'transparent', border: 0,
            padding: '18px 0', cursor: 'pointer',
            display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 14,
          }}>
            <span style={{ fontFamily: 'var(--font-display)', fontWeight: 500, fontSize: 17, color: 'var(--harm-brown-900)', lineHeight: 1.25, flex: 1 }}>{item.q}</span>
            <span style={{
              fontSize: 18, color: 'var(--harm-orange-deep)', fontWeight: 300,
              transform: open === i ? 'rotate(45deg)' : 'rotate(0)',
              transition: 'transform 240ms var(--ease-out)', flexShrink: 0,
            }}>+</span>
          </button>
          {open === i && (
            <div style={{ paddingBottom: 18, fontSize: 14.5, lineHeight: 1.65, color: 'var(--harm-brown-700)' }}>
              {item.a}
            </div>
          )}
        </div>
      ))}
    </section>
  );
}

// ---------- Mobile CTA ----------
function MobileCta() {
  return (
    <section id="contato" style={{ padding: '64px 20px', background: 'var(--harm-brown-900)', color: 'var(--harm-off-white)', textAlign: 'center' }}>
      <div style={{ fontFamily: 'var(--font-script)', fontSize: 32, color: 'var(--harm-orange)', lineHeight: 1, marginBottom: 14 }}>
        Leve para sua mesa
      </div>
      <h2 style={{ fontFamily: 'var(--font-display)', fontWeight: 400, fontSize: 38, color: 'var(--harm-off-white)', margin: '0 0 18px', lineHeight: 1.05, letterSpacing: '-0.02em' }}>
        Encomende direto com a gente.
      </h2>
      <p style={{ fontSize: 15, lineHeight: 1.65, color: 'var(--harm-brown-300)', margin: '0 0 28px' }}>
        Atendimento personalizado pelo WhatsApp. Resposta em até 2 horas úteis.
      </p>
      <a href={harmWhatsappLink()} target="_blank" rel="noreferrer" style={{
        display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: 10,
        background: 'var(--harm-green)', color: '#fff', fontWeight: 600, fontSize: 15, letterSpacing: '0.02em',
        padding: '16px 28px', borderRadius: 12, borderBottom: 0, width: '100%', boxSizing: 'border-box',
      }}>
        <WhatsAppIcon size={18}/> Falar no WhatsApp
      </a>
      <div style={{ marginTop: 20, fontSize: 12.5, color: 'var(--harm-brown-300)', letterSpacing: '0.04em' }}>
        contato@harmonizeartesanais.com.br
      </div>
    </section>
  );
}

// ---------- Mobile Footer ----------
function MobileFooter() {
  return (
    <footer data-mobile-footer style={{ background: 'var(--harm-brown-900)', color: 'var(--harm-brown-300)', padding: '40px 20px 28px' }}>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20, alignItems: 'start' }}>
        <div>
          <img src="assets/logo-harmonize-cream.png" alt="Harmonize" style={{ height: 48, display: 'block', marginBottom: 12 }}/>
          <p style={{ fontSize: 12.5, lineHeight: 1.55, margin: '0 0 10px', color: 'var(--harm-brown-300)' }}>
            Alimentos artesanais produzidos em pequenos lotes em Jequié, Bahia.
          </p>
          <div style={{ fontFamily: 'var(--font-script)', fontSize: 18, color: 'var(--harm-orange)', lineHeight: 1.2 }}>
            Arte em combinar melhores sabores.
          </div>
        </div>
        <div style={{ fontSize: 11.5, lineHeight: 1.7 }}>
          <div style={{ fontSize: 10, fontWeight: 700, letterSpacing: '0.14em', textTransform: 'uppercase', color: 'var(--harm-orange)', marginBottom: 10 }}>Contato</div>
          <div style={{ wordBreak: 'break-word' }}>contato@<br/>harmonizeartesanais.com.br</div>
          <div style={{ marginTop: 8 }}>@harmonize.artesanais</div>
          <div style={{ marginTop: 8 }}>WhatsApp · resposta em 2h</div>
        </div>
      </div>
      <div style={{ fontSize: 11, color: 'var(--harm-brown-400)', marginTop: 24, paddingTop: 16, borderTop: '1px solid rgba(251,248,242,0.12)', textAlign: 'center' }}>
        © 2026 Harmonize Alimentos Artesanais · Jequié · BA
      </div>
    </footer>
  );
}

// ---------- Mobile Scroll-up ----------
function MobileScrollUp() {
  const [visible, setVisible] = useMS(false);
  useME(() => {
    const onScroll = () => setVisible((window.scrollY || document.documentElement.scrollTop || 0) > 400);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
  const goTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });
  return (
    <button onClick={goTop} aria-label="Voltar ao topo" style={{
      position: 'fixed', bottom: 80, right: 16, zIndex: 30,
      background: 'var(--harm-brown-900)', color: 'var(--harm-off-white)',
      width: 44, height: 44, borderRadius: '50%', border: 0, cursor: 'pointer',
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      boxShadow: 'var(--shadow-md)',
      opacity: visible ? 1 : 0, pointerEvents: visible ? 'auto' : 'none',
      transform: visible ? 'translateY(0)' : 'translateY(12px)',
      transition: 'all 240ms var(--ease-out)',
    }}>
      <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 19V5"/><path d="m5 12 7-7 7 7"/></svg>
    </button>
  );
}

// ---------- Mobile sticky WhatsApp ----------
function MobileStickyWhatsapp() {
  return (
    <a href={harmWhatsappLink()} target="_blank" rel="noreferrer" aria-label="WhatsApp" style={{
      position: 'fixed', bottom: 16, right: 16, zIndex: 30,
      background: 'var(--harm-green)', color: '#fff', width: 52, height: 52, borderRadius: '50%',
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      boxShadow: 'var(--shadow-lg)', borderBottom: 0,
    }}>
      <WhatsAppIcon size={24} color="#fff"/>
    </a>
  );
}

// ---------- Root ----------
function MobileLanding({ palette = 'green', showStory = true, showProcess = true, showPairings = true, showFaq = true, showFloatingWhatsapp = true }) {
  const [menu, setMenu] = useMS(false);
  return (
    <div data-screen-label="Mobile · Harmonize" style={{
      background: 'var(--bg)', fontFamily: 'var(--font-body)', color: 'var(--fg)',
      width: '100%', maxWidth: '100%', overflowX: 'hidden',
    }}>
      <MobileHeader onOpenMenu={() => setMenu(true)} palette={palette}/>
      <MobileMenu open={menu} onClose={() => setMenu(false)}/>
      <main>
        <MobileHero palette={palette}/>
        <MobileFeatures/>
        <MobileCatalog palette={palette}/>
        {showStory && <MobileStory/>}
        {showProcess && <MobileProcess/>}
        {showPairings && <MobilePairings/>}
        {showFaq && <MobileFaq/>}
        <MobileCta/>
      </main>
      <MobileFooter/>
      {showFloatingWhatsapp && <MobileStickyWhatsapp/>}
      <MobileScrollUp/>
    </div>
  );
}

Object.assign(window, { MobileLanding });
