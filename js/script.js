const IMG={
 "proposal": "images/proposal.jpg",
 "bottles": "images/bottles.jpg",
 "hero": "images/background.jpg",
 "table": "images/table.jpg",
 "shower1": "images/shower1.jpg",
 "shower2": "images/shower2.jpg",
 "plate": "images/plate.jpg",
 "shower3": "images/shower3.jpg",
 "garden": "images/garden.jpg"
};
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const RM=matchMedia('(prefers-reduced-motion:reduce)').matches;
$$('img[data-i]').forEach(i=>i.src=IMG[i.dataset.i]);
$('#yr').textContent=new Date().getFullYear();

/* mobile menu */
const burger=$('#burger'),menu=$('#menu');
function tog(o){menu.classList.toggle('open',o);burger.setAttribute('aria-expanded',o);burger.setAttribute('aria-label',o?'Close menu':'Open menu');document.body.style.overflow=o?'hidden':''}
burger.onclick=()=>tog(!menu.classList.contains('open'));
$$('a',menu).forEach(a=>a.onclick=()=>tog(false));
addEventListener('keydown',e=>{if(e.key==='Escape'&&menu.classList.contains('open')){tog(false);burger.focus()}});

/* reveal + parallax + active nav */
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.12});
$$('.rv').forEach(el=>io.observe(el));
const hi=$('.hero img');
if(!RM)addEventListener('scroll',()=>{const y=scrollY;if(y<innerHeight)hi.style.transform=`translateY(${y*.12}px)`},{passive:true});
const so=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)$$('.vnav a').forEach(a=>a.classList.toggle('on',a.getAttribute('href')==='#'+e.target.id))}),{rootMargin:'-45% 0px -50% 0px'});
$$('main section').forEach(s=>so.observe(s));

/* gallery + lightbox */
const G=[['proposal','Heart-shaped rose arch proposal set-up'],['table','Birthday table with florals and gold chargers'],['shower2','Styled baby shower table with floral runner'],['bottles','Little Explorer themed bottle labels'],['garden','Garden dining under white canopy'],['plate','Baby shower place setting'],['shower3','Balloon garland baby shower backdrop'],['shower1','Baby shower table and balloon arch']];
const gg=$('#gg');
G.forEach(([k,a],i)=>{const b=document.createElement('button');b.setAttribute('aria-label','Open image '+(i+1)+': '+a);b.innerHTML=`<img src="${IMG[k]}" alt="${a}" loading="lazy">`;b.onclick=()=>open(i);gg.append(b)});
const lb=$('#lb'),lbi=$('#lbi');let cur=0,last=null;
function show(i){cur=(i+G.length)%G.length;lbi.src=IMG[G[cur][0]];lbi.alt=G[cur][1];$('#lbc').textContent=(cur+1)+' / '+G.length}
function open(i){last=document.activeElement;show(i);lb.classList.add('open');document.body.style.overflow='hidden';$('.x',lb).focus()}
function close(){lb.classList.remove('open');document.body.style.overflow='';last&&last.focus()}
$('.x',lb).onclick=close;$('.p',lb).onclick=()=>show(cur-1);$('.n',lb).onclick=()=>show(cur+1);
lb.onclick=e=>{if(e.target===lb)close()};
addEventListener('keydown',e=>{if(!lb.classList.contains('open'))return;if(e.key==='Escape')close();if(e.key==='ArrowLeft')show(cur-1);if(e.key==='ArrowRight')show(cur+1);
 if(e.key==='Tab'){const f=$$('button',lb),a=f[0],z=f[f.length-1];if(e.shiftKey&&document.activeElement===a){e.preventDefault();z.focus()}else if(!e.shiftKey&&document.activeElement===z){e.preventDefault();a.focus()}}});
let tx=0;lb.addEventListener('touchstart',e=>tx=e.touches[0].clientX,{passive:true});lb.addEventListener('touchend',e=>{const d=e.changedTouches[0].clientX-tx;if(Math.abs(d)>50)show(cur+(d<0?1:-1))});

/* testimonials: PLACEHOLDER copy, replace with real client quotes */
const T=[['The team turned our living room into a dream proposal set-up. Every detail was exactly how I imagined it.','Client name','Proposal'],['The tablescape was the talk of the evening. Our guests kept asking who styled it.','Client name','40th birthday dinner'],['Calm, organised and so creative. The baby shower looked beautiful and we did not have to lift a finger.','Client name','Baby shower'],['Professional from the first call to the final clear-up. Our team dinner felt properly special.','Client name','Corporate dinner']];
const tq=$('#tq'),tc=$('#tc'),td=$('#td');let ti=0,timer;
T.forEach((_,i)=>{const b=document.createElement('button');b.setAttribute('aria-label','Testimonial '+(i+1));b.onclick=()=>{go(i);auto()};td.append(b)});
function go(i){ti=i;const set=()=>{tq.textContent='\u201C'+T[i][0]+'\u201D';tc.innerHTML='';tc.append(T[i][1]);const s=document.createElement('small');s.textContent=T[i][2];tc.append(s);$$('button',td).forEach((b,j)=>b.setAttribute('aria-current',j===i))};
 if(RM||!tq.textContent){set();return}tq.classList.add('out');setTimeout(()=>{set();tq.classList.remove('out')},450)}
function auto(){clearInterval(timer);if(!RM)timer=setInterval(()=>go((ti+1)%T.length),7000)}
go(0);auto();

/* service links preselect event type */
$$('.more').forEach(a=>a.addEventListener('click',()=>{$('#type').value=a.dataset.type}));

/* form: validates, then hands off to WhatsApp (no backend, so no fake "sent" state) */
const form=$('#form'),st=$('#status'),send=$('#send');
const rules={name:v=>v.trim().length>=2||'Enter your full name.',phone:v=>/^[+()\d\s-]{7,}$/.test(v.trim())||'Enter a valid phone number.',email:v=>/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(v.trim())||'Enter a valid email address.',type:v=>!!v||'Choose an event type.',msg:v=>v.trim().length>=10||'Tell us a little more (at least 10 characters).'};
const d=$('#date');d.min=new Date().toISOString().slice(0,10);
form.addEventListener('submit',e=>{
 e.preventDefault();st.className='';st.textContent='';let ok=true,first=null;
 $$('.f',form).forEach(f=>{const el=$('input,select,textarea',f),err=$('.err',f);let r=rules[el.name]?rules[el.name](el.value):true;
  if(el.name==='date'&&el.value&&el.value<d.min)r='Pick a date in the future.';
  if(el.name==='guests'&&el.value&&(+el.value<1||+el.value>2000))r='Enter a number between 1 and 2000.';
  const bad=r!==true;err.textContent=bad?r:'';el.setAttribute('aria-invalid',bad);if(bad){ok=false;first=first||el}});
 if(!ok){first.focus();st.className='bad';st.textContent='Please fix the highlighted fields.';return}
 const v=Object.fromEntries(new FormData(form));
 const text=`Hi Petit Cherished Moments, my name is ${v.name}.\n\nI'd like to book an event.\nPhone: ${v.phone}\nEmail: ${v.email}\nEvent: ${v.type}\nDate: ${v.date||'TBC'}\nLocation: ${v.loc||'TBC'}\nGuests: ${v.guests||'TBC'}\n\n${v.msg}`;
 const wa='https://wa.me/254731421670?text='+encodeURIComponent(text);
 const mail='mailto:petitandayi@yahoo.com?subject='+encodeURIComponent('Event inquiry: '+v.type)+'&body='+encodeURIComponent(text);
 send.disabled=true;send.textContent='Opening WhatsApp\u2026';
 const w=window.open(wa,'_blank');
 if(w)w.opener=null;
 setTimeout(()=>{send.disabled=false;send.textContent='Send via WhatsApp';st.className=w?'ok':'bad';
  st.innerHTML='';const a=document.createElement('a');a.href=wa;a.target='_blank';a.rel='noopener';a.textContent='WhatsApp';const b=document.createElement('a');b.href=mail;b.textContent='email';
  if(w)st.append('WhatsApp opened with your details. Press send there to complete your inquiry. Nothing is sent until you do. Prefer using this link? ',a,' or ',b,'.');
  else st.append('Your browser blocked the WhatsApp window. Open ',a,' or send by ',b,'.')},700);
});
