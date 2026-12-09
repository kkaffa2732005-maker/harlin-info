/* Harlin & Muze's Kus: activiteiten in kleurcodes + vragen-chat.
   Geen naam, geen account, geen cookies, geen tracking. */
{
  const $ = s => document.querySelector(s);
  const main = $("#main"), askbar = $("#askbar");
  let lang = "nl", ACT = [], VRAGEN = [], DEMO = false, filter = "";
  const I = (n,s) => window.icon(n,s) || "";

  function store(k,v){ try{ if(v!==undefined) localStorage.setItem(k,v); return localStorage.getItem(k);}catch(e){ return null; } }
  function t(key){ const i = UI_KEYS.indexOf(key); return (UI[lang]||UI.nl)[i] || UI.nl[i]; }
  function catName(c){ return (CATNAME[lang]||CATNAME.nl)[CATORDER.indexOf(c)]; }
  function field(o, base){ if((base==="titel"||base==="antwoord") && /^j/i.test(o.niet_vertalen||"")) return (o[base+"_nl"]||"").trim(); return (o[base+"_"+lang]||"").trim() || (o[base+"_nl"]||"").trim(); }
  function esc(s){ return String(s).replace(/[&<>"']/g, c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c])); }
  const CHIPCOL = ["#801D2B","#FB3838","#544033"];

  /* Teksten die na de doelgroeptest van 4 december zijn toegevoegd */
  const SITE_URL = "kkaffa2732005-maker.github.io/harlin-info";
  const TX = {
    intro:{
      nl:"Harlin is een stichting in Den Haag. Je kunt hier terecht voor voedselhulp, een kop koffie en een praatje. Samen met Muze's Kus zijn er gratis activiteiten, zoals koken, knutselen en muziek.",
      en:"Harlin is a foundation in The Hague. You can come here for food support, a cup of coffee and a chat. Together with Muze's Kus there are free activities, such as cooking, crafts and music.",
      ar:"Harlin مؤسسة في لاهاي. يمكنك المجيء إلى هنا للحصول على مساعدة غذائية وفنجان قهوة وحديث لطيف. مع Muze's Kus توجد أنشطة مجانية، مثل الطبخ والأشغال اليدوية والموسيقى.",
      tr:"Harlin, Lahey'de bir vakıftır. Buraya gıda yardımı, bir fincan kahve ve sohbet için gelebilirsin. Muze's Kus ile birlikte yemek, el işi ve müzik gibi ücretsiz etkinlikler var.",
      pl:"Harlin to fundacja w Hadze. Możesz tu przyjść po pomoc żywnościową, na kawę i rozmowę. Razem z Muze's Kus są tu darmowe zajęcia, takie jak gotowanie, rękodzieło i muzyka.",
      es:"Harlin es una fundación en La Haya. Aquí puedes venir por ayuda con alimentos, un café y una charla. Junto con Muze's Kus hay actividades gratuitas, como cocina, manualidades y música.",
      fr:"Harlin est une fondation à La Haye. Tu peux venir ici pour de l'aide alimentaire, un café et une discussion. Avec Muze's Kus, il y a des activités gratuites, comme la cuisine, le bricolage et la musique.",
      uk:"Фонд Harlin працює в Гаазі. Сюди можна прийти по продуктову допомогу, на каву й розмову. Разом із Muze's Kus тут є безкоштовні заходи, наприклад кулінарія, рукоділля та музика."},
    chatTitle:{nl:"Heb je een vraag?",en:"Do you have a question?",ar:"هل لديك سؤال؟",tr:"Bir sorun mu var?",pl:"Masz pytanie?",es:"¿Tienes una pregunta?",fr:"Tu as une question ?",uk:"Маєш запитання?"},
    chatSub:{nl:"Stel hem aan onze chat. Tik bijvoorbeeld op:",en:"Ask our chat. For example, tap:",ar:"اسأل الدردشة. اضغط مثلاً على:",tr:"Sohbetimize sor. Örneğin şuna dokun:",pl:"Zapytaj na naszym czacie. Dotknij na przykład:",es:"Pregunta a nuestro chat. Por ejemplo, toca:",fr:"Pose-la à notre chat. Touche par exemple :",uk:"Запитай у нашому чаті. Наприклад, натисни:"},
    openChat:{nl:"Open de chat",en:"Open the chat",ar:"افتح الدردشة",tr:"Sohbeti aç",pl:"Otwórz czat",es:"Abrir el chat",fr:"Ouvrir le chat",uk:"Відкрити чат"},
    hello:{
      nl:"Hoi! Ik beantwoord vragen over Harlin en Muze's Kus. Tik hieronder op een voorbeeldvraag, of typ zelf je vraag onderin.",
      en:"Hi! I answer questions about Harlin and Muze's Kus. Tap an example question below, or type your own question at the bottom.",
      ar:"مرحباً! أجيب عن الأسئلة حول Harlin و Muze's Kus. اضغط على أحد الأسئلة أدناه، أو اكتب سؤالك في الأسفل.",
      tr:"Merhaba! Harlin ve Muze's Kus hakkındaki soruları yanıtlıyorum. Aşağıdaki örnek sorulardan birine dokun ya da kendi sorunu en alta yaz.",
      pl:"Cześć! Odpowiadam na pytania o Harlin i Muze's Kus. Dotknij przykładowego pytania poniżej albo wpisz własne pytanie na dole.",
      es:"¡Hola! Respondo preguntas sobre Harlin y Muze's Kus. Toca una pregunta de ejemplo o escribe tu propia pregunta abajo.",
      fr:"Bonjour ! Je réponds aux questions sur Harlin et Muze's Kus. Touche un exemple de question ci-dessous, ou écris ta propre question en bas.",
      uk:"Привіт! Я відповідаю на запитання про Harlin і Muze's Kus. Натисни на приклад запитання нижче або напиши своє запитання внизу."},
    examples:{nl:"Voorbeeldvragen",en:"Example questions",ar:"أمثلة على الأسئلة",tr:"Örnek sorular",pl:"Przykładowe pytania",es:"Preguntas de ejemplo",fr:"Exemples de questions",uk:"Приклади запитань"},
    actsTitle:{nl:"Wat kun je bij ons doen?",en:"What can you do here?",ar:"ماذا يمكنك أن تفعل عندنا؟",tr:"Burada neler yapabilirsin?",pl:"Co możesz u nas robić?",es:"¿Qué puedes hacer aquí?",fr:"Que peux-tu faire chez nous ?",uk:"Що можна робити в нас?"},
    allActs:{nl:"Bekijk alle activiteiten",en:"See all activities",ar:"شاهد كل الأنشطة",tr:"Tüm etkinlikleri gör",pl:"Zobacz wszystkie zajęcia",es:"Ver todas las actividades",fr:"Voir toutes les activités",uk:"Переглянути всі заходи"},
    qrTitle:{nl:"Zo scan je een QR-code",en:"How to scan a QR code",ar:"كيف تمسح رمز QR",tr:"QR kod nasıl okutulur",pl:"Jak zeskanować kod QR",es:"Cómo escanear un código QR",fr:"Comment scanner un code QR",uk:"Як відсканувати QR-код"},
    qrSub:{nl:"Wil je deze pagina aan iemand anders laten zien? Laat diegene deze code scannen.",en:"Want to show this page to someone else? Let them scan this code.",ar:"هل تريد أن تُري هذه الصفحة لشخص آخر؟ دعه يمسح هذا الرمز.",tr:"Bu sayfayı başka birine göstermek mi istiyorsun? Bu kodu okutmasını iste.",pl:"Chcesz pokazać tę stronę komuś innemu? Niech zeskanuje ten kod.",es:"¿Quieres enseñar esta página a otra persona? Que escanee este código.",fr:"Tu veux montrer cette page à quelqu'un ? Demande-lui de scanner ce code.",uk:"Хочеш показати цю сторінку комусь іншому? Нехай відсканує цей код."},
    qr1:{nl:"Open de camera van je telefoon.",en:"Open your phone's camera.",ar:"افتح كاميرا هاتفك.",tr:"Telefonunun kamerasını aç.",pl:"Otwórz aparat w telefonie.",es:"Abre la cámara de tu teléfono.",fr:"Ouvre l'appareil photo de ton téléphone.",uk:"Відкрий камеру на телефоні."},
    qr2:{nl:"Richt de camera op de code en houd hem stil. Je hoeft geen foto te maken.",en:"Point the camera at the code and hold still. You don't need to take a photo.",ar:"وجّه الكاميرا نحو الرمز وثبّتها. لا داعي لالتقاط صورة.",tr:"Kamerayı koda tut ve sabit dur. Fotoğraf çekmene gerek yok.",pl:"Skieruj aparat na kod i trzymaj nieruchomo. Nie musisz robić zdjęcia.",es:"Apunta la cámara al código y no la muevas. No hace falta hacer una foto.",fr:"Vise le code avec l'appareil et ne bouge pas. Pas besoin de prendre une photo.",uk:"Наведи камеру на код і тримай нерухомо. Фотографувати не потрібно."},
    qr3:{nl:"Tik op de link die op je scherm verschijnt.",en:"Tap the link that appears on your screen.",ar:"اضغط على الرابط الذي يظهر على شاشتك.",tr:"Ekranında çıkan bağlantıya dokun.",pl:"Dotknij linku, który pojawi się na ekranie.",es:"Toca el enlace que aparece en tu pantalla.",fr:"Touche le lien qui apparaît sur ton écran.",uk:"Натисни на посилання, що з'явиться на екрані."},
    women:{nl:"De activiteiten zijn bedoeld voor vrouwen. Meld je een week van tevoren aan bij een vrijwilliger.",en:"The activities are meant for women. Sign up with a volunteer one week in advance.",ar:"الأنشطة مخصصة للنساء. سجّلي عند أحد المتطوعين قبل أسبوع.",tr:"Etkinlikler kadınlar içindir. Bir hafta önceden bir gönüllüye kaydol.",pl:"Zajęcia są przeznaczone dla kobiet. Zapisz się u wolontariusza tydzień wcześniej.",es:"Las actividades son para mujeres. Apúntate con un voluntario una semana antes.",fr:"Les activités sont destinées aux femmes. Inscris-toi auprès d'un bénévole une semaine avant.",uk:"Заходи призначені для жінок. Запишися у волонтера за тиждень."},
    catdesc:{
      nl:["Tuinieren, planten en buitenactiviteiten","Klei, kralen, schilderen, knutselen en sieraden maken","Samen koken en bakken","Laptop, telefoon, foto's maken en handige tips","Naaien, borduren, haken en breien","Samen zingen en muziek luisteren","Dansen, sporten, bewegen en theater"],
      en:["Gardening, plants and outdoor activities","Clay, beads, painting, crafts and making jewellery","Cooking and baking together","Laptop, phone, taking photos and useful tips","Sewing, embroidery, crochet and knitting","Singing together and listening to music","Dancing, sports, exercise and theatre"],
      ar:["البستنة والنباتات والأنشطة في الهواء الطلق","الصلصال والخرز والرسم والأشغال اليدوية وصنع الحلي","الطبخ والخَبز معاً","الحاسوب والهاتف والتصوير ونصائح مفيدة","الخياطة والتطريز والكروشيه والحياكة","الغناء معاً والاستماع إلى الموسيقى","الرقص والرياضة والحركة والمسرح"],
      tr:["Bahçe işleri, bitkiler ve açık hava etkinlikleri","Kil, boncuk, resim, el işi ve takı yapımı","Birlikte yemek ve hamur işi yapma","Dizüstü bilgisayar, telefon, fotoğraf çekme ve faydalı ipuçları","Dikiş, nakış, tığ işi ve örgü","Birlikte şarkı söyleme ve müzik dinleme","Dans, spor, hareket ve tiyatro"],
      pl:["Ogrodnictwo, rośliny i zajęcia na zewnątrz","Glina, koraliki, malowanie, rękodzieło i robienie biżuterii","Wspólne gotowanie i pieczenie","Laptop, telefon, robienie zdjęć i przydatne wskazówki","Szycie, haft, szydełkowanie i robienie na drutach","Wspólne śpiewanie i słuchanie muzyki","Taniec, sport, ruch i teatr"],
      es:["Jardinería, plantas y actividades al aire libre","Arcilla, cuentas, pintura, manualidades y bisutería","Cocinar y hornear juntos","Portátil, teléfono, hacer fotos y consejos útiles","Costura, bordado, ganchillo y punto","Cantar juntos y escuchar música","Baile, deporte, movimiento y teatro"],
      fr:["Jardinage, plantes et activités en plein air","Argile, perles, peinture, bricolage et bijoux","Cuisiner et pâtisser ensemble","Ordinateur, téléphone, photos et astuces utiles","Couture, broderie, crochet et tricot","Chanter ensemble et écouter de la musique","Danse, sport, mouvement et théâtre"],
      uk:["Садівництво, рослини та заходи надворі","Глина, намистини, малювання, рукоділля та прикраси","Готуємо й печемо разом","Ноутбук, телефон, фотографія та корисні поради","Шиття, вишивка, гачок і в'язання","Співаємо разом і слухаємо музику","Танці, спорт, рух і театр"]},
    qrNo:{nl:"Lukt het niet? Typ dit adres in je internetbrowser:",en:"Doesn't work? Type this address in your web browser:",ar:"لم ينجح ذلك؟ اكتب هذا العنوان في متصفح الإنترنت:",tr:"Olmadı mı? Bu adresi internet tarayıcına yaz:",pl:"Nie działa? Wpisz ten adres w przeglądarce:",es:"¿No funciona? Escribe esta dirección en tu navegador:",fr:"Ça ne marche pas ? Tape cette adresse dans ton navigateur :",uk:"Не виходить? Введи цю адресу в браузері:"}
  };
  function tx(k){ return (TX[k]||{})[lang] || (TX[k]||{}).nl || ""; }
  let pendingAsk = null;

  /* ---------- CSV ---------- */
  function parseCSV(text){
    const rows=[]; let row=[], cur="", q=false;
    for(let i=0;i<text.length;i++){
      const ch=text[i];
      if(q){ if(ch=='"'){ if(text[i+1]=='"'){cur+='"';i++;} else q=false; } else cur+=ch; }
      else if(ch=='"') q=true;
      else if(ch==','){ row.push(cur); cur=""; }
      else if(ch=='\n'){ row.push(cur); rows.push(row); row=[]; cur=""; }
      else if(ch!='\r') cur+=ch;
    }
    if(cur.length||row.length){ row.push(cur); rows.push(row); }
    const head=(rows.shift()||[]).map(h=>h.trim().toLowerCase());
    return rows.filter(r=>r.some(c=>c.trim())).map(r=>Object.fromEntries(head.map((h,i)=>[h,(r[i]||"").trim()])));
  }
  async function loadCSV(url){ const r=await fetch(url,{cache:"no-store"}); if(!r.ok) throw new Error(r.status); return parseCSV(await r.text()); }

  /* ---------- datum en soort ---------- */
  function parseDate(s){
    s=(s||"").trim(); let m;
    if(m=s.match(/^(\d{4})-(\d{1,2})-(\d{1,2})/)) return new Date(+m[1],+m[2]-1,+m[3]);
    if(m=s.match(/^(\d{1,2})[-\/.](\d{1,2})[-\/.](\d{4})/)) return new Date(+m[3],+m[2]-1,+m[1]);
    return null;
  }
  function parseCat(s){
    s=(s||"").toLowerCase().trim();
    for(const k of CATORDER) if(s.startsWith(k)) return k;
    const OLD={kunst:"creatief",maken:"creatief",buiten:"natuur",tuin:"natuur",theater:"muziek",kinderen:"creatief"};
    for(const k in OLD) if(s.startsWith(k)) return OLD[k];
    const i=CATNAME.nl.findIndex(n=>n.toLowerCase()===s);
    return i>=0 ? CATORDER[i] : "creatief";
  }
  function upcoming(){
    const today=new Date(); today.setHours(0,0,0,0);
    return ACT.map(a=>Object.assign({},a,{_d:parseDate(a.datum),_c:parseCat(a.soort)}))
      .filter(a=>a._d && a._d>=today && (a.titel_nl||"").trim())
      .sort((a,b)=>a._d-b._d || (a.tijd||"").localeCompare(b.tijd||""));
  }
  function loc(){ return lang==="ar" ? "ar-u-nu-latn" : lang; }
  function fmt(d,o){ try{ return new Intl.DateTimeFormat(loc(),o).format(d); }catch(e){ return d.toLocaleDateString(); } }

  /* ---------- bouwstenen ---------- */
  const cv = c => `--c:${CATS[c].c}`;
  function legendHTML(){
    const D=TX.catdesc[lang]||TX.catdesc.nl;
    return `<div class="legend">${CATORDER.map((c,i)=>`<div class="lg" style="${cv(c)}">${I(c)}<span>${esc(catName(c))}<small>${esc(D[i])}</small></span></div>`).join("")}</div>`;
  }
  function cardHTML(a){
    return `<article class="card">
      <div class="icn" style="${cv(a._c)}" role="img" aria-label="${esc(catName(a._c))}">${I(a._c)}</div>
      <div>
        ${a.tijd?`<div class="time"><bdi dir="ltr">${esc(a.tijd)}</bdi></div>`:""}
        <div class="title">${esc(field(a,"titel"))}</div>
        ${field(a,"info")?`<div class="info">${esc(field(a,"info"))}</div>`:""}
        <div class="tags"><span class="tag">${esc(catName(a._c))}</span><span class="tag">${I("vink")}${esc(t("free"))}</span>
        ${/^j/i.test(a.aanmelden||"")?`<span class="tag sign">${I("aanmelden")}${esc(t("signup"))}</span>`:""}</div>
      </div></article>`;
  }
  function miniCards(list){ return `<div class="mini">${list.map(a=>{
      const c=Object.assign({},a,{tijd:fmt(a._d,{weekday:"short",day:"numeric",month:"short"})+(a.tijd?" · "+a.tijd:"")});
      return cardHTML(c);}).join("")}</div>`; }
  function notes(){
    let h="";
    if(DEMO) h+=`<div class="demo">${I("vraag",20)}${esc(t("demo"))}</div>`;
    else if(lang!=="nl") h+=`<p class="note">${I("taal")}${esc(t("auto"))}</p>`;
    return h;
  }

  /* ---------- schermen ---------- */
  function screenLang(next){
    askbar.innerHTML=""; $("#nav").hidden=true;
    main.innerHTML = `<div class="pad">
      <div class="hello">${LANGS.map(l=>`<span lang="${l.k}">${esc(UI[l.k][UI_KEYS.indexOf("welcome")])}</span>`).join("")}</div>
      <h2>${I("taal",28)} Kies je taal</h2><p class="lead">Choose your language</p>
      <div class="langs">${LANGS.map(l=>`<button class="lang" data-l="${l.k}" lang="${l.k}" ${l.rtl?'dir="rtl"':""}>${l.name}</button>`).join("")}</div></div>`;
    main.querySelectorAll(".lang").forEach(b=>b.onclick=()=>{ setLang(b.dataset.l); store("harlin_lang",b.dataset.l); go(next||"#"); });
  }
  function exampleItems(){
    /* drie korte voorbeeldvragen: wat is er binnenkort, kost het geld, waar is het */
    const pick=["geld","plek"].map(ic=>VRAGEN.findIndex(v=>(v.icoon||"")===ic)).filter(i=>i>=0);
    return [{ic:I("kalender"),txt:t("soon"),act:"soon",col:"#FB3838"}]
      .concat(pick.map((i,n)=>({ic:chipIcon(VRAGEN[i]),txt:field(VRAGEN[i],"vraag"),act:i,col:CHIPCOL[(n+1)%CHIPCOL.length]})));
  }
  function screenHome(){
    askbar.innerHTML="";
    const ex=exampleItems();
    main.innerHTML = `<section class="hero">
        <h2>${esc(t("welcome"))}</h2>
        <p class="intro">${esc(tx("intro"))}</p>
        <div class="free">${I("vink")}${esc(t("allFree"))}</div>
      </section>
      ${DEMO?`<div class="demo" style="margin:0 18px 14px">${I("vraag",20)}${esc(t("demo"))}</div>`:""}
      <section class="chatcard" aria-labelledby="chatcardh">
        <div class="cch"><span class="bub">${I("chat")}</span><div><h3 id="chatcardh">${esc(tx("chatTitle"))}</h3><p>${esc(tx("chatSub"))}</p></div></div>
        <div class="exq">${ex.map((it,i)=>`<button class="chip" data-x="${i}"><span class="cic" style="--c:${it.col}">${it.ic}</span>${esc(it.txt)}</button>`).join("")}</div>
        <button class="opench" data-go="#chat">${I("chat")}${esc(tx("openChat"))}<span class="go flip">${I("stuur")}</span></button>
      </section>
      <section class="actsec" aria-labelledby="actsh">
        <h3 class="sech" id="actsh">${esc(tx("actsTitle"))}</h3>
        <div class="tiles">${CATORDER.map(c=>`<button class="tile" style="${cv(c)}" data-c="${c}">${I(c)}<span>${esc(catName(c))}</span></button>`).join("")}</div>
        <div class="actions">
          <button class="big" data-go="#activiteiten"><span class="bub">${I("kalender")}</span>${esc(tx("allActs"))}<span class="go">${I("stuur")}</span></button>
          <button class="big" data-go="#kleuren"><span class="bub" style="background:var(--wine)">${I("kleur")}</span>${esc(t("legend"))}<span class="go">${I("stuur")}</span></button>
        </div>
      </section>
      <section class="qrsec" aria-labelledby="qrh">
        <h3 class="sech" id="qrh">${I("qr",26)}${esc(tx("qrTitle"))}</h3>
        <p class="lead">${esc(tx("qrSub"))}</p>
        <div class="qrbox"><img src="qr.png" width="150" height="150" alt="QR-code"></div>
        <ol class="steps">
          <li>${I("camera")}<b>1</b><span>${esc(tx("qr1"))}</span></li>
          <li>${I("qr")}<b>2</b><span>${esc(tx("qr2"))}</span></li>
          <li>${I("tik")}<b>3</b><span>${esc(tx("qr3"))}</span></li>
        </ol>
        <p class="nourl">${esc(tx("qrNo"))}<br><bdi dir="ltr" class="url">${esc(SITE_URL)}</bdi></p>
      </section>`;
    main.querySelectorAll("[data-go]").forEach(b=>b.onclick=()=>go(b.dataset.go));
    main.querySelectorAll(".tile").forEach(b=>b.onclick=()=>{ filter=b.dataset.c; go("#activiteiten"); });
    main.querySelectorAll("[data-x]").forEach(b=>b.onclick=()=>{ pendingAsk=ex[+b.dataset.x]; go("#chat"); });
  }
  function screenActs(){
    askbar.innerHTML="";
    const all=upcoming(), list=filter?all.filter(a=>a._c===filter):all;
    let body="", last="";
    list.forEach(a=>{
      const key=a._d.toDateString();
      if(key!==last){ last=key;
        body+=`<div class="day"><div class="num"><b>${a._d.getDate()}</b><small>${esc(fmt(a._d,{month:"short"}))}</small></div><div class="wd">${esc(fmt(a._d,{weekday:"long"}))}</div></div>`; }
      body+=cardHTML(a);
    });
    main.innerHTML = `<div class="pad"><h2>${esc(t("activities"))}</h2><p class="lead">${esc(tx("women"))}</p>${notes()}
      <div class="filters" role="toolbar">
        <button class="fchip" data-f="" aria-pressed="${!filter}"><span class="dot" style="--c:#FB3838">${I("kalender")}</span>${esc(t("all"))}</button>
        ${CATORDER.map(c=>`<button class="fchip" data-f="${c}" aria-pressed="${filter===c}"><span class="dot" style="${cv(c)}">${I(c)}</span>${esc(catName(c))}</button>`).join("")}
      </div>
      ${filter?`<button class="fchip clear" data-f=""><span class="dot" style="--c:#FB3838"><span class="flip">${I("terug")}</span></span>${esc(({nl:"Alle activiteiten",en:"All activities",ar:"كل الأنشطة",tr:"Tüm etkinlikler",pl:"Wszystkie zajęcia",es:"Todas las actividades",fr:"Toutes les activités",uk:"Усі заходи"})[lang]||"Alle activiteiten")}</button>`:""}
      ${list.length?body:`<div class="empty">${esc(t("none"))}</div>`}</div>`;
    main.querySelectorAll(".fchip").forEach(b=>b.onclick=()=>{ filter=b.dataset.f; screenActs(); });
    const on=main.querySelector('.fchip[aria-pressed="true"]'); if(on) on.scrollIntoView({inline:"center",block:"nearest"});
  }
  function screenLegend(){
    askbar.innerHTML="";
    main.innerHTML = `<div class="pad"><h2>${esc(t("legend"))}</h2>
      <p class="lead">${esc((VRAGEN.find(v=>(v.link||"")==="#kleuren")?field(VRAGEN.find(v=>(v.link||"")==="#kleuren"),"antwoord"):""))}</p>
      ${legendHTML()}
      <div style="height:18px"></div>
      <button class="big" data-go="#activiteiten"><span class="bub">${I("kalender")}</span>${esc(t("activities"))}<span class="go">${I("stuur")}</span></button></div>`;
    main.querySelector("[data-go]").onclick=()=>go("#activiteiten");
  }

  /* ---------- chat ---------- */
  let chatEl;
  function speak(text){
    try{ speechSynthesis.cancel(); const u=new SpeechSynthesisUtterance(text);
      u.lang=(LANGS.find(l=>l.k===lang)||{}).tts||"nl-NL"; u.rate=.9; speechSynthesis.speak(u); }catch(e){}
  }
  function bot(text, extra, noSay){
    const r=document.createElement("div"); r.className="row bot";
    r.innerHTML=`<div class="ava">${I("chat")}</div><div class="msg">${esc(text)}${extra||""}${noSay?"":`<br><button class="say">${I("luister")}${esc(t("listen"))}</button>`}</div>`;
    const s=r.querySelector(".say"); if(s) s.onclick=()=>speak(text);
    chatEl.appendChild(r); return r;
  }
  let lastMe=null;
  function me(text){ const r=document.createElement("div"); lastMe=r; r.className="row me"; r.innerHTML=`<div class="msg"></div>`; r.firstChild.textContent=text; chatEl.appendChild(r); }
  function chipIcon(v){ const n=(v.icoon||"").trim(); return I(n) || esc(n||"?"); }
  function chips(first){
    const wrap=document.createElement("div"); wrap.className="chips";
    if(first){ const l=document.createElement("p"); l.className="exlabel"; l.textContent=tx("examples"); wrap.appendChild(l); }
    const items=[{ic:I("kalender"),txt:t("soon"),act:"soon",col:"#FB3838"}]
      .concat(VRAGEN.map((v,i)=>({ic:chipIcon(v),txt:field(v,"vraag"),act:i,col:CHIPCOL[i%CHIPCOL.length]})));
    wrap.insertAdjacentHTML("beforeend",items.map((it,i)=>`<button class="chip" data-i="${i}"><span class="cic" style="--c:${it.col}">${it.ic}</span>${esc(it.txt)}</button>`).join(""));
    wrap.querySelectorAll(".chip").forEach(b=>b.onclick=()=>{ const it=items[+b.dataset.i]; wrap.remove(); me(it.txt); answer(it.act); });
    chatEl.appendChild(wrap); scrollDown();
  }
  function scrollDown(){ setTimeout(()=>{ if(lastMe) lastMe.scrollIntoView({block:"start",behavior:"smooth"}); },60); }
  function answer(act){
    if(act==="soon"){
      const list=upcoming().slice(0,4);
      if(!list.length) bot(t("none")); else bot(t("soon"), miniCards(list), true);
    } else if(act===null){ bot(t("unknown")); }
    else {
      const v=VRAGEN[act], link=(v.link||"").trim(); let extra="";
      if(link==="#kleuren") extra=legendHTML();
      else if(/^(https?:|tel:|mailto:)/.test(link)){
        const lbl = link.startsWith("tel:") ? link.slice(4).replace(/^\+31/,"0").replace(/^(06)(\d{8})$/,"$1 $2") : link.includes("maps") ? "Google Maps" : link.replace(/^https?:\/\//,"").split("/")[0];
        extra=`<br><a class="linkbtn" href="${esc(link)}" target="_blank" rel="noopener">${chipIcon(v)}<bdi dir="ltr">${esc(lbl)}</bdi></a>`;
      }
      bot(field(v,"antwoord"), extra);
    }
    setTimeout(()=>{ bot(t("more"),"",true); chips(); }, 250);
  }
  function norm(s){ return (s||"").toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g,"").replace(/[^\p{L}\p{N}\s]/gu," "); }
  const STOP=new Set(("wat is er een de het ik je jij mijn kan mag moet hoe wie wel niet dat dit deze die en of om te van voor op in aan met naar ook nog dan zijn jullie u hier "+
    "what is the a an i my can do does how who it this that and or to of for in on at is are you your there "+
    "est ce que qui les des une un le la je tu mon ma est-ce c "+
    "que el la los las un una es de en mi puedo como hay "+
    "ne mi bir bu ve ile ben "+
    "co to jest czy jak i w na mój moja "+
    "що це як чи я мій моя і в на "+
    "ما هل في من على أنا هذا").split(/\s+/));
  function match(text){
    const words=norm(text).split(/\s+/).filter(w=>w.length>=2 && !STOP.has(w));
    if(!words.length) return null;
    const soonWords=norm(t("soon")+" "+t("activities")+" activiteit activiteiten binnenkort week vandaag morgen agenda programma activity activities week today").split(/\s+/).filter(w=>w.length>=4 && !STOP.has(w));
    const hit=(w,hay)=>hay.some(h=>h.startsWith(w)||(w.length>=4&&w.startsWith(h)&&h.length>=4));
    const toks=s=>norm(s).split(/\s+/).filter(w=>w.length>=2 && !STOP.has(w));
    let best=null, bs=0;
    VRAGEN.forEach((v,i)=>{
      const q=toks([field(v,"vraag"),v.vraag_nl,v.trefwoorden_nl].join(" ")), an=toks(field(v,"antwoord"));
      let s=0; words.forEach(w=>{ if(hit(w,q)) s+=1; else if(hit(w,an)) s+=.5; });
      if(s>bs){bs=s;best=i;}
    });
    const soon=words.filter(w=>hit(w,soonWords)).length;
    if(soon>0 && soon>=bs) return "soon";
    return bs>0?best:null;
  }
  function screenChat(){
    main.innerHTML=`<div class="pad"><h2>${esc(t("ask"))}</h2>${notes()}<div class="chat" id="chat"></div></div>`;
    chatEl=$("#chat"); lastMe=null;
    askbar.innerHTML=`<form class="ask" id="askform"><input id="askin" autocomplete="off" placeholder="${esc(t("placeholder"))}" aria-label="${esc(t("placeholder"))}"><button aria-label="${esc(t("send"))}"><span class="flip">${I("stuur")}</span></button></form>`;
    $("#askform").onsubmit=e=>{ e.preventDefault(); const v=$("#askin").value.trim(); if(!v) return;
      $("#askin").value=""; chatEl.querySelectorAll(".chips").forEach(c=>c.remove()); me(v); answer(match(v)); };
    bot(tx("hello"),"",true);
    if(pendingAsk){ const it=pendingAsk; pendingAsk=null; me(it.txt); answer(it.act); } else chips(true);
  }

  /* ---------- taal en routes ---------- */
  function setLang(k){
    lang=LANGS.some(l=>l.k===k)?k:"nl";
    const L=LANGS.find(l=>l.k===lang);
    document.documentElement.lang=lang; document.documentElement.dir=L.rtl?"rtl":"ltr";
    $("#langbtn").innerHTML=I("taal")+lang.toUpperCase();
  }
  const NAV={nl:["Start","Activiteiten","Chat","Kleuren"],en:["Home","Activities","Chat","Colours"],ar:["الرئيسية","الأنشطة","الدردشة","الألوان"],tr:["Ana sayfa","Etkinlikler","Sohbet","Renkler"],pl:["Start","Zajęcia","Czat","Kolory"],es:["Inicio","Actividades","Chat","Colores"],fr:["Accueil","Activités","Chat","Couleurs"],uk:["Головна","Заходи","Чат","Кольори"]};
  function renderNav(cur){
    const n=$("#nav"), L=NAV[lang]||NAV.nl, items=[["#start","huis"],["#activiteiten","kalender"],["#chat","chat"],["#kleuren","kleur"]];
    n.hidden=false;
    n.innerHTML=items.map(([h,ic],i)=>`<button class="nv${h==="#chat"?" nvchat":""}" data-go="${h}" ${h===cur?'aria-current="page"':""}>${h==="#chat"?`<span class="nvb">${I(ic)}</span>`:I(ic)}<span>${esc(L[i])}</span></button>`).join("");
    n.querySelectorAll(".nv").forEach(b=>b.onclick=()=>{ if(b.dataset.go==="#activiteiten") filter=""; go(b.dataset.go); });
  }
  function go(hash){ if(!hash||hash==="#") hash="#start"; if(location.hash===hash) route(); else location.hash=hash; }
  function route(){
    const h=location.hash;
    window.scrollTo(0,0);
    renderNav(["#activiteiten","#chat","#kleuren"].includes(h)?h:"#start");
    if(h==="#activiteiten") screenActs();
    else if(h==="#chat") screenChat();
    else if(h==="#kleuren") screenLegend();
    else screenHome();
  }
  $("#langbtn").onclick=()=>screenLang(location.hash||"#");
  $("#homebtn").onclick=()=>{ filter=""; go("#start"); };
  window.addEventListener("hashchange",route);

  (async function start(){
    try{
      if(!SHEET_ACTIVITEITEN_CSV || !SHEET_VRAGEN_CSV) throw 0;
      [ACT,VRAGEN]=await Promise.all([loadCSV(SHEET_ACTIVITEITEN_CSV),loadCSV(SHEET_VRAGEN_CSV)]);
      VRAGEN=VRAGEN.filter(v=>(v.vraag_nl||"").trim());
    }catch(e){ ACT=window.VOORBEELD_ACTIVITEITEN||[]; VRAGEN=window.VOORBEELD_VRAGEN||[]; DEMO=false; /* activiteiten komen nu uit het boekje */ }
    $("#foot").textContent="Stichting Harlin · Ketelstraat 23, Den Haag";
    const chosen=new URLSearchParams(location.search).get("lang")||store("harlin_lang");
    if(chosen){ setLang(chosen); route(); } else { setLang("nl"); screenLang(location.hash||"#"); }
  })();
}
