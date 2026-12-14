/* =====================================================================
   EXURA mascot: a tiny girl who walks around the edges of the screen,
   climbs onto buttons, follows visitors between pages and reacts to taps.
   - First tap: she vanishes, then comes back about 2 minutes later saying
     "hi again" with a toy gun and a puff of smoke.
   - Every tap after that: a random playful action.
   - Hidden on checkout, under open panels, and switchable in the footer.
   - With Motion off she stands still in the corner.
   ===================================================================== */
(function(){
const RETURN_AFTER_MS = 2*60*1000;   // how long she stays away after vanishing
const SPEED = 46;                     // walking speed, pixels per second
const SIZE = 34;                      // body height in pixels
const TRICK_EVERY_MS = 15000;         // a random animation every 15 seconds

let enabled=true;try{enabled=localStorage.getItem('exura-mascot')!=='off'}catch(e){}

const el=document.createElement('button');
el.className='mascot';el.type='button';el.setAttribute('aria-label','EXURA mascot, tap her');
el.innerHTML=`<span class="m-body"><svg viewBox="0 0 40 56" width="${SIZE*40/56}" height="${SIZE}" aria-hidden="true">
 <g class="m-fig">
  <path class="m-hair" d="M12 9c0-6 16-7 16 1 0 3-1 5-1 5H13s-1-3-1-6z"/>
  <circle class="m-tail" cx="30" cy="7" r="3.6"/>
  <circle cx="20" cy="12" r="6.4"/>
  <path d="M14 21h12l5 19H9z"/>
  <path class="m-arm m-arm-l" d="M15 22l-6 9" />
  <g class="m-arm-r-wrap"><path class="m-arm m-arm-r" d="M25 22l6 9"/>
   <g class="m-gun"><rect x="29" y="27" width="9" height="3" rx=".5"/><rect x="29.5" y="29" width="2.6" height="4.2" rx=".4"/></g></g>
  <path class="m-leg m-leg-l" d="M17 40v11"/><path class="m-leg m-leg-r" d="M23 40v11"/>
 </g></svg>
 <span class="m-smoke" aria-hidden="true"><i></i><i></i><i></i></span></span>
 `;
document.body.appendChild(el);
const say=document.createElement('div');say.className='m-say';say.setAttribute('aria-live','polite');document.body.appendChild(say);
let nextTrick=performance.now()+TRICK_EVERY_MS;let x=60,y=0,edge='bottom',dir=1,state='walk',target=null,away=false,taps=0,lastT=0,nextClimb=performance.now()+12000,sayTimer=null,busyUntil=0;

function vw(){return document.documentElement.clientWidth}
function vh(){return innerHeight}
function blocked(){const b=document.body;return !enabled||away||current==='checkout'||b.classList.contains('menu-open')||$('#qv').classList.contains('show')||$('#drawer').classList.contains('show')||$('#search').classList.contains('show')||!!$('#loader')}
function speak(t,ms=2600){say.textContent=t;say.classList.add('on');clearTimeout(sayTimer);sayTimer=setTimeout(()=>say.classList.remove('on'),ms)}
function act(cls,ms){el.classList.add(cls);busyUntil=performance.now()+ms;setTimeout(()=>el.classList.remove(cls),ms)}

// edges: bottom (walk right), right (walk up), top (walk left), left (walk down)
const EDGES={bottom:{rot:0},right:{rot:-90},top:{rot:180},left:{rot:90}};
function place(){
 const W=vw(),H=vh(),h=SIZE;let px,py,rot=EDGES[edge].rot;
 if(state==='button'&&target){const r=target.getBoundingClientRect();px=r.left+x;py=r.top-h;rot=0}
 else if(edge==='bottom'){px=x;py=H-h-2}
 else if(edge==='right'){px=W-31;py=y}
 else if(edge==='top'){px=x;py=2}
 else{px=6;py=y}
 el.style.transform=`translate(${px}px,${py}px) rotate(${rot}deg) scaleX(${dir})`;
 const bw=say.offsetWidth||80;const bx=clamp(px+12-bw/2,6,W-bw-6);const by=(edge==='top'&&state!=='button')?py+44:(edge==='bottom'||state==='button'?py-34:py-30);
 say.style.transform=`translate(${bx}px,${Math.max(6,by)}px)`;
}
function step(t){
 const dt=Math.min(.05,(t-lastT)/1000||0);lastT=t;
 const hide=blocked();el.classList.toggle('m-hidden',hide);if(hide)say.classList.remove('on');
 if(hide||reduced){if(reduced&&!hide){state='still';edge='bottom';dir=1;x=16;el.classList.add('still');place()}requestAnimationFrame(step);return}
 el.classList.remove('still');
 if(t<busyUntil){place();requestAnimationFrame(step);return}
 const W=vw(),H=vh(),d=SPEED*dt,h=SIZE;
 if(state==='button'){
  const r=target&&target.getBoundingClientRect();
  if(!r||r.width<30||r.bottom<0||r.top>H||!target.isConnected){dropDown();}
  else{x+=d*dir;if(x>r.width-14||x<0){dir*=-1;x=clamp(x,0,r.width-14);if(Math.random()<.5){dropDown()}}}
 } else {
  // walks back and forth along the bottom of the screen only
  edge='bottom';x+=d*dir;
  if(x>W-h){x=W-h;dir=-1}else if(x<4){x=4;dir=1}
  if(t>nextTrick){nextTrick=t+TRICK_EVERY_MS;IDLE[Math.floor(Math.random()*IDLE.length)]()}
 }
 place();requestAnimationFrame(step);
}
function tryClimb(t){
 nextClimb=t+15000+Math.random()*20000;
 const H=vh();const cands=$$('.page.active .btn, .topbar .nav-action, .page.active .small-link').filter(b=>{const r=b.getBoundingClientRect();return r.width>60&&r.top>90&&r.bottom<H-10&&r.top<H})
 if(!cands.length)return;
 target=cands[Math.floor(Math.random()*cands.length)];state='button';x=4;dir=1;act('hop',450);speak(['hup!','let me see','nice view','climbing…'][Math.floor(Math.random()*4)],1400);
}
function dropDown(){state='walk';edge='bottom';const r=target&&target.getBoundingClientRect();x=r?clamp(r.left+x,4,vw()-SIZE):40;target=null;act('hop',450)}

// follow visitors between pages
let lastPage=null;setInterval(()=>{if(typeof current==='undefined')return;if(lastPage&&lastPage!==current&&!blocked()){state='walk';target=null;edge='bottom';x=-20;speak(['wait for me!','ooh, '+current+'!','I like this page','following you…'][Math.floor(Math.random()*4)])}lastPage=current},400);
// now and then she wanders off to explore
setInterval(()=>{if(blocked()||reduced||Math.random()>.35)return;const others=['shop','vision','limited'].filter(p=>p!==current);speak('brb, checking out '+({shop:'the shop',vision:'our vision',limited:'the limited drop'}[others[Math.floor(Math.random()*others.length)]])+'…',2200);setTimeout(()=>{if(!blocked()){away=true;setTimeout(()=>{away=false;edge='bottom';x=-20;state='walk';speak('back!')},9000)}},2300)},70000);

const ACTIONS=[
 ()=>{act('jump',700);speak('wheee!')},
 ()=>{act('spin',800);speak('new fit, who dis')},
 ()=>{act('dance',1600);speak('♪ less is more ♪')},
 ()=>{act('wave',1400);speak('hi hi!')},
 ()=>{act('shrink',1200);speak('tiny mode')},
 ()=>{act('flip',900);speak('backflip!')},
 ()=>{dir*=-1;speak('other way!')},
 ()=>{act('wave',1200);speak(['culture reinvented.','the revolution of less.','have you seen release 001?','when it’s gone, it’s gone.'][Math.floor(Math.random()*4)],3000)},
 ()=>{act('sit',2200);speak('taking a break')},
 ()=>vanish()
];
const IDLE=ACTIONS.slice(0,9);
function vanish(){act('poof',600);speak('bye!',600);setTimeout(()=>{away=true;say.classList.remove('on');setTimeout(comeBack,RETURN_AFTER_MS)},600)}
function comeBack(){away=false;state='walk';edge='bottom';x=Math.max(20,vw()*.3);el.classList.add('armed');act('shoot',2600);speak('hi again',3200);setTimeout(()=>el.classList.remove('armed'),3600)}
el.addEventListener('click',e=>{e.stopPropagation();if(away)return;taps++;
 if(taps===1){vanish();return}
 if(reduced){speak(['hi!','less is more.','culture reinvented.'][taps%3]);return}
 ACTIONS[Math.floor(Math.random()*ACTIONS.length)]()});

// footer switch
function setEnabled(v){enabled=v;try{localStorage.setItem('exura-mascot',v?'on':'off')}catch(e){};$$('[data-mascot]').forEach(b=>b.textContent='Mascot: '+(v?'on':'off'))}
$$('[data-mascot]').forEach(b=>{b.textContent='Mascot: '+(enabled?'on':'off');b.addEventListener('click',e=>{e.stopPropagation();setEnabled(!enabled)})});

requestAnimationFrame(t=>{lastT=t;place();requestAnimationFrame(step)});
setTimeout(()=>{if(!blocked())speak('hi there!',2400)},3500);
})();
