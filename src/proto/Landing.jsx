// ===== Landing page =====
function PNav({ lang, setLang, onStart, onLogin, onExplore }){
  const t = I18N[lang];
  return (
    <div className="pnav">
      <div className="pnav-inner">
        <div className="brand"><Logo/> <BrandName/></div>
        <nav className="pnav-links">
          <a onClick={onExplore} className="nav-explore" style={{cursor:"pointer"}}>{I.search({width:14,height:14})} {t.mkt_nav}</a>
          <a href="#features">{t.nav_features}</a>
          <a href="#themes">{t.nav_themes}</a>
          <a href="#pricing">{t.nav_pricing}</a>
        </nav>
        <div className="pnav-right">
          <LangPill lang={lang} setLang={setLang}/>
          <button className="btn btn-ghost btn-sm" onClick={onLogin}>{t.nav_login}</button>
          <button className="btn btn-accent btn-sm" onClick={onStart}>{t.cta_start}</button>
          <NavMenu lang={lang} setLang={setLang}
            links={[[t.mkt_nav,onExplore],[t.nav_features,"#features"],[t.nav_themes,"#themes"],[t.nav_pricing,"#pricing"]]}
            actions={[[t.nav_login,onLogin],[t.cta_start,onStart,true]]}/>
        </div>
      </div>
    </div>
  );
}
function NavMenu({ lang, setLang, links, actions }){
  const [open, setOpen] = React.useState(false);
  React.useEffect(()=>{ if(!open) return; const k=(e)=>{ if(e.key==="Escape") setOpen(false); }; addEventListener("keydown",k); return ()=>removeEventListener("keydown",k); }, [open]);
  return (
    <React.Fragment>
      <button className="pnav-burger" aria-label="Menu" onClick={()=>setOpen(true)}>
        <svg viewBox="0 0 24 24" width="20" height="20" fill="none"><path d="M4 7h16M4 12h16M4 17h10" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round"/></svg>
      </button>
      {open && ReactDOM.createPortal(
        <div className="nm-scrim" onClick={()=>setOpen(false)}>
          <div className="nm-sheet" onClick={e=>e.stopPropagation()}>
            <div className="nm-head">
              <div className="brand"><Logo/> <BrandName/></div>
              <button className="nm-x" aria-label="Close" onClick={()=>setOpen(false)}>{I.x({width:18,height:18})}</button>
            </div>
            <nav className="nm-links">
              {links.map(([lab,go],i)=>(
                <a key={i} href={typeof go==="string"? go : undefined} onClick={()=>{ setOpen(false); if(typeof go==="function") go(); }}>{lab}{I.arrow({width:16,height:16})}</a>
              ))}
            </nav>
            <div className="nm-lang"><LangPill lang={lang} setLang={setLang}/></div>
            <div className="nm-acts">
              {actions.map(([lab,go,accent],i)=>(
                <button key={i} className={"btn "+(accent?"btn-accent":"btn-ghost")} onClick={()=>{ setOpen(false); go(); }}>{lab}</button>
              ))}
            </div>
          </div>
        </div>, document.body
      )}
    </React.Fragment>
  );
}
function LangPill({ lang, setLang }){
  return (
    <div className="lang">
      {["uz","ru","en"].map(l=>(
        <button key={l} className={lang===l?"on":""} onClick={()=>setLang(l)}>{I18N[l]._label}</button>
      ))}
    </div>
  );
}

// mini theme preview card (themes showcase)
function ThemeCard({ themeId, shop, lang, onPick }){
  const th = THEMES[themeId];
  const v = th.vars;
  const pal = PALETTE_MAP[th.defaultPalette] || PALETTES[0];
  const prods = shop.products.slice(0,4);
  const tr = v["--s-radius-sm"];
  return (
    <div className="theme-card" style={{"--tbg":pal.bg, "--tr":tr}} onClick={()=>onPick(themeId)}>
      <div className="tc-view" style={{background:pal.bg, color:pal.ink, fontFamily:v["--s-font-body"]}}>
        <div className="tc-shop">
          <div className="tc-av ph" style={{"--ph-tone":pal.swatch}}></div>
          <b style={{fontFamily:v["--s-font-display"], fontWeight:v["--s-display-weight"], letterSpacing:v["--s-display-spacing"]}}>{shop.name}</b>
        </div>
        <div className="tc-tiles">
          {prods.map(p=>(
            <div key={p.id} className="tc-tile" style={{background:pal.surface}}>
              <div className="tcimg ph" style={{"--ph-tone":p.tone, borderRadius:tr}}></div>
              <div className="tcmeta" style={{fontFamily:v["--s-font-display"]}}>
                <div style={{color:pal.ink}}>{p.name[lang]}</div>
                <div style={{color:pal.accent, marginTop:2}}>{fmtPrice(p.price,lang).replace(/\u202f?[^\d\u202f].*/, "")}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
      <div className="tc-foot">
        <b style={{display:"flex",alignItems:"center",gap:8}}><span className="tc-swatch" style={{background:pal.accent}}></span>{th.name[lang]}</b>
        <span className="tc-go">{lang==="en"?"Preview":lang==="ru"?"\u041e\u0442\u043a\u0440\u044b\u0442\u044c":"Ko\u02bbrish"} {I.arrow({width:14,height:14})}</span>
      </div>
    </div>
  );
}

// ===== Theme studio: one live phone that really changes per theme (layout, fonts, colours, corners)
// + an editorial list of themes, each name set in its own typeface. Auto-plays until you touch it. =====
addI18N({
  ts_use:       ["Use this theme", "Выбрать тему", "Shu mavzuni tanlash"],
  ts_live:      ["Live preview", "Живой просмотр", "Jonli ko‘rinish"],
  ts_l_grid:    ["Grid — a classic catalogue", "Сетка — классический каталог", "To‘r — klassik katalog"],
  ts_l_gallery: ["Gallery — big photos first", "Галерея — крупные фото на первом плане", "Galereya — avvalo katta suratlar"],
  ts_l_list:    ["List — quick to scan", "Список — быстро просматривать", "Ro‘yxat — tez ko‘zdan kechirish"],
  ts_l_magazine:["Magazine — an editorial look", "Журнал — как в глянцевом журнале", "Jurnal — jurnaldagidek ko‘rinish"],
  ts_new:       ["New season", "Новый сезон", "Yangi mavsum"],
  ts_all:       ["All", "Все", "Hammasi"],
  ts_hint:      ["Hover or tap a theme — the phone changes live.", "Наведите или нажмите на тему — телефон меняется сразу.", "Mavzu ustiga olib boring yoki bosing — telefon darhol o‘zgaradi."],
});
const TS_CSS = `
.ts{display:grid;grid-template-columns:minmax(300px,440px) 1fr;gap:64px;align-items:center;margin-top:30px}
.ts-stage{position:relative;display:grid;place-items:center;padding:24px 0 36px}
.ts-glow{position:absolute;inset:4% -4% 10%;border-radius:50%;background:radial-gradient(closest-side, color-mix(in srgb, var(--ts-accent) 42%, transparent), transparent 75%);filter:blur(28px);transition:background .7s}
.ts-fade{position:relative;animation:tsIn .6s cubic-bezier(.2,.7,.2,1)}
@keyframes tsIn{from{opacity:0;transform:translateY(16px) scale(.975)}to{opacity:1;transform:none}}
.ts-phone{position:relative;width:300px;height:612px;border-radius:48px;padding:11px;background:#121212;box-shadow:0 50px 90px -30px rgba(20,15,10,.55),0 0 0 1px rgba(255,255,255,.06) inset,0 0 0 3px #2b2b2b inset}
.ts-notch{position:absolute;top:19px;left:50%;transform:translateX(-50%);width:90px;height:25px;border-radius:14px;background:#121212;z-index:3}
.ts-screen{position:relative;width:100%;height:100%;border-radius:38px;overflow:hidden}
.ts-cover{height:120px;background-size:cover;background-position:center;position:relative}
.ts-cover::after{content:"";position:absolute;inset:0;background:linear-gradient(180deg,transparent 45%,rgba(0,0,0,.18))}
.ts-id{position:relative;display:flex;flex-direction:column;align-items:flex-start;gap:2px;padding:0 16px;margin-top:-28px}
.ts-av{width:56px;height:56px;border-radius:50%;border:3px solid;background-size:cover;background-position:center;margin-bottom:6px;box-shadow:0 6px 16px rgba(0,0,0,.15)}
.ts-id b{font-size:22px;line-height:1.05}
.ts-id small{font-size:11px;opacity:.6}
.ts-chips{display:flex;gap:6px;padding:12px 16px 12px;overflow:hidden}
.ts-chips span{flex:none;font-size:11px;font-weight:600;padding:5px 10px;white-space:nowrap}
.ts-body{padding:0 16px 16px}
.ts-g2{display:grid;grid-template-columns:1fr 1fr;gap:10px}
.ts-img{background-size:cover;background-position:center}
.ts-cap{font-size:11.5px;margin-top:6px;line-height:1.3;min-width:0}
.ts-cap b{display:block;font-weight:700;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.ts-hero{position:relative;height:250px;background-size:cover;background-position:center;overflow:hidden}
.ts-hero::after{content:"";position:absolute;inset:0;background:linear-gradient(180deg,transparent 45%,rgba(0,0,0,.55))}
.ts-hero-cap{position:absolute;left:14px;right:14px;bottom:12px;z-index:1;color:#fff}
.ts-hero-cap b{display:block;font-size:20px;line-height:1.05}
.ts-thumbs{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin-top:8px}
.ts-thumbs div{aspect-ratio:1/1}
.ts-li{display:flex;align-items:center;gap:12px;padding:9px 0;border-bottom:1px solid}
.ts-li .ts-img{width:56px;height:56px;flex:none}
.ts-li .ts-cap{flex:1;margin:0;font-size:12.5px}
.ts-li em{font-style:normal;opacity:.5;font-size:16px}
.ts-mag-h{font-size:34px;line-height:.95;margin:2px 0 12px}
.ts-mag-big{height:180px}
.ts-mag-2{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-top:12px;align-items:start}
.ts-mag-2>div:last-child{margin-top:26px}
.ts-live{position:absolute;bottom:0;left:50%;transform:translateX(-50%);display:inline-flex;align-items:center;gap:8px;font-size:12.5px;font-weight:700;padding:7px 14px;border-radius:999px;background:var(--surface,#fff);color:var(--ink,#16150f);box-shadow:0 10px 24px rgba(20,15,10,.12);white-space:nowrap}
.ts-live i{width:8px;height:8px;border-radius:50%;background:#2fb36a;animation:tsPulse 1.8s infinite}
@keyframes tsPulse{0%{box-shadow:0 0 0 0 rgba(47,179,106,.55)}70%{box-shadow:0 0 0 9px rgba(47,179,106,0)}100%{box-shadow:0 0 0 0 rgba(47,179,106,0)}}
.ts-hint{color:var(--soft,#6b665c);font-size:14px;margin:0 0 10px}
.ts-list{display:flex;flex-direction:column;border-top:1px solid var(--line,#e5e0d8)}
.ts-item{position:relative;border-bottom:1px solid var(--line,#e5e0d8)}
.ts-row{width:100%;display:flex;align-items:center;gap:18px;padding:18px 4px;background:none;border:0;text-align:left;cursor:pointer;color:var(--soft,#8a857b);transition:color .3s}
.ts-item.on .ts-row,.ts-row:hover,.ts-row:focus-visible{color:var(--ink,#16150f)}
.ts-no{font:600 12px/1 'Space Mono',monospace;opacity:.55;width:24px;flex:none}
.ts-name{flex:1;min-width:0;font-size:clamp(24px,3.1vw,38px);line-height:1.05;transition:transform .4s cubic-bezier(.2,.7,.2,1)}
.ts-item.on .ts-name{transform:translateX(8px)}
.ts-dots{display:flex;flex:none}
.ts-dots i{width:20px;height:20px;border-radius:50%;border:2px solid var(--paper,#fff);margin-left:-7px;box-shadow:0 1px 3px rgba(0,0,0,.12)}
.ts-more{display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:12px;padding:0 4px 20px 46px;color:var(--soft,#6b665c);font-size:14.5px;animation:tsIn .45s cubic-bezier(.2,.7,.2,1)}
.ts-prog{position:absolute;left:0;bottom:-1px;height:2px;background:var(--ts-accent);animation:tsProg 4.2s linear forwards}
@keyframes tsProg{from{width:0}to{width:100%}}
@media (max-width:900px){
  .ts{grid-template-columns:1fr;gap:18px}
  .ts-phone{width:272px;height:556px}
  .ts-name{font-size:26px}
  .ts-more{padding-left:44px}
}
@media (prefers-reduced-motion:reduce){.ts-fade,.ts-more{animation:none}.ts-prog{display:none}}
`;

function TsPhone({ themeId, shop, lang, t }){
  const th = THEMES[themeId], v = th.vars || {};
  const pal = PALETTE_MAP[th.defaultPalette] || PALETTES[0];
  const disp = { fontFamily:v["--s-font-display"], fontWeight:v["--s-display-weight"], letterSpacing:v["--s-display-spacing"] };
  const r = v["--s-radius"] || v["--s-radius-sm"] || "12px";
  const surface = pal.surface || pal.bg;
  const line = "color-mix(in srgb, "+pal.ink+" 14%, transparent)";
  const kw = IMG_KW[shop.type];
  const ps = shop.products.slice(0,6);
  const img = (p,i,w,h)=> "url("+photoURL(p.tone, pslot(shop.id,p,0), w,h, kw, i)+")";
  const price = (p)=> fmtPrice(typeof pMin==="function"? pMin(p) : p.price, lang);
  const name = (p)=> textFB(p.name, lang);
  const cats = []; ps.forEach(p=>{ const c = catLabel(p.catId, lang); if(c && !cats.includes(c)) cats.push(c); });
  const layout = th.layout || "grid";
  const Cap = ({ p })=> <div className="ts-cap"><b>{name(p)}</b><span style={{color:pal.accent, fontWeight:700}}>{price(p)}</span></div>;
  let body;
  if(layout==="gallery") body = (
    <div className="ts-body">
      {ps[0] && <div className="ts-hero ts-img" style={{borderRadius:r, backgroundImage:img(ps[0],0,560,500), backgroundColor:ps[0].tone}}>
        <div className="ts-hero-cap"><b style={disp}>{name(ps[0])}</b><span>{price(ps[0])}</span></div></div>}
      <div className="ts-thumbs">{ps.slice(1,4).map((p,i)=><div key={p.id} className="ts-img" style={{borderRadius:r, backgroundImage:img(p,i+1,200,200), backgroundColor:p.tone}}></div>)}</div>
    </div>);
  else if(layout==="list") body = (
    <div className="ts-body">{ps.slice(0,5).map((p,i)=>(
      <div key={p.id} className="ts-li" style={{borderColor:line}}>
        <div className="ts-img" style={{borderRadius:r, backgroundImage:img(p,i,120,120), backgroundColor:p.tone}}></div>
        <Cap p={p}/><em>›</em>
      </div>))}</div>);
  else if(layout==="magazine") body = (
    <div className="ts-body">
      <div className="ts-mag-h" style={disp}>{t.ts_new}</div>
      {ps[0] && <div className="ts-img ts-mag-big" style={{borderRadius:r, backgroundImage:img(ps[0],0,560,360), backgroundColor:ps[0].tone}}></div>}
      <div className="ts-mag-2">{ps.slice(1,3).map((p,i)=><div key={p.id}><div className="ts-img" style={{aspectRatio:"3/4", borderRadius:r, backgroundImage:img(p,i+1,240,320), backgroundColor:p.tone}}></div><Cap p={p}/></div>)}</div>
    </div>);
  else body = (
    <div className="ts-body ts-g2">{ps.slice(0,4).map((p,i)=>(
      <div key={p.id} style={{background:surface, borderRadius:r, padding:6}}>
        <div className="ts-img" style={{aspectRatio:"4/5", borderRadius:"calc("+r+" - 2px)", backgroundImage:img(p,i,240,300), backgroundColor:p.tone}}></div>
        <Cap p={p}/>
      </div>))}</div>);
  return (
    <div className="ts-phone" role="img" aria-label={th.name[lang]}>
      <span className="ts-notch" aria-hidden="true"></span>
      <div className="ts-screen" style={{background:pal.bg, color:pal.ink, fontFamily:v["--s-font-body"]}}>
        <div className="ts-cover" style={{backgroundImage:"url("+photoURL(pal.swatch, "cover-"+shop.id, 600,260, kw)+")", backgroundColor:pal.swatch}}></div>
        <div className="ts-id">
          <span className="ts-av" style={{borderColor:pal.bg, backgroundColor:pal.swatch, backgroundImage:"url("+photoURL(pal.swatch, "avatar-"+shop.id, 120,120, kw, 3)+")"}}></span>
          <b style={disp}>{shop.name}</b>
          <small>@{shop.handle}</small>
        </div>
        <div className="ts-chips">
          {[t.ts_all].concat(cats.slice(0,3)).map((c,i)=>(
            <span key={i} style={i===0? { background:pal.ink, color:pal.bg, borderRadius:r } : { border:"1px solid "+line, borderRadius:r }}>{c}</span>))}
        </div>
        {body}
      </div>
    </div>
  );
}

// ===== Theme showcase (v2): one big card per theme, like a theme store — a desktop browser view of the
// shop in that theme + the phone view tucked in the corner. Each layout really looks different. =====
const TSH_CSS = `
.tsh{display:grid;grid-template-columns:repeat(auto-fill,minmax(250px,1fr));gap:18px;margin-top:30px}
.tsh-card{position:relative;display:flex;flex-direction:column;border-radius:20px;background:var(--surface,#fff);border:1px solid var(--line,#e8e2d8);overflow:hidden;cursor:pointer;transition:transform .5s cubic-bezier(.2,.7,.2,1),box-shadow .5s}
.tsh-card:hover{transform:translateY(-4px);box-shadow:0 24px 48px -26px rgba(30,20,10,.38)}
/* small card: the desktop view and the phone view are rendered full-size, then scaled down — so the design stays exact */
.tsh-art{position:relative;padding:16px 16px 0;height:186px;overflow:hidden}
.tsh-browser{transition:transform .6s cubic-bezier(.2,.7,.2,1)}
.tsh-browser-in{width:520px;transform:scale(.42);transform-origin:top left;border-radius:20px 20px 0 0;overflow:hidden;box-shadow:0 30px 60px -20px rgba(20,15,10,.45)}
.tsh-card:hover .tsh-browser{transform:translateY(-5px)}
.tsh-phone{position:absolute;right:12px;bottom:-34px;width:84px;height:172px;transition:transform .6s cubic-bezier(.2,.7,.2,1);filter:drop-shadow(0 12px 18px rgba(0,0,0,.3))}
.tsh-card:hover .tsh-phone{transform:translateY(-10px) rotate(-2deg)}
.tsh-phone-in{width:300px;transform:scale(.28);transform-origin:top left}
.tsh-meta{display:flex;align-items:center;justify-content:space-between;gap:10px;padding:14px 16px 16px}
.tsh-meta b{display:block;font-size:20px;line-height:1.1;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.tsh-meta small{display:block;color:var(--soft,#6b665c);font-size:12.5px;margin-top:3px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.tsh-meta>div{min-width:0}
.tsh-dots{display:flex;margin-bottom:8px}
.tsh-dots i{width:14px;height:14px;border-radius:50%;border:2px solid var(--surface,#fff);margin-left:-5px;box-shadow:0 1px 3px rgba(0,0,0,.15)}
.tsh-dots i:first-child{margin-left:0}
.tsh-go{flex:none;display:inline-grid;place-items:center;width:38px;height:38px;border-radius:50%;border:1.5px solid var(--line,#e5e0d8);background:none;color:inherit;cursor:pointer;transition:background .3s,color .3s,border-color .3s}
.tsh-card:hover .tsh-go{background:var(--ink,#16150f);color:var(--paper,#fff);border-color:transparent}
.tb{height:300px;overflow:hidden;font-size:10px}
.tb-chrome{display:flex;align-items:center;gap:5px;padding:8px 10px;background:color-mix(in srgb,currentColor 6%,transparent)}
.tb-chrome i{width:7px;height:7px;border-radius:50%;background:color-mix(in srgb,currentColor 22%,transparent)}
.tb-chrome span{margin-left:10px;flex:1;max-width:58%;padding:3px 10px;border-radius:999px;background:color-mix(in srgb,currentColor 7%,transparent);font-size:9px;opacity:.75;white-space:nowrap;overflow:hidden}
.tb-nav{display:flex;align-items:center;gap:8px;padding:10px 16px}
.tb-av{width:20px;height:20px;border-radius:50%;background-size:cover;background-position:center;flex:none}
.tb-nav b{font-size:14px;white-space:nowrap}
.tb-nav em{margin-left:auto;font-style:normal;opacity:.6;font-size:9.5px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.tb-main{padding:0 16px}
.tb-img{background-size:cover;background-position:center}
.tb-hero{position:relative;height:86px;background-size:cover;background-position:center;display:flex;align-items:flex-end;padding:10px 12px;color:#fff;overflow:hidden}
.tb-hero::before{content:"";position:absolute;inset:0;background:linear-gradient(180deg,transparent 25%,rgba(0,0,0,.55))}
.tb-hero b{position:relative;font-size:15px;line-height:1.1;max-width:75%}
.tb-g4{display:grid;grid-template-columns:repeat(4,1fr);gap:8px;margin-top:10px}
.tb-cap{margin-top:4px;line-height:1.25;min-width:0}
.tb-cap b{display:block;font-weight:600;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.tb-gal{display:grid;grid-template-columns:2fr 1fr;gap:8px;height:214px}
.tb-gal .big{position:relative;display:flex;align-items:flex-end;padding:12px;color:#fff;overflow:hidden}
.tb-gal .big::before{content:"";position:absolute;inset:0;background:linear-gradient(180deg,transparent 45%,rgba(0,0,0,.55))}
.tb-gal .big b{position:relative;font-size:18px;line-height:1.05}
.tb-gal .col{display:grid;grid-template-rows:1fr 1fr;gap:8px}
.tb-split{display:grid;grid-template-columns:1fr 1.25fr;gap:14px}
.tb-split .tb-hero{height:212px;align-items:flex-end}
.tb-row{display:flex;align-items:center;gap:9px;padding:7px 0;border-bottom:1px solid color-mix(in srgb,currentColor 12%,transparent)}
.tb-row .tb-img{width:36px;height:36px;flex:none}
.tb-row .tb-cap{margin:0;flex:1}
.tb-row strong{font-weight:700;white-space:nowrap}
.tb-mag{display:grid;grid-template-columns:1fr 1.15fr;gap:14px;align-items:end}
.tb-mag-h{font-size:32px;line-height:.92}
.tb-mag-h small{display:block;font-size:10px;margin-top:8px;opacity:.7;line-height:1.35}
.tb-mag .tb-img{height:118px}
.tb-g3{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin-top:10px;align-items:start}
.tb-g3>div:nth-child(2){margin-top:16px}
/* phones: one swipeable row instead of a tall stack */
@media (max-width:640px){.tsh{display:flex;overflow-x:auto;scroll-snap-type:x mandatory;gap:12px;padding-bottom:6px;scrollbar-width:none}.tsh::-webkit-scrollbar{display:none}.tsh-card{flex:0 0 78%;scroll-snap-align:start}}
@media (prefers-reduced-motion:reduce){.tsh-card,.tsh-browser,.tsh-phone{transition:none}}
`;

function TsBrowser({ themeId, shop, lang, t }){
  const th = THEMES[themeId], v = th.vars || {};
  const pal = PALETTE_MAP[th.defaultPalette] || PALETTES[0];
  const disp = { fontFamily:v["--s-font-display"], fontWeight:v["--s-display-weight"], letterSpacing:v["--s-display-spacing"] };
  const r = v["--s-radius"] || v["--s-radius-sm"] || "10px";
  const kw = IMG_KW[shop.type];
  const ps = shop.products.slice(0,6);
  const img = (p,i,w,h)=> "url("+photoURL(p.tone, pslot(shop.id,p,0), w,h, kw, i)+")";
  const price = (p)=> fmtPrice(typeof pMin==="function"? pMin(p) : p.price, lang);
  const name = (p)=> textFB(p.name, lang);
  const cover = "url("+photoURL(pal.swatch, "cover-"+shop.id, 900,320, kw)+")";
  const tag = textFB(shop.tagline, lang) || shop.name;
  const cats = []; ps.forEach(p=>{ const c = catLabel(p.catId, lang); if(c && !cats.includes(c)) cats.push(c); });
  const Card = ({ p, i, ar })=> (
    <div><div className="tb-img" style={{aspectRatio:ar||"4/5", borderRadius:r, backgroundImage:img(p,i,300,380), backgroundColor:p.tone}}></div>
      <div className="tb-cap"><b>{name(p)}</b><span style={{color:pal.accent, fontWeight:700}}>{price(p)}</span></div></div>);
  const layout = th.layout || "grid";
  let main;
  if(layout==="gallery") main = (
    <div className="tb-gal">
      {ps[0] && <div className="tb-img big" style={{borderRadius:r, backgroundImage:img(ps[0],0,600,560), backgroundColor:ps[0].tone}}><b style={disp}>{name(ps[0])}</b></div>}
      <div className="col">{ps.slice(1,3).map((p,i)=><div key={p.id} className="tb-img" style={{borderRadius:r, backgroundImage:img(p,i+1,300,280), backgroundColor:p.tone}}></div>)}</div>
    </div>);
  else if(layout==="list") main = (
    <div className="tb-split">
      <div className="tb-hero" style={{borderRadius:r, backgroundImage:cover, backgroundColor:pal.swatch}}><b style={disp}>{tag}</b></div>
      <div>{ps.slice(0,5).map((p,i)=>(
        <div key={p.id} className="tb-row"><div className="tb-img" style={{borderRadius:r, backgroundImage:img(p,i,90,90), backgroundColor:p.tone}}></div>
          <div className="tb-cap"><b>{name(p)}</b></div><strong style={{color:pal.accent}}>{price(p)}</strong></div>))}</div>
    </div>);
  else if(layout==="magazine") main = (
    <>
      <div className="tb-mag">
        <div className="tb-mag-h" style={disp}>{t.ts_new}<small style={{fontFamily:v["--s-font-body"], fontWeight:400, letterSpacing:0}}>{tag}</small></div>
        {ps[0] && <div className="tb-img" style={{borderRadius:r, backgroundImage:img(ps[0],0,500,240), backgroundColor:ps[0].tone}}></div>}
      </div>
      <div className="tb-g3">{ps.slice(1,4).map((p,i)=><Card key={p.id} p={p} i={i+1} ar="3/4"/>)}</div>
    </>);
  else main = (
    <>
      <div className="tb-hero" style={{borderRadius:r, backgroundImage:cover, backgroundColor:pal.swatch}}><b style={disp}>{tag}</b></div>
      <div className="tb-g4">{ps.slice(0,4).map((p,i)=><Card key={p.id} p={p} i={i}/>)}</div>
    </>);
  return (
    <div className="tb" style={{background:pal.bg, color:pal.ink, fontFamily:v["--s-font-body"]}} aria-hidden="true">
      <div className="tb-chrome"><i></i><i></i><i></i><span>rastashops.com/{shop.handle}</span></div>
      <div className="tb-nav">
        <span className="tb-av" style={{backgroundColor:pal.swatch, backgroundImage:"url("+photoURL(pal.swatch, "avatar-"+shop.id, 80,80, kw, 3)+")"}}></span>
        <b style={disp}>{shop.name}</b>
        <em>{cats.slice(0,3).join("  ·  ")}</em>
      </div>
      <div className="tb-main">{main}</div>
    </div>
  );
}

function ThemeShowcase({ shop, lang, t, onPick }){
  const ids = Object.keys(THEMES);
  return (
    <div className="tsh">
      <style>{TS_CSS + TSH_CSS}</style>
      {ids.map((id,i)=>{ const th = THEMES[id], v = th.vars || {}; const pal = PALETTE_MAP[th.defaultPalette] || PALETTES[0];
        return (
          <div key={id} className="tsh-card" data-reveal style={{"--ri":i}} onClick={()=>onPick(id)}>
            <div className="tsh-art" style={{background:"linear-gradient(155deg, color-mix(in srgb, "+pal.accent+" 24%, "+pal.bg+") 0%, "+pal.bg+" 72%)"}}>
              <div className="tsh-browser"><div className="tsh-browser-in"><TsBrowser themeId={id} shop={shop} lang={lang} t={t}/></div></div>
              <div className="tsh-phone" aria-hidden="true"><div className="tsh-phone-in"><TsPhone themeId={id} shop={shop} lang={lang} t={t}/></div></div>
            </div>
            <div className="tsh-meta">
              <div>
                <span className="tsh-dots" aria-hidden="true"><i style={{background:pal.bg}}></i><i style={{background:pal.accent}}></i><i style={{background:pal.ink}}></i></span>
                <b style={{fontFamily:v["--s-font-display"], fontWeight:v["--s-display-weight"], letterSpacing:v["--s-display-spacing"]}}>{th.name[lang]}</b>
                <small>{t["ts_l_"+(th.layout||"grid")] || th.layout}</small>
              </div>
              <button type="button" className="tsh-go" aria-label={t.ts_use+" — "+th.name[lang]} title={t.ts_use} onClick={(e)=>{ e.stopPropagation(); onPick(id); }}>{I.arrow({width:16,height:16})}</button>
            </div>
          </div>
        ); })}
    </div>
  );
}

function ThemeStudio({ shop, lang, t, onPick }){
  const ids = Object.keys(THEMES);
  const [cur, setCur] = React.useState(ids[0]);
  const [auto, setAuto] = React.useState(true);
  React.useEffect(()=>{
    if(!auto) return;
    if(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = setInterval(()=> setCur(c=> ids[(ids.indexOf(c)+1) % ids.length]), 4200);
    return ()=> clearInterval(id);
  }, [auto]);
  const pal = PALETTE_MAP[THEMES[cur].defaultPalette] || PALETTES[0];
  const stop = ()=> setAuto(false);
  return (
    <div className="ts" style={{"--ts-accent":pal.accent}} onMouseEnter={stop} onFocus={stop} onTouchStart={stop}>
      <style>{TS_CSS}</style>
      <div className="ts-stage">
        <div className="ts-glow" aria-hidden="true"></div>
        <div key={cur} className="ts-fade"><TsPhone themeId={cur} shop={shop} lang={lang} t={t}/></div>
        <span className="ts-live"><i aria-hidden="true"></i>{t.ts_live} · {THEMES[cur].name[lang]}</span>
      </div>
      <div>
        <p className="ts-hint">{t.ts_hint}</p>
        <div className="ts-list" role="tablist" aria-label={t.themes_title}>
          {ids.map((id,i)=>{ const x = THEMES[id], xv = x.vars || {}; const xp = PALETTE_MAP[x.defaultPalette] || PALETTES[0]; const on = id===cur;
            return (
              <div key={id} className={"ts-item"+(on?" on":"")}>
                <button type="button" role="tab" aria-selected={on} className="ts-row" onClick={()=>{ stop(); setCur(id); }} onMouseEnter={()=>setCur(id)}>
                  <span className="ts-no">{String(i+1).padStart(2,"0")}</span>
                  <span className="ts-name" style={{fontFamily:xv["--s-font-display"], fontWeight:xv["--s-display-weight"], letterSpacing:xv["--s-display-spacing"]}}>{x.name[lang]}</span>
                  <span className="ts-dots" aria-hidden="true"><i style={{background:xp.bg}}></i><i style={{background:xp.accent}}></i><i style={{background:xp.ink}}></i></span>
                </button>
                {on && (
                  <div className="ts-more">
                    <span>{t["ts_l_"+(x.layout||"grid")] || x.layout}</span>
                    <button type="button" className="btn btn-accent btn-sm" onClick={()=>onPick(id)}>{t.ts_use} {I.arrow({width:15,height:15})}</button>
                  </div>
                )}
                {on && auto && <span className="ts-prog" key={"p"+cur} aria-hidden="true"></span>}
              </div>
            ); })}
        </div>
      </div>
    </div>
  );
}

function Landing({ store, lang, setLang, onStart, onDemo, onPickTheme, onLogin, onExplore }){
  const t = I18N[lang];
  const rootRef = React.useRef(null);
  React.useEffect(()=>{
    const root = rootRef.current; if(!root) return;
    const reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    // scroll progress line
    const bar = root.querySelector('.scroll-prog i');
    const onScroll = ()=>{
      const h = document.documentElement;
      const max = (h.scrollHeight - h.clientHeight) || 1;
      const r = Math.min(1, Math.max(0, (window.scrollY||h.scrollTop)/max));
      if(bar) bar.style.transform = 'scaleX('+r+')';
    };
    window.addEventListener('scroll', onScroll, {passive:true}); onScroll();
    let io;
    if(!reduce && 'IntersectionObserver' in window){
      root.classList.add('reveal-on');
      io = new IntersectionObserver((entries)=>{
        entries.forEach(e=>{ if(e.isIntersecting){ e.target.setAttribute('data-in','1'); io.unobserve(e.target); } });
      }, { threshold:0.12, rootMargin:'0px 0px -7% 0px' });
      root.querySelectorAll('[data-reveal]').forEach(el=>io.observe(el));
    }
    return ()=>{ window.removeEventListener('scroll', onScroll); if(io) io.disconnect(); };
  }, []);
  React.useEffect(()=>{ store.loadLanding && store.loadLanding(); }, []);
  const hero = { ...store.shopMeta("lola"), products: publicProducts(store, "lola") };
  const heroCfg = { theme:"boutique", palette:"clay", layout:"grid", font:"serif" };
  const feats = [
    { ic:I.bolt, t:t.f1_t, d:t.f1_d },
    { ic:I.layers, t:t.f2_t, d:t.f2_d, alt:true },
    { ic:I.barcode, t:t.f3_t, d:t.f3_d },
  ];
  return (
    <div className="lp" ref={rootRef}>
      <div className="scroll-prog"><i></i></div>
      <PNav lang={lang} setLang={setLang} onStart={onStart} onLogin={onLogin} onExplore={onExplore}/>

      <LpHero store={store} t={t} lang={lang} onStart={onStart} onExplore={onExplore}/>

      {/* logo strip */}
      <section className="strip">
        <div className="wrap strip-row">
          <span className="lbl">{t.trusted}:</span>
          <div className="marquee">
            <div className="marquee-track">
              {["Lola Atelier","Non & Co","Gulnoza Beauty","Choyxona","Silk Road Goods","Bahor Home","Tashkent Kicks","Anor Ceramics"].concat(["Lola Atelier","Non & Co","Gulnoza Beauty","Choyxona","Silk Road Goods","Bahor Home","Tashkent Kicks","Anor Ceramics"]).map((n,i)=>(
                <span key={i} className="strip-name">{n}</span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* features */}
      <section className="sect" id="features">
        <div className="wrap">
          <div className="sect-head" data-reveal>
            <span className="kicker">{t.feat_kicker}</span>
            <h2>{t.feat_title}</h2>
          </div>
          <div className="feat-grid">
            {feats.map((f,i)=>(
              <div key={i} className={"feat"+(f.alt?" alt":"")} data-reveal style={{"--ri":i}}>
                <div className="ic">{f.ic()}</div>
                <h3>{f.t}</h3>
                <p>{f.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* themes */}
      <section className="wrap" id="themes">
        <div className="themes-sect">
          <div className="wrap">
            <div className="sect-head" data-reveal>
              <span className="kicker">{t.themes_kicker}</span>
              <h2>{t.themes_title}</h2>
              <p>{t.looks_note}</p>
            </div>
            <ThemeShowcase shop={hero} lang={lang} t={t} onPick={onPickTheme}/>
            <div className="palette-strip" data-reveal>
              {PALETTES.map(p=>(
                <span key={p.id} className="pal-dot" title={p.name[lang]}>
                  <span className="pd-sw"><i style={{background:p.bg}}></i><i style={{background:p.accent}}></i><i style={{background:p.ink}}></i></span>
                  <em>{p.name[lang]}</em>
                </span>
              ))}
              <span className="pal-dot gen">
                <span className="pd-sw gen-sw"></span>
                <em>{t.db_custom}</em>
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* explore band */}
      <section className="sect" style={{paddingTop:6}}>
        <div className="wrap">
          <div className="explore-band" data-reveal>
            <div className="eb-text">
              <span className="kicker">rasta bozor</span>
              <h2>{t.explore_band_t}</h2>
              <p>{t.explore_band_d}</p>
              <button className="btn btn-accent btn-lg" onClick={onExplore}>{I.search({width:18,height:18})} {t.mkt_nav} {I.arrow({width:18,height:18})}</button>
            </div>
            <div className="eb-shops">
              {SHOP_ORDER.slice(0,6).map(id=>{ const s=store.shopMeta(id); const pal=getPalette(store.cfg(id)); return (
                <div key={id} className="eb-shop ph" style={{"--ph-tone":s.cover||pal.swatch}} onClick={onExplore}>
                  <span className="eb-logo ph" style={{"--ph-tone":pal.swatch}}><span className="ph-init" style={{fontSize:13}}>{s.initials}</span></span>
                  <b>{s.name}</b>
                </div>
              );})}
            </div>
          </div>
        </div>
      </section>

      {/* steps */}
      <section className="sect">
        <div className="wrap">
          <div className="sect-head" data-reveal><span className="kicker">rastashops.com</span><h2>{t.steps_title}</h2></div>
          <div className="steps">
            {[[t.s1,t.s1d],[t.s2,t.s2d],[t.s3,t.s3d]].map((s,i)=>(
              <div key={i} className="step" data-reveal style={{"--ri":i}}><div className="barline"></div><h3>{s[0]}</h3><p>{s[1]}</p></div>
            ))}
          </div>
        </div>
      </section>

      <LpPricing t={t} lang={lang} onStart={onStart}/>

      {/* cta band */}
      <section className="sect" style={{paddingTop:0}}>
        <div className="wrap">
          <div className="cta-band" data-reveal>
            <h2>{t.cta_band_t}</h2>
            <p>{t.cta_band_d}</p>
            <div className="hero-cta">
              <button className="btn btn-primary btn-lg" onClick={onStart}>{t.cta_start_free}</button>
              <button className="btn btn-ghost btn-lg" onClick={onDemo}>{t.cta_demo}</button>
            </div>
          </div>
        </div>
      </section>

      {/* footer */}
      <footer className="lp-footer">
        <div className="wrap lp-footer-grid">
          <div>
            <div className="brand"><Logo/> <BrandName/></div>
            <p className="foot-tag">{t.footer_tag}</p>
          </div>
          <div className="foot-cols">
            <div className="foot-col"><h4>{t.nav_features}</h4><a>{t.f1_t}</a><a>{t.f2_t}</a><a>{t.f3_t}</a></div>
            <div className="foot-col"><h4>rasta</h4><a>{t.nav_themes}</a><a>{t.nav_pricing}</a><a>{t.nav_login}</a></div>
          </div>
        </div>
      </footer>
    </div>
  );
}

Object.assign(window, { NavMenu, Landing, PNav, LangPill, ThemeCard, ThemeStudio, ThemeShowcase, TsPhone, TsBrowser });

// ---- port: publish top-level names, as the classic <script> did ----
Object.assign(window, { PNav, NavMenu, LangPill, ThemeCard, Landing, TS_CSS, TsPhone, TSH_CSS, TsBrowser, ThemeShowcase, ThemeStudio });
