const $=s=>document.querySelector(s);
const money=n=>"₹"+Number(n).toLocaleString("en-IN");
let destinations=window.DESTINATIONS||[];
const kathaDays=[
["प्रथम दिवस","१५ दिसंबर २०२६","मुख्य वक्ता एवं श्रोता की कथा",["कलश यात्रा - (दोपहर 2 बजे)","श्रीमद् भागवत कथा महात्म्य एवं मुख्य वक्ता व श्रोता की पावन कथा","श्रीमद् भागवत महापुराण की महिमा"],"दोपहर ३ बजे से शाम ७:३० तक","होटल सेवन हिल्स, पुरी"],
["द्वितीय दिवस","१६ दिसंबर २०२६","कथा प्रसंग",["दसलक्षण","जय विजय की कथा","कपिलदेव की कथा"],"सुबह ९:०० से दोपहर १२:००","होटल सेवन हिल्स, पुरी"],
["तृतीय दिवस","१७ दिसंबर २०२६","कथा प्रसंग",["श्री दक्षप्रजापति का आख्यान","श्री ध्रुवाख्यान","पुरंजन की कथा"],"सुबह ९:०० से दोपहर १२:००","होटल सेवन हिल्स, पुरी"],
["चतुर्थ दिवस","१८ दिसंबर २०२६","कथा प्रसंग",["ऋषभदेव जी की कथा","भरत जी का चरित्र","अजामिल की कथा"],"सुबह ९:०० से दोपहर १२:००","होटल सेवन हिल्स, पुरी"],
["पंचम दिवस","१९ दिसंबर २०२६","कथा प्रसंग",["प्रह्लाद जी का आख्यान","राजा बलि का आख्यान","अम्बरीश जी का आख्यान","कृष्ण जन्म आख्यान","नंदोत्सव"],"सुबह ९:०० से दोपहर १२:००","होटल सेवन हिल्स, पुरी"],
["षष्ठ दिवस","२० दिसंबर २०२६","कथा प्रसंग",["कृष्ण बाल लीला","असुर उद्धार लीला","कृष्ण और गोपियाँ","रास पंचाध्यायी"],"सुबह ९:०० से दोपहर १२:००","होटल सेवन हिल्स, पुरी"],
["सप्तम दिवस","२१ दिसंबर २०२६","कथा प्रसंग",["कंस उद्धार","रुक्मिणी हरण","सुदामा चरित्र","कृष्ण धामगमन","परीक्षित मोक्ष"],"सुबह ९:०० से दोपहर १२:००","होटल सेवन हिल्स, पुरी"]
];
const seva=[
["पारायण सेवा",[["एक बार",1100],["तीन दिन",3100],["सभी दिन",5100]]],
["संत रसोई",[["एक बार",2100],["पूरे एक दिन",11000]]],
["संत वस्त्र",[["एक संत",2100],["तीन संत",5100],["सभी संत",11000]]],
["नंदोत्सव",51000],
["अन्नकूट सेवा",[["संपूर्ण",21000],["मिठाई",11000],["नमकीन",5100]]],
["हरिभक्त भोजन",[["नाश्ता",11000],["दोपहर का भोजन",21000],["पूरा दिन",51000]]]
];
const instructions=["ट्रेन बुकिंग अग्रिम रूप से करानी होती है; कृपया १० सितंबर २०२६ से पूर्व अपना नाम और सेवा राशि जमा कराएं।","बुकिंग के समय ₹११,००० अग्रिम, आधार कार्ड की प्रति, एक पासपोर्ट फोटो और मोबाइल नंबर दें।","प्रत्येक यात्री अपना फोटो पहचान पत्र साथ रखें।","यात्रा प्रस्थान से पूर्व यात्रा टोकन प्राप्त करें और सदैव साथ रखें।","कीमती आभूषण साथ न लाएं; नियमित दवाइयां अवश्य साथ रखें।","यात्रा निरस्त करने पर नियमानुसार ₹३,००० प्रति यात्री काटकर शेष राशि लौटाई जाएगी।"];
const contacts=[["दौसा",[["संतोष सेन","9414063981"],["सत्यनारायण रावत","9414035279"],["महेश खंडेलवाल","9214819666"]]],["जोधपुर",[["नेमीचंद सोलंकी","9829070885"]]],["राजस्थान क्षेत्र",[["बाबूलाल माली","9782778450"],["कमलेश खंडेलवाल","9925242171"],["हिम्मत भाई चौधरी","9869362920"]]]];
function pageHero(title,sub="",bg="invitation-bg-2.webp"){
 return `<section class="page-hero" style="--hero-image:url('${bg}')"><div class="hero-copy"><div class="eyebrow">॥ श्री स्वामीनारायण विजयते ॥</div><h1>${title}</h1>${sub?`<p>${sub}</p>`:""}</div></section>`
}
function pill(href,label,icon="›",extra=""){
 return `<a class="action-pill ${extra}" href="${href}"><span>${label}</span><b aria-hidden="true">${icon}</b></a>`
}
function home(){
 return `<div class="home-page">
 <section class="hero" style="--hero-image:url('invitation-bg-1.webp')">
  <div class="hero-copy">
   <img class="katha-hero-logo" src="sangeetmay-bhagwat-katha.png" alt="संगीतमय श्रीमद् भागवत कथा">
   <p class="invitation-line">सप्रेम आमंत्रण</p>
   <h1>दिव्य तीर्थ यात्रा</h1>
   <h2>जगन्नाथपुरी एवं गंगासागर</h2>
   <p class="hero-description">संगीतमय श्रीमद् भागवत कथा के पावन सान्निध्य में तीर्थदर्शन, सत्संग और भक्ति की मंगलमय यात्रा।</p>
   <div class="hero-facts"><span>१४–२३ दिसंबर २०२६</span><span>१० दिवसीय यात्रा</span></div>
   ${pill('#/yatra','यात्रा का परिचय','❯','primary-pill')}
  </div>
 </section>
 <section class="welcome-section">
  <div class="section-heading"><span class="eyebrow">आपका हार्दिक स्वागत है</span><h2>यात्रा की आवश्यक जानकारी</h2><p>नीचे दिए गए बड़े बटनों को दबाकर अपनी इच्छित जानकारी सरलता से देखें।</p></div>
  <div class="quick-grid">
   <article class="quick-card"><div class="quick-icon">🛕</div><div><h3>तीर्थ स्थल</h3><p>पावन तीर्थों के बारे में जानें।</p></div>${pill('#/destinations','तीर्थ स्थल देखें','❯')}</article>
   <article class="quick-card"><div class="quick-icon">📖</div><div><h3>श्रीमद् भागवत कथा</h3><p>कथा के दिन, समय और कार्यक्रम।</p></div>${pill('#/katha','कथा कार्यक्रम देखें','❯')}</article>
   <article class="quick-card"><div class="quick-icon">🧳</div><div><h3>यात्रा परिचय</h3><p>यात्रा की अवधि और मुख्य जानकारी।</p></div>${pill('#/yatra','यात्रा विवरण देखें','❯')}</article>
   <article class="quick-card"><div class="quick-icon">🙏</div><div><h3>सेवा एवं सहयोग</h3><p>विभिन्न सेवा के अवसरों की जानकारी।</p></div>${pill('#/seva','सेवा विवरण देखें','❯')}</article>
   <article class="quick-card"><div class="quick-icon">📌</div><div><h3>यात्रा निर्देश</h3><p>यात्रा से पहले ध्यान रखने योग्य बातें।</p></div>${pill('#/instructions','निर्देश पढ़ें','❯')}</article>
   <article class="quick-card"><div class="quick-icon">☎️</div><div><h3>संपर्क</h3><p>किसी सहायता के लिए संपर्क करें।</p></div>${pill('#/contact','संपर्क नंबर देखें','❯')}</article>
  </div>
 </section>
 <section class="katha-callout"><div><span class="eyebrow">कथा का पावन सान्निध्य</span><h2>संगीतमय श्रीमद् भागवत कथा</h2><p>१५ से २१ दिसंबर २०२६ • होटल सेवन हिल्स, पुरी</p></div>${pill('#/katha','कथा का पूरा कार्यक्रम देखें','❯','light-pill')}</section>
 </div>`
}
const regionInfo=[
 {id:'पुरी',title:'पुरी के पावन स्थल',desc:'श्री जगन्नाथ धाम एवं आसपास के तीर्थ'},
 {id:'ओडिशा',title:'ओडिशा के दर्शनीय स्थल',desc:'कोणार्क, भुवनेश्वर एवं अन्य स्थल'},
 {id:'कोलकाता',title:'कोलकाता के दर्शनीय स्थल',desc:'मंदिर, मठ एवं ऐतिहासिक स्थल'},
 {id:'गंगासागर',title:'गंगासागर तीर्थ',desc:'पवित्र गंगासागर के दर्शन'}
];
function destinationsPage(){
 return `${pageHero('तीर्थ स्थल','जिस क्षेत्र के तीर्थों की जानकारी चाहिए, उसका चयन करें।','invitation-bg-2.webp')}
 <section class="content-section"><div class="section-heading"><h2>किस क्षेत्र के दर्शन करना चाहेंगे?</h2><p>सभी स्थलों की लंबी सूची एक साथ दिखाने के बजाय, जानकारी क्षेत्र के अनुसार सरलता से दी गई है।</p></div>
 <div class="region-list">${regionInfo.map((r,i)=>`<article class="region-card"><div class="region-number">${['०१','०२','०३','०४'][i]}</div><div class="region-copy"><h3>${r.title}</h3><p>${r.desc}</p></div>${pill(`#/places/${encodeURIComponent(r.id)}`,'इस क्षेत्र के स्थल देखें','❯')}</article>`).join('')}</div>
 ${pill('#/','मुख्य पृष्ठ पर लौटें','⌂','back-pill')}
 </section>`
}
function regionPage(region){
 const places=destinations.filter(d=>d.region===region);
 if(!places.length)return `${pageHero('स्थल उपलब्ध नहीं')}<section class="content-section">${pill('#/destinations','तीर्थ स्थल पर लौटें','❮')}</section>`;
 return `${pageHero(region+' के तीर्थ स्थल','जिस स्थान की जानकारी चाहिए, उसके नाम पर दबाएँ।','invitation-bg-3.webp')}<section class="content-section"><div class="place-list">${places.map((d,i)=>`<article class="place-row"><div class="place-index">${String(i+1).padStart(2,'0')}</div><div class="place-name"><h3>${d.title}</h3><p>${d.location}</p></div>${pill(`#/destination/${d.id}`,'विवरण देखें','❯')}</article>`).join('')}</div>${pill('#/destinations','दूसरे क्षेत्र चुनें','❮','back-pill')}</section>`
}
function mapCapsule(href){
 return `<div class="map-actions"><a class="action-pill external-pill map-pill" href="${href}" target="_blank" rel="noopener noreferrer"><span class="map-symbol" aria-hidden="true"><svg viewBox="0 0 48 48" focusable="false"><path d="M4 9 16 5l15 5 13-5v31l-13 6-15-5-12 5Z" fill="#e8f0fe"/><path d="M4 9 16 5v32L4 41Z" fill="#34A853"/><path d="M17 5l14 5v32l-14-5Z" fill="#FBBC04"/><path d="M32 10 44 5v31l-12 6Z" fill="#4285F4"/><path d="M24 6.5c-7.2 0-12.2 5.2-12.2 12 0 8.5 12.2 21.5 12.2 21.5S36.2 27 36.2 18.5c0-6.8-5-12-12.2-12Z" fill="#EA4335"/><circle cx="24" cy="18.5" r="4.4" fill="#fff"/></svg></span><span class="map-label">गूगल मैप पर स्थान देखें</span><b aria-hidden="true">↗</b></a></div>`
}
function destinationDetail(id){
 const d=destinations.find(x=>x.id===id);
 if(!d)return `${pageHero('स्थल उपलब्ध नहीं')}<section class="content-section">${pill('#/destinations','तीर्थ स्थल पर लौटें','❮')}</section>`;
 let q=encodeURIComponent(d.title+' '+d.location);
 return `${pageHero(d.title,d.location,'invitation-bg-3.webp')}<section class="content-section detail-section"><img class="detail-image" src="${d.image||'jagannath-puri.jpg.asset.jpeg'}" alt="${d.title}" loading="lazy">${mapCapsule(`https://www.google.com/maps/search/?api=1&query=${q}`)}<div class="detail-paper"><span class="tag">${d.location}</span><h2>${d.title}</h2>${d.note?`<p class="lead-note">${d.note}</p>`:''}${(d.details||[]).map(p=>`<p>${p}</p>`).join('')}</div>${pill(`#/places/${encodeURIComponent(d.region)}`,'इस क्षेत्र के अन्य स्थल','❮','back-pill')}</section>`
}
function yatra(){return `${pageHero('यात्रा परिचय','जगन्नाथपुरी एवं गंगासागर तीर्थ क्षेत्र की पावन यात्रा','invitation-bg-2.webp')}<section class="content-section"><div class="info-paper"><h2>यात्रा का विवरण</h2><div class="info-row"><span>यात्रा अवधि</span><b>१४–२३ दिसंबर २०२६</b></div><div class="info-row"><span>कथा प्रारंभ</span><b>१५ दिसंबर २०२६</b></div><div class="info-row"><span>आयोजक</span><b>श्री स्वामिनारायण सत्संग मंडल</b></div><div class="info-row"><span>क्षेत्र</span><b>दौसा, जयपुर एवं जोधपुर</b></div><div class="info-row"><span>कथा वक्ता</span><b>पू. योगीप्रेम स्वामी</b></div><div class="info-row"><span>संबद्ध स्थान</span><b>अक्षरधाम मंदिर – जोधपुर</b></div></div><div class="supporting-paper"><p>यह यात्रा तीर्थदर्शन, सत्संग, कथा श्रवण एवं सेवा के अवसरों को एक साथ जोड़ती है। पुरी, कोणार्क, भुवनेश्वर, कोलकाता और गंगासागर क्षेत्र के पावन स्थलों की जानकारी क्षेत्र के अनुसार उपलब्ध है।</p>${pill('#/destinations','तीर्थ स्थलों की जानकारी देखें','❯')}</div></section>`}
function katha(){return `${pageHero('संगीतमय श्रीमद् भागवत कथा','कथा वक्ता: पू. योगीप्रेम स्वामी • अक्षरधाम मंदिर – जोधपुर','invitation-bg-4.webp')}<section class="content-section"><div class="info-paper"><h2>कथा का पावन सान्निध्य</h2><p>आयोजक: श्री स्वामिनारायण सत्संग मंडल, दौसा, जयपुर एवं जोधपुर</p><p><b>स्थान:</b> होटल सेवन हिल्स, पुरी</p></div><div class="schedule">${kathaDays.map((d,i)=>`<details class="day-card" ${i===0?'open':''}><summary><span class="day-badge">${['१','२','३','४','५','६','७'][i]}</span><span><b>${d[0]}</b><small>${d[1]}</small></span><span class="expand-mark">＋</span></summary><div class="day-content"><h3>${d[2]}</h3><p><b>समय:</b> ${d[4]}</p><p><b>स्थान:</b> ${d[5]}</p><ul>${d[3].map(x=>`<li>${x}</li>`).join('')}</ul></div></details>`).join('')}</div><p class="notice">दैनिक कथा अवधि लगभग ३ घंटे है। दिन के अनुसार समय एवं स्थान पृथक हो सकते हैं। उपलब्ध कार्यक्रम में प्रथम से सप्तम दिवस का विवरण दिया गया है।</p></section>`}
function sevaPage(){return `${pageHero('सेवा एवं सहयोग','सेवा, समर्पण और सत्संग के पावन अवसर','invitation-bg-4.webp')}<section class="content-section"><div class="section-heading"><h2>सेवा के विविध अवसर</h2><p>आप अपनी श्रद्धा एवं सामर्थ्य के अनुसार निम्न सेवाओं में सहयोग कर सकते हैं।</p></div><div class="seva-list">${seva.map(s=>`<details class="seva-card"><summary><b>${s[0]}</b><span class="expand-mark">＋</span></summary><div class="seva-content">${Array.isArray(s[1])?s[1].map(x=>`<div class="info-row"><span>${x[0]}</span><b class="amount">${money(x[1])}</b></div>`).join(''):`<div class="info-row"><span>सेवा राशि</span><b class="amount">${money(s[1])}</b></div>`}</div></details>`).join('')}</div><p class="notice">सेवा संबंधी जानकारी एवं सहयोग के लिए कृपया आयोजक अथवा अपने क्षेत्र के संपर्क प्रतिनिधि से संपर्क करें।</p></section>`}
function instructionsPage(){return `${pageHero('यात्रा संबंधी निर्देश','कृपया यात्रा से पूर्व इन आवश्यक बातों को पढ़ लें।','invitation-bg-2.webp')}<section class="content-section"><div class="instruction-list">${instructions.map((x,i)=>`<div class="instruction-row"><span>${['१','२','३','४','५','६'][i]}</span><p>${x}</p></div>`).join('')}</div><div class="info-paper"><h2>बुकिंग जानकारी</h2><div class="info-row"><span>बुकिंग अग्रिम</span><b>₹११,००० प्रति यात्री</b></div><div class="info-row"><span>बुकिंग की अंतिम तिथि</span><b>१० सितंबर २०२६ से पूर्व</b></div><div class="info-row"><span>निरस्तीकरण पर कटौती</span><b>₹३,००० प्रति यात्री</b></div></div></section>`}
function contact(){return `${pageHero('संपर्क करें','यात्रा एवं सेवा संबंधी जानकारी के लिए संपर्क करें।','invitation-bg-4.webp')}<section class="content-section"><div class="contact-card main-contact"><h2>मुख्य संपर्क / यजमान</h2><div class="contact-line"><b>अनुज खंडेलवाल</b><a href="tel:7232080000">७२३२०८००००</a></div></div><div class="contact-list">${contacts.map(c=>`<article class="contact-card"><h3>${c[0]}</h3>${c[1].map(p=>`<div class="contact-line"><span>${p[0]}</span><a href="tel:${p[1]}">${p[1]}</a></div>`).join('')}</article>`).join('')}</div><p class="notice">संपर्क नंबर यात्रा निर्देश एवं संपर्क विवरण फाइल में उपलब्ध जानकारी के अनुसार दिए गए हैं।</p></section>`}
function render(){
 let path=decodeURI(location.hash.replace(/^#\/?/,''));let [route,arg]=path.split('/');let app=$('#app');
 if(!path||route==='')app.innerHTML=home();
 else if(route==='destinations')app.innerHTML=destinationsPage();
 else if(route==='places')app.innerHTML=regionPage(arg);
 else if(route==='destination')app.innerHTML=destinationDetail(arg);
 else if(route==='yatra')app.innerHTML=yatra();
 else if(route==='katha')app.innerHTML=katha();
 else if(route==='seva')app.innerHTML=sevaPage();
 else if(route==='instructions')app.innerHTML=instructionsPage();
 else if(route==='contact')app.innerHTML=contact();
 else app.innerHTML=home();
 window.scrollTo(0,0);$('#nav').classList.remove('open');
}
$('#menuBtn').addEventListener('click',()=>$('#nav').classList.toggle('open'));
$('#fontPlus').addEventListener('click',()=>document.documentElement.classList.add('large-text'));
$('#fontMinus').addEventListener('click',()=>document.documentElement.classList.remove('large-text'));
window.addEventListener('hashchange',render);
fetch('destinations.json').then(r=>r.json()).then(data=>{window.DESTINATIONS=data;destinations=data;render()}).catch(()=>{window.DESTINATIONS=[];render()});
