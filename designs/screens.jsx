// Lano — receipt vault screens
// Premium consumer feel. Warm off-white, deep ink, muted gold + sage accents.

const L = {
  bg: '#F4EFE7',
  card: '#FBF8F2',
  ink: '#1A1F2E',
  ink2: '#3C4252',
  ink3: '#6B6F7B',
  hair: 'rgba(26,31,46,0.08)',
  hair2: 'rgba(26,31,46,0.14)',
  gold: '#9C7B3F',
  goldSoft: '#E8DCC2',
  sage: '#6B8068',
  sageSoft: '#D9E0D4',
  warn: '#A86A3D',
  warnSoft: '#EFD9C4',
  display: '"Fraunces", "Cormorant Garamond", Georgia, serif',
  ui: '"Inter", -apple-system, BlinkMacSystemFont, system-ui, sans-serif',
  mono: '"JetBrains Mono", ui-monospace, "SF Mono", Menlo, monospace',
};

// ─── Tiny line icons (1.5 stroke, 24 box) ─────────────────────
const Icon = ({ d, size = 22, c = 'currentColor', fill = 'none', sw = 1.5 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill={fill} stroke={c} strokeWidth={sw} strokeLinecap="round" strokeLinejoin="round">
    {typeof d === 'string' ? <path d={d}/> : d}
  </svg>
);
const I = {
  scan: <><path d="M4 8V6a2 2 0 0 1 2-2h2"/><path d="M16 4h2a2 2 0 0 1 2 2v2"/><path d="M20 16v2a2 2 0 0 1-2 2h-2"/><path d="M8 20H6a2 2 0 0 1-2-2v-2"/><path d="M7 12h10"/></>,
  shield: <path d="M12 3 4 6v6c0 4.5 3.2 8.4 8 9 4.8-.6 8-4.5 8-9V6l-8-3Z"/>,
  bell: <><path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a2 2 0 0 0 3.4 0"/></>,
  plus: <><path d="M12 5v14"/><path d="M5 12h14"/></>,
  search: <><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></>,
  arrowR: <><path d="M5 12h14"/><path d="m13 5 7 7-7 7"/></>,
  chev: <path d="m9 6 6 6-6 6"/>,
  back: <path d="m15 6-6 6 6 6"/>,
  more: <><circle cx="5" cy="12" r="1"/><circle cx="12" cy="12" r="1"/><circle cx="19" cy="12" r="1"/></>,
  edit: <><path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 1 1 3 3L7 19l-4 1 1-4 12.5-12.5Z"/></>,
  image: <><rect x="3" y="3" width="18" height="18" rx="3"/><circle cx="9" cy="9" r="1.5"/><path d="m21 15-5-5L5 21"/></>,
  flash: <path d="M13 2 4 14h7l-1 8 9-12h-7l1-8Z"/>,
  flip: <><path d="M21 12a9 9 0 1 1-3-6.7"/><path d="M21 4v5h-5"/></>,
  check: <path d="m5 12 5 5L20 7"/>,
  clock: <><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></>,
  receipt: <><path d="M5 3h14v18l-3-2-3 2-3-2-3 2-2-2V3Z"/><path d="M8 8h8M8 12h8M8 16h5"/></>,
  home: <><path d="M3 11 12 4l9 7"/><path d="M5 10v10h14V10"/></>,
  vault: <><rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="13" cy="12" r="3"/><path d="M13 12v0M7 8v8"/></>,
  user: <><circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/></>,
  upload: <><path d="M12 16V4"/><path d="m6 10 6-6 6 6"/><path d="M4 20h16"/></>,
  spark: <path d="M12 3v4M12 17v4M3 12h4M17 12h4M5.6 5.6l2.8 2.8M15.6 15.6l2.8 2.8M5.6 18.4l2.8-2.8M15.6 8.4l2.8-2.8"/>,
  store: <><path d="M3 9h18l-1-5H4L3 9Z"/><path d="M5 9v11h14V9"/><path d="M9 20v-6h6v6"/></>,
  calendar: <><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M8 3v4M16 3v4M3 11h18"/></>,
};

// ─── Shared bits ─────────────────────────────────────────────
const Pill = ({ tone = 'neutral', children, style }) => {
  const tones = {
    neutral: { bg: 'rgba(26,31,46,0.06)', fg: L.ink2, br: 'transparent' },
    gold:    { bg: '#F1E7CF', fg: '#7A5E2A', br: 'transparent' },
    sage:    { bg: L.sageSoft, fg: '#3F5340', br: 'transparent' },
    warn:    { bg: L.warnSoft, fg: '#7A4422', br: 'transparent' },
  }[tone];
  return (
    <span style={{
      display: 'inline-flex', alignItems: 'center', gap: 5,
      padding: '4px 9px', borderRadius: 999,
      background: tones.bg, color: tones.fg,
      fontFamily: L.ui, fontSize: 11, fontWeight: 600, letterSpacing: 0.1,
      ...style,
    }}>{children}</span>
  );
};

const Logo = ({ size = 18, c = L.ink }) => (
  <span style={{
    fontFamily: L.display, fontWeight: 500, fontSize: size, letterSpacing: -0.4,
    color: c, fontStyle: 'italic',
  }}>Lano</span>
);

const Mark = ({ size = 26 }) => (
  <div style={{
    width: size, height: size, borderRadius: 8,
    background: L.ink, color: L.bg,
    display: 'flex', alignItems: 'center', justifyContent: 'center',
    fontFamily: L.display, fontStyle: 'italic', fontWeight: 500,
    fontSize: size * 0.62, paddingBottom: 1,
    boxShadow: '0 1px 2px rgba(0,0,0,0.18), inset 0 1px 0 rgba(255,255,255,0.08)',
  }}>L</div>
);

// ─── Receipt thumbnail (subtly textured placeholder) ─────────
const ReceiptThumb = ({ tint = '#E8DCC2', label = '', w = 44, h = 56 }) => (
  <div style={{
    width: w, height: h, borderRadius: 8, position: 'relative', overflow: 'hidden',
    background: `repeating-linear-gradient(180deg, ${tint} 0 6px, ${shade(tint, -4)} 6px 7px)`,
    border: `1px solid ${L.hair2}`, flexShrink: 0,
    boxShadow: 'inset 0 0 0 1px rgba(255,255,255,0.5)',
  }}>
    <div style={{
      position: 'absolute', left: 6, top: 8, right: 6, height: 4, borderRadius: 1,
      background: 'rgba(26,31,46,0.35)',
    }}/>
    <div style={{
      position: 'absolute', left: 6, top: 16, right: 14, height: 2, borderRadius: 1,
      background: 'rgba(26,31,46,0.18)',
    }}/>
    <div style={{
      position: 'absolute', left: 6, top: 22, right: 20, height: 2, borderRadius: 1,
      background: 'rgba(26,31,46,0.18)',
    }}/>
    <div style={{
      position: 'absolute', left: 6, bottom: 8, right: 6, height: 3, borderRadius: 1,
      background: 'rgba(26,31,46,0.28)',
    }}/>
  </div>
);
function shade(hex, pct) {
  // simple darken/lighten
  const n = parseInt(hex.slice(1), 16);
  let r = (n >> 16) & 255, g = (n >> 8) & 255, b = n & 255;
  r = Math.max(0, Math.min(255, r + pct));
  g = Math.max(0, Math.min(255, g + pct));
  b = Math.max(0, Math.min(255, b + pct));
  return '#' + ((1 << 24) | (r << 16) | (g << 8) | b).toString(16).slice(1);
}

// ─── Phone shell — wraps content with status bar + home indicator ───
const Phone = ({ children, bg = L.bg }) => (
  <div style={{
    width: 390, height: 844, background: bg, position: 'relative',
    fontFamily: L.ui, color: L.ink, overflow: 'hidden',
    display: 'flex', flexDirection: 'column',
  }}>
    {/* Status bar */}
    <div style={{
      height: 54, padding: '18px 28px 0', display: 'flex',
      justifyContent: 'space-between', alignItems: 'center',
      fontFamily: '-apple-system, system-ui', fontWeight: 600, fontSize: 15,
      flexShrink: 0,
    }}>
      <span>9:41</span>
      <div style={{ display: 'flex', gap: 6, alignItems: 'center' }}>
        <svg width="18" height="11" viewBox="0 0 18 11"><g fill={L.ink}>
          <rect x="0" y="7" width="3" height="4" rx="0.6"/>
          <rect x="5" y="4" width="3" height="7" rx="0.6"/>
          <rect x="10" y="2" width="3" height="9" rx="0.6"/>
          <rect x="15" y="0" width="3" height="11" rx="0.6"/>
        </g></svg>
        <svg width="16" height="11" viewBox="0 0 16 11" fill={L.ink}>
          <path d="M8 3a7 7 0 0 1 5 2l1-1a8.5 8.5 0 0 0-12 0l1 1a7 7 0 0 1 5-2Z"/>
          <path d="M8 6a4 4 0 0 1 3 1l1-1a5.5 5.5 0 0 0-8 0l1 1a4 4 0 0 1 3-1Z"/>
          <circle cx="8" cy="9.5" r="1.3"/>
        </svg>
        <svg width="25" height="11" viewBox="0 0 25 11">
          <rect x="0.5" y="0.5" width="21" height="10" rx="2.5" stroke={L.ink} strokeOpacity="0.4" fill="none"/>
          <rect x="2" y="2" width="18" height="7" rx="1.5" fill={L.ink}/>
          <path d="M23 4v3c.7-.2 1.2-.9 1.2-1.5S23.7 4.2 23 4Z" fill={L.ink} fillOpacity="0.4"/>
        </svg>
      </div>
    </div>
    <div style={{ flex: 1, minHeight: 0, position: 'relative' }}>
      {children}
    </div>
    {/* Home indicator */}
    <div style={{
      position: 'absolute', left: 0, right: 0, bottom: 8,
      display: 'flex', justifyContent: 'center', pointerEvents: 'none',
    }}>
      <div style={{ width: 134, height: 5, borderRadius: 3, background: L.ink, opacity: 0.85 }}/>
    </div>
  </div>
);

// ─── Bottom tab bar ───────────────────────────────────────────
const TabBar = ({ active = 'vault' }) => (
  <div style={{
    position: 'absolute', left: 16, right: 16, bottom: 22,
    height: 64, borderRadius: 22,
    background: 'rgba(251,248,242,0.92)',
    backdropFilter: 'blur(20px) saturate(160%)',
    WebkitBackdropFilter: 'blur(20px) saturate(160%)',
    border: `1px solid ${L.hair}`,
    boxShadow: '0 12px 28px -10px rgba(26,31,46,0.18), 0 2px 6px rgba(26,31,46,0.05)',
    display: 'flex', alignItems: 'center', justifyContent: 'space-around',
    padding: '0 14px',
  }}>
    {[
      { k: 'vault', label: 'Vault', icon: I.vault },
      { k: 'scan',  label: 'Scan',  icon: I.scan, primary: true },
      { k: 'you',   label: 'You',   icon: I.user },
    ].map(t => {
      if (t.primary) return (
        <div key={t.k} style={{
          width: 52, height: 52, borderRadius: 16, background: L.ink, color: L.bg,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          boxShadow: '0 6px 14px -4px rgba(26,31,46,0.45)',
        }}>
          <Icon d={t.icon} size={22} c={L.bg}/>
        </div>
      );
      const on = active === t.k;
      return (
        <div key={t.k} style={{
          display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 2,
          color: on ? L.ink : L.ink3, padding: '6px 14px',
        }}>
          <Icon d={t.icon} size={22} c={on ? L.ink : L.ink3} sw={on ? 1.7 : 1.5}/>
          <span style={{ fontSize: 10, fontWeight: 600, letterSpacing: 0.2 }}>{t.label}</span>
        </div>
      );
    })}
  </div>
);

// ─────────────────────────────────────────────────────────────
//  SCREEN 1A — VAULT / HOME (filled)
// ─────────────────────────────────────────────────────────────
const ScreenVault = () => {
  const recents = [
    { store: 'Aesop', cat: 'Skincare', amt: '84.00', date: 'Today',     warranty: null,  tint: '#E5DCC8' },
    { store: 'Apple Store', cat: 'AirPods Pro', amt: '249.00', date: 'Yesterday', warranty: { kind: 'sage', label: '1y warranty' }, tint: '#E2E5E8' },
    { store: 'Muji', cat: 'Home goods', amt: '37.40', date: '2 days ago', warranty: { kind: 'warn', label: 'Return ends in 4d' }, tint: '#EAE6DD' },
    { store: 'Sonos', cat: 'Era 100',  amt: '249.00', date: 'Apr 28',   warranty: { kind: 'sage', label: '2y warranty' }, tint: '#D9D5CD' },
    { store: 'Uniqlo', cat: '3 items', amt: '78.90', date: 'Apr 24',   warranty: null, tint: '#E8DDC8' },
  ];
  return (
    <Phone>
      <div style={{ height: '100%', overflow: 'hidden', display: 'flex', flexDirection: 'column' }}>
        {/* Top bar */}
        <div style={{ padding: '6px 24px 8px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <Mark size={28}/>
            <Logo size={22}/>
          </div>
          <div style={{ display: 'flex', gap: 6 }}>
            <button style={iconBtn}><Icon d={I.search} size={20} c={L.ink2}/></button>
            <button style={iconBtn}>
              <Icon d={I.bell} size={20} c={L.ink2}/>
              <span style={{ position: 'absolute', top: 9, right: 9, width: 7, height: 7, borderRadius: 999, background: L.gold, border: `1.5px solid ${L.bg}` }}/>
            </button>
          </div>
        </div>

        {/* Greeting */}
        <div style={{ padding: '14px 24px 18px' }}>
          <div style={{ fontSize: 13, color: L.ink3, fontWeight: 500, letterSpacing: 0.2 }}>Tuesday, May 5</div>
          <h1 style={{
            margin: '4px 0 0', fontFamily: L.display, fontWeight: 400,
            fontSize: 30, lineHeight: 1.1, letterSpacing: -0.6, color: L.ink,
          }}>Your vault, <em style={{ fontStyle: 'italic', color: L.ink2 }}>Mira.</em></h1>
        </div>

        {/* Summary card */}
        <div style={{ padding: '0 16px' }}>
          <div style={{
            background: L.card, border: `1px solid ${L.hair}`, borderRadius: 24,
            padding: '20px 20px 18px',
            boxShadow: '0 1px 0 rgba(255,255,255,0.6) inset, 0 12px 28px -16px rgba(26,31,46,0.18), 0 2px 4px rgba(26,31,46,0.04)',
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 }}>
              <span style={{ fontSize: 12, letterSpacing: 1.2, color: L.ink3, fontWeight: 600, textTransform: 'uppercase' }}>Protected this year</span>
              <Pill tone="gold"><Icon d={I.shield} size={11} c="#7A5E2A"/> Vault active</Pill>
            </div>
            <div style={{ display: 'flex', alignItems: 'baseline', gap: 8 }}>
              <span style={{ fontFamily: L.display, fontWeight: 400, fontSize: 44, letterSpacing: -1.5, lineHeight: 1, color: L.ink }}>$3,824</span>
              <span style={{ fontSize: 14, color: L.ink3, fontWeight: 500 }}>.60</span>
            </div>
            <div style={{ height: 1, background: L.hair, margin: '18px 0 14px' }}/>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 8 }}>
              {[
                { n: '47',  l: 'Receipts',     sub: 'this year' },
                { n: '12',  l: 'Warranties',   sub: 'active' },
                { n: '2',   l: 'Expiring',     sub: 'this week', tone: 'warn' },
              ].map((s,i) => (
                <div key={i} style={{ paddingLeft: i ? 14 : 0, borderLeft: i ? `1px solid ${L.hair}` : 'none' }}>
                  <div style={{ display: 'flex', alignItems: 'baseline', gap: 4 }}>
                    <span style={{ fontFamily: L.display, fontSize: 22, fontWeight: 400, color: s.tone === 'warn' ? L.warn : L.ink, letterSpacing: -0.3 }}>{s.n}</span>
                  </div>
                  <div style={{ fontSize: 12, color: L.ink2, fontWeight: 600, marginTop: 2 }}>{s.l}</div>
                  <div style={{ fontSize: 11, color: L.ink3, marginTop: 1 }}>{s.sub}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Primary CTA — split: Scan + Manual */}
        <div style={{ padding: '16px 16px 6px', display: 'flex', gap: 8 }}>
          <button style={{
            flex: 1, height: 56, borderRadius: 18, border: 'none',
            background: L.ink, color: L.bg,
            fontFamily: L.ui, fontSize: 15, fontWeight: 600, letterSpacing: 0.1,
            display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 10,
            boxShadow: '0 8px 18px -8px rgba(26,31,46,0.55), inset 0 1px 0 rgba(255,255,255,0.08)',
            cursor: 'pointer',
          }}>
            <Icon d={I.scan} size={20} c={L.bg}/>
            Scan a receipt
          </button>
          <button title="Enter manually" style={{
            width: 56, height: 56, borderRadius: 18,
            background: 'transparent', border: `1px solid ${L.hair2}`, color: L.ink,
            display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer',
          }}>
            <Icon d={I.edit} size={20} c={L.ink}/>
          </button>
        </div>

        {/* Recents */}
        <div style={{ flex: 1, minHeight: 0, overflow: 'auto', padding: '18px 24px 140px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: 12 }}>
            <h2 style={{ margin: 0, fontFamily: L.ui, fontSize: 13, fontWeight: 600, letterSpacing: 1.2, color: L.ink3, textTransform: 'uppercase' }}>Recent</h2>
            <span style={{ fontSize: 12, color: L.ink2, fontWeight: 600 }}>See all</span>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
            {recents.map((r, i) => (
              <div key={i} style={{
                display: 'flex', alignItems: 'center', gap: 14,
                padding: '14px 4px',
                borderBottom: i < recents.length - 1 ? `1px solid ${L.hair}` : 'none',
              }}>
                <ReceiptThumb tint={r.tint}/>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', gap: 8 }}>
                    <span style={{ fontSize: 15, fontWeight: 600, color: L.ink, letterSpacing: -0.1 }}>{r.store}</span>
                    <span style={{ fontFamily: L.display, fontSize: 16, color: L.ink, fontWeight: 400, letterSpacing: -0.3 }}>${r.amt}</span>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 4, gap: 8 }}>
                    <span style={{ fontSize: 12, color: L.ink3 }}>{r.cat} · {r.date}</span>
                    {r.warranty && (
                      <Pill tone={r.warranty.kind}>
                        {r.warranty.kind === 'sage' && <Icon d={I.shield} size={10} c="#3F5340"/>}
                        {r.warranty.kind === 'warn' && <Icon d={I.clock} size={10} c="#7A4422"/>}
                        {r.warranty.label}
                      </Pill>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
      <TabBar active="vault"/>
    </Phone>
  );
};

const iconBtn = {
  width: 38, height: 38, borderRadius: 12,
  background: 'transparent', border: 'none', cursor: 'pointer',
  display: 'flex', alignItems: 'center', justifyContent: 'center',
  position: 'relative',
};

// ─────────────────────────────────────────────────────────────
//  SCREEN 1B — VAULT EMPTY STATE
// ─────────────────────────────────────────────────────────────
const ScreenVaultEmpty = () => (
  <Phone>
    <div style={{ height: '100%', overflow: 'hidden', display: 'flex', flexDirection: 'column' }}>
      <div style={{ padding: '6px 24px 8px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <Mark size={28}/><Logo size={22}/>
        </div>
        <div style={{ display: 'flex', gap: 6 }}>
          <button style={iconBtn}><Icon d={I.search} size={20} c={L.ink2}/></button>
          <button style={iconBtn}><Icon d={I.bell} size={20} c={L.ink2}/></button>
        </div>
      </div>

      <div style={{ flex: 1, minHeight: 0, padding: '24px 24px 140px', display: 'flex', flexDirection: 'column' }}>
        <div style={{ fontSize: 13, color: L.ink3, fontWeight: 500, letterSpacing: 0.2 }}>Welcome to Lano</div>
        <h1 style={{
          margin: '4px 0 0', fontFamily: L.display, fontWeight: 400,
          fontSize: 30, lineHeight: 1.1, letterSpacing: -0.6, color: L.ink, maxWidth: 280,
        }}>Every purchase, <em style={{ fontStyle: 'italic' }}>protected.</em></h1>

        {/* Empty vault visual */}
        <div style={{
          marginTop: 36, alignSelf: 'center',
          width: 220, height: 240, position: 'relative',
        }}>
          {/* Stacked receipt placeholders fanned */}
          {[
            { rot: -8,  ty: 22, tx: -36, tint: '#E5DCC8' },
            { rot: 4,   ty: 10, tx: 0,   tint: '#EFE7D5' },
            { rot: -2,  ty: 0,  tx: 28,  tint: L.card },
          ].map((p, i) => (
            <div key={i} style={{
              position: 'absolute', left: '50%', top: 0,
              transform: `translateX(${p.tx - 70}px) translateY(${p.ty}px) rotate(${p.rot}deg)`,
              width: 140, height: 200,
              background: p.tint, border: `1px solid ${L.hair2}`, borderRadius: 14,
              boxShadow: '0 12px 28px -10px rgba(26,31,46,0.18), 0 2px 4px rgba(26,31,46,0.05)',
              padding: 18,
            }}>
              <div style={{ height: 8, background: 'rgba(26,31,46,0.55)', borderRadius: 1, marginBottom: 14, width: '60%' }}/>
              <div style={{ height: 3, background: 'rgba(26,31,46,0.18)', borderRadius: 1, marginBottom: 8 }}/>
              <div style={{ height: 3, background: 'rgba(26,31,46,0.18)', borderRadius: 1, marginBottom: 8, width: '85%' }}/>
              <div style={{ height: 3, background: 'rgba(26,31,46,0.18)', borderRadius: 1, marginBottom: 8, width: '70%' }}/>
              {i === 2 && (
                <div style={{
                  position: 'absolute', right: -10, top: -10,
                  width: 36, height: 36, borderRadius: 999, background: L.ink, color: L.bg,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  boxShadow: '0 6px 14px -4px rgba(26,31,46,0.45)',
                }}>
                  <Icon d={I.shield} size={18} c={L.bg}/>
                </div>
              )}
            </div>
          ))}
        </div>

        <div style={{ textAlign: 'center', padding: '0 12px', marginTop: 8 }}>
          <h3 style={{ margin: 0, fontFamily: L.display, fontWeight: 400, fontSize: 22, letterSpacing: -0.4, color: L.ink }}>Your vault is empty</h3>
          <p style={{ margin: '8px 0 0', fontSize: 14, lineHeight: 1.5, color: L.ink3, maxWidth: 280, marginInline: 'auto' }}>
            Scan your first receipt and Lano will keep it safe — with warranty and return reminders, automatically.
          </p>
        </div>

        <div style={{ marginTop: 'auto', display: 'flex', flexDirection: 'column', gap: 10 }}>
          <button style={{
            width: '100%', height: 56, borderRadius: 18, border: 'none',
            background: L.ink, color: L.bg, fontFamily: L.ui, fontSize: 15, fontWeight: 600,
            display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 10,
            boxShadow: '0 8px 18px -8px rgba(26,31,46,0.55)', cursor: 'pointer',
          }}>
            <Icon d={I.scan} size={20} c={L.bg}/> Scan your first receipt
          </button>
          <button style={{
            width: '100%', height: 48, borderRadius: 14, border: `1px solid ${L.hair2}`,
            background: 'transparent', color: L.ink2, fontFamily: L.ui, fontSize: 14, fontWeight: 600,
            display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8, cursor: 'pointer',
          }}>
            <Icon d={I.upload} size={17} c={L.ink2}/> Import from email
          </button>
        </div>
      </div>
    </div>
    <TabBar active="vault"/>
  </Phone>
);

// ─────────────────────────────────────────────────────────────
//  SCREEN 2 — SCAN RECEIPT
// ─────────────────────────────────────────────────────────────
const ScreenScan = () => (
  <Phone bg="#0E1119">
    <div style={{ position: 'absolute', inset: 0, color: '#fff', fontFamily: L.ui }}>
      {/* Re-render status bar in light */}
      <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 54, padding: '18px 28px 0', display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontWeight: 600, fontSize: 15, color: '#fff', zIndex: 5, fontFamily: '-apple-system, system-ui' }}>
        <span>9:41</span>
        <div style={{ display: 'flex', gap: 6 }}>
          <svg width="18" height="11" viewBox="0 0 18 11"><g fill="#fff">
            <rect x="0" y="7" width="3" height="4" rx="0.6"/>
            <rect x="5" y="4" width="3" height="7" rx="0.6"/>
            <rect x="10" y="2" width="3" height="9" rx="0.6"/>
            <rect x="15" y="0" width="3" height="11" rx="0.6"/>
          </g></svg>
          <svg width="16" height="11" viewBox="0 0 16 11" fill="#fff">
            <path d="M8 3a7 7 0 0 1 5 2l1-1a8.5 8.5 0 0 0-12 0l1 1a7 7 0 0 1 5-2Z"/>
            <path d="M8 6a4 4 0 0 1 3 1l1-1a5.5 5.5 0 0 0-8 0l1 1a4 4 0 0 1 3-1Z"/>
            <circle cx="8" cy="9.5" r="1.3"/>
          </svg>
          <svg width="25" height="11" viewBox="0 0 25 11">
            <rect x="0.5" y="0.5" width="21" height="10" rx="2.5" stroke="#fff" strokeOpacity="0.5" fill="none"/>
            <rect x="2" y="2" width="18" height="7" rx="1.5" fill="#fff"/>
          </svg>
        </div>
      </div>

      {/* Camera "viewfinder" — dark with subtle imagery */}
      <div style={{
        position: 'absolute', inset: 0,
        background: `radial-gradient(120% 80% at 50% 30%, #1A1F2E 0%, #0E1119 60%, #07080D 100%)`,
      }}/>

      {/* Top controls */}
      <div style={{ position: 'absolute', top: 60, left: 0, right: 0, padding: '0 20px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', zIndex: 4 }}>
        <button style={{ ...glassBtn, color: '#fff' }}>
          <Icon d={I.back} size={20} c="#fff"/>
        </button>
        <div style={{
          padding: '8px 14px', borderRadius: 999,
          background: 'rgba(255,255,255,0.1)',
          backdropFilter: 'blur(20px)', WebkitBackdropFilter: 'blur(20px)',
          border: '1px solid rgba(255,255,255,0.14)',
          color: '#fff', fontSize: 13, fontWeight: 600, letterSpacing: 0.2,
          display: 'flex', alignItems: 'center', gap: 8,
        }}>
          <span style={{ width: 6, height: 6, borderRadius: 999, background: L.sage, boxShadow: '0 0 0 4px rgba(107,128,104,0.25)' }}/>
          Auto-detecting
        </div>
        <button style={{ ...glassBtn, color: '#fff' }}>
          <Icon d={I.flash} size={18} c="#fff"/>
        </button>
      </div>

      {/* Center: receipt frame */}
      <div style={{ position: 'absolute', inset: '120px 36px 240px', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
        <div style={{ position: 'relative', width: '100%', flex: 1 }}>
          {/* Receipt-shaped target with paper preview */}
          <div style={{
            position: 'absolute', inset: '8px 22px',
            background: '#F4EFE7',
            borderRadius: 4,
            transform: 'rotate(-2deg)',
            boxShadow: '0 30px 60px -10px rgba(0,0,0,0.6), 0 8px 20px rgba(0,0,0,0.35)',
            opacity: 0.92,
          }}>
            {/* Faux receipt content */}
            <div style={{ padding: 18, fontFamily: L.mono, color: 'rgba(26,31,46,0.85)', fontSize: 9, lineHeight: 1.5 }}>
              <div style={{ textAlign: 'center', fontFamily: L.ui, fontSize: 13, fontWeight: 700, letterSpacing: 1.5, marginBottom: 8 }}>APPLE STORE</div>
              <div style={{ textAlign: 'center', fontSize: 8, color: 'rgba(26,31,46,0.5)', marginBottom: 14 }}>Regent Street · London</div>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 4 }}><span>AirPods Pro 2</span><span>249.00</span></div>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 4 }}><span>AppleCare+</span><span>29.00</span></div>
              <div style={{ borderTop: '1px dashed rgba(26,31,46,0.3)', margin: '10px 0' }}/>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 700 }}><span>TOTAL</span><span>£278.00</span></div>
              <div style={{ marginTop: 10, fontSize: 8, color: 'rgba(26,31,46,0.5)' }}>VISA ····4129</div>
              <div style={{ marginTop: 10, fontSize: 8, color: 'rgba(26,31,46,0.5)', textAlign: 'center', letterSpacing: 1 }}>05 · 05 · 2026  ·  09:41</div>
            </div>
          </div>

          {/* Corner marks */}
          {[
            { t: 0,    l: 0,    r: 'auto', b: 'auto', rot: 0 },
            { t: 0,    r: 0,    l: 'auto', b: 'auto', rot: 90 },
            { b: 0,    r: 0,    l: 'auto', t: 'auto', rot: 180 },
            { b: 0,    l: 0,    r: 'auto', t: 'auto', rot: 270 },
          ].map((p, i) => (
            <div key={i} style={{
              position: 'absolute', top: p.t, left: p.l, right: p.r, bottom: p.b,
              transform: `rotate(${p.rot}deg)`,
              width: 32, height: 32,
            }}>
              <div style={{ position: 'absolute', top: 0, left: 0, width: 2, height: 22, background: L.gold, borderRadius: 1 }}/>
              <div style={{ position: 'absolute', top: 0, left: 0, width: 22, height: 2, background: L.gold, borderRadius: 1 }}/>
            </div>
          ))}
        </div>

        {/* Instruction */}
        <div style={{ marginTop: 24, textAlign: 'center', maxWidth: 280 }}>
          <div style={{ fontFamily: L.display, fontSize: 22, fontWeight: 400, letterSpacing: -0.3, color: '#fff', fontStyle: 'italic' }}>
            Hold steady
          </div>
          <div style={{ marginTop: 6, fontSize: 13, color: 'rgba(255,255,255,0.6)', lineHeight: 1.45 }}>
            Fit the entire receipt within the frame. We'll capture it the moment it's clear.
          </div>
        </div>
      </div>

      {/* Bottom dock — modes + capture + gallery */}
      <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, padding: '0 24px 36px' }}>
        {/* mode chips */}
        <div style={{ display: 'flex', justifyContent: 'center', gap: 24, marginBottom: 26, fontSize: 12, fontWeight: 600, letterSpacing: 1.5, textTransform: 'uppercase' }}>
          <span style={{ color: 'rgba(255,255,255,0.5)' }}>Email</span>
          <span style={{ color: '#fff', position: 'relative' }}>
            Receipt
            <span style={{ position: 'absolute', left: '50%', bottom: -8, transform: 'translateX(-50%)', width: 4, height: 4, borderRadius: 999, background: L.gold }}/>
          </span>
          <span style={{ color: 'rgba(255,255,255,0.5)' }}>Multi-page</span>
        </div>

        {/* Enter manually link */}
        <div style={{ textAlign: 'center', marginBottom: 16 }}>
          <span style={{ fontSize: 13, color: 'rgba(255,255,255,0.7)', fontWeight: 600, borderBottom: '1px dotted rgba(255,255,255,0.4)', paddingBottom: 1 }}>
            Or enter manually
          </span>
        </div>

        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '0 8px' }}>
          {/* gallery */}
          <button style={{
            width: 52, height: 52, borderRadius: 14, border: 'none', cursor: 'pointer',
            background: '#1F2330', color: '#fff',
            display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 2,
            border: '1px solid rgba(255,255,255,0.08)',
          }}>
            <Icon d={I.image} size={20} c="#fff"/>
          </button>

          {/* capture */}
          <button style={{
            width: 78, height: 78, borderRadius: 999, border: 'none', cursor: 'pointer',
            background: 'transparent', position: 'relative',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}>
            <div style={{ position: 'absolute', inset: 0, borderRadius: 999, border: '3px solid rgba(255,255,255,0.85)' }}/>
            <div style={{ width: 62, height: 62, borderRadius: 999, background: '#fff', boxShadow: '0 4px 20px rgba(255,255,255,0.18)' }}/>
          </button>

          {/* flip */}
          <button style={{
            width: 52, height: 52, borderRadius: 14, border: 'none', cursor: 'pointer',
            background: '#1F2330', color: '#fff',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            border: '1px solid rgba(255,255,255,0.08)',
          }}>
            <Icon d={I.flip} size={20} c="#fff"/>
          </button>
        </div>
      </div>

      {/* Home indicator */}
      <div style={{
        position: 'absolute', left: 0, right: 0, bottom: 8,
        display: 'flex', justifyContent: 'center', pointerEvents: 'none', zIndex: 5,
      }}>
        <div style={{ width: 134, height: 5, borderRadius: 3, background: '#fff', opacity: 0.85 }}/>
      </div>
    </div>
  </Phone>
);

const glassBtn = {
  width: 40, height: 40, borderRadius: 999,
  background: 'rgba(255,255,255,0.1)',
  backdropFilter: 'blur(20px)', WebkitBackdropFilter: 'blur(20px)',
  border: '1px solid rgba(255,255,255,0.14)',
  display: 'flex', alignItems: 'center', justifyContent: 'center',
  cursor: 'pointer',
};

// ─────────────────────────────────────────────────────────────
//  SCREEN 3 — RECEIPT DETAIL
// ─────────────────────────────────────────────────────────────
const ScreenDetail = () => (
  <Phone>
    <div style={{ height: '100%', overflow: 'hidden', display: 'flex', flexDirection: 'column' }}>
      {/* Top bar */}
      <div style={{ padding: '6px 16px 8px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <button style={iconBtn}><Icon d={I.back} size={22} c={L.ink}/></button>
        <span style={{ fontFamily: L.ui, fontSize: 13, fontWeight: 600, color: L.ink2, letterSpacing: 0.4 }}>Receipt</span>
        <div style={{ display: 'flex', gap: 4 }}>
          <button style={iconBtn}><Icon d={I.edit} size={19} c={L.ink2}/></button>
          <button style={iconBtn}><Icon d={I.more} size={20} c={L.ink2}/></button>
        </div>
      </div>

      <div style={{ flex: 1, minHeight: 0, overflow: 'auto', padding: '8px 24px 40px' }}>
        {/* Hero */}
        <div style={{ marginTop: 4 }}>
          <div style={{ fontSize: 12, color: L.ink3, fontWeight: 600, letterSpacing: 1.2, textTransform: 'uppercase' }}>Apple Store</div>
          <h1 style={{
            margin: '6px 0 0', fontFamily: L.display, fontWeight: 400,
            fontSize: 30, letterSpacing: -0.6, lineHeight: 1.1, color: L.ink,
          }}>AirPods Pro <em style={{ fontStyle: 'italic', color: L.ink2 }}>(2nd gen)</em></h1>
          <div style={{ marginTop: 8, display: 'flex', alignItems: 'baseline', gap: 10 }}>
            <span style={{ fontFamily: L.display, fontSize: 28, fontWeight: 400, letterSpacing: -0.6, color: L.ink }}>£278.00</span>
            <span style={{ fontSize: 13, color: L.ink3 }}>· paid 5 May 2026</span>
          </div>
        </div>

        {/* Receipt preview card */}
        <div style={{
          marginTop: 20, background: L.card, border: `1px solid ${L.hair}`, borderRadius: 22,
          padding: 14, boxShadow: '0 12px 28px -16px rgba(26,31,46,0.18), 0 2px 4px rgba(26,31,46,0.04)',
          display: 'flex', gap: 14,
        }}>
          {/* paper preview */}
          <div style={{
            width: 96, height: 130, borderRadius: 10, overflow: 'hidden', flexShrink: 0,
            background: '#FBF8F2', border: `1px solid ${L.hair2}`,
            boxShadow: 'inset 0 -8px 12px -8px rgba(26,31,46,0.15)',
            position: 'relative',
          }}>
            <div style={{ padding: 8, fontFamily: L.mono, fontSize: 6, lineHeight: 1.5, color: L.ink2 }}>
              <div style={{ textAlign: 'center', fontWeight: 700, fontFamily: L.ui, fontSize: 8, letterSpacing: 1.2 }}>APPLE STORE</div>
              <div style={{ textAlign: 'center', color: L.ink3, fontSize: 5, marginTop: 2, marginBottom: 6 }}>Regent Street, London</div>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}><span>AirPods Pro 2</span><span>249.00</span></div>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}><span>AppleCare+</span><span>29.00</span></div>
              <div style={{ borderTop: '0.5px dashed rgba(26,31,46,0.3)', margin: '6px 0 4px' }}/>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 700 }}><span>TOTAL</span><span>278.00</span></div>
              <div style={{ marginTop: 8, fontSize: 5, color: L.ink3 }}>VISA ····4129</div>
            </div>
            {/* zigzag bottom edge */}
            <div style={{ position: 'absolute', left: 0, right: 0, bottom: -1, height: 6,
              background: `linear-gradient(135deg, transparent 33%, ${L.bg} 33%) 0 0/8px 8px,
                           linear-gradient(45deg,  transparent 33%, ${L.bg} 33%) 0 0/8px 8px`,
            }}/>
          </div>
          <div style={{ flex: 1, minWidth: 0, display: 'flex', flexDirection: 'column', justifyContent: 'space-between', padding: '4px 0' }}>
            <div>
              <div style={{ fontSize: 11, color: L.ink3, fontWeight: 600, letterSpacing: 1, textTransform: 'uppercase', marginBottom: 6 }}>Original receipt</div>
              <div style={{ fontSize: 13, color: L.ink2, lineHeight: 1.5 }}>Captured 5 May at 09:41 · 1 page · 280 KB</div>
            </div>
            <div style={{ display: 'flex', gap: 6, marginTop: 8 }}>
              <Pill tone="neutral">Original</Pill>
              <Pill tone="neutral">PDF</Pill>
            </div>
          </div>
        </div>

        {/* Warranty & return */}
        <h3 style={sectionH}>Protection</h3>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          {/* warranty card */}
          <div style={{
            background: L.card, borderRadius: 20, border: `1px solid ${L.hair}`, padding: 18,
            boxShadow: '0 8px 20px -14px rgba(26,31,46,0.14)',
            position: 'relative', overflow: 'hidden',
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
              <div style={{ display: 'flex', gap: 12, alignItems: 'flex-start' }}>
                <div style={{
                  width: 38, height: 38, borderRadius: 12,
                  background: L.sageSoft, color: '#3F5340',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                }}>
                  <Icon d={I.shield} size={20} c="#3F5340"/>
                </div>
                <div>
                  <div style={{ fontSize: 11, color: L.ink3, fontWeight: 600, letterSpacing: 1.1, textTransform: 'uppercase' }}>AppleCare+ warranty</div>
                  <div style={{ fontFamily: L.display, fontSize: 22, fontWeight: 400, letterSpacing: -0.3, color: L.ink, marginTop: 4 }}>Until 5 May <em style={{ fontStyle: 'italic' }}>2028</em></div>
                  <div style={{ fontSize: 12, color: L.ink3, marginTop: 4 }}>2 years remaining · 730 days</div>
                </div>
              </div>
            </div>
            {/* progress */}
            <div style={{ marginTop: 16, height: 4, borderRadius: 999, background: 'rgba(26,31,46,0.06)', position: 'relative', overflow: 'hidden' }}>
              <div style={{ position: 'absolute', left: 0, top: 0, bottom: 0, width: '4%', background: L.sage, borderRadius: 999 }}/>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 6, fontSize: 11, color: L.ink3 }}>
              <span>Today</span><span>5 May 2028</span>
            </div>
          </div>

          {/* return window card */}
          <div style={{
            background: L.card, borderRadius: 20, border: `1px solid ${L.hair}`, padding: 18,
            display: 'flex', alignItems: 'center', gap: 14,
          }}>
            <div style={{
              width: 38, height: 38, borderRadius: 12,
              background: L.warnSoft, color: '#7A4422',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
            }}>
              <Icon d={I.clock} size={19} c="#7A4422"/>
            </div>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 11, color: L.ink3, fontWeight: 600, letterSpacing: 1.1, textTransform: 'uppercase' }}>Return window</div>
              <div style={{ fontSize: 15, color: L.ink, fontWeight: 600, marginTop: 3 }}>Closes 19 May · in 14 days</div>
            </div>
            <Icon d={I.chev} size={18} c={L.ink3}/>
          </div>

          {/* reminder */}
          <div style={{
            background: 'transparent', borderRadius: 18, border: `1px dashed ${L.hair2}`, padding: '14px 16px',
            display: 'flex', alignItems: 'center', gap: 12,
          }}>
            <Icon d={I.bell} size={18} c={L.ink2}/>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 13, color: L.ink, fontWeight: 600 }}>Reminder set</div>
              <div style={{ fontSize: 12, color: L.ink3, marginTop: 2 }}>3 days before warranty expires</div>
            </div>
            <div style={{
              width: 38, height: 22, borderRadius: 999, background: L.ink, position: 'relative',
            }}>
              <div style={{ position: 'absolute', top: 2, right: 2, width: 18, height: 18, borderRadius: 999, background: L.bg, boxShadow: '0 1px 3px rgba(0,0,0,0.25)' }}/>
            </div>
          </div>
        </div>

        {/* Items */}
        <h3 style={sectionH}>Items</h3>
        <div style={{ background: L.card, borderRadius: 20, border: `1px solid ${L.hair}`, overflow: 'hidden' }}>
          {[
            { n: 'AirPods Pro (2nd gen)', sub: 'USB-C · 1 pcs', amt: '249.00' },
            { n: 'AppleCare+ for AirPods', sub: '2 years · attached', amt: '29.00' },
          ].map((it, i, arr) => (
            <div key={i} style={{
              padding: '14px 16px', display: 'flex', alignItems: 'center', justifyContent: 'space-between',
              borderBottom: i < arr.length - 1 ? `1px solid ${L.hair}` : 'none',
            }}>
              <div>
                <div style={{ fontSize: 14, color: L.ink, fontWeight: 600 }}>{it.n}</div>
                <div style={{ fontSize: 12, color: L.ink3, marginTop: 2 }}>{it.sub}</div>
              </div>
              <div style={{ fontFamily: L.display, fontSize: 15, color: L.ink, fontWeight: 400 }}>£{it.amt}</div>
            </div>
          ))}
          <div style={{ padding: '14px 16px', display: 'flex', justifyContent: 'space-between', background: 'rgba(26,31,46,0.025)' }}>
            <span style={{ fontSize: 12, color: L.ink3, fontWeight: 600, letterSpacing: 1, textTransform: 'uppercase' }}>Total</span>
            <span style={{ fontFamily: L.display, fontSize: 16, color: L.ink, fontWeight: 500 }}>£278.00</span>
          </div>
        </div>

        {/* Meta */}
        <h3 style={sectionH}>Details</h3>
        <div style={{ background: L.card, borderRadius: 20, border: `1px solid ${L.hair}`, overflow: 'hidden' }}>
          {[
            { k: 'Store',    v: 'Apple Store, Regent Street' },
            { k: 'Date',     v: '5 May 2026 · 09:41' },
            { k: 'Payment',  v: 'VISA ····4129' },
            { k: 'Category', v: 'Electronics' },
          ].map((m, i, arr) => (
            <div key={i} style={{
              padding: '13px 16px', display: 'flex', justifyContent: 'space-between',
              borderBottom: i < arr.length - 1 ? `1px solid ${L.hair}` : 'none',
            }}>
              <span style={{ fontSize: 13, color: L.ink3 }}>{m.k}</span>
              <span style={{ fontSize: 13, color: L.ink, fontWeight: 500 }}>{m.v}</span>
            </div>
          ))}
        </div>

        <div style={{ height: 12 }}/>
      </div>
    </div>
  </Phone>
);

const sectionH = {
  margin: '26px 0 12px',
  fontFamily: L.ui, fontSize: 12, fontWeight: 700, letterSpacing: 1.4,
  color: L.ink3, textTransform: 'uppercase',
};

// ─────────────────────────────────────────────────────────────
//  SCREEN 4 — MANUAL ADD RECEIPT (iOS)
// ─────────────────────────────────────────────────────────────
const ScreenManualIOS = () => {
  const Field = ({ label, value, placeholder, sub, right, mono, big }) => (
    <div style={{
      padding: '14px 16px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 12,
    }}>
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ fontSize: 11, color: L.ink3, fontWeight: 600, letterSpacing: 1, textTransform: 'uppercase' }}>{label}</div>
        <div style={{
          marginTop: 4, fontSize: big ? 22 : 15,
          fontFamily: mono || big ? L.display : L.ui,
          fontWeight: big ? 400 : 600,
          letterSpacing: big ? -0.4 : -0.05,
          color: value ? L.ink : L.ink3,
        }}>{value || placeholder}</div>
        {sub && <div style={{ fontSize: 11, color: L.ink3, marginTop: 3 }}>{sub}</div>}
      </div>
      {right}
    </div>
  );
  return (
    <Phone>
      <div style={{ height: '100%', overflow: 'hidden', display: 'flex', flexDirection: 'column' }}>
        {/* Top bar */}
        <div style={{ padding: '6px 12px 8px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <button style={{ ...iconBtn, width: 44, paddingLeft: 4 }}>
            <span style={{ fontSize: 15, color: L.ink2, fontWeight: 500 }}>Cancel</span>
          </button>
          <span style={{ fontFamily: L.ui, fontSize: 14, fontWeight: 600, color: L.ink, letterSpacing: -0.1 }}>New receipt</span>
          <button style={{ ...iconBtn, width: 60, paddingRight: 6 }}>
            <span style={{ fontSize: 15, color: L.gold, fontWeight: 700 }}>Save</span>
          </button>
        </div>

        <div style={{ flex: 1, minHeight: 0, overflow: 'auto', padding: '8px 16px 40px' }}>
          {/* Hero — store + total */}
          <div style={{
            background: L.card, border: `1px solid ${L.hair}`, borderRadius: 24,
            padding: '20px 18px 18px',
            boxShadow: '0 12px 28px -16px rgba(26,31,46,0.18), 0 2px 4px rgba(26,31,46,0.04)',
          }}>
            <div style={{ fontSize: 11, color: L.ink3, fontWeight: 600, letterSpacing: 1.2, textTransform: 'uppercase' }}>Store</div>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: 6 }}>
              <span style={{ fontFamily: L.display, fontSize: 22, fontWeight: 400, letterSpacing: -0.4, color: L.ink }}>Apple Store</span>
              <Icon d={I.chev} size={16} c={L.ink3}/>
            </div>
            <div style={{ height: 1, background: L.hair, margin: '14px 0' }}/>
            <div style={{ fontSize: 11, color: L.ink3, fontWeight: 600, letterSpacing: 1.2, textTransform: 'uppercase' }}>Total</div>
            <div style={{ display: 'flex', alignItems: 'baseline', gap: 4, marginTop: 6 }}>
              <span style={{ fontFamily: L.display, fontSize: 14, color: L.ink2, fontWeight: 500 }}>£</span>
              <span style={{ fontFamily: L.display, fontSize: 38, fontWeight: 400, letterSpacing: -1.2, lineHeight: 1, color: L.ink }}>278</span>
              <span style={{ fontSize: 14, color: L.ink3, fontWeight: 500 }}>.00</span>
              <div style={{ marginLeft: 'auto', display: 'inline-flex', alignItems: 'center', height: 28, padding: '0 10px', borderRadius: 999, background: 'rgba(26,31,46,0.06)', fontSize: 12, color: L.ink2, fontWeight: 600 }}>GBP</div>
            </div>
          </div>

          {/* Date / category */}
          <h3 style={sectionH}>When & What</h3>
          <div style={{ background: L.card, borderRadius: 18, border: `1px solid ${L.hair}`, overflow: 'hidden' }}>
            <Field label="Purchase date" value="5 May 2026" sub="Today" right={<Icon d={I.calendar} size={18} c={L.ink3}/>} />
            <div style={{ height: 1, background: L.hair }}/>
            <Field label="Category" value="Electronics" right={<Icon d={I.chev} size={16} c={L.ink3}/>} />
            <div style={{ height: 1, background: L.hair }}/>
            <Field label="Payment" value="VISA ····4129" right={<Icon d={I.chev} size={16} c={L.ink3}/>} />
          </div>

          {/* Items */}
          <h3 style={sectionH}>Items</h3>
          <div style={{ background: L.card, borderRadius: 18, border: `1px solid ${L.hair}`, overflow: 'hidden' }}>
            {[
              { n: 'AirPods Pro (2nd gen)', q: '1 pcs', amt: '249.00' },
              { n: 'AppleCare+', q: '2 years', amt: '29.00' },
            ].map((it, i, arr) => (
              <div key={i} style={{
                padding: '13px 16px', display: 'flex', justifyContent: 'space-between', alignItems: 'center',
                borderBottom: `1px solid ${L.hair}`,
              }}>
                <div style={{ minWidth: 0, flex: 1, paddingRight: 10 }}>
                  <div style={{ fontSize: 14, color: L.ink, fontWeight: 600 }}>{it.n}</div>
                  <div style={{ fontSize: 12, color: L.ink3, marginTop: 2 }}>{it.q}</div>
                </div>
                <span style={{ fontFamily: L.display, fontSize: 14, color: L.ink, fontWeight: 500 }}>£{it.amt}</span>
              </div>
            ))}
            <button style={{
              width: '100%', padding: '13px 16px', background: 'transparent', border: 'none', cursor: 'pointer',
              display: 'flex', alignItems: 'center', gap: 10, color: L.gold, fontWeight: 600, fontSize: 14,
            }}>
              <Icon d={I.plus} size={18} c={L.gold}/> Add item
            </button>
          </div>

          {/* Photo attach */}
          <h3 style={sectionH}>Receipt photo</h3>
          <div style={{ display: 'flex', gap: 10 }}>
            <button style={{
              flex: 1, height: 88, borderRadius: 16, background: L.card,
              border: `1px dashed ${L.hair2}`, display: 'flex', flexDirection: 'column', gap: 4,
              alignItems: 'center', justifyContent: 'center', cursor: 'pointer', color: L.ink2,
            }}>
              <Icon d={I.scan} size={22} c={L.ink2}/>
              <span style={{ fontSize: 12, fontWeight: 600 }}>Scan</span>
            </button>
            <button style={{
              flex: 1, height: 88, borderRadius: 16, background: L.card,
              border: `1px dashed ${L.hair2}`, display: 'flex', flexDirection: 'column', gap: 4,
              alignItems: 'center', justifyContent: 'center', cursor: 'pointer', color: L.ink2,
            }}>
              <Icon d={I.image} size={22} c={L.ink2}/>
              <span style={{ fontSize: 12, fontWeight: 600 }}>Photos</span>
            </button>
            <button style={{
              flex: 1, height: 88, borderRadius: 16, background: L.card,
              border: `1px dashed ${L.hair2}`, display: 'flex', flexDirection: 'column', gap: 4,
              alignItems: 'center', justifyContent: 'center', cursor: 'pointer', color: L.ink2,
            }}>
              <Icon d={I.upload} size={22} c={L.ink2}/>
              <span style={{ fontSize: 12, fontWeight: 600 }}>Files</span>
            </button>
          </div>
          <div style={{ marginTop: 8, fontSize: 12, color: L.ink3 }}>Optional — you can attach a photo later.</div>

          {/* Protection */}
          <h3 style={sectionH}>Protection</h3>
          <div style={{ background: L.card, borderRadius: 18, border: `1px solid ${L.hair}`, overflow: 'hidden' }}>
            <Field
              label="Warranty until"
              value="5 May 2028"
              sub="2 years from purchase"
              right={
                <div style={{ display: 'flex', gap: 6 }}>
                  {['1y', '2y', '3y'].map(o => (
                    <span key={o} style={{
                      padding: '6px 10px', borderRadius: 999,
                      background: o === '2y' ? L.ink : 'transparent',
                      color: o === '2y' ? L.bg : L.ink2,
                      border: o === '2y' ? 'none' : `1px solid ${L.hair2}`,
                      fontSize: 11, fontWeight: 700,
                    }}>{o}</span>
                  ))}
                </div>
              }
            />
            <div style={{ height: 1, background: L.hair }}/>
            <Field label="Return window" value="14 days" sub="Closes 19 May" right={<Icon d={I.chev} size={16} c={L.ink3}/>} />
            <div style={{ height: 1, background: L.hair }}/>
            <div style={{ padding: '14px 16px', display: 'flex', alignItems: 'center', gap: 12 }}>
              <Icon d={I.bell} size={18} c={L.ink2}/>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 14, color: L.ink, fontWeight: 600 }}>Remind me</div>
                <div style={{ fontSize: 12, color: L.ink3, marginTop: 2 }}>3 days before warranty ends</div>
              </div>
              <div style={{ width: 44, height: 26, borderRadius: 999, background: L.ink, position: 'relative' }}>
                <div style={{ position: 'absolute', top: 3, right: 3, width: 20, height: 20, borderRadius: 999, background: L.bg, boxShadow: '0 1px 3px rgba(0,0,0,0.25)' }}/>
              </div>
            </div>
          </div>

          {/* Save large */}
          <button style={{
            marginTop: 24, width: '100%', height: 54, borderRadius: 18, border: 'none',
            background: L.ink, color: L.bg, fontFamily: L.ui, fontSize: 15, fontWeight: 600,
            display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 10, cursor: 'pointer',
            boxShadow: '0 8px 18px -8px rgba(26,31,46,0.55)',
          }}>
            <Icon d={I.shield} size={18} c={L.bg}/> Save to vault
          </button>
          <div style={{ height: 12 }}/>
        </div>
      </div>
    </Phone>
  );
};

// Export to window so canvas can read them
Object.assign(window, { ScreenVault, ScreenVaultEmpty, ScreenScan, ScreenDetail, ScreenManualIOS, L });
