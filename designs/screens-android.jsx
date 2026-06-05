// Lano — Android (Material 3) screens
// PH retailers · ₱ currency · warm off-white + ink + gold/sage accents

const M = {
  // M3-aligned palette (custom-tinted)
  bg: '#F4EFE7',                  // surface
  surface: '#FBF8F2',             // surfaceContainerLow
  surfaceHi: '#FFFFFF',           // surfaceContainerHigh
  surfaceVar: '#EAE3D5',          // surfaceVariant
  ink: '#1A1F2E',                 // onSurface
  ink2: '#3C4252',                // onSurface mid
  ink3: '#6B6F7B',                // onSurfaceVariant
  hair: 'rgba(26,31,46,0.08)',
  outline: 'rgba(26,31,46,0.16)',
  primary: '#7A5E2A',             // gold (primary)
  primaryC: '#F1E5C8',            // primaryContainer
  onPrimaryC: '#3F2F0A',
  tertiary: '#3F5340',            // sage (tertiary)
  tertiaryC: '#D9E0D4',
  warn: '#7A4422',
  warnC: '#EFD9C4',
  display: '"Google Sans Display", "Google Sans", "Product Sans", Roboto, system-ui, sans-serif',
  ui: 'Roboto, "Google Sans Text", system-ui, sans-serif',
  mono: '"Roboto Mono", "JetBrains Mono", ui-monospace, Menlo, monospace',
};

// ─── Material icons (line, 24dp) ──────────────────────────────
const Ico = ({ d, size = 24, c = 'currentColor', fill = 'none', sw = 1.6 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill={fill} stroke={c} strokeWidth={sw} strokeLinecap="round" strokeLinejoin="round">{d}</svg>
);
const MI = {
  scan: <><path d="M4 8V6a2 2 0 0 1 2-2h2"/><path d="M16 4h2a2 2 0 0 1 2 2v2"/><path d="M20 16v2a2 2 0 0 1-2 2h-2"/><path d="M8 20H6a2 2 0 0 1-2-2v-2"/><path d="M7 12h10"/></>,
  shield: <path d="M12 3 4 6v6c0 4.5 3.2 8.4 8 9 4.8-.6 8-4.5 8-9V6l-8-3Z"/>,
  bell: <><path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a2 2 0 0 0 3.4 0"/></>,
  search: <><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></>,
  back: <path d="m15 6-6 6 6 6"/>,
  more: <><circle cx="12" cy="5" r="1.4"/><circle cx="12" cy="12" r="1.4"/><circle cx="12" cy="19" r="1.4"/></>,
  edit: <><path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 1 1 3 3L7 19l-4 1 1-4 12.5-12.5Z"/></>,
  image: <><rect x="3" y="3" width="18" height="18" rx="3"/><circle cx="9" cy="9" r="1.5"/><path d="m21 15-5-5L5 21"/></>,
  flash: <path d="M13 2 4 14h7l-1 8 9-12h-7l1-8Z"/>,
  flip: <><path d="M21 12a9 9 0 1 1-3-6.7"/><path d="M21 4v5h-5"/></>,
  clock: <><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></>,
  receipt: <><path d="M5 3h14v18l-3-2-3 2-3-2-3 2-2-2V3Z"/><path d="M8 8h8M8 12h8M8 16h5"/></>,
  vault: <><rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="13" cy="12" r="3"/></>,
  user: <><circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/></>,
  upload: <><path d="M12 16V4"/><path d="m6 10 6-6 6 6"/><path d="M4 20h16"/></>,
  filter: <path d="M3 5h18M6 12h12M10 19h4"/>,
  share: <><circle cx="6" cy="12" r="2.5"/><circle cx="18" cy="6" r="2.5"/><circle cx="18" cy="18" r="2.5"/><path d="m8.2 10.8 7.6-3.6M8.2 13.2l7.6 3.6"/></>,
  add: <><path d="M12 5v14"/><path d="M5 12h14"/></>,
  qr: <><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><path d="M14 14h3v3M21 14v0M14 18v3h3M21 21v0M21 17v0"/></>,
  download: <><path d="M12 4v12"/><path d="m6 10 6 6 6-6"/><path d="M4 20h16"/></>,
  bellOn: <><path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a2 2 0 0 0 3.4 0"/></>,
  category: <><path d="M3 10h7V3H3z"/><path d="M14 21h7v-7h-7z"/><path d="M14 3h7v7h-7z"/><path d="M3 21h7v-7H3z"/></>,
  home: <><path d="M3 11 12 4l9 7"/><path d="M5 10v10h14V10"/></>,
};

// ─── Material chip ───
const Chip = ({ tone = 'neutral', icon, children, style }) => {
  const tones = {
    neutral: { bg: 'rgba(26,31,46,0.06)', fg: M.ink2 },
    gold:    { bg: M.primaryC, fg: M.onPrimaryC },
    sage:    { bg: M.tertiaryC, fg: M.tertiary },
    warn:    { bg: M.warnC, fg: M.warn },
    outline: { bg: 'transparent', fg: M.ink2, border: `1px solid ${M.outline}` },
  }[tone];
  return (
    <span style={{
      display: 'inline-flex', alignItems: 'center', gap: 6,
      padding: icon ? '6px 12px 6px 8px' : '6px 12px',
      borderRadius: 8, height: 28,
      background: tones.bg, color: tones.fg, border: tones.border || 'none',
      fontFamily: M.ui, fontSize: 12, fontWeight: 500, letterSpacing: 0.2,
      ...style,
    }}>
      {icon && <Ico d={icon} size={14} c={tones.fg} sw={2}/>}
      {children}
    </span>
  );
};

// ─── Lano "L" mark ───
const Mark = ({ size = 28, c = M.ink, bg = null }) => (
  <div style={{
    width: size, height: size, borderRadius: 8,
    background: bg ?? c, color: bg ? c : M.bg,
    display: 'flex', alignItems: 'center', justifyContent: 'center',
    fontFamily: M.display, fontWeight: 600,
    fontSize: size * 0.62, paddingBottom: 1,
    boxShadow: bg ? 'none' : '0 1px 2px rgba(0,0,0,0.18)',
  }}>L</div>
);

// ─── Receipt thumb (paper) ───
const Receipt = ({ tint = '#E8DCC2', w = 48, h = 60 }) => (
  <div style={{
    width: w, height: h, borderRadius: 8, position: 'relative', overflow: 'hidden',
    background: tint, border: `1px solid ${M.hair}`, flexShrink: 0,
    boxShadow: 'inset 0 -8px 10px -8px rgba(26,31,46,0.18)',
  }}>
    <div style={{ position: 'absolute', left: 7, top: 9, right: 7, height: 4, background: 'rgba(26,31,46,0.45)', borderRadius: 1 }}/>
    <div style={{ position: 'absolute', left: 7, top: 17, right: 14, height: 2, background: 'rgba(26,31,46,0.2)', borderRadius: 1 }}/>
    <div style={{ position: 'absolute', left: 7, top: 23, right: 22, height: 2, background: 'rgba(26,31,46,0.2)', borderRadius: 1 }}/>
    <div style={{ position: 'absolute', left: 7, bottom: 10, right: 7, height: 3, background: 'rgba(26,31,46,0.32)', borderRadius: 1 }}/>
  </div>
);

// ─── Android phone shell ───
// Custom-built so status bar / nav bar match our warm palette exactly.
const AndroidPhone = ({ children, statusDark = false, statusBg = M.bg, navBg = M.bg }) => (
  <div style={{
    width: 412, height: 892, background: statusBg, position: 'relative',
    fontFamily: M.ui, color: M.ink, overflow: 'hidden',
    display: 'flex', flexDirection: 'column',
  }}>
    {/* Status bar — Android (24dp, time left + icons right) */}
    <div style={{
      height: 28, padding: '0 18px 0 24px', flexShrink: 0,
      display: 'flex', justifyContent: 'space-between', alignItems: 'center',
      fontFamily: M.ui, fontSize: 13, fontWeight: 500, color: statusDark ? '#fff' : M.ink,
      background: statusBg, position: 'relative', zIndex: 4,
    }}>
      <span>9:41</span>
      <div style={{ display: 'flex', gap: 6, alignItems: 'center' }}>
        {/* signal */}
        <svg width="16" height="11" viewBox="0 0 16 11" fill={statusDark ? '#fff' : M.ink}>
          <path d="M14 1h2v10h-2zM10 4h2v7h-2zM6 6h2v5H6zM2 8h2v3H2z"/>
        </svg>
        {/* wifi */}
        <svg width="15" height="11" viewBox="0 0 15 11" fill={statusDark ? '#fff' : M.ink}>
          <path d="M7.5 11 0 3.5C2 1.4 4.6 0 7.5 0S13 1.4 15 3.5L7.5 11Z"/>
        </svg>
        {/* battery */}
        <svg width="22" height="11" viewBox="0 0 22 11">
          <rect x="0.5" y="0.5" width="19" height="10" rx="2.5" fill="none" stroke={statusDark ? '#fff' : M.ink} strokeOpacity="0.45"/>
          <rect x="2" y="2" width="14" height="7" rx="1" fill={statusDark ? '#fff' : M.ink}/>
          <rect x="20" y="3.5" width="1.5" height="4" rx="0.5" fill={statusDark ? '#fff' : M.ink} fillOpacity="0.45"/>
        </svg>
      </div>
    </div>

    <div style={{ flex: 1, minHeight: 0, position: 'relative', background: M.bg }}>
      {children}
    </div>

    {/* Gesture nav bar */}
    <div style={{
      height: 24, background: navBg, flexShrink: 0,
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      position: 'relative', zIndex: 4,
    }}>
      <div style={{ width: 108, height: 4, borderRadius: 2, background: statusDark ? '#fff' : M.ink, opacity: 0.92 }}/>
    </div>
  </div>
);

// ─── Bottom Navigation (Material 3 NavigationBar) ───
const NavBar = ({ active = 'vault' }) => {
  const items = [
    { k: 'vault',     l: 'Vault',     i: MI.vault },
    { k: 'warranty',  l: 'Warranties',i: MI.shield },
    { k: 'activity',  l: 'Activity',  i: MI.bell },
    { k: 'you',       l: 'You',       i: MI.user },
  ];
  return (
    <div style={{
      position: 'absolute', left: 0, right: 0, bottom: 0,
      height: 80, background: M.surface, borderTop: `1px solid ${M.hair}`,
      display: 'flex', alignItems: 'flex-start', justifyContent: 'space-around',
      paddingTop: 12,
    }}>
      {items.map(it => {
        const on = it.k === active;
        return (
          <div key={it.k} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4, width: 80 }}>
            <div style={{
              width: 64, height: 32, borderRadius: 16,
              background: on ? M.primaryC : 'transparent',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
            }}>
              <Ico d={it.i} size={22} c={on ? M.onPrimaryC : M.ink2} sw={on ? 2 : 1.7}/>
            </div>
            <span style={{ fontSize: 12, fontWeight: on ? 600 : 500, color: on ? M.ink : M.ink2, letterSpacing: 0.3 }}>{it.l}</span>
          </div>
        );
      })}
    </div>
  );
};

// ─────────────────────────────────────────────────────────────
// 1 · VAULT / HOME (filled)
// ─────────────────────────────────────────────────────────────
const ScreenVaultM = () => {
  const recents = [
    { store: 'SM Appliance Center', cat: 'LG Refrigerator · Megamall', amt: '38,995.00', date: 'Today',     w: { kind: 'sage', label: '2y warranty' }, tint: '#E2E5E8' },
    { store: 'Mercury Drug',        cat: '4 items · BGC',                amt: '684.50',    date: 'Yesterday', w: null, tint: '#EFE7D5' },
    { store: 'Lazada',              cat: 'Sonos Era 100',                amt: '14,590.00', date: '2d ago',   w: { kind: 'warn', label: 'Return ends 4d' }, tint: '#E5DCC8' },
    { store: 'Abenson',             cat: 'Samsung 55" QLED',             amt: '52,499.00', date: 'Apr 28',   w: { kind: 'sage', label: '2y warranty' }, tint: '#D9D5CD' },
    { store: 'Shopee',              cat: 'Uniqlo · 3 items',             amt: '2,450.00',  date: 'Apr 24',   w: null, tint: '#E8DDC8' },
  ];
  return (
    <AndroidPhone statusBg={M.bg} navBg={M.surface}>
      <div style={{ height: '100%', display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
        {/* Top app bar — small variant */}
        <div style={{
          height: 64, padding: '0 8px 0 16px', flexShrink: 0,
          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
          background: M.bg,
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <Mark size={32}/>
            <span style={{ fontFamily: M.display, fontSize: 22, fontWeight: 500, color: M.ink, letterSpacing: -0.2 }}>Lano</span>
          </div>
          <div style={{ display: 'flex' }}>
            <button style={iconBtnM}><Ico d={MI.search} size={22} c={M.ink2}/></button>
            <button style={iconBtnM}>
              <Ico d={MI.bell} size={22} c={M.ink2}/>
              <span style={{ position: 'absolute', top: 10, right: 10, width: 8, height: 8, borderRadius: 999, background: M.primary, border: `1.5px solid ${M.bg}` }}/>
            </button>
          </div>
        </div>

        {/* Scroll content */}
        <div style={{ flex: 1, overflow: 'auto', padding: '4px 16px 180px' }}>
          {/* Hero summary — Material elevated card */}
          <div style={{
            background: M.surfaceHi, border: `1px solid ${M.hair}`, borderRadius: 28,
            padding: 20, position: 'relative', overflow: 'hidden',
            boxShadow: '0 1px 2px rgba(26,31,46,0.05), 0 4px 12px rgba(26,31,46,0.06)',
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 }}>
              <span style={{ fontSize: 11, letterSpacing: 1.4, color: M.ink3, fontWeight: 600, textTransform: 'uppercase' }}>Protected this year</span>
              <Chip tone="gold" icon={MI.shield}>Vault active</Chip>
            </div>
            <div style={{ display: 'flex', alignItems: 'baseline', gap: 6 }}>
              <span style={{ fontFamily: M.display, fontSize: 14, fontWeight: 500, color: M.ink2 }}>₱</span>
              <span style={{ fontFamily: M.display, fontSize: 42, fontWeight: 500, letterSpacing: -1.2, lineHeight: 1, color: M.ink }}>184,210</span>
              <span style={{ fontSize: 14, color: M.ink3, fontWeight: 500 }}>.45</span>
            </div>
            <div style={{ height: 1, background: M.hair, margin: '18px 0 14px' }}/>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 4 }}>
              {[
                { n: '47', l: 'Receipts',   sub: 'this year' },
                { n: '12', l: 'Warranties', sub: 'active' },
                { n: '2',  l: 'Expiring',   sub: 'this week', warn: true },
              ].map((s, i) => (
                <div key={i} style={{ paddingLeft: i ? 14 : 0, borderLeft: i ? `1px solid ${M.hair}` : 'none' }}>
                  <div style={{ fontFamily: M.display, fontSize: 22, fontWeight: 500, color: s.warn ? M.warn : M.ink, letterSpacing: -0.3 }}>{s.n}</div>
                  <div style={{ fontSize: 12, color: M.ink2, fontWeight: 600, marginTop: 2 }}>{s.l}</div>
                  <div style={{ fontSize: 11, color: M.ink3, marginTop: 1 }}>{s.sub}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Filter chips row */}
          <div style={{ display: 'flex', gap: 8, marginTop: 18, marginBottom: 8, overflow: 'visible' }}>
            <Chip tone="gold">All</Chip>
            <Chip tone="outline" icon={MI.shield}>Warranties</Chip>
            <Chip tone="outline" icon={MI.clock}>Returns</Chip>
            <Chip tone="outline" icon={MI.category}>Categories</Chip>
          </div>

          {/* Section header */}
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', margin: '20px 4px 8px' }}>
            <h2 style={{ margin: 0, fontFamily: M.display, fontSize: 16, fontWeight: 600, color: M.ink, letterSpacing: -0.1 }}>Recent receipts</h2>
            <span style={{ fontSize: 13, color: M.primary, fontWeight: 600 }}>See all</span>
          </div>

          {/* List of receipts as Material list rows */}
          <div style={{
            background: M.surface, borderRadius: 20, border: `1px solid ${M.hair}`, overflow: 'hidden',
          }}>
            {recents.map((r, i) => (
              <div key={i} style={{
                display: 'flex', alignItems: 'center', gap: 14,
                padding: '14px 14px',
                borderBottom: i < recents.length - 1 ? `1px solid ${M.hair}` : 'none',
              }}>
                <Receipt tint={r.tint}/>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', gap: 8 }}>
                    <span style={{ fontSize: 15, fontWeight: 600, color: M.ink, letterSpacing: -0.1 }}>{r.store}</span>
                    <span style={{ fontFamily: M.display, fontSize: 15, color: M.ink, fontWeight: 600 }}>₱{r.amt}</span>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 6, gap: 8 }}>
                    <span style={{ fontSize: 12, color: M.ink3 }}>{r.cat} · {r.date}</span>
                    {r.w && (
                      <Chip tone={r.w.kind} icon={r.w.kind === 'sage' ? MI.shield : MI.clock} style={{ height: 22, fontSize: 11, padding: '4px 8px 4px 6px' }}>{r.w.label}</Chip>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Extended FAB + Manual entry secondary FAB */}
        <button title="Enter manually" style={{
          position: 'absolute', right: 16, bottom: 168,
          width: 48, height: 48, borderRadius: 14,
          background: M.surfaceHi, color: M.ink, border: `1px solid ${M.hair}`,
          display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer',
          boxShadow: '0 4px 10px -4px rgba(26,31,46,0.25)',
        }}>
          <Ico d={MI.edit} size={20} c={M.ink}/>
        </button>
        <button style={{
          position: 'absolute', right: 16, bottom: 100,
          height: 56, padding: '0 20px 0 18px', borderRadius: 16,
          background: M.ink, color: M.bg, border: 'none', cursor: 'pointer',
          display: 'flex', alignItems: 'center', gap: 10,
          fontFamily: M.ui, fontSize: 14, fontWeight: 600, letterSpacing: 0.2,
          boxShadow: '0 6px 14px -4px rgba(26,31,46,0.4), 0 2px 4px rgba(26,31,46,0.18)',
        }}>
          <Ico d={MI.scan} size={22} c={M.bg}/> Scan receipt
        </button>
      </div>
      <NavBar active="vault"/>
    </AndroidPhone>
  );
};

const iconBtnM = {
  width: 48, height: 48, borderRadius: 999,
  background: 'transparent', border: 'none', cursor: 'pointer',
  display: 'flex', alignItems: 'center', justifyContent: 'center',
  position: 'relative',
};

// ─────────────────────────────────────────────────────────────
// 2 · EMPTY VAULT
// ─────────────────────────────────────────────────────────────
const ScreenVaultEmptyM = () => (
  <AndroidPhone statusBg={M.bg} navBg={M.surface}>
    <div style={{ height: '100%', display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
      <div style={{
        height: 64, padding: '0 8px 0 16px',
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <Mark size={32}/>
          <span style={{ fontFamily: M.display, fontSize: 22, fontWeight: 500, color: M.ink }}>Lano</span>
        </div>
        <div style={{ display: 'flex' }}>
          <button style={iconBtnM}><Ico d={MI.search} size={22} c={M.ink2}/></button>
          <button style={iconBtnM}><Ico d={MI.more} size={22} c={M.ink2}/></button>
        </div>
      </div>

      <div style={{ flex: 1, padding: '8px 24px 100px', display: 'flex', flexDirection: 'column' }}>
        {/* Greeting headline */}
        <div style={{ marginTop: 8 }}>
          <div style={{ fontSize: 12, color: M.ink3, fontWeight: 600, letterSpacing: 1.2, textTransform: 'uppercase' }}>Welcome to Lano</div>
          <h1 style={{
            margin: '6px 0 0', fontFamily: M.display, fontWeight: 500,
            fontSize: 30, lineHeight: 1.15, letterSpacing: -0.5, color: M.ink, maxWidth: 300,
          }}>Every purchase, protected.</h1>
        </div>

        {/* Stacked receipts illustration */}
        <div style={{
          marginTop: 32, alignSelf: 'center',
          width: 240, height: 230, position: 'relative',
        }}>
          {[
            { rot: -9,  ty: 22, tx: -50, tint: '#E5DCC8' },
            { rot: 5,   ty: 10, tx: -8,  tint: '#EFE7D5' },
            { rot: -2,  ty: 0,  tx: 24,  tint: M.surfaceHi },
          ].map((p, i) => (
            <div key={i} style={{
              position: 'absolute', left: '50%', top: 0,
              transform: `translateX(${p.tx - 70}px) translateY(${p.ty}px) rotate(${p.rot}deg)`,
              width: 140, height: 200,
              background: p.tint, border: `1px solid ${M.hair}`, borderRadius: 14,
              boxShadow: '0 12px 28px -10px rgba(26,31,46,0.18), 0 2px 4px rgba(26,31,46,0.05)',
              padding: 16,
            }}>
              <div style={{ height: 8, background: 'rgba(26,31,46,0.55)', borderRadius: 1, marginBottom: 12, width: '60%' }}/>
              <div style={{ height: 3, background: 'rgba(26,31,46,0.18)', borderRadius: 1, marginBottom: 7 }}/>
              <div style={{ height: 3, background: 'rgba(26,31,46,0.18)', borderRadius: 1, marginBottom: 7, width: '85%' }}/>
              <div style={{ height: 3, background: 'rgba(26,31,46,0.18)', borderRadius: 1, marginBottom: 7, width: '70%' }}/>
              {i === 2 && (
                <div style={{
                  position: 'absolute', right: -10, top: -10,
                  width: 38, height: 38, borderRadius: 999, background: M.ink, color: M.bg,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  boxShadow: '0 6px 14px -4px rgba(26,31,46,0.45)',
                }}>
                  <Ico d={MI.shield} size={20} c={M.bg}/>
                </div>
              )}
            </div>
          ))}
        </div>

        <div style={{ textAlign: 'center', marginTop: 16 }}>
          <h3 style={{ margin: 0, fontFamily: M.display, fontWeight: 500, fontSize: 20, color: M.ink }}>Your vault is empty</h3>
          <p style={{ margin: '8px auto 0', fontSize: 14, lineHeight: 1.5, color: M.ink3, maxWidth: 300 }}>
            Scan your first receipt and Lano will keep it safe — with warranty and return reminders set automatically.
          </p>
        </div>

        <div style={{ marginTop: 'auto', display: 'flex', flexDirection: 'column', gap: 12 }}>
          <button style={{
            width: '100%', height: 56, borderRadius: 28, border: 'none',
            background: M.ink, color: M.bg, fontFamily: M.ui, fontSize: 15, fontWeight: 600, letterSpacing: 0.2,
            display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 10, cursor: 'pointer',
            boxShadow: '0 6px 14px -4px rgba(26,31,46,0.4)',
          }}>
            <Ico d={MI.scan} size={22} c={M.bg}/> Scan your first receipt
          </button>
          <button style={{
            width: '100%', height: 48, borderRadius: 24,
            background: 'transparent', color: M.ink, fontFamily: M.ui, fontSize: 14, fontWeight: 600,
            border: `1px solid ${M.outline}`,
            display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 10, cursor: 'pointer',
          }}>
            <Ico d={MI.upload} size={20} c={M.ink2}/> Import from Gmail
          </button>
        </div>
      </div>
    </div>
    <NavBar active="vault"/>
  </AndroidPhone>
);

// ─────────────────────────────────────────────────────────────
// 3 · SCAN RECEIPT
// ─────────────────────────────────────────────────────────────
const ScreenScanM = () => (
  <AndroidPhone statusDark={true} statusBg="#0E1119" navBg="#0E1119">
    <div style={{ position: 'absolute', inset: 0, color: '#fff', fontFamily: M.ui, background: '#0E1119' }}>
      {/* Camera viewfinder */}
      <div style={{
        position: 'absolute', inset: 0,
        background: `radial-gradient(120% 80% at 50% 32%, #1A1F2E 0%, #0E1119 60%, #07080D 100%)`,
      }}/>

      {/* Top app bar (transparent over camera) */}
      <div style={{
        position: 'absolute', top: 0, left: 0, right: 0, height: 64,
        padding: '0 8px 0 8px',
        display: 'flex', alignItems: 'center', justifyContent: 'space-between', zIndex: 5,
      }}>
        <button style={{ ...iconBtnM, color: '#fff' }}><Ico d={MI.back} size={24} c="#fff"/></button>
        <div style={{
          padding: '6px 14px 6px 10px', borderRadius: 999,
          background: 'rgba(255,255,255,0.10)',
          border: '1px solid rgba(255,255,255,0.14)',
          color: '#fff', fontSize: 13, fontWeight: 500, letterSpacing: 0.2,
          display: 'flex', alignItems: 'center', gap: 8,
        }}>
          <span style={{ width: 6, height: 6, borderRadius: 999, background: '#A8C19F', boxShadow: '0 0 0 4px rgba(168,193,159,0.22)' }}/>
          Auto-detecting
        </div>
        <div style={{ display: 'flex' }}>
          <button style={iconBtnM}><Ico d={MI.flash} size={22} c="#fff"/></button>
          <button style={iconBtnM}><Ico d={MI.more} size={22} c="#fff"/></button>
        </div>
      </div>

      {/* Frame + receipt preview */}
      <div style={{ position: 'absolute', inset: '108px 36px 280px', display: 'flex', flexDirection: 'column' }}>
        <div style={{ position: 'relative', width: '100%', flex: 1 }}>
          <div style={{
            position: 'absolute', inset: '8px 22px',
            background: '#F4EFE7',
            borderRadius: 4,
            transform: 'rotate(-2deg)',
            boxShadow: '0 30px 60px -10px rgba(0,0,0,0.6), 0 8px 20px rgba(0,0,0,0.35)',
            opacity: 0.92,
          }}>
            <div style={{ padding: 18, fontFamily: M.mono, color: 'rgba(26,31,46,0.85)', fontSize: 9, lineHeight: 1.5 }}>
              <div style={{ textAlign: 'center', fontFamily: M.ui, fontSize: 13, fontWeight: 700, letterSpacing: 1.5, marginBottom: 4 }}>SM APPLIANCE CENTER</div>
              <div style={{ textAlign: 'center', fontSize: 8, color: 'rgba(26,31,46,0.5)', marginBottom: 14 }}>SM Megamall · Mandaluyong</div>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 4 }}><span>LG 410L Inverter Ref</span><span>36,995.00</span></div>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 4 }}><span>Extended Warranty 2y</span><span>2,000.00</span></div>
              <div style={{ borderTop: '1px dashed rgba(26,31,46,0.3)', margin: '10px 0' }}/>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 700 }}><span>TOTAL</span><span>₱38,995.00</span></div>
              <div style={{ marginTop: 10, fontSize: 8, color: 'rgba(26,31,46,0.5)' }}>BPI ····8821</div>
              <div style={{ marginTop: 10, fontSize: 8, color: 'rgba(26,31,46,0.5)', textAlign: 'center', letterSpacing: 1 }}>05 · 05 · 2026  ·  09:41</div>
            </div>
          </div>

          {/* Corner marks (gold) */}
          {[
            { t: 0,  l: 0,  rot: 0 },
            { t: 0,  r: 0,  rot: 90 },
            { b: 0,  r: 0,  rot: 180 },
            { b: 0,  l: 0,  rot: 270 },
          ].map((p, i) => (
            <div key={i} style={{
              position: 'absolute', top: p.t, left: p.l, right: p.r, bottom: p.b,
              transform: `rotate(${p.rot}deg)`, width: 32, height: 32,
            }}>
              <div style={{ position: 'absolute', top: 0, left: 0, width: 2, height: 22, background: '#D4B86A', borderRadius: 1 }}/>
              <div style={{ position: 'absolute', top: 0, left: 0, width: 22, height: 2, background: '#D4B86A', borderRadius: 1 }}/>
            </div>
          ))}
        </div>

        {/* Instruction */}
        <div style={{ marginTop: 22, textAlign: 'center', maxWidth: 300, alignSelf: 'center' }}>
          <div style={{ fontFamily: M.display, fontSize: 22, fontWeight: 500, color: '#fff' }}>
            Hold steady
          </div>
          <div style={{ marginTop: 6, fontSize: 13, color: 'rgba(255,255,255,0.65)', lineHeight: 1.45 }}>
            Fit the entire receipt within the frame. We'll capture it the moment it's clear.
          </div>
        </div>
      </div>

      {/* Enter manually link */}
      <div style={{ position: 'absolute', bottom: 138, left: 0, right: 0, display: 'flex', justifyContent: 'center', zIndex: 5 }}>
        <span style={{ fontSize: 13, color: 'rgba(255,255,255,0.75)', fontWeight: 600, borderBottom: '1px dotted rgba(255,255,255,0.4)', paddingBottom: 1 }}>
          Or enter manually
        </span>
      </div>

      {/* Bottom mode toggle (Material segmented buttons) */}
      <div style={{ position: 'absolute', bottom: 178, left: 0, right: 0, display: 'flex', justifyContent: 'center', zIndex: 5 }}>
        <div style={{ display: 'flex', borderRadius: 999, overflow: 'hidden', border: '1px solid rgba(255,255,255,0.14)' }}>
          {[{ k: 'auto', l: 'Auto', on: true }, { k: 'manual', l: 'Manual' }, { k: 'multi', l: 'Multi-page' }].map(t => (
            <div key={t.k} style={{
              padding: '10px 18px', fontSize: 13, fontWeight: 600, letterSpacing: 0.2,
              background: t.on ? 'rgba(255,255,255,0.92)' : 'transparent',
              color: t.on ? M.ink : 'rgba(255,255,255,0.7)',
            }}>{t.l}</div>
          ))}
        </div>
      </div>

      {/* Bottom dock — gallery, capture, FAB scan */}
      <div style={{
        position: 'absolute', bottom: 0, left: 0, right: 0, height: 178,
        background: 'linear-gradient(180deg, transparent, rgba(0,0,0,0.35) 40%)',
        padding: '0 32px 36px', display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between',
      }}>
        <button style={{
          width: 56, height: 56, borderRadius: 16, border: 'none',
          background: 'rgba(255,255,255,0.10)', color: '#fff',
          border: '1px solid rgba(255,255,255,0.16)',
          display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer',
        }}>
          <Ico d={MI.image} size={22} c="#fff"/>
        </button>

        <button style={{
          width: 80, height: 80, borderRadius: 999, border: 'none', cursor: 'pointer',
          background: 'transparent', position: 'relative',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
        }}>
          <div style={{ position: 'absolute', inset: 0, borderRadius: 999, border: '3px solid rgba(255,255,255,0.85)' }}/>
          <div style={{ width: 64, height: 64, borderRadius: 999, background: '#fff' }}/>
        </button>

        <button style={{
          width: 56, height: 56, borderRadius: 16, border: 'none',
          background: 'rgba(255,255,255,0.10)', color: '#fff',
          border: '1px solid rgba(255,255,255,0.16)',
          display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer',
        }}>
          <Ico d={MI.qr} size={22} c="#fff"/>
        </button>
      </div>
    </div>
  </AndroidPhone>
);

// ─────────────────────────────────────────────────────────────
// 4 · RECEIPT DETAIL
// ─────────────────────────────────────────────────────────────
const ScreenDetailM = () => (
  <AndroidPhone statusBg={M.bg} navBg={M.bg}>
    <div style={{ height: '100%', display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
      {/* Top app bar */}
      <div style={{
        height: 64, padding: '0 4px', flexShrink: 0,
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        background: M.bg,
      }}>
        <button style={iconBtnM}><Ico d={MI.back} size={24} c={M.ink}/></button>
        <span style={{ fontFamily: M.display, fontSize: 16, fontWeight: 600, color: M.ink }}>Receipt</span>
        <div style={{ display: 'flex' }}>
          <button style={iconBtnM}><Ico d={MI.share} size={22} c={M.ink2}/></button>
          <button style={iconBtnM}><Ico d={MI.more} size={22} c={M.ink2}/></button>
        </div>
      </div>

      <div style={{ flex: 1, overflow: 'auto', padding: '0 16px 110px' }}>
        {/* Hero */}
        <div style={{ padding: '4px 4px 0' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 8 }}>
            <div style={{
              width: 32, height: 32, borderRadius: 8, background: M.surfaceVar,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontFamily: M.display, fontWeight: 700, fontSize: 13, color: M.onPrimaryC, letterSpacing: 0.5,
            }}>SM</div>
            <span style={{ fontSize: 13, color: M.ink2, fontWeight: 600, letterSpacing: 0.2 }}>SM Appliance Center</span>
          </div>
          <h1 style={{
            margin: '6px 0 0', fontFamily: M.display, fontWeight: 500,
            fontSize: 26, letterSpacing: -0.4, lineHeight: 1.15, color: M.ink,
          }}>LG 410L Inverter Refrigerator</h1>
          <div style={{ marginTop: 10, display: 'flex', alignItems: 'baseline', gap: 8 }}>
            <span style={{ fontFamily: M.display, fontSize: 28, fontWeight: 600, letterSpacing: -0.3, color: M.ink }}>₱38,995.00</span>
            <span style={{ fontSize: 13, color: M.ink3 }}>· paid 5 May 2026</span>
          </div>
        </div>

        {/* Receipt preview card */}
        <div style={{
          marginTop: 18, background: M.surface, border: `1px solid ${M.hair}`, borderRadius: 20,
          padding: 14, display: 'flex', gap: 14,
          boxShadow: '0 1px 2px rgba(26,31,46,0.04)',
        }}>
          <div style={{
            width: 96, height: 130, borderRadius: 10, overflow: 'hidden', flexShrink: 0,
            background: '#FBF8F2', border: `1px solid ${M.hair}`, position: 'relative',
            boxShadow: 'inset 0 -8px 12px -8px rgba(26,31,46,0.15)',
          }}>
            <div style={{ padding: 8, fontFamily: M.mono, fontSize: 6, lineHeight: 1.5, color: M.ink2 }}>
              <div style={{ textAlign: 'center', fontWeight: 700, fontFamily: M.ui, fontSize: 7, letterSpacing: 1 }}>SM APPLIANCE</div>
              <div style={{ textAlign: 'center', color: M.ink3, fontSize: 5, marginTop: 2, marginBottom: 6 }}>Megamall, Mandaluyong</div>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}><span>LG 410L Ref</span><span>36,995</span></div>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}><span>Ext Warranty</span><span>2,000</span></div>
              <div style={{ borderTop: '0.5px dashed rgba(26,31,46,0.3)', margin: '6px 0 4px' }}/>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 700 }}><span>TOTAL</span><span>₱38,995</span></div>
              <div style={{ marginTop: 8, fontSize: 5, color: M.ink3 }}>BPI ····8821</div>
            </div>
          </div>
          <div style={{ flex: 1, minWidth: 0, display: 'flex', flexDirection: 'column', justifyContent: 'space-between', padding: '4px 0' }}>
            <div>
              <div style={{ fontSize: 11, color: M.ink3, fontWeight: 600, letterSpacing: 1, textTransform: 'uppercase', marginBottom: 6 }}>Original receipt</div>
              <div style={{ fontSize: 13, color: M.ink2, lineHeight: 1.5 }}>Captured 5 May 09:41<br/>1 page · 312 KB</div>
            </div>
            <div style={{ display: 'flex', gap: 8 }}>
              <Chip tone="outline" icon={MI.download}>PDF</Chip>
              <Chip tone="outline" icon={MI.share}>Share</Chip>
            </div>
          </div>
        </div>

        {/* PROTECTION */}
        <h3 style={sectionHM}>Protection</h3>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          {/* Warranty */}
          <div style={{
            background: M.surfaceHi, borderRadius: 20, border: `1px solid ${M.hair}`, padding: 18,
            boxShadow: '0 1px 2px rgba(26,31,46,0.04)',
          }}>
            <div style={{ display: 'flex', gap: 14, alignItems: 'flex-start' }}>
              <div style={{
                width: 40, height: 40, borderRadius: 12, background: M.tertiaryC, color: M.tertiary,
                display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
              }}>
                <Ico d={MI.shield} size={22} c={M.tertiary} sw={1.8}/>
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 11, color: M.ink3, fontWeight: 600, letterSpacing: 1.1, textTransform: 'uppercase' }}>Extended warranty</div>
                <div style={{ fontFamily: M.display, fontSize: 20, fontWeight: 500, color: M.ink, marginTop: 4 }}>Until 5 May 2028</div>
                <div style={{ fontSize: 12, color: M.ink3, marginTop: 4 }}>2 years remaining · 730 days</div>
              </div>
            </div>
            <div style={{ marginTop: 16, height: 4, borderRadius: 999, background: 'rgba(26,31,46,0.06)', overflow: 'hidden' }}>
              <div style={{ width: '4%', height: '100%', background: M.tertiary, borderRadius: 999 }}/>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 6, fontSize: 11, color: M.ink3 }}>
              <span>Today</span><span>5 May 2028</span>
            </div>
          </div>

          {/* Return window */}
          <div style={{
            background: M.surfaceHi, borderRadius: 20, border: `1px solid ${M.hair}`, padding: 16,
            display: 'flex', alignItems: 'center', gap: 14,
          }}>
            <div style={{
              width: 40, height: 40, borderRadius: 12, background: M.warnC, color: M.warn,
              display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
            }}>
              <Ico d={MI.clock} size={22} c={M.warn} sw={1.8}/>
            </div>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 11, color: M.ink3, fontWeight: 600, letterSpacing: 1.1, textTransform: 'uppercase' }}>Return window</div>
              <div style={{ fontSize: 15, color: M.ink, fontWeight: 600, marginTop: 3 }}>Closes 12 May · in 7 days</div>
            </div>
          </div>

          {/* Reminder */}
          <div style={{
            background: 'transparent', borderRadius: 20, border: `1px dashed ${M.outline}`, padding: '14px 16px',
            display: 'flex', alignItems: 'center', gap: 14,
          }}>
            <Ico d={MI.bellOn} size={22} c={M.ink2}/>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 14, color: M.ink, fontWeight: 600 }}>Reminder set</div>
              <div style={{ fontSize: 12, color: M.ink3, marginTop: 2 }}>3 days before warranty expires</div>
            </div>
            {/* Material switch */}
            <div style={{ width: 52, height: 32, borderRadius: 999, background: M.ink, position: 'relative', border: `2px solid ${M.ink}` }}>
              <div style={{ position: 'absolute', top: 4, right: 4, width: 20, height: 20, borderRadius: 999, background: M.bg, boxShadow: '0 1px 3px rgba(0,0,0,0.25)' }}/>
            </div>
          </div>
        </div>

        {/* ITEMS */}
        <h3 style={sectionHM}>Items</h3>
        <div style={{ background: M.surface, borderRadius: 20, border: `1px solid ${M.hair}`, overflow: 'hidden' }}>
          {[
            { n: 'LG 410L Inverter Refrigerator', sub: 'Model GR-B432SQHL · 1 unit', amt: '36,995.00' },
            { n: 'Extended Warranty 2 years',     sub: 'Service Plus · attached',    amt: '2,000.00' },
          ].map((it, i, arr) => (
            <div key={i} style={{
              padding: '14px 16px', display: 'flex', alignItems: 'center', justifyContent: 'space-between',
              borderBottom: i < arr.length - 1 ? `1px solid ${M.hair}` : 'none',
            }}>
              <div style={{ flex: 1, minWidth: 0, paddingRight: 12 }}>
                <div style={{ fontSize: 14, color: M.ink, fontWeight: 600 }}>{it.n}</div>
                <div style={{ fontSize: 12, color: M.ink3, marginTop: 2 }}>{it.sub}</div>
              </div>
              <div style={{ fontFamily: M.display, fontSize: 14, color: M.ink, fontWeight: 600 }}>₱{it.amt}</div>
            </div>
          ))}
          <div style={{ padding: '14px 16px', display: 'flex', justifyContent: 'space-between', background: 'rgba(26,31,46,0.025)' }}>
            <span style={{ fontSize: 12, color: M.ink3, fontWeight: 600, letterSpacing: 1, textTransform: 'uppercase' }}>Total</span>
            <span style={{ fontFamily: M.display, fontSize: 16, color: M.ink, fontWeight: 600 }}>₱38,995.00</span>
          </div>
        </div>

        {/* DETAILS */}
        <h3 style={sectionHM}>Details</h3>
        <div style={{ background: M.surface, borderRadius: 20, border: `1px solid ${M.hair}`, overflow: 'hidden' }}>
          {[
            { k: 'Store',    v: 'SM Megamall, Mandaluyong' },
            { k: 'Date',     v: '5 May 2026 · 09:41' },
            { k: 'Payment',  v: 'BPI Credit ····8821' },
            { k: 'Category', v: 'Appliances' },
            { k: 'Tags',     v: 'Home · Kitchen' },
          ].map((m, i, arr) => (
            <div key={i} style={{
              padding: '14px 16px', display: 'flex', justifyContent: 'space-between',
              borderBottom: i < arr.length - 1 ? `1px solid ${M.hair}` : 'none',
            }}>
              <span style={{ fontSize: 13, color: M.ink3 }}>{m.k}</span>
              <span style={{ fontSize: 13, color: M.ink, fontWeight: 500 }}>{m.v}</span>
            </div>
          ))}
        </div>

        {/* Edit FAB-style action button */}
        <button style={{
          marginTop: 22, width: '100%', height: 52, borderRadius: 26, border: `1px solid ${M.outline}`,
          background: 'transparent', color: M.ink, fontFamily: M.ui, fontSize: 14, fontWeight: 600,
          display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 10, cursor: 'pointer',
        }}>
          <Ico d={MI.edit} size={20} c={M.ink}/> Edit details
        </button>
      </div>
    </div>
  </AndroidPhone>
);

const sectionHM = {
  margin: '24px 4px 10px',
  fontFamily: M.ui, fontSize: 12, fontWeight: 700, letterSpacing: 1.4,
  color: M.ink3, textTransform: 'uppercase',
};

// ─────────────────────────────────────────────────────────────
// 5 · MANUAL ADD RECEIPT (Android)
// ─────────────────────────────────────────────────────────────
const ScreenManualM = () => {
  const Field = ({ label, value, sub, right, big }) => (
    <div style={{ padding: '14px 16px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 12 }}>
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ fontSize: 11, color: M.ink3, fontWeight: 600, letterSpacing: 1, textTransform: 'uppercase' }}>{label}</div>
        <div style={{
          marginTop: 4, fontSize: big ? 22 : 15,
          fontFamily: big ? M.display : M.ui,
          fontWeight: big ? 500 : 600, letterSpacing: big ? -0.4 : 0, color: M.ink,
        }}>{value}</div>
        {sub && <div style={{ fontSize: 11, color: M.ink3, marginTop: 3 }}>{sub}</div>}
      </div>
      {right}
    </div>
  );
  const Outline = ({ label, value, sub, focus }) => (
    <div style={{ position: 'relative', padding: '14px 16px',
      border: `${focus ? 2 : 1}px solid ${focus ? M.primary : M.outline}`,
      borderRadius: 12, background: M.surface,
    }}>
      <span style={{ position: 'absolute', top: -8, left: 12, padding: '0 6px',
        background: M.bg, fontSize: 11, fontWeight: 600,
        color: focus ? M.primary : M.ink3, letterSpacing: 0.2,
      }}>{label}</span>
      <div style={{ fontSize: 15, color: M.ink, fontWeight: 600 }}>{value}</div>
      {sub && <div style={{ fontSize: 11, color: M.ink3, marginTop: 4 }}>{sub}</div>}
    </div>
  );

  return (
    <AndroidPhone statusBg={M.bg} navBg={M.bg}>
      <div style={{ height: '100%', display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
        {/* Top app bar with Save action */}
        <div style={{
          height: 64, padding: '0 4px 0 4px', flexShrink: 0,
          display: 'flex', alignItems: 'center', justifyContent: 'space-between', background: M.bg,
        }}>
          <button style={iconBtnM}><Ico d={MI.back} size={24} c={M.ink}/></button>
          <span style={{ fontFamily: M.display, fontSize: 16, fontWeight: 600, color: M.ink }}>New receipt</span>
          <button style={{
            height: 40, padding: '0 16px', marginRight: 8, borderRadius: 20, border: 'none',
            background: M.primaryC, color: M.onPrimaryC, fontFamily: M.ui, fontSize: 13, fontWeight: 700, letterSpacing: 0.3,
            cursor: 'pointer',
          }}>Save</button>
        </div>

        <div style={{ flex: 1, overflow: 'auto', padding: '4px 16px 32px' }}>
          {/* Hero — store + total card */}
          <div style={{
            background: M.surfaceHi, border: `1px solid ${M.hair}`, borderRadius: 24, padding: '18px',
            boxShadow: '0 1px 2px rgba(26,31,46,0.05), 0 4px 12px rgba(26,31,46,0.06)',
          }}>
            <div style={{ fontSize: 11, color: M.ink3, fontWeight: 600, letterSpacing: 1.2, textTransform: 'uppercase' }}>Store</div>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: 6 }}>
              <span style={{ fontFamily: M.display, fontSize: 22, fontWeight: 500, letterSpacing: -0.3, color: M.ink }}>SM Appliance</span>
              <Ico d={MI.search} size={18} c={M.ink3}/>
            </div>
            <div style={{ display: 'flex', gap: 6, marginTop: 8, flexWrap: 'wrap' }}>
              {['SM Appliance', 'Mercury Drug', 'Lazada', 'Abenson', 'Shopee'].map((s, i) => (
                <Chip key={s} tone={i === 0 ? 'gold' : 'outline'}>{s}</Chip>
              ))}
            </div>

            <div style={{ height: 1, background: M.hair, margin: '16px 0' }}/>

            <div style={{ fontSize: 11, color: M.ink3, fontWeight: 600, letterSpacing: 1.2, textTransform: 'uppercase' }}>Total</div>
            <div style={{ display: 'flex', alignItems: 'baseline', gap: 4, marginTop: 6 }}>
              <span style={{ fontFamily: M.display, fontSize: 14, color: M.ink2, fontWeight: 500 }}>₱</span>
              <span style={{ fontFamily: M.display, fontSize: 38, fontWeight: 500, letterSpacing: -1, lineHeight: 1, color: M.ink }}>38,995</span>
              <span style={{ fontSize: 14, color: M.ink3, fontWeight: 500 }}>.00</span>
              <div style={{ marginLeft: 'auto', height: 28, padding: '0 10px', borderRadius: 8, background: M.surfaceVar, color: M.ink2, fontSize: 12, fontWeight: 600, display: 'flex', alignItems: 'center' }}>PHP</div>
            </div>
          </div>

          {/* When & how */}
          <h3 style={sectionHM}>When & how</h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            <Outline label="Purchase date" value="5 May 2026" sub="Today · 09:41" focus/>
            <Outline label="Category" value="Appliances"/>
            <Outline label="Payment method" value="BPI Credit ····8821"/>
          </div>

          {/* Items */}
          <h3 style={sectionHM}>Items</h3>
          <div style={{ background: M.surface, borderRadius: 20, border: `1px solid ${M.hair}`, overflow: 'hidden' }}>
            {[
              { n: 'LG 410L Inverter Refrigerator', q: '1 unit', amt: '36,995.00' },
              { n: 'Extended Warranty 2y',          q: 'Service Plus', amt: '2,000.00' },
            ].map((it, i, arr) => (
              <div key={i} style={{
                padding: '13px 16px', display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                borderBottom: `1px solid ${M.hair}`,
              }}>
                <div style={{ minWidth: 0, flex: 1, paddingRight: 10 }}>
                  <div style={{ fontSize: 14, color: M.ink, fontWeight: 600 }}>{it.n}</div>
                  <div style={{ fontSize: 12, color: M.ink3, marginTop: 2 }}>{it.q}</div>
                </div>
                <span style={{ fontFamily: M.display, fontSize: 14, color: M.ink, fontWeight: 600 }}>₱{it.amt}</span>
              </div>
            ))}
            <button style={{
              width: '100%', padding: '14px 16px', background: 'transparent', border: 'none', cursor: 'pointer',
              display: 'flex', alignItems: 'center', gap: 10, color: M.primary, fontWeight: 700, fontSize: 14,
            }}>
              <Ico d={MI.add} size={20} c={M.primary}/> Add item
            </button>
          </div>

          {/* Photo attach */}
          <h3 style={sectionHM}>Receipt photo (optional)</h3>
          <div style={{ display: 'flex', gap: 10 }}>
            {[
              { l: 'Scan',   i: MI.scan },
              { l: 'Photos', i: MI.image },
              { l: 'Files',  i: MI.upload },
            ].map(b => (
              <button key={b.l} style={{
                flex: 1, height: 92, borderRadius: 16, background: M.surface,
                border: `1px dashed ${M.outline}`, display: 'flex', flexDirection: 'column', gap: 6,
                alignItems: 'center', justifyContent: 'center', cursor: 'pointer', color: M.ink2,
              }}>
                <Ico d={b.i} size={22} c={M.ink2}/>
                <span style={{ fontSize: 12, fontWeight: 600 }}>{b.l}</span>
              </button>
            ))}
          </div>

          {/* Protection */}
          <h3 style={sectionHM}>Protection</h3>
          <div style={{ background: M.surfaceHi, borderRadius: 20, border: `1px solid ${M.hair}`, overflow: 'hidden' }}>
            <Field
              label="Warranty length"
              value="2 years"
              sub="Until 5 May 2028"
              right={
                <div style={{ display: 'flex', borderRadius: 999, overflow: 'hidden', border: `1px solid ${M.outline}` }}>
                  {['1y', '2y', '3y'].map(o => (
                    <span key={o} style={{
                      padding: '7px 12px',
                      background: o === '2y' ? M.ink : 'transparent',
                      color: o === '2y' ? M.bg : M.ink2,
                      fontSize: 11, fontWeight: 700, letterSpacing: 0.2,
                    }}>{o}</span>
                  ))}
                </div>
              }
            />
            <div style={{ height: 1, background: M.hair }}/>
            <Field label="Return window" value="7 days" sub="Closes 12 May" right={<Ico d={MI.clock} size={18} c={M.ink3}/>}/>
            <div style={{ height: 1, background: M.hair }}/>
            <div style={{ padding: '14px 16px', display: 'flex', alignItems: 'center', gap: 12 }}>
              <Ico d={MI.bellOn} size={22} c={M.ink2}/>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 14, color: M.ink, fontWeight: 600 }}>Remind me</div>
                <div style={{ fontSize: 12, color: M.ink3, marginTop: 2 }}>3 days before warranty ends</div>
              </div>
              <div style={{ width: 52, height: 32, borderRadius: 999, background: M.ink, position: 'relative', border: `2px solid ${M.ink}` }}>
                <div style={{ position: 'absolute', top: 4, right: 4, width: 20, height: 20, borderRadius: 999, background: M.bg, boxShadow: '0 1px 3px rgba(0,0,0,0.25)' }}/>
              </div>
            </div>
          </div>

          {/* Save large */}
          <button style={{
            marginTop: 22, width: '100%', height: 56, borderRadius: 28, border: 'none',
            background: M.ink, color: M.bg, fontFamily: M.ui, fontSize: 15, fontWeight: 600, letterSpacing: 0.2,
            display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 10, cursor: 'pointer',
            boxShadow: '0 6px 14px -4px rgba(26,31,46,0.4)',
          }}>
            <Ico d={MI.shield} size={20} c={M.bg}/> Save to vault
          </button>
        </div>
      </div>
    </AndroidPhone>
  );
};

Object.assign(window, { ScreenVaultM, ScreenVaultEmptyM, ScreenScanM, ScreenDetailM, ScreenManualM, M });
