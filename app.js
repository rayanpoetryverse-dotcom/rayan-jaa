const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)],clamp=(x,a=0,b=1)=>Math.min(b,Math.max(a,x));

/* floating light */
const cols=['#f7bfd0','#fbd1dd','#f3d9a4','#f0a8bd','#fde7ec','#cfe3ff','#e2d6ff','#d4f5e6','#ffe0c9'];
for(let i=0;i<40;i++){const m=document.createElement('i'),h=i%3===0;m.className=h?'mote fh':'mote';if(h){m.textContent='\u2665\uFE0E';m.style.color=cols[i%cols.length];m.style.fontSize=(12+Math.random()*14)+'px'}else m.style.background=cols[i%cols.length];m.style.left=Math.random()*100+'%';m.style.animationDuration=(9+Math.random()*12)+'s';m.style.animationDelay=(-Math.random()*20)+'s';document.body.appendChild(m)}

/* cake */
function burst(){const c=$('.cake'),col=cols;for(let i=0;i<60;i++){const s=document.createElement('b');s.className='spark';const a=Math.random()*6.28,d=60+Math.random()*130;s.style.setProperty('--dx',Math.cos(a)*d+'px');s.style.setProperty('--dy',(Math.sin(a)*d-40)+'px');s.style.background=col[i%col.length];c.appendChild(s)}}
function balloons(){for(let i=0;i<12;i++){const b=document.createElement('i');b.className='bl';b.style.left=(4+Math.random()*88)+'%';b.style.background=cols[i%cols.length];b.style.setProperty('--sx',(Math.random()*60-30)+'px');b.style.animationDuration=(7+Math.random()*5)+'s';b.style.animationDelay=(Math.random()*1.5)+'s';document.body.appendChild(b);setTimeout(()=>b.remove(),14000)}}
$('#blow').onclick=()=>{$('.cake').classList.add('out');burst();balloons();setTimeout(()=>{const h=document.documentElement;h.classList.add('lit');h.classList.remove('locked')},700)};
$('#again').onclick=()=>scrollTo({top:0,behavior:'smooth'});

/* heart leaves: filled in a heart-shaped crown */
const L=$('#leaves'),pts=[];
while(pts.length<420){const u=Math.random()*2.8-1.4,v=Math.random()*2.8-1.4;if(Math.pow(u*u+v*v-1,3)-u*u*v*v*v<=0)pts.push({x:50+u*27,y:37-v*24})}
pts.sort((a,b)=>b.y-a.y);
pts.forEach((p,i)=>{const e=document.createElement('i');e.textContent='\u2665\uFE0E';e.style.left=p.x+'%';e.style.top=p.y+'%';e.style.fontSize=(10+Math.random()*20)+'px';e.style.color=cols[(Math.random()*cols.length)|0];e.style.animationDelay=(-Math.random()*3)+'s';e.style.setProperty('--r',(Math.random()*40-20)+'deg');p.t=.4+.52*i/pts.length;p.e=e;L.appendChild(e)});

/* duas (Arabic and transliteration: please verify before sending) */
const D=[
{a:'بَارَكَ اللَّهُ لَكَ وَبَارَكَ عَلَيْكَ وَجَمَعَ بَيْنَكُمَا فِي خَيْرٍ',t:"Barakallahu laka wa baraka 'alayka wa jama'a baynakuma fi khayr",m:'May Allah bless you, shower blessings upon you, and keep you both together in goodness.',s:'Hadith'},
{a:'رَبَّنَا هَبْ لَنَا مِنْ أَزْوَاجِنَا وَذُرِّيَّاتِنَا قُرَّةَ أَعْيُنٍ وَاجْعَلْنَا لِلْمُتَّقِينَ إِمَامًا',t:"Rabbana hab lana min azwajina wa dhurriyyatina qurrata a'yunin waj'alna lil-muttaqina imama",m:'Our Lord, grant us spouses and children who are the comfort of our eyes, and make us leaders for the righteous.',s:'Quran 25:74'},
{a:'رَبَّنَا آتِنَا فِي الدُّنْيَا حَسَنَةً وَفِي الْآخِرَةِ حَسَنَةً وَقِنَا عَذَابَ النَّارِ',t:"Rabbana atina fid-dunya hasanatan wa fil-akhirati hasanatan wa qina 'adhaban-nar",m:'Our Lord, give us good in this world and good in the next, and protect us from the fire.',s:'Quran 2:201'},
{a:'اللَّهُمَّ عَافِنِي فِي بَدَنِي، اللَّهُمَّ عَافِنِي فِي سَمْعِي، اللَّهُمَّ عَافِنِي فِي بَصَرِي',t:"Allahumma 'afini fi badani, Allahumma 'afini fi sam'i, Allahumma 'afini fi basari",m:'O Allah, grant me well-being in my body, my hearing, and my sight.',s:'Hadith'},
{a:'رَبَّنَا لَا تُزِغْ قُلُوبَنَا بَعْدَ إِذْ هَدَيْتَنَا وَهَبْ لَنَا مِن لَّدُنكَ رَحْمَةً إِنَّكَ أَنتَ الْوَهَّابُ',t:"Rabbana la tuzigh qulubana ba'da idh hadaytana wa hab lana min ladunka rahmah, innaka antal-wahhab",m:'Our Lord, do not let our hearts go astray after You have guided us, and grant us mercy from You. You are the Giver.',s:'Quran 3:8'},
{a:'رَبَّنَا آتِنَا مِن لَّدُنكَ رَحْمَةً وَهَيِّئْ لَنَا مِنْ أَمْرِنَا رَشَدًا',t:"Rabbana atina min ladunka rahmatan wa hayyi' lana min amrina rashada",m:'Our Lord, grant us mercy from You, and make our path guided and right.',s:'Quran 18:10'},
{a:'رَبَّنَا وَأَدْخِلْهُمْ جَنَّاتِ عَدْنٍ الَّتِي وَعَدتَّهُمْ وَمَن صَلَحَ مِنْ آبَائِهِمْ وَأَزْوَاجِهِمْ وَذُرِّيَّاتِهِمْ',t:"Rabbana wa adkhilhum jannati 'adnin allati wa'adtahum wa man salaha min aba'ihim wa azwajihim wa dhurriyyatihim",m:'Our Lord, admit them to the Gardens of Eternity that You promised them, along with the righteous among their parents, spouses, and children.',s:'Quran 40:8'}
];
const P=[[26,6,.12],[72,16,-.16],[40,31,.2],[20,50,-.1],[74,56,.14],[38,74,-.18],[66,90,.1]],seen=new Set(),G=$('#garden'),M=$('#m');
P.forEach((p,i)=>{const b=document.createElement('button');b.className='orb';b.textContent='\u2726';b.style.left=p[0]+'%';b.style.top=p[1]+'%';b.dataset.s=p[2];b.setAttribute('aria-label','Open dua '+(i+1));b.onclick=()=>{const q=b.getBoundingClientRect();sparkAt(q.left+32,q.top+32,16);showDua(i);b.classList.add('done')};G.appendChild(b)});
function showDua(i){const d=D[i];$('#ar').textContent=d.a;$('#tr').textContent=d.t;$('#mn').textContent=d.m;$('#sr').textContent=d.s;M.classList.add('show');seen.add(i);$('#cnt').textContent=seen.size+' of '+D.length+' opened'}
$('#x').onclick=()=>M.classList.remove('show');
M.onclick=e=>{if(e.target===M)M.classList.remove('show')};

/* reveal on scroll */
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)e.target.classList.add('in')}),{threshold:.35});
$$('.rv').forEach(e=>io.observe(e));

/* scroll-driven parallax and tree */
let tid=0;
function drop(host,fx){const e=document.createElement('i');e.className='rain'+(fx?' fx':'');e.textContent='\u2665\uFE0E';e.style.left=(fx?Math.random()*100:25+Math.random()*50)+'%';if(!fx)e.style.top=(8+Math.random()*30)+'%';e.style.fontSize=(12+Math.random()*16)+'px';e.style.color=cols[(Math.random()*cols.length)|0];e.style.animationDuration=(4+Math.random()*3)+'s';e.style.setProperty('--d',fx?'115vh':'55vh');host.appendChild(e);setTimeout(()=>e.remove(),7500)}
const tree=$('#tree'),paths=$$('#treesvg path'),c1=$('#cap1'),c2=$('#cap2');
function frame(){
  const vh=innerHeight,r=tree.getBoundingClientRect(),p=clamp(-r.top/(r.height-vh));
  tree.style.setProperty('--p',p);$('#bar').style.transform='scaleX('+clamp(scrollY/((document.documentElement.scrollHeight-vh)||1))+')';
  paths.forEach((el,i)=>{el.style.strokeDashoffset=1-clamp((p-i/paths.length*.4)/.12)});
  pts.forEach(h=>{const v=clamp((p-h.t)/.07);if(v!==h.s){h.s=v;h.e.style.setProperty('--s',v)}});
  if(p>.95&&!tid)tid=setInterval(()=>drop($('.treewrap'),0),300);
  if(p<=.95&&tid){clearInterval(tid);tid=0}
  c1.style.opacity=clamp(p/.05)*(1-clamp((p-.3)/.08));
  c2.style.opacity=clamp((p-.5)/.08);
  $$('[data-s]').forEach(el=>{const b=el.parentElement.getBoundingClientRect();el.style.transform='translateY('+((b.top+b.height/2-vh/2)*el.dataset.s)+'px)'});
}
for(let i=0;i<11;i++){const c=document.createElement('div'),w=110+Math.random()*130;c.className='cloud';c.style.cssText='width:'+w+'px;height:'+(w*.3)+'px;top:'+(4+Math.random()*84)+'%;animation-duration:'+(50+Math.random()*60)+'s;animation-delay:'+(-Math.random()*100)+'s;opacity:'+(.65+Math.random()*.3);$('#clouds').appendChild(c)}
const OR=['#fff3d6','#ffd9e6','#d9ecff','#e8dcff','#d9f7e8','#ffe6d2','#fff3d6'];$$('.orb').forEach((o,i)=>o.style.setProperty('--c',OR[i]));
let rt=0;new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting&&!rt)rt=setInterval(()=>drop(document.body,1),260);if(!e.isIntersecting&&rt){clearInterval(rt);rt=0}}),{threshold:.3}).observe($('#end'));
addEventListener('scroll',frame,{passive:true});addEventListener('resize',frame);frame();

/* ---- v3 extras ---- */
function sparkAt(x,y,n){for(let i=0;i<n;i++){const s=document.createElement('b');s.className='sp2';s.style.left=x+'px';s.style.top=y+'px';const a=Math.random()*6.28,d=24+Math.random()*60;s.style.setProperty('--dx',Math.cos(a)*d+'px');s.style.setProperty('--dy',Math.sin(a)*d+'px');s.style.background=cols[(Math.random()*cols.length)|0];document.body.appendChild(s);setTimeout(()=>s.remove(),1000)}}
addEventListener('pointerdown',e=>sparkAt(e.clientX,e.clientY,9));
let lt=0;addEventListener('pointermove',e=>{if(e.pointerType==='mouse'&&Date.now()-lt>45){lt=Date.now();sparkAt(e.clientX,e.clientY,1)}});
$$('.rv:not(.big)').forEach(p=>{if(p.children.length)return;p.innerHTML=p.textContent.split(' ').map((w,i)=>'<span style="transition-delay:'+i*70+'ms">'+w+'</span>').join(' ')});
const DU=$('#duas');
for(let i=0;i<7;i++){const s=document.createElement('i');s.className='shoot';s.style.cssText='top:'+(2+Math.random()*38)+'%;left:'+(Math.random()*60)+'%;animation-delay:'+(-Math.random()*9)+'s;animation-duration:'+(7+Math.random()*6)+'s';DU.appendChild(s)}
for(let i=0;i<18;i++){const s=document.createElement('i');s.className='tstar';s.textContent='\u2726';s.style.cssText='top:'+(2+Math.random()*68)+'%;left:'+(Math.random()*96)+'%;font-size:'+(8+Math.random()*9)+'px;animation-delay:'+(-Math.random()*3)+'s';DU.appendChild(s)}
frame();
/* ---- v4: bright pink bush + tulip field ---- */
const PK=['#ff4f9a','#ff6fb1','#ff8fc4','#ff2f86','#ffb3d6','#f43f8f','#ff7ab8'];
pts.forEach((h,i)=>{if(Math.random()<.75){h.e.style.color=PK[(Math.random()*PK.length)|0];h.e.classList.add('pk')}if(i%3)h.e.style.animation='none'});
const bush=[];
while(bush.length<320){const a=Math.random()*6.283,r=Math.sqrt(Math.random())*(1+.07*Math.sin(5*a));bush.push({x:50+r*Math.cos(a)*40,y:40+r*Math.sin(a)*31})}
bush.sort((a,b)=>b.y-a.y);
bush.forEach((b,i)=>{const e=document.createElement('i');e.textContent='\u2665\uFE0E';e.className='pk';e.style.left=b.x+'%';e.style.top=b.y+'%';e.style.fontSize=(13+Math.random()*20)+'px';e.style.color=PK[(Math.random()*PK.length)|0];e.style.setProperty('--r',(Math.random()*50-25)+'deg');e.style.animation='none';b.t=.45+.48*i/bush.length;b.e=e;L.appendChild(e);pts.push(b)});
const F=document.createElement('div');F.className='field';$('.stage').appendChild(F);
const TC=['#ff4f9a','#ffffff','#ffd84a','#ff7ab8','#b58cff'];
const rows=[[62,.5,30,'#b58cff'],[44,.66,24,'#ffd84a'],[26,.84,18,'#ff5f6d'],[6,1.05,13,'#ff4f9a']],tl=[];
rows.forEach((w,ri)=>{for(let i=0;i<w[2];i++){const e=document.createElement('i');e.className='tl';e.style.left=((i+.5)/w[2]*100+Math.random()*1.6-.8)+'%';e.style.bottom=w[0]+'%';e.style.setProperty('--k',w[1]);e.style.setProperty('--c',Math.random()<.82?w[3]:TC[(Math.random()*TC.length)|0]);e.style.setProperty('--d',(-Math.random()*3)+'s');F.appendChild(e);tl.push({e,t:.08+ri*.05+Math.random()*.15})}});
function fieldFrame(){const r=tree.getBoundingClientRect(),p=clamp(-r.top/(r.height-innerHeight));tl.forEach(o=>{const v=clamp((p-o.t)/.06);if(v!==o.v){o.v=v;o.e.style.setProperty('--g',v)}})}
addEventListener('scroll',fieldFrame,{passive:true});addEventListener('resize',fieldFrame);fieldFrame();frame();
/* ---- v5: auto-fit + rich colours ---- */
const RICH=['#ff2d87','#ff4fa0','#ff1f6d','#ff6bb5','#e6195f','#ff8fc4','#ffb300'];
cols.splice(0,cols.length,'#ff2d87','#ffb300','#2d9cff','#a855f7','#22d3a0','#ff7a2f','#ff6bb5','#ffd23f');
pts.forEach(h=>{h.e.style.color=RICH[(Math.random()*RICH.length)|0];h.e.classList.add('pk')});
const RO=['#ffd23f','#ff6bb5','#4db8ff','#b388ff','#2de2b4','#ff9f45','#ffd23f'];
$$('.orb').forEach((o,i)=>o.style.setProperty('--c',RO[i]));
function fit(){const cs=clamp(Math.min(innerWidth/390,innerHeight/780),1,1.9),hk=Math.max(1,$('.treewrap').clientWidth/360);document.documentElement.style.setProperty('--cs',cs);pts.forEach(h=>{if(!h.fs)h.fs=parseFloat(h.e.style.fontSize);h.e.style.fontSize=(h.fs*hk)+'px'})}
addEventListener('resize',fit);fit();
/* ---- v6: fixed cosmos + smoother tree (this frame() replaces the earlier one) ---- */
pts.sort((a,b)=>a.t-b.t);
var ready,hi=0;
const AU=$('.aura'),DW=$('.dawn'),BAR=$('#bar'),PX=$$('[data-s]');
function frame(){
  if(!ready)return;
  const vh=innerHeight,r=tree.getBoundingClientRect(),p=clamp(-r.top/(r.height-vh));
  BAR.style.transform='scaleX('+clamp(scrollY/((document.documentElement.scrollHeight-vh)||1))+')';
  if(r.bottom>-vh&&r.top<2*vh){
    paths.forEach((el,i)=>{el.style.strokeDashoffset=1-clamp((p-i/paths.length*.4)/.12)});
    while(hi<pts.length&&pts[hi].t<=p){pts[hi].e.classList.add('on');hi++}
    while(hi>0&&pts[hi-1].t>p){hi--;pts[hi].e.classList.remove('on')}
    tl.forEach(o=>{const v=clamp((p-o.t)/.06);if(v!==o.v){o.v=v;o.e.style.setProperty('--g',v)}});
    AU.style.setProperty('--p',p);DW.style.setProperty('--p',p);
    c1.style.opacity=clamp(p/.05)*(1-clamp((p-.3)/.08));
    c2.style.opacity=clamp((p-.5)/.08);
    if(p>.95&&!tid)tid=setInterval(()=>drop($('.treewrap'),0),300);
    if(p<=.95&&tid){clearInterval(tid);tid=0}
  }
  PX.forEach(el=>{const b=el.parentElement.getBoundingClientRect();if(b.bottom<-300||b.top>vh+300)return;el.style.transform='translateY('+((b.top+b.height/2-vh/2)*el.dataset.s)+'px)'});
}
function fieldFrame(){}

const cv=document.createElement('canvas');cv.id='cosmos';document.body.prepend(cv);
const cx=cv.getContext('2d'),rnd=(a,b)=>a+Math.random()*(b-a);
function mk(w,h,fn){const c=document.createElement('canvas');c.width=w;c.height=h;fn(c.getContext('2d'),w,h);return c}
const earthTex=mk(1024,512,(g,w,h)=>{
  const o=g.createLinearGradient(0,0,0,h);o.addColorStop(0,'#2a7be8');o.addColorStop(.5,'#0b4fc2');o.addColorStop(1,'#2a7be8');g.fillStyle=o;g.fillRect(0,0,w,h);
  for(let i=0;i<40;i++){const x=rnd(0,512),y=rnd(70,h-70),rr=rnd(16,52),pt=[];for(let k=0;k<9;k++){const a=k/9*6.283,q=rr*rnd(.6,1.2);pt.push([Math.cos(a)*q*1.5,Math.sin(a)*q])}
    g.fillStyle=['#2ea35f','#3fb56a','#b8934f','#8aa84a'][i%4];
    for(const dx of [-512,0,512,1024]){g.beginPath();pt.forEach((q,k)=>k?g.lineTo(x+dx+q[0],y+q[1]):g.moveTo(x+dx+q[0],y+q[1]));g.closePath();g.fill()}}
  g.fillStyle='#f4fbff';g.fillRect(0,0,w,24);g.fillRect(0,h-24,w,24)});
const cloudTex=mk(1024,512,(g,w,h)=>{for(let i=0;i<60;i++){const x=rnd(0,512),y=rnd(30,h-30),rr=rnd(16,48);for(const dx of [-512,0,512,1024]){const gr=g.createRadialGradient(x+dx,y,0,x+dx,y,rr);gr.addColorStop(0,'rgba(255,255,255,.8)');gr.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=gr;g.fillRect(x+dx-rr,y-rr,rr*2,rr*2)}}});
const moonTex=mk(256,256,(g,w,h)=>{g.fillStyle='#d2d2da';g.fillRect(0,0,w,h);for(let i=0;i<46;i++){const x=rnd(0,w),y=rnd(0,h),rr=rnd(4,22),gr=g.createRadialGradient(x,y,0,x,y,rr);gr.addColorStop(0,'rgba(90,90,105,.55)');gr.addColorStop(.8,'rgba(120,120,135,.25)');gr.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=gr;g.fillRect(x-rr,y-rr,rr*2,rr*2)}});
function ball(x,y,r,tex,sx,sw,glow,shade){
  if(glow){const a=cx.createRadialGradient(x,y,r*.9,x,y,r*1.55);a.addColorStop(0,glow);a.addColorStop(1,'rgba(0,0,0,0)');cx.fillStyle=a;cx.fillRect(x-r*1.6,y-r*1.6,r*3.2,r*3.2)}
  cx.save();cx.beginPath();cx.arc(x,y,r,0,6.283);cx.clip();
  cx.drawImage(tex,sx,0,sw,tex.height,x-r,y-r,2*r,2*r);
  if(shade){const s=cx.createRadialGradient(x-r*.4,y-r*.4,r*.1,x,y,r*1.05);s.addColorStop(0,'rgba(255,255,255,.18)');s.addColorStop(.55,'rgba(0,0,0,0)');s.addColorStop(1,'rgba(0,0,10,.78)');cx.fillStyle=s;cx.fillRect(x-r,y-r,2*r,2*r)}
  cx.restore()}
let W,H,ER,stars=[],shoot=null,last=0;
function cosSize(){const d=Math.min(devicePixelRatio||1,1.5);W=innerWidth;H=innerHeight;cv.width=W*d;cv.height=H*d;cx.setTransform(d,0,0,d,0,0);ER=Math.max(60,Math.min(Math.min(W,H)*.17,200));stars=Array.from({length:Math.round(W*H/5200)},()=>({x:rnd(0,W),y:rnd(0,H),r:rnd(.5,1.8),a:rnd(.35,1),p:rnd(0,6.28),s:rnd(.6,2.2),c:['#ffffff','#cfe4ff','#ffe9c0','#ffd0ec'][(Math.random()*4)|0]}))}
function cosmos(ts){requestAnimationFrame(cosmos);if(ts-last<33)return;last=ts;const t=ts/1000;
  cx.clearRect(0,0,W,H);
  for(const s of stars){cx.globalAlpha=s.a*(.55+.45*Math.sin(t*s.s+s.p));cx.fillStyle=s.c;cx.fillRect(s.x,s.y,s.r,s.r)}
  cx.globalAlpha=1;
  if(!shoot&&Math.random()<.012)shoot={x:rnd(W*.1,W*.8),y:rnd(0,H*.4),l:0};
  if(shoot){const k=++shoot.l/18,x=shoot.x+k*180,y=shoot.y+k*80,g=cx.createLinearGradient(x,y,x-100,y-45);g.addColorStop(0,'rgba(255,255,255,.95)');g.addColorStop(1,'rgba(255,255,255,0)');cx.strokeStyle=g;cx.lineWidth=2;cx.beginPath();cx.moveTo(x,y);cx.lineTo(x-100,y-45);cx.stroke();if(shoot.l>18)shoot=null}
  ball(W*.8,H*.16,ER,earthTex,(t*14)%512,512,'rgba(90,170,255,.6)',1);
  ball(W*.8,H*.16,ER,cloudTex,(t*24)%512,512,null,0);
  ball(W*.14,H*.11+Math.sin(t*.6)*6,ER*.4,moonTex,0,256,'rgba(225,225,255,.28)',1)}
addEventListener('resize',()=>{if(innerWidth!==W||Math.abs(innerHeight-H)>150)cosSize()});
cosSize();requestAnimationFrame(cosmos);
ready=1;frame();