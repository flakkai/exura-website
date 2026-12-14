/* =====================================================================
   EDIT HERE — release settings and products
   Placeholder values (dates, stock, edition sizes, fabric details)
   should be replaced with real information before launch.
   ===================================================================== */
// PRODUCTS & STOCK: paste the "Publish to web" CSV link of the EXURA products sheet here.
// When it is set, the site loads products, prices and stock from the sheet on every visit.
// If it is empty or the sheet can't be reached, the built-in list below is used instead.
const SHEET_CSV_URL = 'https://docs.google.com/spreadsheets/d/e/2PACX-1vRrbAyBESdSnCnd94X_dVRPErHDDmIgsc_XLC4Z42JsngsL1NLZwlE9upGli6TFDk3My41xIj_Sz-5L/pub?output=csv';
// INSTAGRAM: the account handle without @, for example 'exura.lk'. Used by every Instagram and "Text us" link.
const INSTAGRAM_HANDLE = 'exura.lk';
// ORDERS are sent to this email address.
const ORDER_EMAIL = 'exuralk@gmail.com';
// ORDERS AND SIGN-UPS are delivered to ORDER_EMAIL automatically through FormSubmit (formsubmit.co, free, no account).
// The very first submission sends an "Activate" email to ORDER_EMAIL: click it once, and every order after that arrives.
// Set to false to turn automatic delivery off (customers then send orders from their own email app).
const AUTO_SEND = true;
// COUPON CODES (upper case). type 'percent' takes value % off, type 'fixed' takes value LKR off. min = minimum subtotal in LKR.
// Note: codes in this file can be read by anyone who views the page source.
const COUPONS = {
 'EXURA10': {type:'percent', value:10, min:0, label:'10% off'},
 'WELCOME500': {type:'fixed', value:500, min:5000, label:'LKR 500 off orders over LKR 5,000'}
};
const NEXT_RELEASE = {number:'002', name:'The Next Chapter', date:'2027-03-01T19:00:00+05:30'}; // Colombo time
const RELEASES = [
 {no:'001', name:'The First Chapter', meta:'6 pieces · Numbered editions', date:'Now available', status:'live'},
 {no:'002', name:'The Next Chapter', meta:'Pieces and quantities to be announced', date:'', status:'next'},
 {no:'003', name:'To be revealed', meta:'—', date:'—', status:'soon'}
];
const ANNOUNCEMENTS = [
 {when:'Release 002', title:'The next chapter is coming.', text:'Release 002 has been announced. Pieces, quantities and the exact release time will be shared here and with the EXURA list first.'},
 {when:'Release 001', title:'The first chapter is live.', text:'Our first release is now available in limited, numbered quantities. When a size is gone, it is gone.'},
 {when:'The archive', title:'Sold out, not forgotten.', text:'Sold-out pieces now stay visible in the archive, as part of the label’s history.'}
];
const U = id => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=1100&q=85`;
const IMG = {a:U('1521572163474-6864f9cf17ab'), b:U('1576566588028-4147f3842f27'), c:U('1503342217505-b0a15ec3261c'), d:U('1551488831-00ddcb6c6bd3'), e:U('1529139574466-a303027c1d8b'), f:U('1523398002811-999ca8dec234')};
let products=[
 {id:1,name:'The Essential Tee',type:'Oversized / Black',cat:'Oversized',price:6500,image:IMG.a,alt:IMG.f,tag:'CORE ESSENTIAL',edition:150,sizes:{XS:3,S:8,M:11,L:6,XL:2},
  desc:'The foundation of the EXURA wardrobe. A heavyweight oversized tee with a dropped shoulder and a clean, unbranded front. Made to be worn every day and kept for years.',
  fabric:['Heavyweight cotton jersey','Dropped shoulder, boxy body','Ribbed crew neck with double-needle stitching','Numbered EXURA neck label'],fit:'Oversized fit. Take your usual size for a relaxed drop, or size down for a closer fit.'},
 {id:2,name:'The Essential Tee',type:'Oversized / White',cat:'Oversized',price:6500,image:IMG.b,alt:IMG.e,tag:'CORE ESSENTIAL',edition:150,sizes:{XS:0,S:4,M:7,L:5,XL:1},
  desc:'The same considered silhouette in white. Nothing added, nothing missing. A blank canvas for the person wearing it.',
  fabric:['Heavyweight cotton jersey','Dropped shoulder, boxy body','Ribbed crew neck with double-needle stitching','Numbered EXURA neck label'],fit:'Oversized fit. Take your usual size for a relaxed drop, or size down for a closer fit.'},
 {id:3,name:'Everyday Form',type:'Relaxed / Monochrome',cat:'Relaxed',price:7200,image:IMG.c,alt:IMG.a,tag:'LIMITED',edition:80,sizes:{XS:0,S:2,M:3,L:1,XL:0},
  desc:'A relaxed monochrome piece with a softer drape and a longer line. Designed to sit between dressed up and dressed down.',
  fabric:['Mid-weight cotton','Relaxed body with extended length','Clean side seams','Numbered EXURA neck label'],fit:'Relaxed fit. True to size.'},
 {id:4,name:'The EXURA Layer',type:'Essential / Black',cat:'Layers',price:8900,image:IMG.d,alt:IMG.c,tag:'RELEASE 001',edition:100,sizes:{XS:2,S:5,M:6,L:4,XL:3},
  desc:'A black outer layer made to go over everything in the collection. Sharp lines, no unnecessary hardware.',
  fabric:['Structured cotton blend','Minimal hardware','Tonal stitching throughout','Numbered EXURA neck label'],fit:'Regular fit with room to layer. True to size.'},
 {id:5,name:'Form Study',type:'Oversized / White',cat:'Oversized',price:6900,image:IMG.e,alt:IMG.b,tag:'LIMITED',edition:60,sizes:{XS:0,S:0,M:0,L:0,XL:0},
  desc:'A study in proportion. An oversized white piece exploring volume and shape. Sold out, and kept in the archive as part of the first chapter.',
  fabric:['Heavyweight cotton jersey','Exaggerated oversized body','Numbered EXURA neck label'],fit:'Oversized fit.'},
 {id:6,name:'The Daily Uniform',type:'Relaxed / Black',cat:'Relaxed',price:7500,image:IMG.f,alt:IMG.d,tag:'RELEASE 001',edition:120,sizes:{XS:1,S:6,M:9,L:7,XL:4},
  desc:'The piece you reach for without thinking. Relaxed, black and quietly confident.',
  fabric:['Mid-weight cotton jersey','Relaxed fit','Double-needle hems','Numbered EXURA neck label'],fit:'Relaxed fit. True to size.'}
];

/* ===================== products from Google Sheet ===================== */
function parseCSV(t){const rows=[];let row=[],f='',q=false;for(let i=0;i<t.length;i++){const c=t[i];if(q){if(c=='"'){if(t[i+1]=='"'){f+='"';i++}else q=false}else f+=c}else if(c=='"')q=true;else if(c==','){row.push(f);f=''}else if(c=='\n'||c=='\r'){if(c=='\r'&&t[i+1]=='\n')i++;row.push(f);rows.push(row);row=[];f=''}else f+=c}if(f!==''||row.length){row.push(f);rows.push(row)}return rows}
const esc=v=>String(v==null?'':v).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function productsFromCSV(text){
 const rows=parseCSV(text).filter(r=>r.some(c=>c.trim()));const head=rows.shift().map(h=>h.trim().toLowerCase());
 const SIZES=['xs','s','m','l','xl'];const num=v=>Math.max(0,parseInt(String(v).replace(/[^0-9-]/g,''))||0);
 return rows.map(r=>{const o={};head.forEach((h,i)=>o[h]=(r[i]||'').trim());return o})
  .filter(o=>o.name&&!/^(no|n|false|hide|hidden)$/i.test(o.show||'yes'))
  .map((o,i)=>{const sizes={};SIZES.forEach(k=>{if(k in o&&o[k]!=='')sizes[k.toUpperCase()]=num(o[k])});
   const safeUrl=u=>/^https:\/\/[^\s"'<>]+$/i.test(u||'')?u:'';const image=esc(safeUrl(o.image)),alt=esc(safeUrl(o.alt_image)||safeUrl(o.image));
   return {id:num(o.id)||i+1,name:esc(o.name),type:esc(o.type),cat:esc(o.category),price:num(o.price_lkr||o.price),image,alt,tag:esc((o.tag||'').toUpperCase()),
    edition:num(o.edition)||Math.max(1,Object.values(sizes).reduce((a,b)=>a+b,0)),sizes,desc:esc(o.description),
    fabric:(o.fabric||'').split('|').map(x=>esc(x.trim())).filter(Boolean),fit:esc(o.fit)}});
}
async function loadSheet(){
 if(!SHEET_CSV_URL)return;
 try{const res=await fetch(SHEET_CSV_URL+(SHEET_CSV_URL.includes('?')?'&':'?')+'t='+Date.now(),{cache:'no-store'});if(!res.ok)throw new Error(res.status);
  const list=productsFromCSV(await res.text());if(!list.length)return;products=list;renderGrids();renderCart();if($('#search').classList.contains('show'))runSearch()}
 catch(e){console.warn('EXURA: could not load products sheet, using built-in list.',e)}
}

/* ===================== helpers ===================== */
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const money=n=>'LKR '+n.toLocaleString('en-US');
const stockOf=p=>Object.values(p.sizes).reduce((a,b)=>a+b,0);
const prefersReduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
let motionPref='';try{motionPref=localStorage.getItem('exura-motion')||''}catch(e){}
let reduced=motionPref?motionPref==='off':prefersReduced;
document.documentElement.classList.toggle('calm',reduced);
const clamp=(v,a=0,b=1)=>Math.min(b,Math.max(a,v));
const ease=t=>1-Math.pow(1-t,3);
const pad=n=>String(n).padStart(2,'0');

function srcset(u){if(!/images\.unsplash\.com/.test(u))return '';const w=n=>u.replace(/([?&])w=\d+/,'$1w='+n).replace(/([?&])q=\d+/,'$1q=78');return `srcset="${w(480)} 480w, ${w(800)} 800w, ${w(1100)} 1100w"`}
// broken images fade instead of showing an icon (no inline handlers, so the security policy can block injected scripts)
document.addEventListener('error',e=>{const t=e.target;if(t.tagName==='IMG'){if(t.classList.contains('alt'))t.remove();else t.style.opacity='.12'}},true);
function stockHtml(p){const s=stockOf(p);if(!s)return `<div class="stock">Sold out</div>`;const pct=Math.max(4,Math.round(s/p.edition*100));const low=s<=10;return `<div class="stock ${low?'low':''}"><span>${low?'Only '+s+' left':s+' of '+p.edition+' left'}</span><span class="stock-bar"><i style="width:${pct}%"></i></span></div>`}
function productCard(p){const sold=!stockOf(p);return `<article class="product-card ${sold?'sold':''}" data-id="${p.id}" data-cursor="View">
 <div class="product-visual distort"><img class="main" src="${p.image}" ${srcset(p.image)} sizes="(max-width:800px) 50vw, 33vw" alt="${p.name}, ${p.type}" loading="lazy" decoding="async"><img class="alt" src="${p.alt}" ${srcset(p.alt)} sizes="(max-width:800px) 50vw, 33vw" alt="" loading="lazy" decoding="async">
 <span class="tag ${p.tag==='LIMITED'?'inv':''}">${sold?'ARCHIVE':p.tag}</span>
 <div class="card-actions"><button class="view" data-quick="${p.id}">Quick view</button>${sold?'':`<button class="solid add" data-add="${p.id}">Add to bag +</button>`}</div></div>
 <div class="product-meta"><span>${p.name}</span><span>${money(p.price)}</span></div>
 <div class="product-sub"><span>${p.type}</span><span class="sizes-mini">${Object.entries(p.sizes).map(([k,v])=>v?k:`<s>${k}</s>`).join(' ')}</span></div>${stockHtml(p)}</article>`}

/* ===================== render grids ===================== */
function renderGrids(){
 $('#featuredGrid').innerHTML=(products.filter(p=>stockOf(p)).length>=3?products.filter(p=>stockOf(p)):products).slice(0,3).map(productCard).join('')+`<p class="asym-note rv-fade">Every piece in Release 001 is produced in a numbered edition. Stock shown is what remains. Nothing is restocked.</p>`;
 $('#limitedGrid').innerHTML=products.filter(p=>stockOf(p)).map(productCard).join('');
 $('#archiveGrid').innerHTML=products.filter(p=>!stockOf(p)).map(productCard).join('')||'<p class="eyebrow">Nothing in the archive yet.</p>';
 renderShop();
 const left=products.reduce((a,p)=>a+stockOf(p),0), total=products.reduce((a,p)=>a+p.edition,0);
 $('#teaserLeft').textContent=left;$('#stockTotalTxt').textContent=left+' / '+total+' pieces';
 $('#stockTotalBar').style.width=Math.round(left/total*100)+'%';
 observeReveals();
}
let filter='all';
function renderShop(){
 let list=products.filter(p=>filter==='all'||p.cat===filter||(filter==='limited'&&p.tag==='LIMITED')||(filter==='instock'&&stockOf(p)>0));
 const s=$('#sortSel').value;
 if(s==='low')list=[...list].sort((a,b)=>a.price-b.price);if(s==='high')list=[...list].sort((a,b)=>b.price-a.price);if(s==='stock')list=[...list].sort((a,b)=>(stockOf(a)||999)-(stockOf(b)||999));
 $('#shopGrid').innerHTML=list.length?list.map(productCard).join(''):'<div class="shop-empty">No pieces match this filter.</div>';
 $('#shopCount').textContent=list.length+(list.length===1?' piece':' pieces');
 $$('#shopGrid .product-card').forEach((c,i)=>{c.style.opacity=0;c.style.transform='translateY(30px)';setTimeout(()=>{c.style.opacity=1;c.style.transform='none'},60*i+20)});
}
$('#filterList').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;filter=b.dataset.filter;$$('#filterList button').forEach(x=>x.classList.toggle('on',x===b));renderShop()});
$('#sortSel').addEventListener('change',renderShop);

/* releases + announcements */
const relDate=new Date(NEXT_RELEASE.date);
const fmtDate=d=>d.toLocaleDateString('en-GB',{day:'2-digit',month:'short',year:'numeric',timeZone:'Asia/Colombo'}).toUpperCase();
$('#releases').innerHTML=RELEASES.map(r=>`<div class="release-row"><div class="no">${r.no}</div><div><h3>${r.name}</h3></div><div class="m">${r.meta}</div><div class="m">${r.status==='next'?fmtDate(relDate):r.date}</div><div class="status ${r.status==='live'?'live':''}">${r.status==='live'?'Available now':r.status==='next'?'Announced':'Coming'}</div></div>`).join('');
$('#announcements').innerHTML=ANNOUNCEMENTS.map(a=>`<div class="ann rv-fade"><time>${a.when}</time><div><h4>${a.title}</h4><p>${a.text}</p></div></div>`).join('');
$('#cdDate').textContent='Release '+NEXT_RELEASE.number+' · '+fmtDate(relDate)+' · '+relDate.toLocaleTimeString('en-GB',{hour:'2-digit',minute:'2-digit',timeZone:'Asia/Colombo'})+' Colombo';
function tick(){let ms=relDate-Date.now();if(ms<=0){$('#cdTitle').innerHTML='RELEASE '+NEXT_RELEASE.number+'<br>IS LIVE.';ms=0}
 const d=Math.floor(ms/864e5),h=Math.floor(ms/36e5)%24,m=Math.floor(ms/6e4)%60,s=Math.floor(ms/1e3)%60;
 $('#cdD').textContent=pad(d);$('#cdH').textContent=pad(h);$('#cdM').textContent=pad(m);$('#cdS').textContent=pad(s);$('#teaserNext').textContent=ms?pad(d)+'D':'LIVE'}
tick();setInterval(tick,1000);

/* ===================== bag ===================== */
let cart=[];
try{cart=JSON.parse(localStorage.getItem('exura-bag')||'[]')}catch(e){cart=[]}
function saveCart(){try{localStorage.setItem('exura-bag',JSON.stringify(cart))}catch(e){}}
function addToBag(id,size,fromEl){
 const p=products.find(x=>x.id===id);if(!p||!stockOf(p))return;
 if(!size){size=Object.keys(p.sizes).find(k=>p.sizes[k]>0&&k==='M')||Object.keys(p.sizes).find(k=>p.sizes[k]>0)}
 const key=id+'-'+size;const ex=cart.find(x=>x.key===key);
 const inBag=ex?ex.qty:0;if(inBag>=p.sizes[size]){toast('No more '+size+' available in this release.');return}
 if(ex)ex.qty++;else cart.push({key,id,size,qty:1});
 saveCart();flyToBag(fromEl||p.image,p.image);renderCart();toast('Added to your bag — '+p.name+' / '+size);chime(660);
}
function flyToBag(el,src){
 const bag=$('#bagBtn').getBoundingClientRect();let r;
 if(el instanceof Element){r=el.getBoundingClientRect()}else{r={left:innerWidth/2-60,top:innerHeight/2-75,width:120,height:150}}
 if(reduced||!r.width){bump();return}
 const img=document.createElement('img');img.src=src;img.className='fly';
 Object.assign(img.style,{left:r.left+'px',top:r.top+'px',width:r.width+'px',height:r.height+'px'});document.body.appendChild(img);
 const dx=bag.left+bag.width/2-(r.left+r.width/2),dy=bag.top+bag.height/2-(r.top+r.height/2);
 img.animate([{transform:'none',opacity:1,clipPath:'inset(0)'},{transform:`translate(${dx*.6}px,${dy*.6-60}px) scale(.35)`,opacity:1,offset:.6},{transform:`translate(${dx}px,${dy}px) scale(.04)`,opacity:.2}],{duration:900,easing:'cubic-bezier(.76,0,.24,1)'}).onfinish=()=>{img.remove();bump()};
}
function bump(){const b=$('#bagBtn');b.classList.remove('bump');void b.offsetWidth;b.classList.add('bump')}
function renderCart(){
 cart=cart.filter(c=>products.find(p=>p.id===c.id));
 const count=cart.reduce((a,b)=>a+b.qty,0);$('#bagCount').textContent=count;$('#bagHeadingCount').textContent='('+count+')';
 const items=$('#cartItems');
 if(!count){items.innerHTML='<div class="empty">Your bag is currently empty.<br><br>Good things take intention.</div><button class="btn dark-outline" data-page="shop" style="width:100%">Explore the collection ↗</button>';$('#cartFooter').hidden=true;return}
 items.innerHTML=cart.map(c=>{const p=products.find(x=>x.id===c.id);return `<div class="cart-item"><img src="${p.image}" alt=""><div style="flex:1"><strong style="font-size:14px;letter-spacing:-.02em">${p.name}</strong><p>${p.type} · Size ${c.size}<br>${money(p.price*c.qty)}</p><span class="qty"><button data-dec="${c.key}" aria-label="Decrease">−</button><span>${c.qty}</span><button data-inc="${c.key}" aria-label="Increase">+</button></span><button class="link-btn" data-rm="${c.key}">REMOVE</button></div></div>`}).join('');
 $('#cartFooter').hidden=false;const t=totals();$('#cartSub').textContent=money(t.sub);$('#discRow').hidden=!t.disc;$('#discLabel').textContent='Discount ('+t.code+')';$('#cartDisc').textContent='− '+money(t.disc);$('#cartTotal').textContent=money(t.total);
 if(current==='checkout')renderCheckout();
}
/* coupons */
let coupon='';try{coupon=localStorage.getItem('exura-coupon')||''}catch(e){}
function subtotal(){return cart.reduce((a,c)=>{const p=products.find(x=>x.id===c.id);return a+(p?p.price*c.qty:0)},0)}
function totals(){const sub=subtotal();const c=COUPONS[coupon];let disc=0;if(c&&sub>=(c.min||0))disc=Math.min(sub,Math.round(c.type==='percent'?sub*c.value/100:c.value));return {sub,disc,total:sub-disc,code:disc?coupon:''}}
$('#couponForm').addEventListener('submit',e=>{e.preventDefault();const code=$('#couponInput').value.trim().toUpperCase().replace(/[^A-Z0-9]/g,'');const c=COUPONS[code];const msg=$('#couponMsg');
 if(!code){coupon='';msg.textContent='Coupon removed.'}
 else if(!c){msg.textContent='That code isn’t valid.';return}
 else if(subtotal()<(c.min||0)){msg.textContent='This code needs a subtotal of '+money(c.min)+' or more.';return}
 else{coupon=code;msg.textContent='Applied: '+c.label}
 try{localStorage.setItem('exura-coupon',coupon)}catch(e){};$('#couponInput').value=coupon;renderCart()});

$('#cartItems').addEventListener('click',e=>{const t=e.target;let c;
 if(t.dataset.rm){cart=cart.filter(x=>x.key!==t.dataset.rm)}
 else if(t.dataset.inc){c=cart.find(x=>x.key===t.dataset.inc);const p=products.find(x=>x.id===c.id);if(c.qty<p.sizes[c.size])c.qty++;else toast('That is all the stock left in '+c.size+'.')}
 else if(t.dataset.dec){c=cart.find(x=>x.key===t.dataset.dec);c.qty--;if(c.qty<1)cart=cart.filter(x=>x!==c)}else return;
 saveCart();renderCart()});
function openBag(){closeMenu();overlayOpen('bag');$('#drawer').classList.add('show');$('#overlay').classList.add('show')}
function closeBag(){$('#drawer').classList.remove('show');$('#overlay').classList.remove('show')}
$('#bagBtn').onclick=openBag;$('#closeDrawer').onclick=dismiss;$('#overlay').onclick=dismiss;
$('#checkoutBtn').onclick=()=>navigate('checkout');

/* ===================== product view ===================== */
let qvP=null,qvView=0,qvSize=null;
function views(p){return [{src:p.image,label:'Front',style:''},{src:p.alt,label:'Alternate angle',style:''},{src:p.image,label:'Fabric close-up',style:'transform:scale(2.4);transform-origin:50% 42%'},{src:p.alt,label:'Stitching detail',style:'transform:scale(3);transform-origin:30% 70%'}]}
function openQV(id){
 const p=products.find(x=>x.id===id);if(!p)return;qvP=p;qvView=0;qvSize=null;const v=views(p);const s=stockOf(p);
 $('#qvViews').innerHTML=v.map((x,i)=>`<div class="qv-view ${i?'':'on'}" role="tabpanel" aria-label="${x.label}"><img src="${x.src}" alt="${p.name} — ${x.label}" style="${x.style}" ${i?'loading="lazy"':''}></div>`).join('');
 $('#qvThumbs').innerHTML=v.map((x,i)=>`<button role="tab" aria-selected="${!i}" data-v="${i}" aria-label="${x.label}"><img src="${x.src}" alt="" style="${x.style}"></button>`).join('')+`<button class="t3d" role="tab" aria-selected="false" data-three="1" aria-label="3D view">3D</button>`;
 $('#qvDots').innerHTML=v.map((x,i)=>`<i class="${i?'':'on'}"></i>`).join('');
 $('#qvCrumb').innerHTML=p.cat||p.type;
 $('#qvEyebrow').innerHTML=p.tag||'';$('#qvName').innerHTML=p.name;$('#qvPrice').textContent=money(p.price);
 $('#qvStock').innerHTML=stockHtml(p);$('#qvDesc').innerHTML=p.desc;$('#qvFabric').innerHTML=p.fabric.map(f=>`<li>${f}</li>`).join('');$('#qvFitTxt').innerHTML=p.fit;$('#qvFit').innerHTML=p.type;
 $('#qvSizes').innerHTML=Object.entries(p.sizes).map(([k,n])=>`<button role="radio" aria-checked="false" data-size="${k}" ${n?'':'disabled'} aria-label="Size ${k}${n?'':', sold out'}">${k}</button>`).join('');
 $('#qvSizeSel').textContent='';$('#qvSizeMsg').textContent=s?'':'This piece is sold out and kept in the archive.';
 const add=$('#qvAdd');add.disabled=!s;add.textContent=s?'Select a size':'Sold out';
 mainEl().classList.toggle('zoom',false);set3D(false);$('#qvBody').scrollTop=0;$('.qv-info').scrollTop=0;$('#qvGallery').style.opacity=1;$('#qvGallery').style.visibility='';
 if(!$('#qv').classList.contains('show'))overlayOpen('qv');$('#qv').classList.add('show');document.body.classList.add('locked');
 requestAnimationFrame(()=>{$('#qvViews').scrollLeft=0});
}
function mainEl(){return $('.qv-main')}
function setView(i,smooth=true){const n=views(qvP).length;qvView=(i+n)%n;if(on3d)set3D(false);mainEl().classList.toggle('zoom',false);
 const t=$('#qvViews');t.scrollTo({left:qvView*t.clientWidth,behavior:smooth&&!reduced?'smooth':'auto'});markView()}
function markView(){$$('#qvViews .qv-view').forEach((el,k)=>el.classList.toggle('on',k===qvView));$$('#qvThumbs [data-v]').forEach((el,k)=>el.setAttribute('aria-selected',k===qvView&&!on3d));$$('#qvDots i').forEach((el,k)=>el.classList.toggle('on',k===qvView))}
$('#qvViews').addEventListener('scroll',()=>{const t=$('#qvViews');const i=Math.round(t.scrollLeft/Math.max(1,t.clientWidth));if(i!==qvView){qvView=i;mainEl().classList.toggle('zoom',false);markView()}},{passive:true});
function closeQV(){$('#qv').classList.toggle('show',false);document.body.classList.toggle('locked',false)}
$('#qvThumbs').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;if(b.dataset.three){set3D(true);return}setView(+b.dataset.v)});
$('#qvViews').addEventListener('click',e=>{if(!e.target.closest('.qv-view'))return;const m=mainEl();m.classList.toggle('zoom');if(!m.classList.contains('zoom')){const im=$('#qvViews .qv-view.on img');if(im&&!views(qvP)[qvView].style)im.style.transformOrigin=''}});
$('#qvViews').addEventListener('mousemove',e=>{if(!mainEl().classList.contains('zoom'))return;const r=mainEl().getBoundingClientRect();const im=$('#qvViews .qv-view.on img');if(im)im.style.transformOrigin=((e.clientX-r.left)/r.width*100)+'% '+((e.clientY-r.top)/r.height*100)+'%'});
$('#qvSizes').addEventListener('click',e=>{const b=e.target.closest('button');if(!b||b.disabled)return;qvSize=b.dataset.size;$$('#qvSizes button').forEach(x=>{x.classList.toggle('on',x===b);x.setAttribute('aria-checked',x===b)});$('#qvSizeSel').textContent='— '+qvSize;const n=qvP.sizes[qvSize];$('#qvSizeMsg').textContent=n<=3?'Only '+n+' left in this size':'';$('#qvAdd').textContent='Add to bag — '+money(qvP.price)});
$('#qvAdd').onclick=()=>{if(!qvSize){$('#qvSizeMsg').textContent='Please select a size.';if(!reduced)$('#qvSizes').animate([{transform:'translateX(0)'},{transform:'translateX(-5px)'},{transform:'translateX(5px)'},{transform:'none'}],{duration:280});return}addToBag(qvP.id,qvSize,$('#qvViews .qv-view.on img'))};
$('#qvClose').onclick=dismiss;
$('#qv3dMobile').onclick=()=>set3D(!on3d);

/* ===================== search ===================== */
function openSearch(){closeMenu();overlayOpen('search');$('#search').classList.add('show');document.body.classList.add('locked');setTimeout(()=>$('#searchInput').focus(),300);runSearch()}
function closeSearch(){$('#search').classList.remove('show');if(!$('#qv').classList.contains('show'))document.body.classList.remove('locked')}
function runSearch(){const q=$('#searchInput').value.trim().toLowerCase();const list=q?products.filter(p=>(p.name+' '+p.type+' '+p.cat+' '+p.tag+' '+p.desc).toLowerCase().includes(q)):products;
 $('#searchResults').innerHTML=list.length?list.map(p=>`<div class="search-result" data-quick="${p.id}"><div class="ph"><img src="${p.image}" alt="${p.name}"></div><p><span>${p.name}</span><span>${money(p.price)}</span></p><div class="product-sub"><span>${p.type}</span><span>${stockOf(p)?stockOf(p)+' left':'Sold out'}</span></div></div>`).join(''):`<p class="search-empty">No pieces found for “${q.replace(/[<>&]/g,'')}”. Try “tee” or “black”.</p>`}
$('#searchBtn').onclick=openSearch;$('#searchClose').onclick=dismiss;$('#searchInput').addEventListener('input',runSearch);
$$('.search-hint button').forEach(b=>b.onclick=()=>{$('#searchInput').value=b.dataset.q;runSearch()});

/* ===================== full-screen menu ===================== */
function toggleMenu(force){const open=force!==undefined?force:!document.body.classList.contains('menu-open');document.body.classList.toggle('menu-open',open);$('#menuLabel').textContent=open?'Close':'Menu';$('#menuToggle').setAttribute('aria-expanded',open);$('#fullmenu').setAttribute('aria-hidden',!open)}
function closeMenu(){toggleMenu(false)}
$('#menuToggle').onclick=()=>{if(document.body.classList.contains('menu-open'))dismiss();else{overlayOpen('menu');toggleMenu(true)}};
const fmCaps=['EXURA / Culture reinvented','Shop / Release 001','Our vision / The philosophy of less','Limited edition / When it\'s gone, it\'s gone','Search / Find your piece'];
$$('.fm-links a').forEach(a=>a.addEventListener('mouseenter',()=>{const i=+a.dataset.img;$$('#fmVisual img').forEach((im,k)=>im.classList.toggle('on',k===i));$('#fmCaption').textContent=fmCaps[i]}));

/* ===================== navigation + page transitions ===================== */
let current='home',busy=false;
const PAGES=['home','shop','vision','limited','checkout','terms'];
function showPage(id,mode){ // mode: 'push' | 'replace' | 'none'
 $$('.page').forEach(p=>p.classList.toggle('active',p.id===id));current=id;$$('[data-nav]').forEach(a=>a.classList.toggle('current',a.dataset.nav===id));window.scrollTo(0,0);
 if(mode!=='none'){const st={page:id};if(mode==='push'&&!(history.state&&history.state.overlay))history.pushState(st,'','#'+id);else history.replaceState(st,'','#'+id)}
 if(id==='checkout')renderCheckout();
 document.title=id==='home'?'EXURA | Clothing Label from Colombo, Sri Lanka — Culture Reinvented':'EXURA — '+({shop:'Shop',vision:'Our vision',limited:'Limited edition',checkout:'Checkout',terms:'Terms & privacy'}[id]||'');
 setTimeout(()=>{observeReveals();onScroll()},50)}
function navigate(id,scrollTo,mode='push'){
 closeAll(true);
 if(id===current){if(scrollTo)document.getElementById(scrollTo).scrollIntoView({behavior:reduced?'auto':'smooth'});else window.scrollTo({top:0,behavior:reduced?'auto':'smooth'});return}
 if(reduced||busy){showPage(id,mode);if(scrollTo)document.getElementById(scrollTo).scrollIntoView();return}
 busy=true;const w=$('#wipe');w.className='wipe';void w.offsetWidth;w.classList.add('cover');
 setTimeout(()=>{showPage(id,mode);if(scrollTo)document.getElementById(scrollTo).scrollIntoView();w.classList.remove('cover');w.classList.add('leave');setTimeout(()=>{w.className='wipe';busy=false},650)},560);
}
/* Back button / swipe-back: each open panel is a history step, so going back closes it first, then returns to the previous page. */
function overlayOpen(name){if(!(history.state&&history.state.overlay===name))history.pushState({page:current,overlay:name},'',location.hash||'#'+current)}
function dismiss(){if(history.state&&history.state.overlay)history.back();else closeAll()}
function closeAll(silent){closeQV();closeSearch();closeBag();closeMenu()}
addEventListener('popstate',()=>{closeAll();const id=(location.hash||'#home').slice(1);const pg=PAGES.includes(id)?id:'home';if(pg!==current)navigate(pg,null,'none');});
document.addEventListener('click',e=>{
 const q=e.target.closest('[data-quick]');if(q){e.preventDefault();e.stopPropagation();closeSearch();if(history.state&&history.state.overlay==='search')history.replaceState({page:current},'',location.hash);openQV(+q.dataset.quick);return}
 const ad=e.target.closest('[data-add]');if(ad){e.stopPropagation();const card=ad.closest('.product-card');addToBag(+ad.dataset.add,null,card&&card.querySelector('.main'));return}
 const card=e.target.closest('.product-card');if(card){openQV(+card.dataset.id);return}
 const s=e.target.closest('[data-open-search]');if(s){e.preventDefault();if(history.state&&history.state.overlay==='menu')history.replaceState({page:current},'',location.hash);openSearch();return}
 const pg=e.target.closest('[data-page]');if(pg){e.preventDefault();if(history.state&&history.state.overlay)history.replaceState({page:current},'',location.hash);navigate(pg.dataset.page,pg.dataset.scroll)}
});
document.addEventListener('keydown',e=>{if(e.key==='Escape'){dismiss()}if($('#qv').classList.contains('show')){if(e.key==='ArrowRight')setView(qvView+1);if(e.key==='ArrowLeft')setView(qvView-1)}});

/* ===================== reveals ===================== */
// clip-path masks hide elements from IntersectionObserver, so reveal by position instead
let pending=[];
function observeReveals(){pending=$$('.page.active .rv:not(.in), .page.active .rv-fade:not(.in), .page.active .mask-img:not(.in), .page.active .ml:not(.in)');checkReveals()}
function checkReveals(){if(!pending.length)return;const lim=innerHeight*.92;pending=pending.filter(el=>{const r=el.getBoundingClientRect();if(r.top<lim&&r.bottom>0&&r.height>0){el.classList.add('in');return false}return true})}
// statement: words light up as you scroll
const st=$('#statement');st.innerHTML=st.textContent.split(' ').map(w=>`<span class="w">${w}</span>`).join(' ');

/* ===================== scroll-driven effects ===================== */
let lastY=scrollY,skew=0;
const heroLetters=$$('#heroWord span'),sigLines=$$('.sig-line');
// [inStart,inEnd,outStart,outEnd,direction]
const LINE_T=[[.02,.16,.38,.5,-1],[.08,.22,.4,.52,1],[.5,.64,2,2,-1],[.56,.72,2,2,1],[.78,.9,2,2,0]];
function onScroll(){
 const y=scrollY;checkReveals();
 $('#topbar').classList.toggle('scrolled',y>30||current==='shop');
 if(current!=='home')return;
 // hero: parallax + EXURA lettering stretches and breaks apart
 const hh=innerHeight;if(y<hh*1.2){const t=y/hh;$('#heroImage').style.transform=`translateY(${y*.25}px) scale(1.02)`;heroLetters.forEach((l,i)=>{l.style.transform=`translate(${(i-2)*t*9}vw,${-t*(i%2?18:6)}vw) scaleY(${1+t*.9}) skewX(${(i-2)*t*-6}deg)`})}
 // signature typography
 const sig=$('#sig'),r=sig.getBoundingClientRect(),total=sig.offsetHeight-hh,p=clamp(-r.top/total);
 if(r.top<hh&&r.bottom>0){
  const a=ease(clamp(p/.42)),inset1=(1-a);$('#sigOne').style.clipPath=`inset(${32*inset1}% ${36*inset1}% ${32*inset1}% ${36*inset1}%)`;
  $('#sigOne').style.transform=`scale(${1.15-a*.15})`;
  const b=ease(clamp((p-.46)/.34));$('#sigTwo').style.clipPath=`inset(${100-b*100}% 0 0 0)`;$('#sigTwo').style.transform=`scale(${1.2-b*.2})`;
  sigLines.forEach((el,i)=>{const [s,e,os,oe,d]=LINE_T[i];const tin=ease(clamp((p-s)/(e-s))),tout=ease(clamp((p-os)/(oe-os)));
   const x=d*(1-tin)*70-d*tout*60, sc=.5+.5*tin+tout*.6;el.style.opacity=tin*(1-tout);el.style.transform=`translateX(${x}vw) scale(${sc})`;el.style.letterSpacing=i===4?'':(-.09+ (1-tin)*.12)+'em'});
  $('#sigBar').style.width=(p*100)+'%';$('#sigPct').textContent=pad(Math.round(p*99));
 }
 // statement words
 const sr=st.getBoundingClientRect();if(sr.top<hh&&sr.bottom>0){const words=st.children;const k=clamp((hh*.85-sr.top)/(sr.height+hh*.35));const n=Math.round(k*words.length);for(let i=0;i<words.length;i++)words[i].classList.toggle('on',i<n)}
}
function loop(){
 // scroll velocity -> subtle image distortion
 const y=scrollY,v=y-lastY;lastY=y;const ns=reduced?0:skew+(clamp(v*.06,-4,4)-skew)*.12;
 if(Math.abs(ns-skew)>.005||(ns===0&&skew!==0)){skew=Math.abs(ns)<.01?0:ns;document.documentElement.style.setProperty('--skew',skew.toFixed(2)+'deg')}
 requestAnimationFrame(loop);
}
let ticking=false;addEventListener('scroll',()=>{if(!ticking){ticking=true;requestAnimationFrame(()=>{ticking=false;onScroll()})}},{passive:true});addEventListener('resize',onScroll);requestAnimationFrame(loop);

/* ===================== custom cursor (desktop) ===================== */
const CUSTOM_CURSOR=false; // true brings back the circle cursor on PCs
const fine=CUSTOM_CURSOR&&matchMedia('(pointer:fine)').matches;
if(fine){
 document.body.classList.toggle('has-cursor',!reduced);const c=$('#cursor'),d=$('#cursorDot');let mx=-100,my=-100,cx=-100,cy=-100;
 addEventListener('mousemove',e=>{mx=e.clientX;my=e.clientY;d.style.transform=`translate(${mx}px,${my}px)`});
 (function follow(){cx+=(mx-cx)*.18;cy+=(my-cy)*.18;c.style.transform=`translate(${cx}px,${cy}px)`;requestAnimationFrame(follow)})();
 document.addEventListener('mouseover',e=>{const lab=e.target.closest('[data-cursor="View"]');const btn=e.target.closest('a,button,select,input,[data-cursor]');
  if(lab&&!e.target.closest('button')){c.className='cursor label';c.textContent='View'}else if(btn){c.className='cursor hover';c.textContent=''}else{c.className='cursor';c.textContent=''}});
 document.addEventListener('mouseleave',()=>{mx=my=-100});
}

/* ===================== sound (muted by default) ===================== */
let soundOn=false,actx=null;
function chime(freq=440,dur=.9,vol=.05){if(!soundOn)return;try{actx=actx||new (window.AudioContext||window.webkitAudioContext)();const o=actx.createOscillator(),g=actx.createGain();o.type='sine';o.frequency.value=freq;g.gain.setValueAtTime(0,actx.currentTime);g.gain.linearRampToValueAtTime(vol,actx.currentTime+.04);g.gain.exponentialRampToValueAtTime(.0001,actx.currentTime+dur);o.connect(g).connect(actx.destination);o.start();o.stop(actx.currentTime+dur)}catch(e){}}
function intro(){chime(110,2.6,.07);setTimeout(()=>chime(165,2.2,.04),180);setTimeout(()=>chime(220,2,.03),380)}
$$('[data-sound]').forEach(b=>b.addEventListener('click',e=>{e.stopPropagation();soundOn=!soundOn;$$('[data-sound]').forEach(x=>x.textContent='Sound: '+(soundOn?'on':'off'));if(soundOn)intro()}));

/* ===================== newsletter + toast ===================== */
function toast(msg){const t=$('#toast');t.innerHTML=msg;t.classList.add('show');clearTimeout(window.toastTimer);window.toastTimer=setTimeout(()=>t.classList.remove('show'),2600)}
/* send to the EXURA inbox */
async function sendToInbox(subject,fields){if(!AUTO_SEND)return false;
 try{const r=await fetch('https://formsubmit.co/ajax/'+encodeURIComponent(ORDER_EMAIL),{method:'POST',headers:{'Content-Type':'application/json','Accept':'application/json'},
  body:JSON.stringify(Object.assign({_subject:subject,_template:'box',_captcha:'false'},fields))});
  if(!r.ok)return false;const j=await r.json().catch(()=>({}));return String(j.success)==='true'}catch(e){return false}}
function signup(form,where){const em=form.querySelector('input[type=email]').value.trim();if(!/^[^\s@<>]+@[^\s@<>]+\.[a-z]{2,}$/i.test(em)){toast('Enter a valid email address.');return}
 sendToInbox('EXURA list sign-up',{email:em,source:where,consent:'Agreed to receive EXURA emails',date:new Date().toISOString()});
 toast('You’re on the list. Watch this space.');form.reset()}
$('#newsletter').addEventListener('submit',e=>{e.preventDefault();signup(e.target,'Limited edition page')});
$('#footerNews').addEventListener('submit',e=>{e.preventDefault();signup(e.target,'Footer')});

/* ===================== loading experience ===================== */
let progress=0;const pctEl=$('#loadPercent'),fill=$('#loadFill');
function finishLoad(){const L=$('#loader');L.classList.add('done');if(soundOn)intro();setTimeout(()=>{L.classList.add('out');document.body.classList.add('ready');onScroll()},reduced?0:650);setTimeout(()=>L.remove(),reduced?50:1900)}
const loaderTimer=setInterval(()=>{progress=Math.min(100,progress+6+Math.ceil(Math.random()*10));fill.style.width=progress+'%';pctEl.textContent=String(progress).padStart(3,'0');if(progress>=100){clearInterval(loaderTimer);setTimeout(finishLoad,300)}},reduced?10:90);

/* ===================== product view on phones: image stays fixed, then fades as the details scroll over it ===================== */
function qvFade(){const g=$('#qvGallery');if(innerWidth>800){g.style.opacity=1;g.style.visibility='';return}const st=$('#qvBody').scrollTop;const o=1-clamp(st/(g.offsetHeight*.85));g.style.opacity=o.toFixed(3);g.style.visibility=o<.02?'hidden':''}
$('#qvBody').addEventListener('scroll',qvFade,{passive:true});

/* ===================== 3D product view: drag to rotate, zoom in and out ===================== */
let rotY=-18,rotX=6,zoom=1,on3d=false;
function apply3D(){$('#spin').style.transform=`scale(${zoom}) rotateX(${rotX}deg) rotateY(${rotY}deg)`;$('#zVal').textContent=Math.round(zoom*100)+'%'}
function set3D(v){on3d=v;$('#qv3d').hidden=!v;mainEl().classList.toggle('has3d',v);$('#qv3dMobile').textContent=v?'Photos':'3D view';
 $$('#qvThumbs button').forEach(b=>b.setAttribute('aria-selected',b.dataset.three?v:(!v&&+b.dataset.v===qvView)));
 if(v&&qvP){mainEl().classList.toggle('zoom',false);$('#face1').src=qvP.image;$('#face2').src=qvP.alt;$('#face1').alt=qvP.name+' front';$('#face2').alt=qvP.name+' back';rotY=-18;rotX=6;zoom=1;apply3D();if(!reduced)autoSpin()}}
function setZoom(z){zoom=clamp(z,.6,2.6);apply3D()}
let spinRaf=null;function autoSpin(){let t0=null;const from=rotY;cancelAnimationFrame(spinRaf);const step=t=>{if(!on3d||dragging)return;t0=t0||t;const k=Math.min(1,(t-t0)/1400);rotY=from+ease(k)*360;apply3D();if(k<1)spinRaf=requestAnimationFrame(step)};spinRaf=requestAnimationFrame(step)}
$('#qv3d').addEventListener('click',e=>e.stopPropagation());
$('#zIn').onclick=()=>setZoom(zoom+.2);$('#zOut').onclick=()=>setZoom(zoom-.2);$('#zReset').onclick=()=>{rotY=-18;rotX=6;setZoom(1)};
let dragging=false,px=0,py=0;const pts=new Map();let pinch0=0,zoom0=1;
$('#qv3d').addEventListener('pointerdown',e=>{if(e.target.closest('.z-ctrl'))return;pts.set(e.pointerId,{x:e.clientX,y:e.clientY});$('#qv3d').setPointerCapture(e.pointerId);dragging=true;px=e.clientX;py=e.clientY;cancelAnimationFrame(spinRaf);
 if(pts.size===2){const [a,b]=[...pts.values()];pinch0=Math.hypot(a.x-b.x,a.y-b.y);zoom0=zoom}});
$('#qv3d').addEventListener('pointermove',e=>{if(!pts.has(e.pointerId))return;pts.set(e.pointerId,{x:e.clientX,y:e.clientY});
 if(pts.size===2){const [a,b]=[...pts.values()];const d=Math.hypot(a.x-b.x,a.y-b.y);if(pinch0)setZoom(zoom0*d/pinch0);return}
 rotY+=(e.clientX-px)*.45;rotX=clamp(rotX-(e.clientY-py)*.25,-25,25);px=e.clientX;py=e.clientY;apply3D()});
['pointerup','pointercancel'].forEach(t=>$('#qv3d').addEventListener(t,e=>{pts.delete(e.pointerId);if(pts.size<2)pinch0=0;if(!pts.size)dragging=false}));
$('#qv3d').addEventListener('wheel',e=>{e.preventDefault();setZoom(zoom-e.deltaY*.0015)},{passive:false});

/* ===================== checkout ===================== */
let lastOrder=null;
const KEYS=['exura-me','exura-orders','exura-bag','exura-coupon'];
function store(k,v){try{if(v===null)localStorage.setItem(k,'');else localStorage.setItem(k,JSON.stringify(v))}catch(e){}}
function lineItems(){return cart.map(c=>({c,p:products.find(x=>x.id===c.id)})).filter(x=>x.p)}
function getMe(){try{const v=localStorage.getItem('exura-me');return v?JSON.parse(v):null}catch(e){return null}}
function getOrders(){try{const v=localStorage.getItem('exura-orders');return v?JSON.parse(v):[]}catch(e){return []}}
function renderCheckout(){
 $('#coDone').hidden=true;const items=lineItems();$('#coWrap').hidden=false;
 if(!items.length){$('#coItems').innerHTML='<p class="fine" style="color:#555">Your bag is empty. <a href="#shop" data-page="shop">Explore the collection</a>.</p>';$('#coPlace').disabled=true}
 else{$('#coItems').innerHTML=items.map(({c,p})=>`<div class="co-line"><img src="${p.image}" alt=""><div>${p.name}<small>${p.type} · Size ${c.size} · Qty ${c.qty}</small></div><span>${money(p.price*c.qty)}</span></div>`).join('');$('#coPlace').disabled=false}
 const t=totals();$('#coSub').textContent=money(t.sub);$('#coDiscRow').hidden=!t.disc;$('#coDiscLabel').textContent='Discount ('+t.code+')';$('#coDisc').textContent='− '+money(t.disc);$('#coTotal').textContent=money(t.total);
 const me=getMe();const f=$('#coForm');if(me&&!f.dataset.filled){['name','phone','email','address','city','postal'].forEach(k=>{if(me[k]&&!f[k].value)f[k].value=me[k]});f.remember.checked=true;f.marketing.checked=!!me.marketing;f.dataset.filled=1}
 const past=getOrders();$('#pastOrders').innerHTML=past.length?`<div class="past"><h3>Your past orders on this device</h3><ul>${past.slice(0,5).map(o=>`<li>${esc(o.no)} · ${esc(o.date)} · ${esc(o.items)} · ${money(+o.total||0)}</li>`).join('')}</ul></div>`:'';
}
$('#coForm').addEventListener('submit',e=>{e.preventDefault();const f=e.target;const err=$('#coError');err.textContent='';
 let bad=null;
 ['name','phone','address','city'].forEach(k=>{const v=f[k].value.trim();const ok=v.length>1&&(k!=='phone'||/^[0-9+ ]{9,20}$/.test(v));f[k].setAttribute('aria-invalid',!ok);if(!ok&&!bad)bad=f[k]});
 const em=f.email.value.trim();const emOk=!em||/^[^\s@<>]+@[^\s@<>]+\.[a-z]{2,}$/i.test(em);f.email.setAttribute('aria-invalid',!emOk);if(!emOk&&!bad)bad=f.email;
 if((f.remember.checked||f.marketing.checked)&&!em){f.email.setAttribute('aria-invalid',true);bad=bad||f.email;err.textContent='Add your email address to be remembered or to receive offers.'}
 if(bad){if(!err.textContent)err.textContent='Please check the highlighted fields.';bad.focus();return}
 const items=lineItems();if(!items.length)return;const t=totals();const pay=f.pay.value;
 const no='EX'+Date.now().toString(36).toUpperCase().slice(-6);
 const clean=v=>String(v).replace(/[\r\n]+/g,' ').trim();
 const plain=v=>String(v).replace(/&#39;/g,"'").replace(/&quot;/g,'"').replace(/&lt;/g,'<').replace(/&gt;/g,'>').replace(/&amp;/g,'&');
 const lines=[`EXURA order ${no}`,'',...items.map(({c,p})=>`${plain(p.name)} (${plain(p.type)}) size ${c.size} x${c.qty} = ${money(p.price*c.qty)}`),'',
  `Subtotal: ${money(t.sub)}`,...(t.disc?[`Discount (${t.code}): -${money(t.disc)}`]:[]),`Total: ${money(t.total)} + delivery`,`Payment: ${pay==='cod'?'Cash on delivery':'Card (please send a payment link)'}`,'',
  `Name: ${clean(f.name.value)}`,`Phone: ${clean(f.phone.value)}`,`Email: ${clean(em)||'-'}`,`Address: ${clean(f.address.value)}, ${clean(f.city.value)} ${clean(f.postal.value)}`,`Notes: ${clean(f.notes.value)||'-'}`,`Marketing emails: ${f.marketing.checked?'Yes':'No'}`];
 const txt=lines.join('\n');lastOrder=txt;
 if(f.remember.checked){store('exura-me',{name:clean(f.name.value),phone:clean(f.phone.value),email:em,address:clean(f.address.value),city:clean(f.city.value),postal:clean(f.postal.value),marketing:f.marketing.checked});
   const o=getOrders();o.unshift({no,date:new Date().toLocaleDateString('en-GB'),items:items.map(({c,p})=>plain(p.name)+' '+c.size+' x'+c.qty).join(', '),total:t.total});store('exura-orders',o.slice(0,20))}
 else store('exura-me',null);
 $('#doneNo').textContent=no;$('#doneCard').hidden=pay!=='card';$('#doneTxt').textContent=txt;
 $('#doneMail').href='mailto:'+ORDER_EMAIL+'?subject='+encodeURIComponent('EXURA order '+no)+'&body='+encodeURIComponent(txt);
 cart=[];coupon='';store('exura-coupon',null);saveCart();renderCart();
 $('#coWrap').hidden=true;$('#coDone').hidden=false;window.scrollTo(0,0);chime(520);
 const st=$('#doneStatus');st.textContent='Sending your order to EXURA…';$('#doneManual').hidden=true;
 sendToInbox('EXURA order '+no+(pay==='card'?' (card)':' (cash on delivery)'),{order_number:no,order:txt,name:clean(f.name.value),phone:clean(f.phone.value),email:em||'-',_replyto:em||undefined,total_lkr:t.total,payment:pay==='cod'?'Cash on delivery':'Card',marketing_consent:f.marketing.checked?'Yes':'No'})
  .then(ok=>{if(ok){st.textContent='Your order has been sent to EXURA. We’ll contact you on '+clean(f.phone.value)+' to confirm delivery'+(pay==='card'?' and send your secure card payment link.':'.')}
   else{st.textContent='We couldn’t send your order automatically. Please send it to us with one of the buttons below.';$('#doneManual').hidden=false}});
});
$('#doneCopy').onclick=async()=>{try{await navigator.clipboard.writeText(lastOrder||'');toast('Order details copied.')}catch(e){toast('Copy failed. Select the text below instead.')}};
$('#forgetMe').onclick=()=>{KEYS.forEach(k=>store(k,null));cart=[];coupon='';renderCart();toast('Your details have been cleared from this device.')};

/* ===================== motion control ===================== */
function setMotion(onState){reduced=!onState;document.documentElement.classList.toggle('calm',reduced);try{localStorage.setItem('exura-motion',onState?'on':'off')}catch(e){}
 $$('[data-motion]').forEach(b=>b.textContent='Motion: '+(onState?'on':'off'));if(fine)document.body.classList.toggle('has-cursor',onState);
 if(reduced){$$('.rv,.rv-fade,.mask-img,.ml').forEach(el=>el.classList.add('in'));document.documentElement.style.setProperty('--skew','0deg')}onScroll()}
$$('[data-motion]').forEach(b=>{b.textContent='Motion: '+(reduced?'off':'on');b.addEventListener('click',e=>{e.stopPropagation();setMotion(reduced)})});
if(reduced)setTimeout(()=>$$('.rv,.rv-fade,.mask-img,.ml').forEach(el=>el.classList.add('in')),0);

/* ===================== Instagram links ===================== */
(function(){const h=(INSTAGRAM_HANDLE||'').replace(/^@/,'').replace(/[^A-Za-z0-9._]/g,'');if(!h)return;
 $$('[data-ig]').forEach(a=>a.href='https://www.instagram.com/'+h+'/');$$('[data-ig-dm]').forEach(a=>a.href='https://ig.me/m/'+h)})();

/* ===================== init ===================== */
renderGrids();renderCart();loadSheet();
const start=location.hash.slice(1);history.replaceState({page:PAGES.includes(start)?start:'home'},'',location.hash||'#home');if(PAGES.includes(start)&&start!=='home')showPage(start,'none');else{if(start==='collection')setTimeout(()=>$('#collection').scrollIntoView(),100);$$('[data-nav]').forEach(a=>a.classList.remove('current'))}
onScroll();
