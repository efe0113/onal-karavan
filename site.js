(()=>{const $=i=>document.getElementById(i),S=$('sahne'),T=$('tuval'),c=T.getContext('2d',{alpha:false}),kis=(a,b,x)=>Math.min(b,Math.max(a,x)),O=1536/2752,kucuk=innerWidth<900?'k-':'',az=matchMedia('(prefers-reduced-motion:reduce)').matches;
const I={},AD=['bos','ara','bitmis'];let w,h,k,dar,G,B={},serit,kasa,uy=1,p=0,hp=0,ilk=1;
// karavan gövdesi görüntüde 110–885 birim (900 üzerinden)
const X0=.108,X1=.985;
function olc(){k=Math.min(devicePixelRatio||1,kucuk?2:1.25);w=S.clientWidth;h=S.clientHeight;T.width=Math.round(w*k);T.height=Math.round(h*k);dar=w/h<.95||w<901;
 if(dar){const W=Math.max(w*1.9,h*.98);G={w:W,h:W*O,y:h*.5-W*O*.46}}else{const W=Math.max(w,h*.995/O),H=W*O;G={w:W,h:H,x:(w-W)/2,y:Math.max(h-H,-H*.062)}}
 for(const n of AD){const e=B[n]=document.createElement('canvas');e.width=Math.round(G.w*k);e.height=Math.round(G.h*k);const x=e.getContext('2d',{alpha:false});x.imageSmoothingQuality='high';x.drawImage(I[n],0,0,e.width,e.height);
  if(dar){const g=x.createLinearGradient(0,0,0,e.height*.13);g.addColorStop(0,'#d2d2ce');g.addColorStop(1,'#d2d2ce00');x.fillStyle=g;x.fillRect(0,0,e.width,e.height*.13);const f=x.createLinearGradient(0,e.height*.86,0,e.height);f.addColorStop(0,'#b9b9b600');f.addColorStop(1,'#b9b9b6');x.fillStyle=f;x.fillRect(0,e.height*.86,e.width,e.height*.14+1)}}
 metre();uyan()}
// şerit: sarı çelik, santim çizgileri, siyah rakam
function metre(){const H=Math.round(G.h*(dar?.075:.062)*k),bo=G.w*(X1-X0)*k,cm=bo/64;serit=document.createElement('canvas');serit.width=Math.ceil(bo+cm*3);serit.height=H;const x=serit.getContext('2d'),g=x.createLinearGradient(0,0,0,H);g.addColorStop(0,'#d99b00');g.addColorStop(.12,'#ffd23a');g.addColorStop(.42,'#ffc400');g.addColorStop(.8,'#f7b500');g.addColorStop(1,'#a87200');x.fillStyle=g;x.fillRect(0,0,serit.width,H);
 x.fillStyle='#1d2125';for(let i=0;i<=66;i++){const u=serit.width-i*cm;x.fillRect(u-.8*k,0,1.6*k,H*(i%10===0?1:i%5===0?.42:.3));for(let j=1;j<5;j++)x.fillRect(u-j*cm/5-.35*k,0,.7*k,H*.17)}
 x.font='800 '+H*.56+'px "Big Shoulders Display",sans-serif';x.textAlign='right';x.textBaseline='alphabetic';for(let i=1;i<=66;i++){if(i%10&&cm<H*.5&&i%2)continue;x.fillStyle=i%10?'#1d2125':'#c01818';x.fillText(i%10?i%10*1:i,serit.width-i*cm-2.5*k,H*.88)}
 const s=Math.round(H*(dar?3.1:2.7));kasa=document.createElement('canvas');kasa.width=s*1.2;kasa.height=s*1.12;const y=kasa.getContext('2d');y.shadowColor='#0007';y.shadowBlur=s*.07;y.shadowOffsetY=s*.03;y.fillStyle='#15181b';const yv=(a,b,c1,d,r)=>{y.beginPath();y.roundRect(a,b,c1,d,r);y.fill()};yv(s*.08,s*.06,s*.98,s*.94,[s*.3,s*.26,s*.05,s*.12]);y.shadowColor='#0000';
 let q=y.createLinearGradient(0,s*.1,0,s*.95);q.addColorStop(0,'#ffd84d');q.addColorStop(.5,'#ffc400');q.addColorStop(1,'#d89d00');y.fillStyle=q;yv(s*.15,s*.13,s*.78,s*.7,[s*.24,s*.2,s*.05,s*.07]);
 y.fillStyle='#15181b';y.beginPath();y.arc(s*.53,s*.48,s*.27,0,6.3);y.fill();q=y.createRadialGradient(s*.47,s*.4,2,s*.53,s*.48,s*.24);q.addColorStop(0,'#454c53');q.addColorStop(1,'#22272c');y.fillStyle=q;y.beginPath();y.arc(s*.53,s*.48,s*.235,0,6.3);y.fill();y.fillStyle='#ffc400';y.font='900 '+s*.19+'px "Big Shoulders Display",sans-serif';y.textAlign='center';y.textBaseline='middle';y.fillText('Önal',s*.53,s*.49);
 y.fillStyle='#ffffff55';yv(s*.22,s*.155,s*.5,s*.025,s*.02);y.fillStyle='#0c0e10';y.fillRect(s*.97,s*.84-H*.02,s*.09,H*1.04)}
const YZ=['Kasa boş geldi. Metreyi çek.','Önce yalıtım, elektrik ve su.','Sonra yatak, banyo, mutfak.','Karavanın hazır.'];let yz=-1;
function ciz(){const f=hp<.5?kis(0,1,(hp-.05)/.4):1-kis(0,1,(hp-.55)/.38),don=hp>=.5,tip=X0+(X1-X0)*f;let gx=G.x;if(dar){const m=tip*G.w-w*.62;gx=-kis(0,G.w-w,m);}
 const ox=Math.round(gx*k),oy=Math.round(G.y*k),W=T.width,H=T.height;c.setTransform(1,0,0,1,0,0);
 if(dar){c.fillStyle='#d2d2ce';c.fillRect(0,0,W,oy+2);c.fillStyle='#b9b9b6';c.fillRect(0,oy+B.bos.height-2,W,H)}
 // soldaki dilim sıradaki hâl; metre geri sararken sağdaki dilim bitmiş hâl
 const A=B[don?'ara':'ara'],D=B[don?'bitmis':'bos'],t=Math.round(ox+tip*G.w*k),bh=A.height;const dl=(b,x0,x1)=>{x0=kis(0,W,x0);x1=kis(0,W,x1);if(x1>x0)c.drawImage(b,x0-ox,0,x1-x0,bh,x0,oy,x1-x0,bh)};
 if(hp<=.05)dl(B.bos,0,W);else if(hp>=.93)dl(B.bitmis,0,W);else{dl(don&&f<=0?B.bitmis:A,0,t);dl(D,t,W)}
 // metre
 const sh=serit.height,yy=Math.round(oy+G.h*(dar?.93:.866)*k-sh/2),bas=Math.round(ox+X0*G.w*k),ge=hp<.02?0:t-bas;
 c.fillStyle='rgba(20,20,20,.22)';c.fillRect(bas,yy+sh,Math.max(0,ge),Math.round(5*k));if(ge>2)c.drawImage(serit,serit.width-ge,0,ge,sh,bas,yy,ge,sh);
 if(ge>2){c.fillStyle='#8f969c';c.fillRect(t-2*k,yy-sh*.1,7*k,sh*1.45);c.fillStyle='#d6dbdf';c.fillRect(t-2*k,yy-sh*.1,2.4*k,sh*1.45);
  if(hp>.05&&hp<.93){const g=c.createLinearGradient(0,oy,0,yy);g.addColorStop(0,'rgba(255,196,0,0)');g.addColorStop(.2,'rgba(255,196,0,.95)');c.fillStyle=g;c.fillRect(t-1.5*k,oy+G.h*.16*k,3*k,yy-oy-G.h*.16*k)}}
 c.drawImage(kasa,Math.round(bas-kasa.width*.885),Math.round(yy+sh-kasa.height*.835));
 const n=hp<.05?0:hp<.5?1:hp<.9?2:3;if(n!==yz){yz=n;$('asama').textContent=YZ[n]}}
let son=0;function kare(t){const dt=Math.min(3,(t-son)/16.7||1);son=t;const r=$('atolye').getBoundingClientRect();p=kis(0,1,-r.top/(r.height-h));const d=p-hp;hp+=az||ilk||Math.abs(d)<.0004?d:d*(1-Math.pow(.86,dt));ilk=0;if(r.bottom<0||document.hidden){uy=1;return}ciz();if(hp!==p)requestAnimationFrame(kare);else uy=1}
function uyan(){if(uy&&B.bos){uy=0;son=performance.now()-16;requestAnimationFrame(kare)}}
// ---- iş emri: kesitte bölüm işaretleme, marangoz kalemi gibi çift tur çizgi ----
const PR=[['Yatak','yatak ve döşeme',163,176,152,152],['Dolap','dolap ve mobilya',317,142,89,186],['Banyo','banyo ve su tesisatı',411,142,82,186],['Mutfak','mutfak ve LPG',497,142,122,186],['Oturma köşesi','oturma köşesi döşemesi',624,142,222,186],['Alt takım','ısıtma, akü ve elektrik',300,334,390,46]],sec=new Set([2,5]),ns='http://www.w3.org/2000/svg';
PR.forEach(([ad,,x,y,g,b],i)=>{const e=document.createElementNS(ns,'g'),s=(n)=>{let r=((i*37+n*53)%7)-3;return r*.8},d='M'+(x+4+s(1))+' '+(y+3+s(2))+'L'+(x+g+s(3))+' '+(y+s(4))+'L'+(x+g-2+s(5))+' '+(y+b+s(6))+'L'+(x+s(7))+' '+(y+b-1+s(8))+'L'+(x+1+s(9))+' '+(y-3+s(10))+'L'+(x+g*.4)+' '+(y+1+s(11));
 e.setAttribute('role','checkbox');e.setAttribute('tabindex','0');e.setAttribute('aria-label',ad);e.innerHTML='<rect x="'+x+'" y="'+y+'" width="'+g+'" height="'+b+'"/><path class="alt" pathLength="1" d="'+d+'"/><path pathLength="1" d="'+d+'"/>';const f=()=>{sec.has(i)?sec.delete(i):sec.add(i);yaz()};e.onclick=f;e.onkeydown=v=>{if(v.key===' '||v.key==='Enter'){v.preventDefault();f()}};$('cizgi').append(e)});
const ek=document.querySelectorAll('#tur input');ek.forEach(r=>r.onchange=yaz);
function yaz(){[...$('cizgi').children].forEach((e,i)=>e.setAttribute('aria-checked',sec.has(i)));const L=[...sec].sort().map(i=>PR[i][1]),t=[...ek].findIndex(r=>r.checked),l=L.length>1?L.slice(0,-1).join('; ')+' ve ayrıca '+L.at(-1):L[0];
 $('cumle').textContent=t===2?'Merhaba, sıfırdan karavan yaptırmak istiyorum. '+(L.length?'Benim için önemli olan: '+l+'. ':'')+'Ne zaman konuşalım?':'Merhaba, '+['çekme','moto'][t]+' karavanım var. '+(L.length?'Yapılacak iş: '+l+'. ':'Genel bakım istiyorum. ')+'Ne zaman getireyim?'}
yaz();
$('kopya').onclick=async()=>{const m=$('cumle').textContent;try{await navigator.clipboard.writeText(m)}catch{const t=document.createElement('textarea');t.value=m;document.body.append(t);t.select();document.execCommand('copy');t.remove()}$('kopya').textContent='Kopyalandı';setTimeout(()=>$('kopya').textContent='Mesajı kopyala',1800)};
{const q=Object.fromEntries(new Intl.DateTimeFormat('en-GB',{timeZone:'Europe/Istanbul',weekday:'short',hour:'2-digit',minute:'2-digit',hour12:false}).formatToParts(new Date).map(a=>[a.type,a.value])),s=+q.hour+q.minute/60,g=q.weekday,b=g==='Fri'?8.5:8;$('acik').textContent=g==='Sun'?'Bugün kapalıyız, yarın 8.00’de açıyoruz.':s<b?'Bugün '+(b===8?'8.00’de':'8.30’da')+' açıyoruz.':s<18.5?'Atölye açık, 18.30’a kadar.':g==='Sat'?'Kapandık, pazartesi 8.00’de açıyoruz.':'Kapandık, yarın '+(g==='Thu'?'8.30’da':'8.00’de')+' açıyoruz.'}
if(kucuk)addEventListener('load',()=>{const e=$('kesit');e.scrollLeft=(e.scrollWidth-e.clientWidth)*.45});
let pw=innerWidth;addEventListener('scroll',uyan,{passive:true});addEventListener('resize',()=>{if(B.bos&&(innerWidth>900||innerWidth!==pw)){ilk=1;olc()}pw=innerWidth});document.addEventListener('visibilitychange',uyan);
Promise.all([...AD.map(n=>new Promise(o=>{const i=new Image;i.onload=()=>{I[n]=i;o()};i.src='img/'+kucuk+n+'.webp'})),document.fonts.load('900 40px "Big Shoulders Display"','Önal 0123')]).then(()=>{olc();window.__ok=window.__tam=1});
})();
