// ===== Landing — hero (claim-your-link) + pricing (tiers, billing switch, compare, FAQ) =====
addI18N({
  lh_claim_ph:  ["yourshop", "vashmagazin", "dokoningiz"],
  lh_claim_btn: ["Create my shop", "Создать магазин", "Do\u2018kon yaratish"],
  lh_claim_l:   ["Claim your link", "Займите ссылку", "Havolangizni oling"],
  lh_p1:        ["3 months free", "3 месяца бесплатно", "3 oy bepul"],
  lh_p2:        ["No card needed", "Без карты", "Karta shart emas"],
  lh_p3:        ["Orders arrive in Telegram", "Заказы приходят в Telegram", "Buyurtmalar Telegramga keladi"],
  lh_or:        ["or", "или", "yoki"],
  lh_browse:    ["browse shops", "смотреть магазины", "do\u2018konlarni ko\u2018rish"],
  lh_notif_t:   ["New order #1184", "Новый заказ #1184", "Yangi buyurtma #1184"],
  lh_notif_d:   ["2 items · 420 000 so\u2018m · pickup", "2 товара · 420 000 сум · самовывоз", "2 ta · 420 000 so\u2018m · olib ketish"],
  lh_stock_t:   ["Linen dress — 3 left", "Льняное платье — осталось 3", "Zig\u2018ir ko\u2018ylak — 3 ta qoldi"],
  lh_stock_d:   ["Stock updated after sale", "Остаток обновлён после продажи", "Sotuvdan keyin qoldiq yangilandi"],
  pr_monthly:   ["Monthly", "Помесячно", "Oylik"],
  pr_yearly:    ["Yearly", "За год", "Yillik"],
  pr_save:      ["2 months free", "2 месяца в подарок", "2 oy sovg\u2018a"],
  pr_popular:   ["Most popular", "Популярный", "Eng ommabop"],
  pr_free_then: ["Free for 3 months, then", "3 месяца бесплатно, затем", "3 oy bepul, keyin"],
  pr_per_mo:    ["/ month", "/ мес", "/ oy"],
  pr_billed_y:  ["billed {p} once a year", "{p} раз в год", "yiliga bir marta {p}"],
  pr_billed_m:  ["billed monthly · cancel anytime", "оплата помесячно · отмена в любой момент", "har oy · istalgan vaqtda bekor"],
  pr_compare:   ["Compare plans", "Сравнить тарифы", "Tariflarni solishtirish"],
  pr_faq:       ["Questions sellers ask", "Частые вопросы", "Ko\u2018p so\u2018raladigan savollar"],
  pr_f_tg:      ["Order alerts in Telegram", "Заказы в Telegram", "Telegramda buyurtma xabarlari"],
  pr_f_team:    ["Add sellers & see who sold what", "Продавцы и статистика по ним", "Sotuvchilar va ularning statistikasi"],
  pr_f_bio:     ["Link-in-bio page", "Страница link-in-bio", "Link-in-bio sahifa"],
  pr_q1: ["Do I need a card to start?", "Нужна ли карта, чтобы начать?", "Boshlash uchun karta kerakmi?"],
  pr_a1: ["No. Log in with Telegram, create your shop and sell for 3 months without paying anything. You choose a plan only when the trial ends.", "Нет. Войдите через Telegram, создайте магазин и продавайте 3 месяца бесплатно. Тариф выбираете только в конце пробного периода.", "Yo\u2018q. Telegram orqali kiring, do\u2018kon yarating va 3 oy bepul soting. Tarifni faqat sinov oxirida tanlaysiz."],
  pr_q2: ["What happens after 3 months?", "Что будет через 3 месяца?", "3 oydan keyin nima bo\u2018ladi?"],
  pr_a2: ["We remind you in Telegram a week before. Pick a plan to keep selling — if you don't, your shop is paused, never deleted.", "За неделю напомним в Telegram. Выберите тариф, чтобы продолжить, — иначе магазин приостановится, но не удалится.", "Bir hafta oldin Telegramda eslatamiz. Davom etish uchun tarif tanlang — aks holda do\u2018kon to\u2018xtatiladi, o\u2018chirilmaydi."],
  pr_q3: ["Can I switch plans later?", "Можно ли сменить тариф?", "Tarifni keyin almashtirsa bo\u2018ladimi?"],
  pr_a3: ["Yes, any time from Settings. Upgrades start right away; downgrades start next billing period.", "Да, в любой момент в настройках. Повышение — сразу, понижение — со следующего периода.", "Ha, istalgan vaqtda Sozlamalarda. Oshirish darhol, tushirish keyingi davrdan."],
  pr_q4: ["How do I pay?", "Как оплатить?", "Qanday to\u2018layman?"],
  pr_a4: ["With Payme or Click, in so\u2018m. You get a receipt in Telegram.", "Через Payme или Click, в сумах. Чек придёт в Telegram.", "Payme yoki Click orqali, so\u2018mda. Chek Telegramga keladi."],
  pr_q5: ["Do you take a cut of my sales?", "Берёте ли вы процент с продаж?", "Sotuvdan foiz olasizmi?"],
  pr_a5: ["No. Buyers pay you directly — cash, Payme or Click. The plan price is all you pay.", "Нет. Покупатели платят вам напрямую — наличными, Payme или Click. Вы платите только за тариф.", "Yo\u2018q. Xaridorlar sizga to\u2018g\u2018ridan-to\u2018g\u2018ri to\u2018laydi. Siz faqat tarif uchun to\u2018laysiz."],
});

function lhClaim(handle, lang){
  const h = slugify(handle);
  try{ localStorage.setItem(O2_KEY, JSON.stringify({ step:0, fromClaim:true, d:{ handle:h, handleEdited:!!h } })); }catch(e){}
}

function LpHero({ store, t, lang, onStart, onExplore }){
  const [h, setH] = React.useState("");
  const hero = { ...store.shopMeta("lola"), products: publicProducts(store, "lola") };
  const heroCfg = { theme:"boutique", palette:"clay", layout:"grid", font:"serif" };
  const hs = h ? handleCheck(store, h) : "empty";
  const bad = hs==="taken" || hs==="reserved";
  const sugg = bad ? handleSuggest(store, h) : [];
  const go = (e)=>{ e && e.preventDefault(); if(bad || hs==="short") return; lhClaim(h, lang); onStart(); };
  return (
    <section className="hero lh">
      <div className="wrap hero-grid">
        <div className="rise lh-copy">
          <div className="brand" style={{fontSize:34, gap:14, marginBottom:20}}><Logo size={56}/> <BrandName/></div>
          <span className="eyebrow-pill">{I.store({width:15,height:15})} {t.hero_kicker}</span>
          <h1>{t.hero_title}</h1>
          <p className="hero-sub">{t.hero_sub}</p>
          <form className="lh-claim" onSubmit={go}>
            <label className="lh-claim-f" htmlFor="lh-h">
              <span className="lh-claim-pre">rastashops.com/</span>
              <input id="lh-h" value={h} onChange={e=>setH(slugify(e.target.value))} placeholder={t.lh_claim_ph} aria-label={t.lh_claim_l} autoComplete="off" spellCheck="false"/>
            </label>
            <button className="btn btn-accent btn-lg" type="submit" disabled={bad || hs==="short"}>{t.lh_claim_btn} {I.arrow({width:18,height:18})}</button>
          </form>
          {hs!=="empty" && (
            <div className={"lh-claim-st"+(hs==="ok"?"":" no")} aria-live="polite">
              {hs==="ok"? I.check({width:14,height:14}) : I.x({width:14,height:14})}
              <span>rastashops.com/{h} — {hs==="ok"? t.o2_free : hs==="taken"? t.o2_taken : hs==="reserved"? t.o2_reserved : t.o2_short}</span>
              {sugg.length>0 && <>{t.o2_try} {sugg.map(s=><button key={s} type="button" onClick={()=>setH(s)}>{s}</button>)}</>}
            </div>
          )}
          <div className="lh-or">{t.lh_or} <button onClick={onExplore}>{t.lh_browse} {I.arrow({width:14,height:14})}</button></div>
          <ul className="lh-proof">
            {[t.lh_p1,t.lh_p2,t.lh_p3].map((x,i)=><li key={i}>{I.check({width:15,height:15})} {x}</li>)}
          </ul>
          <div className="hero-trust lh-trust">
            <div className="lh-avs">{SHOP_ORDER.slice(0,5).map(id=><span key={id} style={{backgroundImage:"url("+byShopAv(store,id)+")"}}></span>)}</div>
            <span><b>{fmtNum(window.__shopCount || SHOP_ORDER.length)}</b> {t.trusted}</span>
          </div>
        </div>
        <div className="rise lh-visual" style={{animationDelay:".12s"}}>
          <div className="lh-notif">
            <span className="lh-notif-ic">{TG_I.logo({width:34,height:34})}</span>
            <div><b>{t.lh_notif_t}</b><span>{t.lh_notif_d}</span></div>
          </div>
          <div className="lh-stock">
            <span className="lh-stock-ic">{I.box({width:18,height:18})}</span>
            <div><b>{t.lh_stock_t}</b><span>{t.lh_stock_d}</span></div>
          </div>
          <div className="site-card">
            <div className="site-bar">
              <div className="tl"><i></i><i></i><i></i></div>
              <div className="site-url" style={{display:"inline-flex", alignItems:"center", gap:5}}><Logo size={14}/> rastashops.com/<b>{h || hero.handle}</b></div>
            </div>
            <div className="site-view scroll-y">
              <Storefront shop={hero} cfg={heroCfg} lang={lang} compact embedded/>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// ===== Pricing v2: Bepul (catalogue) · Start · Pro · Biznes — 14 days of Pro free, no card =====
addI18N({
  lh_p1:        ["14 days of Pro free", "14 дней Pro бесплатно", "14 kun Pro bepul"],
  pp_kick:      ["Plans", "Тарифы", "Tariflar"],
  pp_title:     ["Start free. Pay when you grow.", "Начните бесплатно. Платите, когда растёте.", "Bepul boshlang. O‘sganingizda to‘lang."],
  pp_sub:       ["Every new shop gets 14 days of Pro free — no card. Then keep a free catalogue or pick a plan.", "Каждый новый магазин получает 14 дней Pro бесплатно — без карты. Потом — бесплатный каталог или любой тариф.", "Har bir yangi do‘kon 14 kun Pro’ni bepul oladi — karta shart emas. Keyin bepul katalog yoki istalgan tarif."],
  pp_free:      ["Free", "Бесплатный", "Bepul"],
  pp_start:     ["Start", "Start", "Start"],
  pp_pro:       ["Pro", "Pro", "Pro"],
  pp_biz:       ["Business", "Бизнес", "Biznes"],
  pp_free_d:    ["A catalogue for your Instagram bio", "Каталог для шапки Instagram", "Instagram bio uchun katalog"],
  pp_start_d:   ["For selling online", "Для продаж онлайн", "Onlayn sotish uchun"],
  pp_pro_d:     ["A shop or stall + Instagram and Telegram", "Магазин или точка + Instagram и Telegram", "Do‘kon yoki rasta + Instagram va Telegram"],
  pp_biz_d:     ["Several shops or a team", "Несколько точек или команда", "Bir nechta do‘kon yoki jamoa"],
  pp_forever:   ["free forever", "бесплатно навсегда", "doim bepul"],
  pp_btn_free:  ["Create a free catalogue", "Создать каталог", "Bepul katalog yaratish"],
  pp_btn_try:   ["Try 14 days free", "14 дней бесплатно", "14 kun bepul sinash"],
  pp_all_prev:  ["Everything in {p}, plus:", "Всё из {p}, а также:", "{p}dagi hammasi, yana:"],
  pp_early:     ["First 50 paying sellers: Pro for 99 000 so‘m / month for a whole year.", "Первые 50 платящих продавцов: Pro за 99 000 сум / мес на целый год.", "Birinchi 50 ta to‘lovchi sotuvchi: Pro — oyiga 99 000 so‘m, butun yil."],
  pp_extra:     ["Extra shop +79 000 so‘m / month", "Доп. точка +79 000 сум / мес", "Qo‘shimcha do‘kon +79 000 so‘m / oy"],
  // card bullets
  pf_f1:["20 products","20 товаров","20 ta mahsulot"], pf_f2:["Shop page + link in bio","Страница магазина + link in bio","Do‘kon sahifasi + link in bio"],
  pf_f3:["Buttons: Telegram, Instagram, call","Кнопки: Telegram, Instagram, звонок","Tugmalar: Telegram, Instagram, qo‘ng‘iroq"], pf_f4:["Listed in Explore","В каталоге магазинов","Do‘konlar ro‘yxatida"],
  pf_f5:["Catalogue inside Telegram","Каталог внутри Telegram","Telegram ichida katalog"],
  pf_s1:["300 products","300 товаров","300 ta mahsulot"], pf_s2:["Basket → link → Telegram","Корзина → ссылка → Telegram","Savat → havola → Telegram"],
  pf_s3:["@rastashops_bot alerts","Уведомления @rastashops_bot","@rastashops_bot xabarlari"], pf_s4:["Stock per size & colour + stock count","Остатки по размеру и цвету + инвентаризация","O‘lcham va rang bo‘yicha qoldiq + inventarizatsiya"],
  pf_s5:["Sell by scanning barcodes","Продажа по штрихкоду","Shtrix-kod bilan sotish"], pf_s6:["No “rastashops” mark, all themes","Без надписи rastashops, все темы","“rastashops” belgisiz, barcha mavzular"],
  pf_p1:["Unlimited products","Безлимит товаров","Cheksiz mahsulot"], pf_p2:["Several customers at the till + returns","Несколько покупателей на кассе + возвраты","Kassada bir nechta xaridor + qaytarish"],
  pf_p3:["Profit + full reports","Прибыль + полные отчёты","Foyda + to‘liq hisobotlar"], pf_p4:["Your own Telegram bot","Свой Telegram-бот","O‘z Telegram botingiz"],
  pf_p5:["Batch & thermal labels","Этикетки пачкой + термопринтер","To‘plam yorliqlar + termoprinter"], pf_p6:["3 users · own domain","3 пользователя · свой домен","3 foydalanuvchi · o‘z domeningiz"],
  pf_b1:["3 shops in one account","3 точки в одном аккаунте","Bitta akkauntda 3 do‘kon"], pf_b2:["10 users with roles","10 пользователей с ролями","Rollar bilan 10 foydalanuvchi"],
  pf_b3:["Reports by seller and shop","Отчёты по продавцам и точкам","Sotuvchi va do‘kon bo‘yicha hisobot"], pf_b4:["Priority support + setup help","Приоритетная поддержка + настройка","Ustuvor yordam + sozlashda yordam"],
  // compare table
  pc_g1:["Catalogue","Каталог","Katalog"], pc_g2:["Orders in Telegram","Заказы в Telegram","Telegramda buyurtmalar"], pc_g3:["Stock","Склад","Ombor"], pc_g4:["Selling in store","Продажи в магазине","Do‘konda sotish"], pc_g5:["Sales & team","Продажи и команда","Sotuv va jamoa"],
  pc_prod:["Products","Товары","Mahsulotlar"], pc_photo:["Photos per product","Фото на товар","Mahsulotga surat"], pc_theme:["Themes","Темы","Mavzular"],
  pc_mark:["“rastashops” mark removed","Без надписи rastashops","“rastashops” belgisiz"], pc_dom:["Own domain","Свой домен","O‘z domeni"],
  pc_basket:["Basket → Telegram + Requests","Корзина → Telegram + Запросы","Savat → Telegram + So‘rovlar"], pc_bot:["@rastashops_bot alerts","Уведомления бота","Bot xabarlari"],
  pc_mini:["Shop inside Telegram","Магазин внутри Telegram","Telegram ichida do‘kon"], pc_own:["Your own branded bot","Свой бот с вашим именем","O‘z nomingizdagi bot"],
  pc_stock:["Stock","Остатки","Qoldiq"], pc_hist:["Stock in/out + history","Приход/расход + история","Kirim/chiqim + tarix"], pc_bc:["Barcodes + scanning","Штрихкоды + скан","Shtrix-kod + skan"],
  pc_lbl:["Labels","Этикетки","Yorliqlar"], pc_cnt:["Stock count by scanner","Инвентаризация","Inventarizatsiya"], pc_profit:["Buying price & profit","Закупка и прибыль","Xarid narxi va foyda"],
  pc_till:["Scan & sell till","Касса со сканером","Skanerli kassa"], pc_multi:["Several customers at once","Несколько покупателей сразу","Bir vaqtda bir nechta xaridor"], pc_ret:["Returns + receipt to Telegram","Возвраты + чек в Telegram","Qaytarish + chek Telegramga"],
  pc_sales:["Sales list & stats","Продажи и статистика","Sotuvlar va statistika"], pc_exp:["Breakdowns + export","Разбивки + экспорт","Tahlil + eksport"], pc_users:["Users","Пользователи","Foydalanuvchilar"],
  pc_shops:["Shops","Точки","Do‘konlar"], pc_ai:["AI photo improvement / month","AI-улучшение фото / мес","AI surat yaxshilash / oy"],
  pv_manual:["in stock / sold out","есть / нет","bor / tugadi"], pv_num:["numbers","числа","soni bilan"], pv_90:["90 days","90 дней","90 kun"], pv_full:["full","полностью","to‘liq"],
  pv_one:["one at a time","по одной","bittadan"], pv_batch:["batch + thermal","пачкой + термо","to‘plam + termo"], pv_basic:["basic","базово","oddiy"], pv_cat:["catalogue","каталог","katalog"], pv_all:["all","все","hammasi"], pv_inf:["unlimited","безлимит","cheksiz"],
  // FAQ (14-day trial)
  pr_a1: ["No. Log in with Telegram and use Pro free for 14 days. No card, nothing is charged.", "Нет. Войдите через Telegram и пользуйтесь Pro 14 дней бесплатно. Без карты, ничего не списывается.", "Yo‘q. Telegram orqali kiring va 14 kun Pro’dan bepul foydalaning. Karta shart emas, hech narsa yechilmaydi."],
  pr_q2: ["What happens after 14 days?", "Что будет через 14 дней?", "14 kundan keyin nima bo‘ladi?"],
  pr_a2: ["Pick a plan to keep everything. If you don't, your shop becomes a free catalogue: all data is kept, 20 products stay visible, the basket, stock and till switch off until you upgrade.", "Выберите тариф, чтобы сохранить всё. Иначе магазин станет бесплатным каталогом: данные сохранятся, видно 20 товаров, корзина, склад и касса выключатся.", "Hammasini saqlash uchun tarif tanlang. Aks holda do‘kon bepul katalogga aylanadi: ma’lumotlar saqlanadi, 20 ta mahsulot ko‘rinadi, savat, ombor va kassa o‘chadi."],
});
const PP_PLANS = [
  { id:"free",  price:0,      year:0 },
  { id:"start", price:49000,  year:470000 },
  { id:"pro",   price:149000, year:1430000, popular:true },
  { id:"biz",   price:249000, year:2390000 },
];
const PP_BULLETS = { free:["pf_f1","pf_f2","pf_f3","pf_f4","pf_f5"], start:["pf_s1","pf_s2","pf_s3","pf_s4","pf_s5","pf_s6"],
  pro:["pf_p1","pf_p2","pf_p3","pf_p4","pf_p5","pf_p6"], biz:["pf_b1","pf_b2","pf_b3","pf_b4"] };
// true = included, false = not, "pv_…" = a translated value, anything else = shown as is
const PP_ROWS = [
  ["pc_g1"],
  ["pc_prod", "20", "300", "pv_inf", "pv_inf"], ["pc_photo", "3", "6", "6", "6"], ["pc_theme", "2", "pv_all", "pv_all", "pv_all"],
  ["pc_mark", false, true, true, true], ["pc_dom", false, false, true, true],
  ["pc_g2"],
  ["pc_basket", false, true, true, true], ["pc_bot", false, true, true, true], ["pc_mini", "pv_cat", true, true, true], ["pc_own", false, false, true, true],
  ["pc_g3"],
  ["pc_stock", "pv_manual", "pv_num", "pv_num", "pv_num"], ["pc_hist", false, "pv_90", "pv_full", "pv_full"], ["pc_bc", false, true, true, true],
  ["pc_lbl", false, "pv_one", "pv_batch", "pv_batch"], ["pc_cnt", false, true, true, true], ["pc_profit", false, false, true, true],
  ["pc_g4"],
  ["pc_till", false, true, true, true], ["pc_multi", false, false, true, true], ["pc_ret", false, false, true, true],
  ["pc_g5"],
  ["pc_sales", false, "pv_basic", "pv_full", "pv_full"], ["pc_exp", false, false, true, true], ["pc_users", "1", "1", "3", "10"], ["pc_shops", "1", "1", "1", "3"], ["pc_ai", "—", "30", "100", "300"],
];

function LpPricing({ t, lang, onStart }){
  const [yearly, setYearly] = React.useState(false);
  const [open, setOpen] = React.useState(0);
  const nm = (id)=> t["pp_"+id];
  const prevName = { start:"free", pro:"start", biz:"pro" };
  const faqs = [1,2,3,4,5].map(i=>[t["pr_q"+i], t["pr_a"+i]]);
  const COLS = "minmax(180px,1.6fr) repeat(4,minmax(86px,1fr))";
  const cell = (v)=> v===true? <span style={{color:"#1f7a4d"}}>{I.check({width:18,height:18})}</span>
    : v===false? <span style={{color:"var(--faint, #b9b2a6)"}}>—</span>
    : <span style={{fontWeight:600, fontSize:13.5}}>{String(v).indexOf("pv_")===0? t[v] : v}</span>;
  return (
    <section className="sect pricing-sect pr" id="pricing">
      <div className="wrap">
        <div className="sect-head" data-reveal>
          <span className="kicker">{t.pp_kick}</span>
          <h2>{t.pp_title}</h2>
          <p>{t.pp_sub}</p>
        </div>
        <div className="pr-switch" role="tablist" data-reveal>
          <button role="tab" aria-selected={!yearly} className={!yearly?"on":""} onClick={()=>setYearly(false)}>{t.pr_monthly}</button>
          <button role="tab" aria-selected={yearly} className={yearly?"on":""} onClick={()=>setYearly(true)}>{t.pr_yearly} <i>−20%</i></button>
        </div>
        <div className="pr-cards" style={{display:"grid", gridTemplateColumns:"repeat(auto-fit,minmax(230px,1fr))", gap:16, alignItems:"stretch"}}>
          {PP_PLANS.map((p,i)=>{
            const mo = yearly? Math.round(p.year/12/500)*500 : p.price;
            return (
              <div key={p.id} className={"pr-card"+(p.popular?" pop":"")} data-reveal style={{"--ri":i, display:"flex", flexDirection:"column"}}>
                <div className="pr-card-h"><b>{nm(p.id)}</b>{p.popular && <span className="pr-pop">{t.pr_popular}</span>}</div>
                <p className="pr-card-d">{t["pp_"+p.id+"_d"]}</p>
                <div className="pr-price"><b>{p.price? fmtNum(mo) : "0"}</b><span>{CURRENCY[lang]} {t.pr_per_mo}</span></div>
                <div className="pr-billed">{!p.price? t.pp_forever : yearly? fill(t.pr_billed_y,{p:fmtPrice(p.year,lang)}) : t.pr_billed_m}</div>
                <button className={"btn btn-lg "+(p.popular?"btn-accent":"btn-soft")} onClick={onStart}>{p.price? t.pp_btn_try : t.pp_btn_free} {I.arrow({width:18,height:18})}</button>
                <ul className="pr-feats">
                  {prevName[p.id] && <li style={{fontWeight:700, listStyle:"none"}}>{fill(t.pp_all_prev,{p:nm(prevName[p.id])})}</li>}
                  {PP_BULLETS[p.id].map(k=><li key={k}>{I.check({width:16,height:16})} {t[k]}</li>)}
                  {p.id==="biz" && <li style={{color:"var(--soft)"}}>{I.plus({width:14,height:14})} {t.pp_extra}</li>}
                </ul>
              </div>
            );
          })}
        </div>
        <div data-reveal style={{margin:"18px auto 0", maxWidth:640, textAlign:"center", padding:"12px 16px", borderRadius:14, background:"var(--primary-tint, #fdeee8)", fontWeight:600}}>
          {I.spark({width:15,height:15})} {t.pp_early}
        </div>

        <div className="pr-compare" data-reveal>
          <h3>{t.pr_compare}</h3>
          <div style={{overflowX:"auto"}}>
            <div role="table" style={{minWidth:640}}>
              <div role="row" style={{display:"grid", gridTemplateColumns:COLS, gap:8, padding:"12px 8px", fontWeight:800, position:"sticky", top:0, background:"var(--bg, #fff)", borderBottom:"2px solid var(--ink)"}}>
                <span role="columnheader"></span>{PP_PLANS.map(p=><span key={p.id} role="columnheader" style={{textAlign:"center", color: p.popular? "var(--primary)" : undefined}}>{nm(p.id)}</span>)}
              </div>
              {PP_ROWS.map((r,i)=> r.length===1
                ? <div key={i} role="row" style={{padding:"16px 8px 6px", fontSize:12.5, fontWeight:800, letterSpacing:".05em", textTransform:"uppercase", color:"var(--soft)"}}><span role="cell">{t[r[0]]}</span></div>
                : <div key={i} role="row" style={{display:"grid", gridTemplateColumns:COLS, gap:8, alignItems:"center", padding:"10px 8px", borderBottom:"1px solid var(--line-2, #eee)"}}>
                    <span role="cell">{t[r[0]]}</span>
                    {r.slice(1).map((v,k)=><span key={k} role="cell" style={{textAlign:"center", background: PP_PLANS[k].popular? "color-mix(in srgb, var(--primary) 6%, transparent)" : undefined, borderRadius:8, padding:"4px 0"}}>{cell(v)}</span>)}
                  </div>)}
            </div>
          </div>
        </div>

        <div className="pr-faq" data-reveal>
          <h3>{t.pr_faq}</h3>
          {faqs.map(([q,a],i)=>(
            <div key={i} className={"pr-q"+(open===i?" open":"")}>
              <button onClick={()=>setOpen(open===i? -1 : i)} aria-expanded={open===i}>{q}<span>{open===i? I.minus({width:18,height:18}) : I.plus({width:18,height:18})}</span></button>
              {open===i && <p>{a}</p>}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// previous 2-plan pricing (kept for reference, not used)
function LpPricingOld({ t, lang, onStart }){
  const [yearly, setYearly] = React.useState(false);
  const [open, setOpen] = React.useState(0);
  const plans = window.PLANS || [];
  const feats = window.PLAN_FEATS || {};
  const name = (id)=> id==="pro"? t.ob_pro : t.ob_starter;
  const rows = [
    [feats.starter && feats.starter[lang][0], 1, 1],
    [feats.starter && feats.starter[lang][1], 1, 1],
    [feats.starter && feats.starter[lang][2], 1, 1],
    [feats.starter && feats.starter[lang][3], 1, 1],
    [t.pr_f_tg, 1, 1],
    [t.pr_f_bio, 1, 1],
    [t.pr_f_team, 1, 1],
    [feats.starter && feats.starter[lang][4], 1, 1],
    ...((feats.pro && feats.pro[lang].slice(1)) || []).map(f=>[f, 0, 1]),
  ].filter(r=>r[0]);
  const faqs = [1,2,3,4,5].map(i=>[t["pr_q"+i], t["pr_a"+i]]);
  return (
    <section className="sect pricing-sect pr" id="pricing">
      <div className="wrap">
        <div className="sect-head" data-reveal>
          <span className="kicker">{t.nav_pricing}</span>
          <h2>{t.ob_plan_t}</h2>
          <p>{t.ob_plan_d}</p>
        </div>
        <div className="pr-switch" role="tablist" data-reveal>
          <button role="tab" aria-selected={!yearly} className={!yearly?"on":""} onClick={()=>setYearly(false)}>{t.pr_monthly}</button>
          <button role="tab" aria-selected={yearly} className={yearly?"on":""} onClick={()=>setYearly(true)}>{t.pr_yearly} <i>{t.pr_save}</i></button>
        </div>
        <div className="pr-cards">
          {plans.map((p,i)=>{
            const mo = yearly? Math.round(p.yprice/12/500)*500 : p.price;
            const list = (feats[p.id] && feats[p.id][lang]) || [];
            return (
              <div key={p.id} className={"pr-card"+(p.popular?" pop":"")} data-reveal style={{"--ri":i}}>
                <div className="pr-card-h"><b>{name(p.id)}</b>{p.popular && <span className="pr-pop">{t.pr_popular}</span>}</div>
                <p className="pr-card-d">{p.id==="pro"? t.ob_pro_d : t.ob_starter_d}</p>
                <div className="pr-free">{I.spark({width:15,height:15})} {t.pr_free_then}</div>
                <div className="pr-price"><b>{fmtNum(mo)}</b><span>{CURRENCY[lang]} {t.pr_per_mo}</span></div>
                <div className="pr-billed">{yearly? fill(t.pr_billed_y,{p:fmtPrice(p.yprice,lang)}) : t.pr_billed_m}</div>
                <button className={"btn btn-lg "+(p.popular?"btn-accent":"btn-soft")} onClick={onStart}>{t.cta_start_free} {I.arrow({width:18,height:18})}</button>
                <ul className="pr-feats">{list.map((f,k)=><li key={k}>{I.check({width:16,height:16})} {f}</li>)}</ul>
              </div>
            );
          })}
        </div>

        <div className="pr-compare" data-reveal>
          <h3>{t.pr_compare}</h3>
          <div className="pr-table" role="table">
            <div className="pr-tr pr-th" role="row"><span role="columnheader"></span>{plans.map(p=><span key={p.id} role="columnheader">{name(p.id)}</span>)}</div>
            {rows.map((r,i)=>(
              <div key={i} className="pr-tr" role="row">
                <span role="cell">{r[0]}</span>
                <span role="cell" className={r[1]?"y":"n"}>{r[1]? I.check({width:18,height:18}) : "—"}</span>
                <span role="cell" className={r[2]?"y":"n"}>{r[2]? I.check({width:18,height:18}) : "—"}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="pr-faq" data-reveal>
          <h3>{t.pr_faq}</h3>
          {faqs.map(([q,a],i)=>(
            <div key={i} className={"pr-q"+(open===i?" open":"")}>
              <button onClick={()=>setOpen(open===i? -1 : i)} aria-expanded={open===i}>{q}<span>{open===i? I.minus({width:18,height:18}) : I.plus({width:18,height:18})}</span></button>
              {open===i && <p>{a}</p>}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

Object.assign(window, { LpHero, LpPricing });

// ---- port: publish top-level names, as the classic <script> did ----
Object.assign(window, { lhClaim, LpHero, LpPricing });
