/* Abi’s Food — script. Edit the menu list (D0), photo paths (IMG) and default contact (DEFC) below. */
const IMG={
  "emblem": "source-assets/WhatsApp_Image_2026-12-03_at_13_19_44.jpeg",
  "g1": "source-assets/39640.jpg",
  "g2": "source-assets/39642.jpg",
  "g3": "source-assets/39654.jpg",
  "g4": "source-assets/39655.jpg",
  "g5": "source-assets/39658.jpg",
  "logo": "source-assets/WhatsApp_Image_2026-12-03_at_13_19_44.jpeg",
  "m1": "source-assets/39661.jpg",
  "m10": "source-assets/39664.jpg",
  "m11": "source-assets/39666.jpg",
  "m12": "source-assets/39667.jpg",
  "m13": "source-assets/39672.jpg",
  "m14": "source-assets/39679.jpg",
  "m2": "source-assets/39684.jpg",
  "m3": "source-assets/39685.jpg",
  "m4": "source-assets/39686.jpg",
  "m5": "source-assets/39687.jpg",
  "m6": "source-assets/39691.jpg",
  "m7": "source-assets/39693.jpg",
  "m8": "source-assets/39698.jpg",
  "m9": "source-assets/39637.jpg"
};

const $=s=>document.querySelector(s),el=(t,c,h)=>{const e=document.createElement(t);if(c)e.className=c;if(h)e.innerHTML=h;return e};
const src=i=>IMG[i]||i,CATS=['Lunch','Beverages','Special Dishes'];
const D0=[
{id:'n1',n:'ABC Juice',d:'Apple, amla, carrot and beetroot juices, plus salads and smoothies.',c:'Beverages',i:'n1',g:0},
{id:'n2',n:'Chappati Meal Tray',d:'Soft chappatis with chana masala, onion and lime.',c:'Lunch',i:'n2',g:0,p:'36% center'},
{id:'n3',n:'Veg Meal Tray',d:'Rice, dal, chappati and vegetable sides in one compartment tray.',c:'Lunch',i:'n3',g:0,p:'right center'},
{id:'n4',n:'Non-Veg Meal Tray',d:'A full compartment tray with rice, chappati, dal, curries and sides.',c:'Lunch',i:'n4',g:0},
{m:0,id:'a1',n:'Homestyle Lunch Tray',d:'Chapati with beetroot poriyal, greens stir-fry, omelette and curd.',c:'Lunch',i:'m1'},
{m:0,id:'a2',n:'Sambar Rice Meal',d:'Rice, drumstick sambar, kara kuzhambu, chapati and a vegetable stir-fry.',c:'Lunch',i:'m2'},
{m:0,id:'a3',n:'Full Rice Meal Tray',d:'Rice with curd, peas salad, pickle, chapati, cucumber and egg.',c:'Lunch',i:'m3'},
{m:0,id:'a4',n:'Curries & Poriyal',d:'Home-style curries, dal, rasam and poriyal in separate bowls.',c:'Lunch',i:'m4'},
{m:0,id:'a5',n:'Golden Cutlets',d:'Pan-roasted cutlets, crisp outside and soft inside.',c:'Special Dishes',i:'m5'},
{m:0,id:'a6',n:'Cutlets with Chutneys',d:'Cutlets served with chutneys, curd and sides.',c:'Lunch',i:'m6'},
{m:0,id:'a7',n:'Chicken Fry',d:'Spiced chicken fry, freshly cooked.',c:'Special Dishes',i:'m7'},
{m:0,id:'a8',n:'Spinach Egg Bake',d:'Egg and spinach bake, cut into portions.',c:'Special Dishes',i:'m8'},
{m:0,id:'a9',n:'Banana Smoothie Bowls',d:'Smoothie bowls topped with banana, seeds and dates.',c:'Special Dishes',i:'m9'},
{m:0,id:'a10',n:'Avocado Egg Bites',d:'Egg and cucumber bites topped with avocado and tomato.',c:'Special Dishes',i:'m10'},
{m:0,id:'a11',n:'Beetroot Juice',d:'Fresh beetroot juice with mint.',c:'Beverages',i:'m11'},
{m:0,id:'a12',n:'Energy Balls',d:'Seed and nut energy balls.',c:'Special Dishes',i:'m12'},
{m:0,id:'a14',n:'Biryani Meal Tray',d:'Biryani with fried chicken, curry, raita and boiled egg.',c:'Lunch',i:'m14'},
{m:0,id:'a13',n:'Chocolate Pudding',d:'Chocolate pudding with grape and mint.',c:'Special Dishes',i:'m13'},
{id:'g1',n:'Packed for delivery',d:'',c:'Lunch',i:'g1',m:0},{id:'g2',n:'Tawa Chicken',d:'Spiced chicken cooked on the tawa.',c:'Special Dishes',i:'g2',m:0},{id:'g3',n:'Frying',d:'',c:'Special Dishes',i:'g3',m:0},{id:'g4',n:'Meal packs',d:'',c:'Lunch',i:'g4',m:0},{id:'g5',n:'Order ready',d:'',c:'Lunch',i:'g5',m:0}];
const DEF={items:D0,contact:{},pass:'abis2026'};
const DEFC={p:'7010933369',w:'917010933369',e:'abisfoods99@gmail.com',l:'Plot No.9, Phase 2, CTA Garden, Mangadu, Chennai 600122'};
const CT=()=>{const c={...DEFC};Object.entries(S.contact||{}).forEach(([k,v])=>{if(v)c[k]=v});return c};
const D10=s=>(s||'').replace(/\D/g,'').slice(-10);
let S;try{S=JSON.parse(localStorage.getItem('abis'))||DEF}catch(e){S=DEF}
const save=()=>{try{localStorage.setItem('abis',JSON.stringify(S))}catch(e){alert('Browser storage is full. Remove some photos or export a backup.')}};
const menuItems=()=>S.items.filter(x=>x.m!==0),galItems=()=>S.items.filter(x=>x.g!==0);
$('#ab').src=IMG.m1;$('#ab2').src=IMG.m14;$('#ab3').src=IMG.m9;$('#co').src=IMG.g4;$('#lg').src=IMG.logo;$('#em').src=IMG.emblem;
function mq(){const m=$('#mq');m.innerHTML='';const l=S.items.map(x=>src(x.i));[...l,...l].forEach(s=>{const i=el('img');i.src=s;i.alt='';i.loading='lazy';m.appendChild(i)})}
function wall(){const w=$('#wall');w.innerHTML='';const it=S.items;const n=7;
for(let c=0;c<n;c++){const col=el('div','col'),t=el('div','trk');t.style.setProperty('--d',(34+c*5)+'s');
const list=[];for(let k=0;k<6;k++)list.push(it[(c*3+k*2)%it.length]);[...list,...list].forEach(x=>{const i=el('img');i.src=src(x.i);i.alt='';i.decoding='async';t.appendChild(i)});col.appendChild(t);w.appendChild(col)}}
let cat='All';
function tabs(){const t=$('#tabs');t.innerHTML='';t.style.display=menuItems().length<=6?'none':'';['All',...CATS].forEach(c=>{const b=el('button',c==cat?'on':'',c);b.onclick=()=>{cat=c;tabs();menu()};t.appendChild(b)})}
function menu(){const m=$('#menu');m.innerHTML='';menuItems().filter(x=>cat=='All'||x.c==cat).forEach(x=>{
const f=el('div','fc rv in');f.innerHTML=`<div class="fi"><div class="fa f"><img src="${src(x.i)}" alt="${x.n}" loading="lazy" decoding="async" style="object-position:${x.p||'center'}"><div class="gl"></div><div class="cap"><span>${x.c}</span><h3>${x.n}</h3></div></div><div class="fa b"><small>${x.c}</small><h3>${x.n}</h3><p>${x.d||''}</p><div class="pair"><a class="btn cb" href="tel:+91${D10(CT().p)}">Call to Order</a><a class="btn ghost wa" data-m="Hi Abi’s Food, I would like to order: ${x.n}" href="#contact">Message to Order</a></div></div></div>`;
f.onclick=e=>{if(e.target.tagName!='A')f.classList.toggle('fl')};
f.onpointermove=e=>{if(e.pointerType!='mouse')return;const r=f.getBoundingClientRect(),x=(e.clientX-r.left)/r.width,y=(e.clientY-r.top)/r.height;f.style.setProperty('--ry',(x-.5)*24+'deg');f.style.setProperty('--rx',(.5-y)*24+'deg');f.style.setProperty('--gx',x*100+'%');f.style.setProperty('--gy',y*100+'%')};
f.onpointerleave=()=>{f.style.setProperty('--ry','0deg');f.style.setProperty('--rx','0deg')};m.appendChild(f)});links();
if(!m.children.length)m.innerHTML='<p>No items in this category yet.</p>'}
let LI=0,LL=[],LN=[];
function show(n){LI=(n+LL.length)%LL.length;$('#lb img').src=LL[LI];$('#lc').textContent=LN[LI]||'';$('#lb').classList.add('o')}
let RS=[],RN=0,rf=0,lastN=-1;
function gal(){const sl=$('#slides');sl.innerHTML='';LL=[];LN=[];RS=galItems().map((x,k)=>{const s=src(x.i);LL.push(s);LN.push(x.n);const f=el('div','sl'),i=el('img');i.src=s;i.alt=x.n;i.decoding='async';i.draggable=false;i.onclick=()=>show(k);f.appendChild(i);sl.appendChild(f);return{f,i}});RN=RS.length;$('#reel').style.setProperty('--n',Math.max(RN-1,1));lastN=-1;tick()}
function tick(){rf=0;const R=$('#reel');if(!R||!RN)return;const r=R.getBoundingClientRect(),vh=innerHeight;if(r.bottom<-80||r.top>vh+80)return;const span=Math.max(1,R.offsetHeight-vh),p=Math.min(1,Math.max(0,-r.top/span)),t=p*(RN-1),W=RS[0].f.offsetWidth;
RS.forEach((s,k)=>{const d=k-t,a=Math.abs(d);if(a>1.3){s.f.style.visibility='hidden';return}const c=Math.min(a,1);s.f.style.visibility='visible';s.f.style.opacity=1-c*.88;s.f.style.zIndex=100-Math.round(a*10);s.f.style.transform=`translate3d(-50%,-50%,0) translate3d(${d*W*.8}px,0,0) rotateY(${-d*26}deg) rotateZ(${d*2.2}deg) scale(${1-c*.24})`;s.i.style.transform=`scale(1.12) translate3d(${-d*5}%,0,0)`});
const n=Math.min(RN-1,Math.round(t));$('#rn').textContent=String(n+1).padStart(2,'0')+' / '+String(RN).padStart(2,'0');if(n!==lastN){lastN=n;const b=$('#rt');b.textContent=LN[n]||'';b.classList.remove('sw');void b.offsetWidth;b.classList.add('sw')}$('#rb').style.transform=`scaleX(${p})`;$('.hint').style.opacity=p>.02?0:1}
addEventListener('scroll',()=>{if(!rf)rf=requestAnimationFrame(tick)},{passive:true});addEventListener('resize',()=>requestAnimationFrame(tick));
$('#lb').onclick=e=>{if(e.target.tagName!='BUTTON')$('#lb').classList.remove('o')};$('#lp').onclick=()=>show(LI-1);$('#ln').onclick=()=>show(LI+1);let tx=0;$('#lb').addEventListener('touchstart',e=>{tx=e.touches[0].clientX},{passive:true});$('#lb').addEventListener('touchend',e=>{const d=e.changedTouches[0].clientX-tx;if(Math.abs(d)>50)show(LI+(d<0?1:-1))});addEventListener('keydown',e=>{if(e.key=='ArrowRight')show(LI+1);if(e.key=='ArrowLeft')show(LI-1);if(e.key=='Escape'){$('#lb').classList.remove('o');$('#adm').classList.remove('o')}});
function contact(){const c=CT(),n=D10(c.p),r=(l,v,h)=>`<b style="color:var(--gold)">${l}:</b> ${v?(h?`<a style="color:var(--ivory)" href="${h}">${v}</a>`:v):''}<br>`;
$('#ci').innerHTML='<p>Team lunch, corporate orders, get-togethers, birthday parties or any special order — just call us. We’ll talk through what you need and take care of the rest.</p>'+r('Phone',n.replace(/(\d{5})(\d{5})/,'$1 $2'),'tel:+91'+n)+r('Email',c.e,'mailto:'+c.e)+r('Location',c.l,c.l&&'https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(c.l))+(c.i?r('Instagram','Follow us',c.i):'');
$('#cta').innerHTML=`<div class="cta-box"><div class="eyebrow">Call to order or enquire</div><div class="cta-n">${n.replace(/(\d{5})(\d{5})/,'$1 $2')}</div><a class="btn" href="tel:+91${n}">Call Now</a><a class="btn ghost wa" data-m="Hi Abi’s Food, I would like to know more." target="_blank" rel="noopener" href="https://wa.me/${D10(c.w)?'91'+D10(c.w):'91'+n}?text=${encodeURIComponent('Hi Abi’s Food, I would like to know more.')}">Message on WhatsApp</a><p>Team lunch · Corporate orders · Get-togethers · Birthday parties</p></div>`;
links()}
function links(){const c=CT(),n=D10(c.p);document.querySelectorAll('.tl,.cb').forEach(a=>a.href='tel:+91'+n);const wn='91'+(D10(c.w)||n);document.querySelectorAll('.wa').forEach(a=>{a.href='https://wa.me/'+wn+'?text='+encodeURIComponent(a.dataset.m||'Hi Abi’s Food, I would like to know more.');a.target='_blank';a.rel='noopener'})}
document.addEventListener('click',e=>{const w=e.target.closest('a.wa');if(w&&/Android|iPhone|iPad|iPod/i.test(navigator.userAgent)&&w.href.includes('wa.me')){e.preventDefault();const u=new URL(w.href);location.href='whatsapp://send?phone='+u.pathname.slice(1)+'&text='+encodeURIComponent(u.searchParams.get('text')||'');setTimeout(()=>{if(!document.hidden)window.open(w.href,'_blank')},2000)}if(e.target.closest('.links a'))$('#lk').classList.remove('o')});
$('#bg').onclick=()=>$('#lk').classList.toggle('o');
const nv=$('#nv'),secs=[...document.querySelectorAll('main section[id],main h2[id]')];
let tk=0;addEventListener('scroll',()=>{if(tk)return;tk=1;requestAnimationFrame(()=>{nv.classList.toggle('s',scrollY>60);tk=0})},{passive:true});
const so=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){const id=e.target.id=='hero'?'home':e.target.id;document.querySelectorAll('.links a').forEach(a=>a.classList.toggle('on',a.getAttribute('href')=='#'+id))}}),{rootMargin:'-40% 0px -55% 0px'});
document.querySelectorAll('main section[id],#corp').forEach(s=>so.observe(s));
new IntersectionObserver(es=>document.body.classList.toggle('hoff',!es[0].isIntersecting)).observe($('#hero'));
new IntersectionObserver(es=>document.body.classList.toggle('moff',!es[0].isIntersecting)).observe($('.mq'));
const io=new IntersectionObserver(es=>es.forEach(e=>e.isIntersecting&&e.target.classList.add('in')),{threshold:.12});
function obs(){document.querySelectorAll('.rv:not(.in)').forEach(x=>io.observe(x))}
function all(){mq();wall();tabs();menu();gal();contact();obs()}all();
/* ADMIN */
const ad=$('#adm');$('#ao').onclick=()=>ad.classList.add('o');$('#ax').onclick=()=>ad.classList.remove('o');
$('#pb').onclick=()=>{if($('#pw').value==S.pass){$('#lock').style.display='none';$('#pn').style.display='block';alist();const c=CT();$('#c1').value=c.p||'';$('#c2').value=c.w||'';$('#c3').value=c.e||'';$('#c4').value=c.l||'';$('#c5').value=c.i||''}else alert('Wrong passcode')};
function alist(){const l=$('#al');l.innerHTML='';S.items.forEach(x=>{const r=el('div','row');const i=el('img');i.src=src(x.i);const n=el('input');n.value=x.n;n.onchange=()=>{x.n=n.value;save();all()};const b=el('button','btn ghost','Remove');b.style.padding='6px 12px';b.onclick=()=>{S.items=S.items.filter(y=>y!==x);save();alist();all()};r.append(i,n,b);l.appendChild(r)})}
function shrink(f){return new Promise(res=>{const r=new FileReader();r.onload=()=>{const i=new Image();i.onload=()=>{const k=Math.min(1,900/i.width),c=document.createElement('canvas');c.width=i.width*k;c.height=i.height*k;c.getContext('2d').drawImage(i,0,0,c.width,c.height);res(c.toDataURL('image/jpeg',.75))};i.src=r.result};r.readAsDataURL(f)})}
$('#aa').onclick=async()=>{const f=$('#af').files[0];if(!f)return alert('Choose a photo first');const u=await shrink(f);
S.items.unshift({id:'u'+Date.now(),n:$('#an').value||'New dish',d:$('#ad').value,c:$('#ac').value,i:u,m:$('#am').checked?1:0,g:$('#ag').checked?1:0});save();alist();all();$('#af').value='';$('#an').value='';$('#ad').value=''};
$('#cs').onclick=()=>{S.contact={p:$('#c1').value,w:$('#c2').value,e:$('#c3').value,l:$('#c4').value,i:$('#c5').value};if($('#c6').value)S.pass=$('#c6').value;save();contact();alert('Saved')};
$('#ex').onclick=()=>{const a=el('a');a.href=URL.createObjectURL(new Blob([JSON.stringify(S)],{type:'application/json'}));a.download='abis-backup.json';a.click()};
$('#im').onchange=e=>{const r=new FileReader();r.onload=()=>{try{S=JSON.parse(r.result);save();alist();all()}catch(x){alert('Invalid file')}};r.readAsText(e.target.files[0])};
$('#rs').onclick=()=>{if(confirm('Reset everything to the original?')){S=JSON.parse(JSON.stringify(DEF));try{localStorage.removeItem('abis')}catch(e){}alist();all()}};
/* INTRO — logo only */
(async function(){const I=$('#intro'),B=document.body,rm=matchMedia('(prefers-reduced-motion:reduce)').matches;let seen=0;try{seen=localStorage.getItem('abis_seen')}catch(e){}
let done=0;const end=()=>{if(done)return;done=1;B.classList.remove('il');I.animate([{opacity:1},{opacity:0}],{duration:1200,easing:'ease-in-out',fill:'forwards'}).onfinish=()=>I.remove();try{localStorage.setItem('abis_seen','1')}catch(e){}};
if(rm){I.remove();B.classList.remove('il');return}$('#skip').onclick=end;
const k=seen?.45:1,E='cubic-bezier(.22,1,.36,1)',wm=$('#wm');
[...'ABI’S FOOD'].forEach(c=>{const s=el('span');s.textContent=c==' '?'\u00a0':c;wm.appendChild(s)});
const sp=$('#sp');for(let n=0;n<(innerWidth<700?6:10);n++){const d=el('i'),z=5+Math.random()*5;d.style.cssText=`left:${Math.random()*100}%;top:${45+Math.random()*55}%;width:${z}px;height:${z}px`;sp.appendChild(d);d.animate([{transform:'translate3d(0,0,0)',opacity:0},{opacity:.85,offset:.4},{transform:`translate3d(${(Math.random()-.5)*60}px,-${25+Math.random()*40}vh,0)`,opacity:0}],{duration:5000+Math.random()*4000,delay:Math.random()*3000,iterations:Infinity,easing:'ease-out'})}
await Promise.race([Promise.all([$('#lg'),...[...document.querySelectorAll('#wall img')].slice(0,24)].map(i=>i.decode().catch(()=>0))),new Promise(r=>setTimeout(r,2000))]);
await new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)));if(done)return;
$('#i2').animate([{opacity:0},{opacity:1}],{duration:1400*k,easing:'ease-in-out',fill:'forwards'});
const g=$('#gw');g.animate([{opacity:0},{opacity:1}],{duration:2200*k,delay:300*k,easing:'ease-out',fill:'forwards'});
document.querySelectorAll('.rp').forEach((r,n)=>r.animate([{opacity:.7,transform:'translate(-50%,-50%) scale(.55)'},{opacity:0,transform:'translate(-50%,-50%) scale(2.3)'}],{duration:2800*k,delay:(1000+n*650)*k,easing:'cubic-bezier(.2,.6,.3,1)',fill:'both'}));
$('#lg').animate([{opacity:0,transform:'scale(.84)'},{opacity:1,transform:'scale(1)'}],{duration:2400*k,delay:700*k,easing:E,fill:'forwards'});
[...wm.children].forEach((s,n)=>s.animate([{opacity:0,transform:'translate3d(0,22px,0)'},{opacity:1,transform:'translate3d(0,0,0)'}],{duration:1000*k,delay:(2000+n*120)*k,easing:E,fill:'forwards'}));
const tg=$('#tg');tg.animate([{opacity:0,transform:'translate3d(0,12px,0)'},{opacity:1,transform:'translate3d(0,0,0)'}],{duration:1500*k,delay:3500*k,easing:E,fill:'forwards'});setTimeout(()=>tg.classList.add('on'),3600*k);
setTimeout(end,(6900)*k+300)})();
