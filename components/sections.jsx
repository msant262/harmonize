/* global React, HARM_PRODUCTS, HarmJar, HarmOrnament, HarmCurvesMark, HarmLeaf, WhatsAppIcon, harmWhatsappLink,
         EditorialCatalog, FeatureStrip */

// ============================================================
// Shared sections used by all variations
// ============================================================
const { useState: useStateB, useEffect: useEffectB } = React;

// ---------- Story (Nossa história) ----------
function StorySection({ variant = 'A' }) {
  const bg = variant === 'B' ? 'var(--bg-kraft)' : 'var(--bg)';
  return (
    <section id="historia" style={{ padding: '120px 40px', background: bg, borderTop: '1px solid var(--divider)' }}>
      <div style={{ maxWidth: 1200, margin: '0 auto', display: 'grid', gridTemplateColumns: '1fr 1.1fr', gap: 80, alignItems: 'center' }}>
        <div style={{ position: 'relative', aspectRatio: '4/5', borderRadius: variant === 'C' ? 24 : 4, overflow: 'hidden', background: 'linear-gradient(180deg, #EADFC8 0%, #D4BFA3 55%, #9C7A55 100%)', boxShadow: 'var(--shadow-lg)' }}>
          <svg viewBox="0 0 400 500" preserveAspectRatio="xMidYMid slice" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%' }}>
            <defs>
              <pattern id="grain2" width="400" height="12" patternUnits="userSpaceOnUse">
                <path d="M0,6 Q 100,3 200,6 T 400,6" stroke="#7A5838" strokeWidth="0.5" fill="none" opacity="0.22"/>
              </pattern>
              <radialGradient id="spot2" cx="50%" cy="35%" r="55%">
                <stop offset="0%" stopColor="#FBF8F2" stopOpacity="0.4"/>
                <stop offset="100%" stopColor="#FBF8F2" stopOpacity="0"/>
              </radialGradient>
            </defs>
            <rect width="400" height="500" fill="url(#spot2)"/>
            <rect y="340" width="400" height="160" fill="url(#grain2)" opacity="0.7"/>
            <g transform="translate(90 200)">
              <ellipse cx="0" cy="150" rx="52" ry="7" fill="#2E1E12" opacity="0.22"/>
              <rect x="-44" y="-8" width="88" height="20" rx="3" fill="#2A1F14"/>
              <rect x="-48" y="10" width="96" height="138" rx="8" fill="#FBF8F2" opacity="0.96"/>
              <rect x="-44" y="34" width="88" height="110" rx="5" fill="#F26522"/>
              <rect x="-44" y="34" width="88" height="46" fill="#C94F14"/>
              <text y="78" textAnchor="middle" fontFamily="'Jost',sans-serif" fontWeight="300" letterSpacing="1.8" fontSize="8" fill="#FBF8F2">HARMONIZE</text>
              <text y="104" textAnchor="middle" fontFamily="'Allura',cursive" fontSize="16" fill="#FBF8F2">pimenta</text>
            </g>
            <g transform="translate(210 170)">
              <ellipse cx="0" cy="175" rx="58" ry="8" fill="#2E1E12" opacity="0.22"/>
              <rect x="-48" y="-4" width="96" height="22" rx="3" fill="#2A1F14"/>
              <rect x="-52" y="16" width="104" height="160" rx="9" fill="#FBF8F2" opacity="0.96"/>
              <rect x="-48" y="42" width="96" height="128" rx="5" fill="#00A651"/>
              <rect x="-48" y="42" width="96" height="52" fill="#007F3E"/>
              <text y="88" textAnchor="middle" fontFamily="'Jost',sans-serif" fontWeight="300" letterSpacing="1.8" fontSize="8" fill="#FBF8F2">HARMONIZE</text>
              <text y="116" textAnchor="middle" fontFamily="'Allura',cursive" fontSize="18" fill="#FBF8F2">limão</text>
            </g>
            <g transform="translate(310 215)">
              <ellipse cx="0" cy="135" rx="46" ry="6" fill="#2E1E12" opacity="0.22"/>
              <rect x="-40" y="-6" width="80" height="18" rx="3" fill="#2A1F14"/>
              <rect x="-44" y="12" width="88" height="122" rx="7" fill="#FBF8F2" opacity="0.96"/>
              <rect x="-40" y="32" width="80" height="98" rx="4" fill="#8C2B3A"/>
              <rect x="-40" y="32" width="80" height="40" fill="#6A1E2B"/>
              <text y="70" textAnchor="middle" fontFamily="'Jost',sans-serif" fontWeight="300" letterSpacing="1.6" fontSize="7" fill="#FBF8F2">HARMONIZE</text>
              <text y="94" textAnchor="middle" fontFamily="'Allura',cursive" fontSize="14" fill="#FBF8F2">morango</text>
            </g>
          </svg>
          <div style={{ position: 'absolute', bottom: 24, left: 24, background: 'rgba(46,30,18,0.82)', backdropFilter: 'blur(6px)', color: 'var(--harm-off-white)', padding: '10px 16px', borderRadius: 8, fontSize: 10, fontWeight: 700, letterSpacing: '0.14em', textTransform: 'uppercase' }}>Lote 042 · 2026 · Jequié, BA</div>
        </div>
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 14, marginBottom: 20 }}>
            <span style={{ width: 36, height: 1, background: 'var(--harm-orange)' }}/>
            <span style={{ fontSize: 11, fontWeight: 600, letterSpacing: '0.2em', textTransform: 'uppercase', color: 'var(--harm-brown-700)' }}>Nossa história</span>
          </div>
          <h2 style={{ fontFamily: 'var(--font-display)', fontWeight: 400, fontSize: 56, lineHeight: 1.06, color: 'var(--harm-brown-900)', margin: '0 0 28px', letterSpacing: '-0.015em' }}>
            Resgatar o prazer<br/>na alimentação artesanal.
          </h2>
          <p style={{ fontFamily: 'var(--font-display)', fontStyle: 'italic', fontSize: 22, lineHeight: 1.45, color: 'var(--harm-brown-800)', margin: '0 0 20px', maxWidth: 560 }}>
            "Cada alimento é elaborado com carinho e dedicação, trazendo à mesa uma mescla de texturas, aromas e sabores únicos."
          </p>
          <p style={{ fontSize: 16, lineHeight: 1.7, color: 'var(--harm-brown-700)', margin: '0 0 36px', maxWidth: 540 }}>
            A Harmonize nasceu em Jequié, na Bahia, com a vontade de preservar tradições culinárias que nos remetem à infância. Prezamos pela culinária com sabor caseiro — cada detalhe é feito manualmente, desde a seleção dos insumos até a finalização de nossas embalagens.
          </p>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 24, paddingTop: 28, borderTop: '1px solid var(--border)' }}>
            <div><div style={{ fontFamily: 'var(--font-display)', fontWeight: 500, fontSize: 36, color: 'var(--harm-green-deep)', lineHeight: 1 }}>100%</div><div style={{ fontSize: 12, color: 'var(--harm-brown-700)', marginTop: 8, lineHeight: 1.4 }}>Receitas artesanais, sem atalhos.</div></div>
            <div><div style={{ fontFamily: 'var(--font-display)', fontWeight: 500, fontSize: 36, color: 'var(--harm-orange-deep)', lineHeight: 1 }}>0</div><div style={{ fontSize: 12, color: 'var(--harm-brown-700)', marginTop: 8, lineHeight: 1.4 }}>Conservantes ou corantes.</div></div>
            <div><div style={{ fontFamily: 'var(--font-script)', fontWeight: 400, fontSize: 40, color: 'var(--harm-berry)', lineHeight: 1 }}>Bahia</div><div style={{ fontSize: 12, color: 'var(--harm-brown-700)', marginTop: 8, lineHeight: 1.4 }}>Produção em Jequié.</div></div>
          </div>
        </div>
      </div>
    </section>
  );
}

// ---------- Processo artesanal ----------
function ProcessSection({ variant = 'A' }) {
  const steps = [
    { n: '01', t: 'Seleção', d: 'Frutas colhidas no ponto, temperos frescos — sempre da estação, sempre da região quando possível.' },
    { n: '02', t: 'Preparo', d: 'Lavagem, corte e pesagem manuais. Cada receita começa do zero na nossa cozinha.' },
    { n: '03', t: 'Cocção lenta', d: 'Fogo baixo em panelas de fundo grosso. O tempo é o ingrediente que não abreviamos.' },
    { n: '04', t: 'Envase', d: 'Vidros esterilizados, envase a quente, selagem a vácuo. Sem conservantes — só cuidado.' },
  ];
  const bg = variant === 'B' ? 'var(--bg)' : variant === 'C' ? 'var(--harm-brown-900)' : 'var(--harm-brown-50)';
  const fg = variant === 'C' ? 'var(--harm-off-white)' : 'var(--harm-brown-900)';
  const muted = variant === 'C' ? 'var(--harm-brown-300)' : 'var(--harm-brown-700)';
  return (
    <section id="processo" style={{ padding: '120px 40px', background: bg, color: fg }}>
      <div style={{ maxWidth: 1200, margin: '0 auto' }}>
        <div style={{ textAlign: 'center', marginBottom: 72 }}>
          <div style={{ fontSize: 11, fontWeight: 600, letterSpacing: '0.2em', textTransform: 'uppercase', color: variant === 'C' ? 'var(--harm-orange)' : 'var(--harm-orange-deep)', marginBottom: 18 }}>Processo artesanal</div>
          <h2 style={{ fontFamily: 'var(--font-display)', fontWeight: 400, fontSize: 56, lineHeight: 1.05, color: fg, margin: 0, letterSpacing: '-0.015em' }}>
            Quatro etapas,<br/>zero pressa.
          </h2>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 40 }}>
          {steps.map(s => (
            <div key={s.n}>
              <div style={{ fontFamily: 'var(--font-display)', fontWeight: 500, fontSize: 64, color: variant === 'C' ? 'var(--harm-orange)' : 'var(--harm-orange-deep)', lineHeight: 1, marginBottom: 16, opacity: 0.9 }}>{s.n}</div>
              <div style={{ width: 24, height: 1, background: variant === 'C' ? 'rgba(251,248,242,0.3)' : 'var(--border-strong)', marginBottom: 16 }}/>
              <h4 style={{ fontFamily: 'var(--font-display)', fontWeight: 500, fontSize: 24, color: fg, margin: '0 0 10px' }}>{s.t}</h4>
              <p style={{ fontSize: 14, lineHeight: 1.6, color: muted, margin: 0 }}>{s.d}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ---------- Harmonizações ----------
function PairingsSection() {
  const pairs = [
    { jam: 'Pimenta com abacaxi', with: 'Queijo brie · carnes brancas · tábua de frios · cream cheese', c: 'var(--harm-orange)' },
    { jam: 'Morango com manjericão', with: 'Cheesecake · queijo de cabra curado · risoto de gorgonzola · torradas', c: 'var(--harm-berry)' },
    { jam: 'Geleia de cebola roxa', with: 'Hambúrguer artesanal · sanduíche de pastrami · picanha · tábua de queijos', c: 'var(--harm-brown-700)' },
  ];
  return (
    <section id="receitas" style={{ padding: '120px 40px', background: 'var(--bg)' }}>
      <div style={{ maxWidth: 1200, margin: '0 auto' }}>
        <div style={{ textAlign: 'center', marginBottom: 64, maxWidth: 640, marginLeft: 'auto', marginRight: 'auto' }}>
          <div style={{ fontSize: 11, fontWeight: 600, letterSpacing: '0.2em', textTransform: 'uppercase', color: 'var(--harm-brown-700)', marginBottom: 18 }}>Harmonizações</div>
          <h2 style={{ fontFamily: 'var(--font-display)', fontWeight: 400, fontSize: 56, color: 'var(--harm-brown-900)', margin: 0, letterSpacing: '-0.015em', lineHeight: 1.05 }}>
            Combinações para sua mesa.
          </h2>
          <p style={{ fontFamily: 'var(--font-display)', fontStyle: 'italic', fontSize: 19, color: 'var(--harm-brown-700)', margin: '20px auto 0', maxWidth: 520 }}>
            Sugestões simples para fazer nossas geleias encontrarem o prato certo.
          </p>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 24 }}>
          {pairs.map(p => (
            <div key={p.jam} style={{ background: 'var(--bg-raised)', border: '1px solid var(--border)', borderRadius: 4, padding: 36, boxShadow: 'var(--shadow-sm)' }}>
              <div style={{ width: 44, height: 4, background: p.c, borderRadius: 2, marginBottom: 24 }}/>
              <h4 style={{ fontFamily: 'var(--font-display)', fontWeight: 500, fontSize: 26, lineHeight: 1.2, color: 'var(--harm-brown-900)', margin: '0 0 16px' }}>{p.jam}</h4>
              <div style={{ fontSize: 10, fontWeight: 700, letterSpacing: '0.18em', textTransform: 'uppercase', color: 'var(--harm-brown-500)', marginBottom: 8 }}>Combina com</div>
              <div style={{ fontSize: 15, lineHeight: 1.6, color: 'var(--harm-brown-700)' }}>{p.with}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ---------- Depoimentos ----------
function TestimonialsSection({ variant = 'A' }) {
  const quotes = [
    { q: 'A geleia de pimenta com abacaxi transformou minha tábua de queijos. Servi para os amigos e todo mundo perguntou onde comprei.', a: 'Marina L.', c: 'Salvador, BA' },
    { q: 'Sabor de comida de casa da avó. A goiaba rústica tem pedaços inteiros — é um mimo.', a: 'Rafael T.', c: 'Feira de Santana, BA' },
    { q: 'Uso a geleia de cebola roxa em hambúrguer no meu bistrô. Clientes viraram fiéis.', a: 'Chef Paula M.', c: 'Ilhéus, BA' },
  ];
  const bg = variant === 'B' ? 'var(--bg-kraft)' : 'var(--harm-brown-50)';
  return (
    <section style={{ padding: '96px 40px', background: bg }}>
      <div style={{ maxWidth: 1200, margin: '0 auto' }}>
        <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', marginBottom: 56, flexWrap: 'wrap', gap: 24 }}>
          <div>
            <div style={{ fontSize: 11, fontWeight: 600, letterSpacing: '0.2em', textTransform: 'uppercase', color: 'var(--harm-brown-700)', marginBottom: 14 }}>À mesa de quem prova</div>
            <h2 style={{ fontFamily: 'var(--font-display)', fontWeight: 400, fontSize: 48, color: 'var(--harm-brown-900)', margin: 0, letterSpacing: '-0.01em', lineHeight: 1.05 }}>
              Depoimentos que nos fazem continuar.
            </h2>
          </div>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 24 }}>
          {quotes.map((q, i) => (
            <figure key={i} style={{ background: 'var(--bg-raised)', border: '1px solid var(--border)', borderRadius: 4, padding: 36, margin: 0, position: 'relative' }}>
              <div style={{ fontFamily: 'var(--font-display)', fontWeight: 500, fontSize: 64, lineHeight: 0.6, color: 'var(--harm-orange)', position: 'absolute', top: 28, right: 28 }}>"</div>
              <blockquote style={{ fontFamily: 'var(--font-display)', fontStyle: 'italic', fontSize: 18, lineHeight: 1.5, color: 'var(--harm-brown-800)', margin: '0 0 24px' }}>
                {q.q}
              </blockquote>
              <figcaption>
                <div style={{ fontWeight: 600, fontSize: 14, color: 'var(--harm-brown-900)' }}>{q.a}</div>
                <div style={{ fontSize: 12, color: 'var(--harm-brown-600)', marginTop: 2 }}>{q.c}</div>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

// ---------- Onde encontrar ----------
function StockistsSection() {
  const spots = [
    { name: 'Empório Bahia', city: 'Salvador · Rio Vermelho', addr: 'R. da Paciência, 145' },
    { name: 'Mercado Orgânico', city: 'Jequié · Centro', addr: 'Praça Ruy Barbosa, 22' },
    { name: 'Quitanda Rural', city: 'Feira de Santana', addr: 'Av. Getúlio Vargas, 980' },
    { name: 'Delicatessen Oliva', city: 'Ilhéus · Pontal', addr: 'R. Marquês de Paranaguá, 58' },
  ];
  return (
    <section id="onde-encontrar" style={{ padding: '96px 40px', background: 'var(--bg)' }}>
      <div style={{ maxWidth: 1200, margin: '0 auto' }}>
        <div style={{ marginBottom: 48, textAlign: 'center' }}>
          <div style={{ fontSize: 11, fontWeight: 600, letterSpacing: '0.2em', textTransform: 'uppercase', color: 'var(--harm-brown-700)', marginBottom: 14 }}>Onde encontrar</div>
          <h2 style={{ fontFamily: 'var(--font-display)', fontWeight: 400, fontSize: 48, color: 'var(--harm-brown-900)', margin: 0, letterSpacing: '-0.01em', lineHeight: 1.05 }}>
            Na prateleira perto de você.
          </h2>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 20 }}>
          {spots.map(s => (
            <div key={s.name} style={{ padding: '24px 4px', borderTop: '1px solid var(--harm-brown-900)' }}>
              <div style={{ fontFamily: 'var(--font-display)', fontWeight: 500, fontSize: 20, color: 'var(--harm-brown-900)', marginBottom: 6 }}>{s.name}</div>
              <div style={{ fontSize: 13, color: 'var(--harm-brown-700)', marginBottom: 2 }}>{s.city}</div>
              <div style={{ fontSize: 13, color: 'var(--harm-brown-500)' }}>{s.addr}</div>
            </div>
          ))}
        </div>
        <div style={{ textAlign: 'center', marginTop: 40, fontFamily: 'var(--font-display)', fontStyle: 'italic', fontSize: 17, color: 'var(--harm-brown-700)' }}>
          Quer revender? <a href={harmWhatsappLink('Revenda')} target="_blank" rel="noreferrer" style={{ color: 'var(--harm-green-deep)' }}>fale com a gente</a>.
        </div>
      </div>
    </section>
  );
}

// ---------- FAQ ----------
function FaqSection() {
  const [open, setOpen] = useStateB(0);
  const qs = [
    { q: 'Vocês entregam para todo o Brasil?', a: 'Sim. Enviamos para todo o território nacional pelos Correios ou transportadora, com embalagem térmica quando necessário. O frete é calculado no atendimento por WhatsApp.' },
    { q: 'Por quanto tempo as geleias duram?', a: 'Nossas geleias e compotas têm validade de 12 meses a partir da data de envase, desde que mantidas lacradas em local fresco. Após aberto, conservar refrigerado e consumir em até 30 dias.' },
    { q: 'Contém conservantes ou corantes?', a: 'Nenhum. Trabalhamos apenas com fruta, açúcar, especiarias e, em alguns casos, vinagre ou suco de limão. A conservação vem do processo: cocção adequada, envase a quente e selagem a vácuo.' },
    { q: 'Fazem edições personalizadas para presentes corporativos?', a: 'Sim. Montamos kits personalizados com rótulos sob medida a partir de 24 unidades. Entre em contato pelo WhatsApp para receber o catálogo.' },
    { q: 'Têm opções sem açúcar?', a: 'Hoje não trabalhamos com linha diet. Usamos açúcar cristal em quantidade equilibrada, suficiente para a conservação e para realçar o sabor das frutas.' },
  ];
  return (
    <section id="faq" style={{ padding: '96px 40px', background: 'var(--harm-brown-50)' }}>
      <div style={{ maxWidth: 860, margin: '0 auto' }}>
        <div style={{ textAlign: 'center', marginBottom: 56 }}>
          <div style={{ fontSize: 11, fontWeight: 600, letterSpacing: '0.2em', textTransform: 'uppercase', color: 'var(--harm-brown-700)', marginBottom: 14 }}>Perguntas frequentes</div>
          <h2 style={{ fontFamily: 'var(--font-display)', fontWeight: 400, fontSize: 48, color: 'var(--harm-brown-900)', margin: 0, letterSpacing: '-0.01em', lineHeight: 1.05 }}>
            Dúvidas comuns.
          </h2>
        </div>
        {qs.map((item, i) => (
          <div key={i} style={{ borderTop: '1px solid var(--border-strong)', borderBottom: i === qs.length - 1 ? '1px solid var(--border-strong)' : 0 }}>
            <button onClick={() => setOpen(open === i ? -1 : i)} style={{ width: '100%', textAlign: 'left', background: 'transparent', border: 0, padding: '22px 0', cursor: 'pointer', display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 20 }}>
              <span style={{ fontFamily: 'var(--font-display)', fontWeight: 500, fontSize: 22, color: 'var(--harm-brown-900)' }}>{item.q}</span>
              <span style={{ fontSize: 20, color: 'var(--harm-orange-deep)', fontWeight: 300, transform: open === i ? 'rotate(45deg)' : 'rotate(0)', transition: 'transform 240ms var(--ease-out)' }}>+</span>
            </button>
            {open === i && (
              <div style={{ paddingBottom: 22, paddingRight: 40, fontSize: 15, lineHeight: 1.65, color: 'var(--harm-brown-700)' }}>
                {item.a}
              </div>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}

// ---------- Contato / CTA final ----------
function ContactCta({ variant = 'A' }) {
  const bg = variant === 'C' ? 'linear-gradient(135deg, var(--harm-brown-900) 0%, var(--harm-berry-deep) 100%)' : 'var(--harm-brown-900)';
  return (
    <section id="contato" style={{ padding: '120px 40px', background: bg, color: 'var(--harm-off-white)', textAlign: 'center' }}>
      <div style={{ maxWidth: 760, margin: '0 auto' }}>
        <div style={{ fontFamily: 'var(--font-script)', fontSize: 40, color: 'var(--harm-orange)', lineHeight: 1, marginBottom: 20 }}>
          Leve para sua mesa
        </div>
        <h2 style={{ fontFamily: 'var(--font-display)', fontWeight: 400, fontSize: 64, color: 'var(--harm-off-white)', margin: '0 0 24px', lineHeight: 1.02, letterSpacing: '-0.02em' }}>
          Encomende direto com a gente.
        </h2>
        <p style={{ fontSize: 18, lineHeight: 1.65, color: 'var(--harm-brown-300)', maxWidth: 540, margin: '0 auto 40px' }}>
          Atendimento personalizado pelo WhatsApp — tiramos dúvidas, montamos kits e combinamos o envio. Resposta em até 2 horas úteis.
        </p>
        <a href={harmWhatsappLink()} target="_blank" rel="noreferrer" style={{ display: 'inline-flex', alignItems: 'center', gap: 12, background: 'var(--harm-green)', color: '#fff', border: 0, fontFamily: 'var(--font-body)', fontWeight: 600, fontSize: 16, letterSpacing: '0.03em', padding: '18px 36px', borderRadius: 10, borderBottom: 0 }}>
          <WhatsAppIcon size={20}/> Falar no WhatsApp
        </a>
        <div style={{ marginTop: 32, fontSize: 13, color: 'var(--harm-brown-300)', letterSpacing: '0.06em' }}>
          ou escreva · contato@harmonizeartesanais.com.br
        </div>
      </div>
    </section>
  );
}

// ---------- Footer ----------
function SiteFooterShared() {
  return (
    <footer style={{ background: 'var(--harm-brown-900)', color: 'var(--harm-brown-300)', padding: '56px 40px 32px', borderTop: '1px solid rgba(251,248,242,0.08)' }}>
      <div style={{ maxWidth: 1280, margin: '0 auto', display: 'grid', gridTemplateColumns: '1.6fr 1fr 1fr 1fr', gap: 48 }}>
        <div>
          <img src="assets/logo-harmonize-cream.png" alt="Harmonize" style={{ height: 68, display: 'block', marginBottom: 18 }}/>
          <p style={{ fontSize: 13.5, lineHeight: 1.65, maxWidth: 320, color: 'var(--harm-brown-300)' }}>
            Alimentos artesanais produzidos em pequenos lotes na cozinha da família, em Jequié, Bahia.
          </p>
          <div style={{ fontFamily: 'var(--font-script)', fontSize: 22, marginTop: 16, color: 'var(--harm-orange)' }}>
            Arte em combinar melhores sabores.
          </div>
        </div>
        <div>
          <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: '0.18em', textTransform: 'uppercase', color: 'var(--harm-off-white)', marginBottom: 16 }}>Produtos</div>
          {['Geleias', 'Compotas', 'Condimentos', 'Edições sazonais', 'Kits para presente'].map(x => <div key={x} style={{ fontSize: 13.5, lineHeight: 2 }}>{x}</div>)}
        </div>
        <div>
          <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: '0.18em', textTransform: 'uppercase', color: 'var(--harm-off-white)', marginBottom: 16 }}>Harmonize</div>
          {['Nossa história', 'Processo', 'Onde encontrar', 'Imprensa', 'Revenda'].map(x => <div key={x} style={{ fontSize: 13.5, lineHeight: 2 }}>{x}</div>)}
        </div>
        <div>
          <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: '0.18em', textTransform: 'uppercase', color: 'var(--harm-off-white)', marginBottom: 16 }}>Contato</div>
          <div style={{ fontSize: 13.5, lineHeight: 2 }}>contato@harmonizeartesanais.com.br</div>
          <div style={{ fontSize: 13.5, lineHeight: 2 }}>@harmonize.artesanais</div>
          <div style={{ fontSize: 13.5, lineHeight: 2 }}>WhatsApp · resposta em 2h</div>
        </div>
      </div>
      <div style={{ maxWidth: 1280, margin: '48px auto 0', paddingTop: 24, borderTop: '1px solid rgba(251,248,242,0.1)', fontSize: 12, display: 'flex', justifyContent: 'space-between', color: 'var(--harm-brown-400)' }}>
        <div>© 2026 Harmonize Alimentos Artesanais</div>
        <div>Jequié · Bahia · Brasil</div>
      </div>
    </footer>
  );
}

Object.assign(window, { StorySection, ProcessSection, PairingsSection, TestimonialsSection, StockistsSection, FaqSection, ContactCta, SiteFooterShared });
