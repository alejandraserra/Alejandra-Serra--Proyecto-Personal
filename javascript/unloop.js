/* Funcionamiento de UNLOOP */
{
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const norm=s=>String(s).toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g,'').replace(/[^a-z0-9]+/g,' ').trim();
window.__guest=(()=>{try{return sessionStorage.getItem('unloop.in')==='guest'}catch(e){return false}})();
const GMEM=new Map(),GK=k=>!/^unloop\.(accounts|user|sp\.)/.test(k);
const store={get(k,d){if(window.__guest&&GK(k))return GMEM.has(k)?GMEM.get(k):d;try{const v=localStorage.getItem(k);return v?JSON.parse(v):d}catch(e){return d}},set(k,v){if(window.__guest&&GK(k)){GMEM.set(k,v);return}try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}};
const COL={nar:'#FF7D00',ama:'#EEC800',rosa:'#FF0EB8',lila:'#A43BF1',azul:'#2037DC'};

/* ---------- genre map: key: [label, x, y] ---------- */
const G={pop:['Pop',50,45],indiepop:['Indie pop',40,38],latinpop:['Pop latino',60,52],kpop:['K-pop',58,36],citypop:['City pop',48,26],disco:['Disco',62,30],house:['House',72,24],electronica:['Electrónica',82,16],techno:['Techno',92,26],ambient:['Ambient',88,6],reggaeton:['Reggaetón',72,58],trap:['Trap',82,68],hiphop:['Hip hop',72,78],rnb:['R&B',58,70],afro:['Afrobeats',64,64],soul:['Soul',46,80],funk:['Funk',56,88],jazz:['Jazz',34,90],bossa:['Bossa nova',22,80],salsa:['Salsa',90,76],cumbia:['Cumbia',90,52],indierock:['Indie rock',32,30],rock:['Rock',22,24],punk:['Punk',14,14],metal:['Metal',6,6],folk:['Folk',24,48],cantautor:['Cantautor',30,60],flamenco:['Flamenco',14,66],chanson:['Chanson',38,64],clasica:['Clásica',6,38]};

/* ---------- catalogue: name | genres | song | language | energy 1-3 ---------- */
const RAW=`Taylor Swift|pop|Anti-Hero|en|2
Dua Lipa|pop,disco|Levitating|en|3
Harry Styles|pop|As It Was|en|2
Billie Eilish|pop,indiepop|bad guy|en|2
Olivia Rodrigo|pop,rock|good 4 u|en|3
The Weeknd|pop,rnb|Blinding Lights|en|3
Ariana Grande|pop,rnb|7 rings|en|2
Sabrina Carpenter|pop|Espresso|en|2
Charli xcx|pop,electronica|360|en|3
Lorde|indiepop|Royals|en|2
Lana Del Rey|indiepop|Summertime Sadness|en|1
Clairo|indiepop|Sofia|en|1
Rosalía|flamenco,latinpop|Malamente|es|2
Aitana|pop,latinpop|Mon Amour|es|2
Shakira|latinpop|Hips Don't Lie|es|3
Karol G|reggaeton|TQG|es|3
Bad Bunny|reggaeton,trap|Tití Me Preguntó|es|3
J Balvin|reggaeton|Mi Gente|es|3
Feid|reggaeton|Feliz Cumpleaños Ferxxo|es|2
Rauw Alejandro|reggaeton|Todo de Ti|es|3
Quevedo|reggaeton,trap|Columbia|es|2
Bizarrap|trap,electronica|Quevedo: Bzrp Music Sessions, Vol. 52|es|3
Duki|trap|Goteo|es|3
Myke Towers|reggaeton|LALA|es|3
C. Tangana|latinpop,flamenco|Tú Me Dejaste De Querer|es|2
Bad Gyal|reggaeton,trap|Fiebre|es|3
Trueno|hiphop|Dance Crip|es|3
Calle 13|hiphop,latinpop|Latinoamérica|es|2
Rels B|trap,rnb|cómo dormiste?|es|1
Sen Senra|indiepop,rnb|Ya No Te Hago Falta|es|1
Nathy Peluso|rnb,trap|Sana Sana|es|3
Anitta|latinpop,reggaeton|Envolver|es|3
Amaia|indiepop,cantautor|Así Bailaba|es|1
Kendrick Lamar|hiphop|HUMBLE.|en|3
Drake|hiphop,rnb|Hotline Bling|en|2
Travis Scott|hiphop,trap|SICKO MODE|en|3
Tyler, The Creator|hiphop|EARFQUAKE|en|2
Doja Cat|hiphop,pop|Say So|en|3
Little Simz|hiphop|Introvert|en|3
Doechii|hiphop|Anxiety|en|3
SZA|rnb|Kill Bill|en|2
Frank Ocean|rnb|Pink + White|en|1
Daniel Caesar|rnb,soul|Best Part|en|1
H.E.R.|rnb|Focus|en|1
Steve Lacy|rnb,funk|Bad Habit|en|2
Burna Boy|afro|Last Last|en|3
Wizkid|afro|Essence|en|2
Rema|afro|Calm Down|en|2
Tems|afro,rnb|Free Mind|en|1
Fela Kuti|afro,funk,jazz|Water No Get Enemy|en|3
Ibeyi|soul,afro|River|en|2
Amy Winehouse|soul,jazz|Back to Black|en|2
Aretha Franklin|soul|Respect|en|3
Marvin Gaye|soul|What's Going On|en|2
Erykah Badu|soul,rnb|On & On|en|2
Michael Kiwanuka|soul,folk|Cold Little Heart|en|1
Leon Bridges|soul|Coming Home|en|1
Stevie Wonder|soul,funk|Superstition|en|3
James Brown|funk|I Got You (I Feel Good)|en|3
Prince|funk,pop|Kiss|en|3
Parliament|funk|Flash Light|en|3
Vulfpeck|funk|Dean Town|instr|3
Khruangbin|funk,soul|Maria También|instr|2
Miles Davis|jazz|So What|instr|1
John Coltrane|jazz|Giant Steps|instr|2
Nina Simone|jazz,soul|Feeling Good|en|2
Kamasi Washington|jazz|Truth|instr|2
Norah Jones|jazz,pop|Don't Know Why|en|1
Chet Baker|jazz|My Funny Valentine|en|1
Mulatu Astatke|jazz,afro|Yègellé Tezeta|instr|2
Floating Points|electronica,jazz|Silhouettes (I, II & III)|instr|1
Antônio Carlos Jobim|bossa|Águas de Março|pt|1
João Gilberto|bossa|Chega de Saudade|pt|1
Caetano Veloso|bossa,cantautor|Sozinho|pt|1
Gilberto Gil|bossa|Aquele Abraço|pt|2
Seu Jorge|bossa|Carolina|pt|2
Rodrigo Amarante|bossa,folk|Tuyo|es|1
Celia Cruz|salsa|La Vida Es Un Carnaval|es|3
Héctor Lavoe|salsa|El Cantante|es|3
Rubén Blades|salsa|Pedro Navaja|es|2
Buena Vista Social Club|salsa,bossa|Chan Chan|es|1
Los Ángeles Azules|cumbia|Nunca Es Suficiente|es|2
Bomba Estéreo|cumbia,electronica|Soy Yo|es|3
Natalia Lafourcade|cantautor,folk|Hasta la Raíz|es|1
Mon Laferte|cantautor,latinpop|Tu Falta de Querer|es|1
Jorge Drexler|cantautor|Todo se transforma|es|1
Joan Manuel Serrat|cantautor|Mediterráneo|es|1
Rozalén|cantautor,pop|La puerta violeta|es|1
Camarón de la Isla|flamenco|Como el Agua|es|2
Paco de Lucía|flamenco|Entre Dos Aguas|instr|2
Niña Pastori|flamenco|Cai|es|2
María José Llergo|flamenco|Niña de las dunas|es|1
Vetusta Morla|indierock|Copenhague|es|2
Love of Lesbian|indierock,indiepop|Club de fans de John Boy|es|2
Carolina Durante|punk,indierock|Cayetano|es|3
La Casa Azul|indiepop,disco|La Revolución Sexual|es|3
Arctic Monkeys|indierock|Do I Wanna Know?|en|2
The Strokes|indierock|Last Nite|en|3
Tame Impala|indierock,indiepop|The Less I Know the Better|en|2
Phoebe Bridgers|folk,indierock|Motion Sickness|en|1
Mitski|indierock|Nobody|en|2
boygenius|indierock|Not Strong Enough|en|2
Radiohead|rock,electronica|Karma Police|en|1
Fleetwood Mac|rock,pop|Dreams|en|1
Queen|rock|Bohemian Rhapsody|en|3
Led Zeppelin|rock|Whole Lotta Love|en|3
Nirvana|rock,punk|Smells Like Teen Spirit|en|3
The Clash|punk|London Calling|en|3
Ramones|punk|Blitzkrieg Bop|en|3
IDLES|punk|Never Fight a Man With a Perm|en|3
Fontaines D.C.|punk,indierock|Starburster|en|3
Metallica|metal|Master of Puppets|en|3
Black Sabbath|metal|Paranoid|en|3
Gojira|metal|Stranded|en|3
Deftones|metal,rock|Change (In the House of Flies)|en|2
Bob Dylan|folk|Like a Rolling Stone|en|2
Joni Mitchell|folk|A Case of You|en|1
Bon Iver|folk,indiepop|Skinny Love|en|1
Fleet Foxes|folk|White Winter Hymnal|en|1
Sufjan Stevens|folk|Mystery of Love|en|1
Nick Drake|folk|Pink Moon|en|1
Daft Punk|house,disco,electronica|One More Time|en|3
Fred again..|house,electronica|Delilah (pull me out of this)|en|3
Disclosure|house|Latch|en|3
Peggy Gou|house|(It Goes Like) Nanana|en|3
Kaytranada|house,rnb|10%|en|3
Jeff Mills|techno|The Bells|instr|3
Kraftwerk|electronica|The Model|en|2
Aphex Twin|electronica,ambient|Avril 14th|instr|1
Four Tet|electronica|Baby|instr|2
Stromae|electronica,chanson,pop|Alors on danse|fr|3
Brian Eno|ambient|An Ending (Ascent)|instr|1
Nils Frahm|ambient,clasica|Says|instr|1
Ólafur Arnalds|ambient,clasica|Saman|instr|1
Max Richter|clasica,ambient|On the Nature of Daylight|instr|1
Ludovico Einaudi|clasica|Nuvole Bianche|instr|1
Erik Satie|clasica|Gymnopédie n.º 1|instr|1
Johann Sebastian Bach|clasica|Suite para violonchelo n.º 1|instr|1
Chic|disco,funk|Le Freak|en|3
Donna Summer|disco|I Feel Love|en|3
Bee Gees|disco|Stayin' Alive|en|3
Jessie Ware|disco,pop|Free Yourself|en|3
Róisín Murphy|disco,electronica|Overpowered|en|3
NewJeans|kpop|Super Shy|ko|3
BTS|kpop|Dynamite|en|3
BLACKPINK|kpop|DDU-DU DDU-DU|ko|3
Mariya Takeuchi|citypop|Plastic Love|ja|2
Tatsuro Yamashita|citypop|Ride on Time|ja|3
Miki Matsubara|citypop|Mayonaka no Door (Stay With Me)|ja|2
Fujii Kaze|citypop,pop|Shinunoga E-Wa|ja|2
Édith Piaf|chanson|La Vie en rose|fr|1
Serge Gainsbourg|chanson|Je t'aime... moi non plus|fr|1
Christine and the Queens|chanson,pop|Tilted|fr|2
Angèle|chanson,pop|Balance ton quoi|fr|2
Ali Farka Touré|folk,afro|Diaraby|otros|1`;
const ART=RAW.split('\n').map((l,i)=>{const [n,g,s,l2,e]=l.split('|');return {id:i,n,g:g.split(','),s,l:l2,e:+e,k:norm(n)}});
const BYK=new Map(ART.map(a=>[a.k,a]));

/* ---------- state ---------- */
const S={seeds:[],genres:[],energy:0,langs:[],adv:2,fileTop:[],seen:new Set(),res:null};
Object.assign(S,store.get('unloop.answers',{}));S.seen=new Set();
const save=()=>store.set('unloop.answers',{seeds:S.seeds,genres:S.genres,energy:S.energy,langs:S.langs,adv:S.adv,fileTop:S.fileTop});
let saved=store.get('unloop.saved',[]);

/* Excel compartido: dirección de la app web de Google Apps Script (ver google-sheets/README.md). Vacío = solo se guarda en este navegador. */
const SHEET_URL='https://script.google.com/macros/s/AKfycbxsc_37NDgEqKGDcWOwIb7R2OBt4YHC7UUwbrsBy3sSrK7fN_iFwYJVt1O_7JrJZCNASA/exec';
/* La dirección con mayúsculas es la buena: si se entra con otra, se redirige */
const CANON='https://alejandraserra.github.io/Alejandra-Serra--Proyecto-Personal/';
if(location.hostname==='alejandraserra.github.io'&&location.pathname.toLowerCase().startsWith('/alejandra-serra--proyecto-personal')&&location.pathname!=='/Alejandra-Serra--Proyecto-Personal/'){location.replace(CANON+location.search+location.hash)}
/* ---------- intro balls + cuenta obligatoria ---------- */
const intro=$('#intro');
const ss={get(k){try{return sessionStorage.getItem(k)}catch(e){return null}},set(k,v){try{sessionStorage.setItem(k,v)}catch(e){}}};
let ACC=store.get('unloop.accounts',{}), ME=ACC[store.get('unloop.user','')]||null;
let KNOWN=store.get('unloop.known',[])||[];
const COLS=[['nombre','Nombre'],['email','Email'],['edad','Edad'],['app','App de música'],['horas','Música al día'],['generos_fav','Géneros favoritos'],['registro','Cómo se registró'],['spotify_top','Top artistas de Spotify'],['spotify_canciones','Top canciones de Spotify'],['historial_top','Top del historial subido'],['alta','Fecha de registro'],['ultimo_acceso','Último acceso'],['accesos','Nº de accesos'],['enc_artistas','Encuesta · artistas'],['enc_generos','Encuesta · géneros'],['enc_energia','Encuesta · energía'],['enc_idiomas','Encuesta · idiomas'],['enc_distancia','Encuesta · distancia'],['res_familiar','Resultados · Familiar'],['res_crossover','Resultados · Crossover'],['res_out','Resultados · Out of Comfort'],['indice_bucle','Índice de bucle'],['mood','Playlist mood'],['mi_lista','Mi lista'],['conocidos','Ya los conocía'],['guardado_en','Guardado en']];
let dbP=null;function getDB(){if(!dbP)dbP=Promise.race([(async()=>{try{return (window.claude&&claude.use)?await claude.use('db'):null}catch(e){return null}})(),new Promise(r=>setTimeout(()=>r(null),9000))]);return dbP}
setTimeout(getDB,0);
const nowS=()=>new Date().toLocaleString('es-ES',{dateStyle:'short',timeStyle:'short'});
async function uid(email){const t=email.trim().toLowerCase();try{const d=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(t));return 'u'+[...new Uint8Array(d)].slice(0,10).map(b=>b.toString(16).padStart(2,'0')).join('')}catch(e){return 'u'+Math.abs(hash(t)).toString(16)}}
async function passKey(email,p){const d=await crypto.subtle.digest('SHA-256',new TextEncoder().encode('unloop|'+email.trim().toLowerCase()+'|'+p));return [...new Uint8Array(d)].map(b=>b.toString(16).padStart(2,'0')).join('')}
async function sheetLogin(id,k){if(!SHEET_URL)return {err:'off'};try{const ctl=new AbortController(),t=setTimeout(()=>ctl.abort(),12000);const r=await fetch(SHEET_URL+'?login='+encodeURIComponent(id)+'&k='+encodeURIComponent(k),{signal:ctl.signal});clearTimeout(t);const d=await r.json();if('users' in d&&!('login' in d))return {err:'old'};return d}catch(e){return {err:'net'}}}
function keepLocal(){ACC[ME.id]=ME;store.set('unloop.accounts',ACC);store.set('unloop.user',ME.id)}
let wq=Promise.resolve();
function sheetSend(){if(!SHEET_URL||!ME||window.__guest)return;const rec=Object.assign({},ME);delete rec.gen_keys;try{fetch(SHEET_URL,{method:'POST',mode:'no-cors',headers:{'Content-Type':'text/plain;charset=utf-8'},body:JSON.stringify(rec)}).catch(()=>{})}catch(e){}}
function dbWrite(full){sheetSend();const rec=Object.assign({},ME);delete rec.id;wq=wq.then(async()=>{const db=await getDB();if(!db)return;const ref=db.doc('registros/'+ME.id);
  try{if(full)throw 0;await ref.update(rec)}catch(e){try{rec.guardado_en='Base de datos';await ref.set(rec);if(ME.guardado_en!=='Base de datos'){ME.guardado_en='Base de datos';keepLocal()}}catch(e2){}}})}
function push(f){if(!ME||window.__guest)return;Object.assign(ME,f);keepLocal();dbWrite(false)}
(function(){
  const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
  if(window.__guest){intro.remove();$('#gate').remove();return}
  if(ME&&ss.get('unloop.in')===ME.id){intro.remove();$('#gate').remove();return}
  const balls=(first)=>{const w=innerWidth,h=innerHeight,cols=w<600?5:Math.max(5,Math.ceil(w/Math.max(1,h/5))),rows=w<600?Math.max(5,Math.ceil(h/(w/5))):5,cell=Math.max(w/cols,h/rows);intro.style.setProperty('--c',cols);intro.style.setProperty('--rows',rows);intro.style.setProperty('--bubble-size',cell+'px');const pal=['#2037DC','#A43BF1','#FF0EB8','#FF7D00','#EEC800'],offset=[0,2,0,1,1];let html='';for(let r=0;r<rows;r++)for(let c=0;c<cols;c++){const t=Math.max(0,Math.min(4,Math.round(c/Math.max(1,cols-1)*4+offset[r%offset.length]))),a=pal[Math.min(4,t)],b=pal[Math.min(4,t+1)];html+='<i style="--delay:'+(reduce?0:((r*cols+c)%9)*14)+'ms;background:radial-gradient(circle at 30% 28%,'+a+','+b+')"></i>'}intro.innerHTML=html;};let introSizeTimer;addEventListener('resize',()=>{clearTimeout(introSizeTimer);introSizeTimer=setTimeout(()=>{if(intro.isConnected&&!intro.classList.contains('out'))balls(false)},120)});  balls(true);document.body.classList.add('gated');setTimeout(()=>{if(intro.isConnected)intro.classList.add('out')},1650);
  const gate=$('#gate');
  $('#r-gen').innerHTML=['pop','reggaeton','indiepop','rock','hiphop','trap','electronica','rnb','latinpop','flamenco','jazz','kpop'].map(k=>`<button type="button" data-k="${k}" aria-pressed="false">${G[k][0]}</button>`).join('');
  $('#r-gen').addEventListener('click',e=>{const b=e.target.closest('[data-k]');if(!b)return;const on=b.getAttribute('aria-pressed')==='true';if(!on&&$$('#r-gen [aria-pressed=true]').length>=3){$('#gstat').textContent='Puedes elegir hasta 3 géneros.';return}b.setAttribute('aria-pressed',!on);$('#gstat').textContent=''});
  const tab=t=>{$$('.gtabs button').forEach(b=>b.setAttribute('aria-selected',b.dataset.gt===t));$('#greg').hidden=t!=='reg';$('#glog').hidden=t!=='log';$('#gstat').textContent='';(t==='reg'?$('#r-nombre'):$('#l-email')).focus()};
  $$('.gtabs button').forEach(b=>b.addEventListener('click',()=>tab(b.dataset.gt)));
  $$('[data-gt-go]').forEach(b=>b.addEventListener('click',()=>tab(b.dataset.gtGo)));
  const showWho=()=>{$('#gwho').hidden=false;$('#gforms').hidden=true;$('#gname').textContent=ME.nombre;$('#gtit').textContent='¡Hola de nuevo!';$('#gsub').textContent='Entra con tu cuenta o cambia de persona.';$('#gcont').focus()};
  $('#gother').addEventListener('click',()=>{$('#gwho').hidden=true;$('#gforms').hidden=false;$('#gtit').textContent='Break the listening loop.';$('#gsub').textContent='Entra para guardar tus encuestas y recibir recomendaciones a tu medida.'});
  const enter=(first)=>{ss.set('unloop.in',ME.id);gate.hidden=true;intro.classList.add('out');document.body.classList.remove('gated');setTimeout(()=>{intro.remove();gate.remove()},950);
    if(!first)push({ultimo_acceso:nowS(),accesos:(+ME.accesos||0)+1});
    if(ME.generos_fav&&!S.genres.length){S.genres=ME.gen_keys||[];save()}
    $('#fmuser').textContent='Hola, '+ME.nombre;location.hash=location.hash||'#inicio'};
  $('#gcont').addEventListener('click',()=>enter(false));
  $('#gguest').addEventListener('click',()=>{window.__guest=true;ME=null;ss.set('unloop.in','guest');Object.assign(S,{seeds:[],genres:[],energy:0,langs:[],adv:2,fileTop:[],res:null});saved=[];moodList=[];
    gate.hidden=true;intro.classList.add('out');document.body.classList.remove('gated');setTimeout(()=>{intro.remove();gate.remove()},950);guestUI();location.hash=location.hash||'#inicio';route()});
  const okMail=v=>/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);
  $('#greg').addEventListener('submit',async e=>{e.preventDefault();const st=$('#gstat');const n=$('#r-nombre').value.trim(),m=$('#r-email').value.trim();
    if(!n){st.textContent='Escribe tu nombre.';$('#r-nombre').focus();return}if(!okMail(m)){st.textContent='Escribe un email válido.';$('#r-email').focus();return}
    const pw=$('#r-pass').value;if(pw.length<6){st.textContent='La contraseña necesita al menos 6 caracteres.';$('#r-pass').focus();return}
    if(!$('#r-ok').checked){st.textContent='Para entrar tienes que aceptar que guardemos tus datos.';return}
    const gk=$$('#r-gen [aria-pressed=true]').map(b=>b.dataset.k);
    ME={id:await uid(m),clave:await passKey(m,pw),nombre:n,email:m.toLowerCase(),edad:$('#r-edad').value,app:$('#r-app').value,horas:$('#r-horas').value,generos_fav:gk.map(k=>G[k][0]).join(', '),gen_keys:gk,registro:'Formulario',alta:nowS(),ultimo_acceso:nowS(),accesos:1,guardado_en:'Este navegador'};
    keepLocal();e.submitter&&(e.submitter.disabled=true);st.textContent='Creando tu cuenta…';dbWrite(true);await Promise.race([wq,new Promise(r=>setTimeout(r,4000))]);enter(true)});
  $('#glog').addEventListener('submit',async e=>{e.preventDefault();const st=$('#gstat'),m=$('#l-email').value.trim(),pw=$('#l-pass').value;if(!okMail(m)){st.textContent='Escribe un email válido.';$('#l-email').focus();return}
    if(!pw){st.textContent='Escribe tu contraseña.';$('#l-pass').focus();return}
    const id=await uid(m),k=await passKey(m,pw),loc=ACC[id];
    if(loc&&loc.clave){if(loc.clave===k){ME=loc;keepLocal();enter(false)}else{st.textContent='La contraseña no es correcta.';$('#l-pass').select()}return}
    st.textContent='Buscando tu cuenta…';const btn=e.submitter;if(btn)btn.disabled=true;const d=await sheetLogin(id,k);if(btn)btn.disabled=false;
    if(d.login==='ok'&&d.user){ME=Object.assign({},loc||{},d.user,{id,clave:k});keepLocal();dbWrite(false);enter(false);return}
    if(d.login==='bad'){st.textContent='La contraseña no es correcta.';$('#l-pass').select();return}
    if(loc){ME=Object.assign(loc,{clave:k});keepLocal();dbWrite(false);enter(false);return}
    st.textContent=d.login==='none'?'No hay ninguna cuenta con ese email. Créala en «Regístrate» (también ahí eliges tu contraseña).':d.err==='old'?'La hoja de registros todavía no tiene el inicio de sesión activado (hay que actualizar el script).':'No se ha podido comprobar tu cuenta. Revisa la conexión y vuelve a probar.'});
  setTimeout(()=>{gate.hidden=false;if(ME)showWho();else $('#gmail').focus()},reduce?0:1100);
})();
if(ME)$('#fmuser').textContent='Hola, '+ME.nombre;
$('#flogoimg').src=$('.mark img').src;$('#ftop').addEventListener('click',()=>window.scrollTo({top:0,behavior:'smooth'}));
function guestUI(){const g=!!window.__guest;$$('[data-guest]').forEach(e=>e.hidden=!g);const p=$('#gpill');if(p)p.hidden=!g;if(g){$('#fmuser').textContent='Modo anónimo';$('#logout').textContent='Crear cuenta'}}
function toAccount(){try{sessionStorage.removeItem('unloop.in')}catch(e){}location.hash='';location.reload()}
document.addEventListener('click',e=>{if(e.target.closest('[data-tocuenta]')){e.preventDefault();toAccount()}});
setTimeout(guestUI,0);
$('#logout').addEventListener('click',()=>{try{sessionStorage.removeItem('unloop.in')}catch(e){}try{localStorage.removeItem('unloop.user')}catch(e){}location.hash='';location.reload()});


/* ---------- novedades ---------- */
let NOVC=null;
const NOVX='unloop.nov.extra';
function novArtists(){const seen=new Set(),out=[];const add=n=>{const k=norm(n);if(n&&!seen.has(k)){seen.add(k);out.push(n)}};(store.get(NOVX,[])||[]).forEach(add);S.seeds.forEach(add);saved.forEach(o=>add(o.n));
  if(!out.length){if(S.genres.length)profile().slice(0,3).forEach(g=>ART.filter(a=>a.g.includes(g)).slice(0,3).forEach(a=>add(a.n)));else['Rosalía','Dua Lipa','Bad Bunny','Aitana','Taylor Swift','Quevedo','Harry Styles','Billie Eilish'].forEach(add)}return out.slice(0,12)}
const fdate=d=>{if(!d)return '';const p=d.split('-');if(p.length===1)return p[0];const dt=new Date(d+(p.length===2?'-01':''));if(isNaN(dt))return d;return dt.toLocaleDateString('es-ES',p.length===2?{month:'long',year:'numeric'}:{day:'numeric',month:'long',year:'numeric'})};
$('#novadd').addEventListener('submit',e=>{e.preventDefault();const n=$('#novin').value.trim();if(!n)return;const ex=store.get(NOVX,[])||[];if(!ex.some(x=>norm(x)===norm(n))){ex.unshift(n);store.set(NOVX,ex.slice(0,12))}$('#novin').value='';NOVC=null;renderNov()});
async function renderNov(){const list=novArtists();
  $('#novlead').textContent=(S.seeds.length||saved.length||(store.get(NOVX,[])||[]).length)?'Pulsa uno para ver sus conciertos, noticias y vídeos.':'Todavía no sabemos qué escuchas, así que son artistas de ejemplo. Sigue a los tuyos o haz la encuesta.';
  followUI(list);
  const key=list.join('|');
  if(!NOVC||NOVC.key!==key){NCX.wait('Buscando las últimas canciones de tus artistas…');const rel=[];
    await Promise.all(list.map(async n=>{try{const a=await jsonp('https://itunes.apple.com/search?entity=musicArtist&limit=3&country=es&term='+encodeURIComponent(n),7000);const ar=(a.results||[]).find(x=>norm(x.artistName)===norm(n))||(a.results||[])[0];if(!ar)return;
      const L=await jsonp('https://itunes.apple.com/lookup?entity=album&limit=60&sort=recent&country=es&id='+ar.artistId,7000);
      const bad=/various|varios|vari[oa]s artistas|compilation|recopilaci|dj mix|\(mix\)|hits del momento/i;
      const albs=(L.results||[]).filter(x=>x.wrapperType==='collection'&&x.artistId===ar.artistId&&!bad.test((x.collectionName||'')+' '+(x.artistName||''))).sort((x,y)=>(y.releaseDate||'').localeCompare(x.releaseDate||''));
      const seenA=new Set();for(const al of albs){const k=norm((al.collectionName||'').replace(/ - (Single|EP)$/i,'').replace(/\s*[\(\[][^\)\]]*[\)\]]/g,''));if(seenA.has(k))continue;seenA.add(k);if(seenA.size>2)break;
        const T=await jsonp('https://itunes.apple.com/lookup?entity=song&country=es&id='+al.collectionId,7000);const tr=(T.results||[]).filter(x=>x.wrapperType==='track'&&x.trackName);if(!tr.length)continue;
        const x=tr.find(y=>norm(y.trackName)===k)||tr.find(y=>y.previewUrl)||tr[0];const single=/ - (Single|EP)$/i.test(al.collectionName||'')||(al.trackCount||0)<=3;
        rel.push({a:n,t:x.trackName,d:(al.releaseDate||'').slice(0,10),ty:single?'single':'album',al:(al.collectionName||'').replace(/ - (Single|EP)$/i,''),img:(al.artworkUrl100||x.artworkUrl100||'').replace('100x100bb','400x400bb'),apple:x.trackViewUrl||al.collectionViewUrl||'',prev:x.previewUrl||'',sp:''})}}catch(e){}}));
    const seen=new Set();NOVC=rel.filter(r=>{const k=norm(r.a+'|'+r.t),ka=norm(r.a+'|al|'+r.al);if(seen.has(k)||seen.has(ka))return false;seen.add(k);seen.add(ka);return true}).sort((x,y)=>y.d.localeCompare(x.d)).slice(0,16);NOVC.key=key;
    if(!$('#v-novedades').classList.contains('on'))return}
  NOVC.forEach(r=>{if(r.prev)PREV.set(tk({n:r.a,s:r.t}),{url:r.prev,art:r.img,link:r.apple})});
  NCX.set(NOVC.length?NOVC.map(r=>({n:r.a,s:r.t,img:/^https:\/\//.test(r.img)?r.img:'',top:r.t,sub:r.a+' · '+fdate(r.d),tag:r.ty==='album'?'Del álbum '+r.al:'Single',col:r.ty==='album'?COL.nar:COL.rosa})):list.map(n=>{const a=ART.find(x=>x.k===norm(n));return {n,s:a?a.s:'',top:n,sub:a?'Escucha «'+a.s+'»':'',tag:'Artista',col:COL.lila}}))}

/* ---------- panel de registros + Excel ---------- */
let ADM=[];
async function renderAdmin(){$('#admsheet').textContent=SHEET_URL?(COMM.users?`La hoja compartida tiene ${COMM.users} ${COMM.users===1?'persona':'personas'}.`:'La hoja compartida está conectada.'):'La hoja compartida todavía no está conectada: falta pegar su dirección en SHEET_URL (javascript/unloop.js).';const st=$('#admst');st.textContent='Cargando registros…';const rows=new Map(Object.values(ACC).map(r=>[r.id,r]));let fromDB=0;
  const db=await getDB();if(db){try{const q=await Promise.race([db.collection('registros').get(),new Promise((_,j)=>setTimeout(()=>j(0),10000))]);q.docs.forEach(d=>{rows.set(d.id,Object.assign({id:d.id},d.data()));fromDB++})}catch(e){}}
  ADM=[...rows.values()].sort((a,b)=>String(b.alta).localeCompare(String(a.alta)));
  st.textContent=ADM.length?`${ADM.length} ${ADM.length===1?'persona registrada':'personas registradas'}${fromDB?` · ${fromDB} en la base de datos de la web`:''}${ADM.length>fromDB?` · ${ADM.length-fromDB} solo en este navegador`:''}.`:'Todavía no hay registros.';
  $('#admw').hidden=!ADM.length;const show=COLS.filter(c=>['nombre','email','registro','edad','app','horas','generos_fav','alta','accesos','indice_bucle','guardado_en'].includes(c[0]));
  $('#admt').innerHTML='<thead><tr>'+show.map(c=>`<th>${c[1]}</th>`).join('')+'</tr></thead><tbody>'+ADM.map(r=>'<tr>'+show.map(c=>`<td>${esc(r[c[0]]??'')}</td>`).join('')+'</tr>').join('')+'</tbody>'}
$('#admre').addEventListener('click',renderAdmin);
function crc32(u){let c,t=crc32.t;if(!t){t=crc32.t=new Uint32Array(256);for(let n=0;n<256;n++){c=n;for(let k=0;k<8;k++)c=c&1?0xEDB88320^(c>>>1):c>>>1;t[n]=c}}c=-1;for(let i=0;i<u.length;i++)c=t[(c^u[i])&255]^(c>>>8);return (c^-1)>>>0}
function zip(files){const enc=new TextEncoder(),parts=[],cd=[];let off=0;
  for(const [name,str] of files){const d=enc.encode(str),n=enc.encode(name),crc=crc32(d);const lh=new DataView(new ArrayBuffer(30));
    lh.setUint32(0,0x04034b50,true);lh.setUint16(4,20,true);lh.setUint16(6,0x0800,true);lh.setUint32(14,crc,true);lh.setUint32(18,d.length,true);lh.setUint32(22,d.length,true);lh.setUint16(26,n.length,true);
    parts.push(new Uint8Array(lh.buffer),n,d);const ch=new DataView(new ArrayBuffer(46));ch.setUint32(0,0x02014b50,true);ch.setUint16(4,20,true);ch.setUint16(6,20,true);ch.setUint16(8,0x0800,true);ch.setUint32(16,crc,true);ch.setUint32(20,d.length,true);ch.setUint32(24,d.length,true);ch.setUint16(28,n.length,true);ch.setUint32(42,off,true);
    cd.push(new Uint8Array(ch.buffer),n);off+=30+n.length+d.length}
  const cdLen=cd.reduce((s,a)=>s+a.length,0),end=new DataView(new ArrayBuffer(22));end.setUint32(0,0x06054b50,true);end.setUint16(8,files.length,true);end.setUint16(10,files.length,true);end.setUint32(12,cdLen,true);end.setUint32(16,off,true);
  return new Blob([...parts,...cd,new Uint8Array(end.buffer)],{type:'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'})}
function xlsx(rows){const x=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c])).replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F]/g,'');
  const col=i=>{let s='';i++;while(i){const m=(i-1)%26;s=String.fromCharCode(65+m)+s;i=Math.floor((i-1)/26)}return s};
  const cell=(v,r,c,st)=>typeof v==='number'?`<c r="${col(c)}${r}" s="${st}"><v>${v}</v></c>`:`<c r="${col(c)}${r}" t="inlineStr" s="${st}"><is><t xml:space="preserve">${x(v??'')}</t></is></c>`;
  let sd=`<row r="1">${COLS.map((c,i)=>cell(c[1],1,i,1)).join('')}</row>`;rows.forEach((r,j)=>{sd+=`<row r="${j+2}">${COLS.map((c,i)=>cell(c[0]==='accesos'||c[0]==='indice_bucle'?(r[c[0]]===''||r[c[0]]==null?'':+r[c[0]]):r[c[0]],j+2,i,2)).join('')}</row>`});
  const widths=COLS.map((c,i)=>`<col min="${i+1}" max="${i+1}" width="${['email','enc_artistas','res_familiar','res_crossover','res_out','mood','mi_lista'].includes(c[0])?40:20}" customWidth="1"/>`).join('');
  const sheet=`<?xml version="1.0" encoding="UTF-8" standalone="yes"?><worksheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main"><sheetViews><sheetView workbookViewId="0"><pane ySplit="1" topLeftCell="A2" activePane="bottomLeft" state="frozen"/></sheetView></sheetViews><cols>${widths}</cols><sheetData>${sd}</sheetData><autoFilter ref="A1:${col(COLS.length-1)}${rows.length+1}"/></worksheet>`;
  return zip([['[Content_Types].xml','<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/xl/workbook.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml"/><Override PartName="/xl/worksheets/sheet1.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/><Override PartName="/xl/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.styles+xml"/></Types>'],
    ['_rels/.rels','<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="xl/workbook.xml"/></Relationships>'],
    ['xl/workbook.xml','<?xml version="1.0" encoding="UTF-8" standalone="yes"?><workbook xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships"><sheets><sheet name="Registros" sheetId="1" r:id="rId1"/></sheets><definedNames><definedName name="_xlnm._FilterDatabase" localSheetId="0" hidden="1">Registros!$A$1:$'+col(COLS.length-1)+'$'+(rows.length+1)+'</definedName></definedNames></workbook>'],
    ['xl/_rels/workbook.xml.rels','<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/worksheet" Target="worksheets/sheet1.xml"/><Relationship Id="rId2" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/styles" Target="styles.xml"/></Relationships>'],
    ['xl/styles.xml','<?xml version="1.0" encoding="UTF-8" standalone="yes"?><styleSheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main"><fonts count="2"><font><sz val="11"/><name val="Calibri"/></font><font><b/><sz val="11"/><color rgb="FFFFFFFF"/><name val="Calibri"/></font></fonts><fills count="3"><fill><patternFill patternType="none"/></fill><fill><patternFill patternType="gray125"/></fill><fill><patternFill patternType="solid"><fgColor rgb="FFFF0EB8"/></patternFill></fill></fills><borders count="1"><border/></borders><cellStyleXfs count="1"><xf/></cellStyleXfs><cellXfs count="3"><xf/><xf fontId="1" fillId="2" applyFont="1" applyFill="1"/><xf applyAlignment="1"><alignment vertical="top" wrapText="1"/></xf></cellXfs></styleSheet>'],
    ['xl/worksheets/sheet1.xml',sheet]])}
$('#admxl').addEventListener('click',async()=>{const st=$('#admst');if(!ADM.length){st.textContent='No hay registros que descargar todavía.';return}
  const blob=xlsx(ADM),name='UNLOOP registros.xlsx';let ok=false;
  try{const dl=window.claude&&claude.use?await claude.use('downloads'):null;if(dl){await dl.save({filename:name,data:blob});ok=true}}catch(e){}
  if(!ok){try{const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=name;document.body.appendChild(a);a.click();a.remove();ok=true}catch(e){}}
  st.textContent=ok?'Excel listo: «'+name+'».':'No se ha podido descargar desde aquí. Pídeselo a Claude y te pasa el Excel.'});

/* ---------- wave ---------- */
(function(){
  const svg=$('#wave');let h='<defs><linearGradient id="wg" x1="0" x2="1"><stop offset="0" stop-color="#FF7D00"/><stop offset=".25" stop-color="#EEC800"/><stop offset=".5" stop-color="#FF0EB8"/><stop offset=".75" stop-color="#A43BF1"/><stop offset="1" stop-color="#2037DC"/></linearGradient></defs>';
  for(let k=0;k<5;k++){let d='';for(let x=0;x<=1440;x+=12){const env=Math.sin(x/1440*Math.PI*5.2+.6)*Math.sin(x/1440*Math.PI)**.6;const y=140+env*(40+k*22)*Math.sin(x/62+k*.08);d+=(x?'L':'M')+x+','+y.toFixed(1)}h+=`<path d="${d}" fill="none" stroke="url(#wg)" stroke-width="2.2" opacity="${1-k*.12}"/>`}
  h+='<line x1="0" x2="1440" y1="140" y2="140" stroke="rgba(255,255,255,.45)" stroke-width="1.5"/>';svg.innerHTML=h;
})();

/* ---------- routing ---------- */
const VIEWS=['inicio','empezar','importar','encuesta','resultados','mi-lista','about','generos','nuevos','preguntas','investigacion','encuestas','tocadiscos','admin','novedades'];
function route(){let v=location.hash.slice(1);let quiz=null;if(v==='test-bucle'||v==='mood'){quiz=v==='mood'?'mood':'loop';v='encuestas'}if(!VIEWS.includes(v))v='inicio';
  $$('.view').forEach(s=>s.classList.toggle('on',s.id==='v-'+v));
  const SEC={encuestas:'encuestas',encuesta:'encuestas',empezar:'encuestas',importar:'encuestas',resultados:'encuestas',tocadiscos:'tocadiscos',generos:'descubre',nuevos:'descubre',novedades:'descubre','mi-lista':'descubre',about:'sobre',investigacion:'sobre',preguntas:'sobre'};$$('nav.top a.l').forEach(a=>a.classList.toggle('act',a.dataset.v===SEC[v]));$$('.dtabs a').forEach(a=>{const on=a.dataset.dt===v;a.classList.toggle('on',on);on?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current')});
  if(v==='encuesta')renderQ();if(v==='importar')renderHow();if(v==='resultados'){if(!S.res)compute();renderRes()}if(v==='mi-lista')renderSaved();if(v==='generos')renderGen();if(v==='nuevos')renderNew();if(v==='investigacion')renderRefs();if(v==='encuestas'){if(quiz){qz={t:quiz,i:0,a:[]};drawQuiz();setTimeout(()=>$('#quiz').scrollIntoView(),50)}else $('#quiz').innerHTML=''}if(v==='tocadiscos')djOpen();if(v==='encuestas')renderEnc();if(v==='mi-lista')swipeOpen();if(v==='inicio')renderToday();if(v==='admin')renderAdmin();if(v==='novedades')renderNov();if(typeof menu==='function')menu(false);
  window.scrollTo({top:0,left:0,behavior:'instant'});requestAnimationFrame(rvScan)}
addEventListener('hashchange',route);
/* Aparición suave al bajar: cada bloque entra con un pequeño desplazamiento. Si el navegador no lo permite o la persona prefiere menos movimiento, todo se ve directamente. */
const RV_SEL='.page .wrap>*,.band .wrap>*:not(.dj):not(.st-grid),.ref2,.steps2>div,.card,.lvl,.num,.enc-cards>*,.how>*';
const RV_OK='IntersectionObserver' in window&&!matchMedia('(prefers-reduced-motion: reduce)').matches;
const rvIO=RV_OK?new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');rvIO.unobserve(e.target)}}),{threshold:0.06,rootMargin:'0px 0px -4% 0px'}):null;
function tipSync(){$$('p.tip').forEach(p=>{let h=p.id?document.querySelector(`[data-tipfrom="${p.id}"]`):null;if(!h){let e=p.previousElementSibling;while(e&&!/^H[1-3]$/.test(e.tagName))e=e.previousElementSibling;h=e}const t=p.textContent.trim();if(h&&t&&h.title!==t){h.title=t;h.setAttribute('data-tip','')}})}
function rowClamp(){tipSync();const n=innerWidth<700?4:8;$$('.row:not(.car)').forEach(r=>{const k=[...r.children].filter(c=>c.classList.contains('card'));if(r.dataset.cl==k.length+'|'+n)return;r.dataset.cl=k.length+'|'+n;let b=r.nextElementSibling;if(b&&b.classList.contains('rowmore'))b.remove();k.forEach((c,i)=>c.hidden=i>=n);if(k.length>n){b=document.createElement('button');b.type='button';b.className='btn o rowmore';b.textContent=`Ver ${k.length-n} más`;b.onclick=()=>{k.forEach(c=>c.hidden=false);b.remove()};r.after(b)}})}
function rvScan(){rowClamp();if(!rvIO)return;$$(RV_SEL).forEach(el=>{if(el.dataset.rv||el.closest('#gate,#studio,nav,.dj,.st-grid,#dmenu,.qz'))return;el.dataset.rv='1';const sib=[...el.parentElement.children].filter(x=>x.dataset.rv);el.style.setProperty('--rvd',Math.min(sib.indexOf(el),4)*70+'ms');el.classList.add('rv');rvIO.observe(el)})}
if(!rvIO){new MutationObserver(()=>rowClamp()).observe(document.body,{childList:true,subtree:true})}
if(rvIO){let rvT;new MutationObserver(ms=>{if(ms.every(m=>m.target.closest&&m.target.closest('#studio,.dj,#gate,#viz')))return;if(rvT)return;rvT=setTimeout(()=>{rvT=0;rvScan()},100)}).observe(document.body,{childList:true,subtree:true})}

/* ---------- carruseles: artistas, álbumes y canciones en fila con flechas ---------- */
function carInit(sel){const el=$(sel);if(!el||el.dataset.car)return;el.dataset.car='1';el.classList.add('car');
  const nav=document.createElement('div');nav.className='car-nav';nav.innerHTML='<button type="button" aria-label="Anteriores">←</button><button type="button" aria-label="Siguientes">→</button>';el.before(nav);
  const [pv,nx]=nav.children,step=d=>el.scrollBy({left:d*el.clientWidth*.85,behavior:MOTION?'smooth':'auto'});
  pv.onclick=()=>step(-1);nx.onclick=()=>step(1);
  const upd=()=>{const m=el.scrollWidth-el.clientWidth;nav.hidden=m<4;pv.disabled=el.scrollLeft<4;nx.disabled=el.scrollLeft>m-4};
  el.addEventListener('scroll',upd,{passive:true});addEventListener('resize',upd);new MutationObserver(()=>{el.scrollLeft=0;requestAnimationFrame(upd)}).observe(el,{childList:true});
  if('ResizeObserver' in window)new ResizeObserver(upd).observe(el);upd()}
['#queue','#djres'].forEach(carInit);

/* ---------- import ---------- */
let svc='spotify';
const HOW={spotify:['Spotify','En spotify.com, entra en tu cuenta → Privacidad → «Descarga tus datos».','Marca «Datos de la cuenta» (o el «Historial de reproducción ampliado», que llega más tarde) y pide la descarga.','Recibirás un correo con un .zip. Descomprímelo.','Sube aquí los archivos StreamingHistory_music_*.json o Streaming_History_Audio_*.json.'],
 apple:['Apple Music','Ve a privacy.apple.com e inicia sesión con tu Apple ID.','Elige «Obtener una copia de tus datos» y marca «Apple Media Services information».','Cuando llegue, descomprime la carpeta de Apple Music.','Sube aquí el archivo «Apple Music Play Activity.csv» (o «Play History Daily Tracks.csv»).'],
 amazon:['Amazon Music','En Amazon, abre «Solicitar mis datos» (Request My Data).','Elige Amazon Music y envía la solicitud.','Recibirás un enlace para descargar tus archivos.','Sube aquí el .csv con tu historial de escucha.']};

const SVC={spotify:['Spotify','#1ED760'],apple:['Apple Music','#FA2D48'],amazon:['Amazon Music','#25D1DA']};
function renderConn(){const [n,c]=SVC[svc];$('#imph').textContent='Sube tu historial de '+n;$('#conn').innerHTML=`<div class="top"><span class="sdot" style="background:radial-gradient(circle at 30% 30%,#fff3,${c} 60%)"></span><div><strong style="font-family:var(--h);font-size:22px">${n}</strong><div class="mut" style="font-size:15px">Descarga tu historial de ${n} siguiendo los pasos de abajo y súbelo: UNLOOP lo lee aquí mismo, en tu navegador, y lo usa junto a tus encuestas.</div></div></div>`}
function renderHow(){renderConn();$$('#tabs button').forEach(b=>b.setAttribute('aria-selected',b.dataset.svc===svc));const h=HOW[svc];
  $('#how').innerHTML=`<strong style="font-family:var(--h);font-size:22px">Cómo descargar tus datos de ${h[0]}</strong><ol>${h.slice(1).map(x=>`<li>${x}</li>`).join('')}</ol>`}
$$('[data-svc]').forEach(b=>b.addEventListener('click',()=>{svc=b.dataset.svc;if(location.hash!=='#importar')location.hash='importar';else renderHow()}));
const drop=$('#drop');['dragover','dragenter'].forEach(e=>drop.addEventListener(e,ev=>{ev.preventDefault();drop.classList.add('over')}));
['dragleave','drop'].forEach(e=>drop.addEventListener(e,()=>drop.classList.remove('over')));
drop.addEventListener('drop',ev=>{ev.preventDefault();readFiles(ev.dataTransfer.files)});
$('#file').addEventListener('change',e=>readFiles(e.target.files));
function parseCSV(t){const rows=[];let r=[],f='',q=false;for(let i=0;i<t.length;i++){const c=t[i];if(q){if(c=='"'){if(t[i+1]=='"'){f+='"';i++}else q=false}else f+=c}else if(c=='"')q=true;else if(c==','){r.push(f);f=''}else if(c=='\n'||c=='\r'){if(c=='\r'&&t[i+1]=='\n')i++;r.push(f);rows.push(r);r=[];f=''}else f+=c}if(f||r.length){r.push(f);rows.push(r)}return rows}
const AKEYS=['artistName','master_metadata_album_artist_name','Artist Name','artist_name','artist','Artist','artistname'];
async function readFiles(list){const files=[...list];if(!files.length)return;const out=$('#impres');out.innerHTML='<p class="mut">Leyendo…</p>';const cnt=new Map();let rowsN=0,bad=[];
  for(const f of files){try{const t=await f.text();
    if(/\.json$/i.test(f.name)||t.trim().startsWith('[')){let j=JSON.parse(t);if(!Array.isArray(j))j=Object.values(j).find(Array.isArray)||[];
      for(const o of j){if(!o||typeof o!=='object')continue;const k=AKEYS.find(k=>o[k]);if(!k)continue;const ms=o.msPlayed??o.ms_played;const w=ms!=null?Math.max(0,+ms)/180000:1;cnt.set(o[k],(cnt.get(o[k])||0)+w);rowsN++}}
    else{const rows=parseCSV(t);const hd=rows.shift()||[];let ci=hd.findIndex(h=>/^\s*artist\s*name\s*$/i.test(h));if(ci<0)ci=hd.findIndex(h=>/artist/i.test(h));const di=hd.findIndex(h=>/track description/i.test(h));
      for(const r of rows){let a=ci>=0?r[ci]:(di>=0&&r[di]?r[di].split(' - ')[0]:'');a=(a||'').trim();if(!a)continue;cnt.set(a,(cnt.get(a)||0)+1);rowsN++}
      if(ci<0&&di<0)bad.push(f.name)}
  }catch(e){bad.push(f.name)}}
  const top=[...cnt.entries()].sort((a,b)=>b[1]-a[1]).slice(0,25).map(x=>x[0]);
  if(!top.length){out.innerHTML=`<p>No hemos encontrado artistas en ${bad.length?esc(bad.join(', ')):'estos archivos'}. Comprueba que sea el archivo de historial de escucha.</p>`;return}
  const matched=top.filter(a=>BYK.has(norm(a)));const gc={};
  matched.forEach(a=>BYK.get(norm(a)).g.forEach(g=>gc[g]=(gc[g]||0)+1));
  push({historial_top:top.slice(0,15).join(', '),app:ME&&ME.app?ME.app:({spotify:'Spotify',apple:'Apple Music',amazon:'Amazon Music'})[svc]});S.fileTop=top;S.seeds=[...new Set([...top.slice(0,15),...S.seeds])].slice(0,20);
  const gs=Object.entries(gc).sort((a,b)=>b[1]-a[1]).slice(0,5).map(x=>x[0]);S.genres=[...new Set([...gs,...S.genres])];save();S.res=null;
  out.innerHTML=`<p><strong>${rowsN.toLocaleString('es')}</strong> reproducciones leídas de ${cnt.size.toLocaleString('es')} artistas.</p><p class="mut">Tu top de escucha:</p><div class="chips">${top.slice(0,12).map(a=>`<span class="pill">${esc(a)}</span>`).join('')}</div>${matched.length?'':'<p class="note">Ninguno de tus artistas está en nuestro catálogo de muestra: en el siguiente paso elige tus géneros para afinar.</p>'}<p style="margin-top:20px"><a class="btn" href="#encuesta" id="tosurvey">Seguir con 3 preguntas rápidas →</a></p>`;
  $('#tosurvey').addEventListener('click',()=>{qi=1});
}

/* ---------- survey ---------- */
let qi=0;
const QS=[
 {t:'¿Qué artistas tienes en repeat?',d:'Escribe al menos uno. Puedes añadir varios.'},
 {t:'¿Qué géneros escuchas más?',d:'Elige los que suenen en tu día a día.'},
 {t:'¿Cómo te gusta la música?',d:'Para afinar las recomendaciones.'},
 {t:'¿En qué idiomas escuchas?',d:'Si no te importa, déjalo en blanco.'},
 {t:'¿Cuánto quieres salir de tu bucle?',d:'Mueve el control: más a la derecha, más lejos.'}];
const GPOP=['pop','reggaeton','trap','hiphop','rnb','indiepop','indierock','rock','latinpop','electronica','house','techno','flamenco','cantautor','folk','soul','funk','jazz','kpop','afro','metal','punk','disco','salsa','cumbia','bossa','clasica','ambient','citypop','chanson'];
const LANGS=[['es','Español'],['en','Inglés'],['pt','Portugués'],['fr','Francés'],['ko','Coreano'],['ja','Japonés'],['instr','Instrumental']];
function renderQ(){qi=Math.max(0,Math.min(4,qi));const q=QS[qi];$('#qstep').textContent=`Paso ${qi+1} de 5`;$$('#prog i').forEach((e,i)=>e.classList.toggle('on',i<=qi));
  let h=`<div class="qcard"><h2>${q.t}</h2><p class="mut" style="margin:0">${q.d}</p>`;
  if(qi===0)h+=`<form class="inp" id="af"><input id="ain" list="alist" placeholder="Ej.: Rosalía, Bad Bunny, Arctic Monkeys…" autocomplete="off" aria-label="Artista"><button class="btn" type="submit">Añadir</button></form><datalist id="alist">${ART.map(a=>`<option value="${esc(a.n)}">`).join('')}</datalist><div class="choices" id="seeds">${S.seeds.map((s,i)=>`<button class="ch" aria-pressed="true" data-i="${i}">${esc(s)} <span class="x" aria-label="Quitar">×</span></button>`).join('')}</div>${S.seeds.length?'':`<p class="note" style="margin-top:20px">¿No sabes por dónde empezar? Prueba con: ${['Rosalía','Bad Bunny','Taylor Swift','Arctic Monkeys'].map(n=>`<button class="ch" data-add="${n}" style="margin:4px">${n}</button>`).join('')}</p>`}`;
  if(qi===1)h+=`<div class="choices">${GPOP.map(g=>`<button class="ch" data-g="${g}" aria-pressed="${S.genres.includes(g)}">${G[g][0]}</button>`).join('')}</div>`;
  if(qi===2)h+=`<div class="big">${[[1,'Tranquila','Para concentrarme o relajarme'],[2,'Equilibrada','Un poco de todo'],[3,'Con energía','Para moverme y bailar'],[0,'Me da igual','Sorpréndeme']].map(([v,a,b])=>`<button class="ch" data-e="${v}" aria-pressed="${S.energy===v}"><span>${a}<small>${b}</small></span></button>`).join('')}</div>`;
  if(qi===3)h+=`<div class="choices">${LANGS.map(([k,l])=>`<button class="ch" data-l="${k}" aria-pressed="${S.langs.includes(k)}">${l}</button>`).join('')}</div>`;
  if(qi===4)h+=`<input type="range" class="range" id="adv" min="1" max="3" step="1" value="${S.adv}" aria-label="Distancia"><div class="rl"><span>Un poco</span><span>Bastante</span><span>Llévame lejos</span></div><p id="advt" style="margin-top:24px"></p>`;
  $('#qbody').innerHTML=h+'</div>';
  $('#qprev').disabled=qi===0;$('#qnext').textContent=qi===4?'Ver mis artistas →':'Siguiente →';valid();
  if(qi===0){$('#af').addEventListener('submit',e=>{e.preventDefault();addSeed($('#ain').value)});$('#ain').focus({preventScroll:true});}
  if(qi===4){const f=()=>{$('#advt').innerHTML=['','Más <strong style="color:var(--nar)">Familiar Territory</strong>: pasos cortos fuera de tu zona.','Equilibrio entre los tres niveles.','Más <strong style="color:var(--azul)">Out of Comfort</strong>: lo más lejos posible.'][S.adv]};f();$('#adv').addEventListener('input',e=>{S.adv=+e.target.value;save();f()})}
}
function addSeed(v){v=(v||'').trim();if(!v)return;const a=BYK.get(norm(v));const name=a?a.n:v;if(!S.seeds.some(s=>norm(s)===norm(name)))S.seeds.push(name);
  if(a)a.g.forEach(g=>{if(!S.genres.includes(g))S.genres.push(g)});save();S.res=null;renderQ()}
function valid(){$('#qnext').disabled=(qi===0&&!S.seeds.length)}
$('#qbody').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;
  if(b.dataset.add){addSeed(b.dataset.add);return}
  if(b.dataset.i!=null){S.seeds.splice(+b.dataset.i,1);save();S.res=null;renderQ();return}
  if(b.dataset.g){const g=b.dataset.g,i=S.genres.indexOf(g);i<0?S.genres.push(g):S.genres.splice(i,1);b.setAttribute('aria-pressed',i<0)}
  if(b.dataset.e!=null){S.energy=+b.dataset.e;$$('[data-e]').forEach(x=>x.setAttribute('aria-pressed',x===b))}
  if(b.dataset.l){const l=b.dataset.l,i=S.langs.indexOf(l);i<0?S.langs.push(l):S.langs.splice(i,1);b.setAttribute('aria-pressed',i<0)}
  save();S.res=null;valid()});
$('#qprev').addEventListener('click',()=>{qi--;renderQ()});
$('#qnext').addEventListener('click',()=>{if(qi===0&&$('#ain')&&$('#ain').value.trim())addSeed($('#ain').value);if(qi<4){qi++;renderQ()}else{S.seen=new Set();compute();location.hash='resultados';const R=S.res,L=k=>R[k].map(c=>c.a.n+' – '+c.a.s).join(' | ');push({enc_artistas:S.seeds.join(', '),enc_generos:S.genres.map(g=>G[g][0]).join(', '),enc_energia:['Me da igual','Tranquila','Equilibrada','Con energía'][S.energy]||'',enc_idiomas:S.langs.join(', '),enc_distancia:['Un poco','Bastante','Muy lejos'][S.adv-1]||'',res_familiar:L('fam'),res_crossover:L('cro'),res_out:L('out')})}});

/* ---------- lo que aprende UNLOOP de todos los usuarios ---------- */
let COMM={users:0,saved:{},known:{}};
if(SHEET_URL){fetch(SHEET_URL+'?stats=1').then(r=>r.json()).then(d=>{if(d&&d.saved){COMM=d;try{if(S.res&&$('#v-resultados').classList.contains('on'))renderRes()}catch(e){}}}).catch(()=>{})}
const commN=n=>COMM.saved[norm(n)]||0;

/* ---------- fotos de artistas (catálogo público de Deezer), en duotono con los colores de UNLOOP ---------- */
const PH=(()=>{try{localStorage.removeItem('unloop.photos');localStorage.removeItem('unloop.photos2');return JSON.parse(localStorage.getItem('unloop.photos3')||'{}')}catch(e){return {}}})();let phQ=[],phRun=0,phOff=false,dzOff=false;
function phSave(){try{localStorage.setItem('unloop.photos3',JSON.stringify(PH))}catch(e){}}
async function phDeezer(n,k){if(dzOff)return null;try{const d=await jsonp('https://api.deezer.com/search/artist?limit=5&output=jsonp&q='+encodeURIComponent(n),5000);
    const rs=(d&&d.data||[]).filter(r=>r.picture_md5&&/^https:\/\//.test(r.picture_big||''));const r=rs.find(x=>norm(x.name)===k)||rs.find(x=>norm(x.name).replace(/^the /,'')===k.replace(/^the /,''));return r?r.picture_big:''}catch(e){dzOff=true;return null}}
async function phWiki(n,k,lang){try{const u=`https://${lang}.wikipedia.org/w/api.php?action=query&format=json&origin=*&redirects=1&generator=search&gsrlimit=4&gsrsearch=${encodeURIComponent(n+' '+(lang==='es'?'cantante OR banda OR músico OR rapero':'singer OR band OR musician OR rapper OR DJ'))}&prop=pageimages&piprop=thumbnail&pithumbsize=500`;
    const r=await fetch(u);if(!r.ok)return null;const d=await r.json();const ps=Object.values(d.query&&d.query.pages||{}).sort((x,y)=>(x.index||0)-(y.index||0));
    const kk=k.replace(/^the /,''),tt=p=>norm(p.title).replace(/^the /,'');const pg=ps.find(p=>p.thumbnail&&tt(p)===kk)||ps.find(p=>p.thumbnail&&tt(p).startsWith(kk+' (')&&!/discograf|discograph|album|song|cancion/.test(tt(p)));return pg?pg.thumbnail.source:''}catch(e){return null}}
async function phTitles(n,lang){try{const c=[n,n+' (singer)',n+' (musician)',n+' (rapper)',n+' (band)',n+' (cantante)',n+' (grupo musical)',n+' (músico)'];
  const d=await (await fetch(`https://${lang}.wikipedia.org/w/api.php?action=query&format=json&origin=*&redirects=1&prop=pageimages|pageprops&ppprop=disambiguation&piprop=thumbnail&pithumbsize=500&titles=${encodeURIComponent(c.join('|'))}`)).json();
  const ps=Object.values(d.query&&d.query.pages||{}).filter(p=>p.thumbnail&&!(p.pageprops&&'disambiguation' in p.pageprops));
  const kk=norm(n);const best=ps.find(p=>norm(p.title)!==kk)||ps.find(p=>norm(p.title)===kk);return best?best.thumbnail.source:''}catch(e){return null}}
async function phItunes(n,k){try{const d=await jsonp('https://itunes.apple.com/search?media=music&entity=song&attribute=artistTerm&limit=10&country=es&term='+encodeURIComponent(n),6000);
  const r=(d&&d.results||[]).find(x=>norm(x.artistName||'')===k&&/^https?:\/\//.test(x.artworkUrl100||''))||(d&&d.results||[]).find(x=>norm(x.artistName||'').includes(k)&&/^https?:\/\//.test(x.artworkUrl100||''));return r?r.artworkUrl100.replace('100x100bb','600x600bb'):''}catch(e){return null}}
async function phFind(n){const k=norm(n);if(k in PH)return PH[k];if(phOff)return null;
  let u=await phDeezer(n,k);if(!u)u=await phTitles(n,'en');if(!u)u=await phWiki(n,k,'en');if(!u)u=await phTitles(n,'es');if(!u)u=await phWiki(n,k,'es');if(!u)u=await phItunes(n,k);
  if(u===null){return null}PH[k]=u||'';phSave();return PH[k]}
function phPaint(el,url){if(!url||el.querySelector('.ph'))return;const h=hash(el.dataset.ph),pal=Object.values(COL);if(!el.style.getPropertyValue('--c1'))el.style.setProperty('--c1',pal[h%5]);if(!el.style.getPropertyValue('--c2'))el.style.setProperty('--c2',pal[(h>>3)%5]);
  const im=new Image();im.className='ph';im.alt='';im.loading='lazy';im.onload=()=>{el.classList.add('has-ph')};im.onerror=()=>phBroken(el.dataset.ph);im.src=url;el.appendChild(im);const t=document.createElement('i');t.className='ph-tint';el.appendChild(t)}
const phTry={};
function phAll(n,u){document.querySelectorAll('[data-ph]').forEach(x=>{if(norm(x.dataset.ph)===norm(n))phPaint(x,u)})}
async function phPump(){while(phQ.length&&phRun<3){const el=phQ.shift();if(!el.isConnected)continue;phRun++;const n=el.dataset.ph;phFind(n).then(u=>{phRun--;if(u)phAll(n,u);else{const k=norm(n);phTry[k]=(phTry[k]||0)+1;if(phTry[k]<4)setTimeout(()=>{if(el.isConnected&&!el.classList.contains('has-ph')){delete PH[k];phQ.push(el);phPump()}},2500*phTry[k])}phPump()})}}
/* Si una foto no carga, se busca otra (la portada de su canción más conocida) */
async function phBroken(n){const k=norm(n);if(phTry['x'+k])return;phTry['x'+k]=1;document.querySelectorAll('[data-ph]').forEach(x=>{if(norm(x.dataset.ph)===k){x.querySelectorAll('.ph,.ph-tint').forEach(e=>e.remove());x.classList.remove('has-ph')}});
  const u=await phItunes(n,k);if(u){PH[k]=u;phSave();phAll(n,u)}}
function phScan(root){(root||document).querySelectorAll('[data-ph]:not([data-phq])').forEach(el=>{el.dataset.phq='1';const u=PH[norm(el.dataset.ph)];if(u){phPaint(el,u);return}if(u===''||phOff)return;phQ.push(el)});phPump()}
/* Se busca como mucho cada 150 ms; antes se aplazaba con cada cambio y el disco de géneros, que cambia sin parar, no dejaba que empezara nunca */
new MutationObserver(()=>{if(phScan.t)return;phScan.t=setTimeout(()=>{phScan.t=0;phScan()},150)}).observe(document.body,{childList:true,subtree:true});

/* ---------- recommendation engine ---------- */
const dist=(a,b)=>Math.hypot(G[a][1]-G[b][1],G[a][2]-G[b][2]);
function profile(){const w={};S.genres.forEach(g=>w[g]=(w[g]||0)+2);
  S.seeds.forEach(s=>{const a=BYK.get(norm(s));if(a)a.g.forEach(g=>w[g]=(w[g]||0)+1)});
  if(!Object.keys(w).length)w.pop=1;return Object.entries(w).sort((a,b)=>b[1]-a[1]).map(x=>x[0])}
function compute(){const pg=profile().slice(0,6);const seedK=new Set(S.seeds.map(norm));
  const cands=ART.filter(a=>!seedK.has(a.k)).map(a=>{let best=1e9,from=pg[0],to=a.g[0];for(const x of a.g)for(const p of pg){const d=dist(x,p);if(d<best){best=d;from=p;to=x}}
    let pen=0;if(S.energy)pen+=Math.abs(a.e-S.energy)*5;if(S.langs.length&&!S.langs.includes(a.l))pen+=a.l==='instr'?3:9;
    const liked=Math.min(5,commN(a.n)*1.5),known=Math.min(3,(COMM.known[norm(a.n)]||0)*.5);
    return {a,d:best,from,to,s:best+pen+Math.random()*6-liked+known}});
  const t1=[14,13,11][S.adv-1],t2=[34,36,38][S.adv-1],far=[38,46,58][S.adv-1];
  const pick=(arr,n,by)=>{const out=[],used=new Set();arr.sort(by);for(const c of arr){if(out.length>=n)break;if(S.seen.has(c.a.id))continue;if(used.has(c.to)&&arr.length>n*2)continue;used.add(c.to);out.push(c)}
    for(const c of arr){if(out.length>=n)break;if(!out.includes(c)&&!S.seen.has(c.a.id))out.push(c)}return out};
  const fam=pick(cands.filter(c=>c.d<=t1),[6,5,4][S.adv-1],(x,y)=>x.s-y.s);
  const cro=pick(cands.filter(c=>c.d>t1&&c.d<=t2),5,(x,y)=>x.s-y.s);
  const out=pick(cands.filter(c=>c.d>=far),[4,5,6][S.adv-1],(x,y)=>(y.d-x.d)*(S.adv===3?1:0)+(x.s-y.s)*(S.adv===3?.3:1));
  [...fam,...cro,...out].forEach(c=>S.seen.add(c.a.id));
  if(fam.length+cro.length+out.length<6)S.seen=new Set();
  S.res={pg,fam,cro,out}}
function reason(c,lvl){const f=G[c.from][0],t=G[c.to][0];
  if(lvl==='fam')return c.from===c.to?`Porque escuchas ${f}: está en tu mismo barrio musical.`:`Porque escuchas ${f}: ${t} está justo al lado.`;
  if(lvl==='cro')return `Un puente entre tu ${f} y el ${t}.`;
  return `Muy lejos de tu ${f}: ${t}, un territorio nuevo.`}
function hash(s){let h=0;for(const c of s)h=(h*31+c.charCodeAt(0))|0;return Math.abs(h)}
function art(name,base){const h=hash(name),pal=Object.values(COL);const c1=base,c2=pal[h%5],c3=pal[(h>>3)%5];const s1=40+h%35,s2=25+(h>>5)%30;
  return `<div class="art" data-ph="${esc(name)}" style="--c1:${c1};--c2:${c2};background:radial-gradient(circle at ${20+h%60}% ${20+(h>>4)%60}%,${c2},#000 75%)"><i style="width:${s1}%;aspect-ratio:1;left:${(h>>2)%(100-s1)}%;top:${(h>>6)%(100-s1)}%;background:radial-gradient(circle at 30% 30%,${c1},${c3})"></i><i style="width:${s2}%;aspect-ratio:1;right:${(h>>8)%40}%;bottom:${(h>>9)%40}%;background:radial-gradient(circle at 30% 30%,${c3},${c1})"></i></div>`}
const LINKS=(n,s)=>{const q=encodeURIComponent(n+' '+s);return `<div class="links"><a href="https://open.spotify.com/search/${q}" target="_blank" rel="noopener">Spotify</a><a href="https://music.apple.com/search?term=${q}" target="_blank" rel="noopener">Apple Music</a><a href="https://music.amazon.com/search/${q}" target="_blank" rel="noopener">Amazon</a><a href="https://www.youtube.com/results?search_query=${q}" target="_blank" rel="noopener">YouTube</a></div>`};
const isSaved=n=>saved.some(x=>norm(x.n)===norm(n));
function cardHTML(o,lvl,col,i){const r=((hash(o.n)%7)-3)*.9;
  return `<article class="card" style="--r:${r}deg">${art(o.n,col)}<div><h3>${esc(o.n)}</h3><div class="song">Escucha: “${esc(o.s)}”</div></div><p class="why">${esc(o.why)}</p>${o.ai?'<span class="tagai">Sugerido por IA</span>':''}${LINKS(o.n,o.s)}<div class="acts"><button data-save="${lvl}:${i}" aria-pressed="${isSaved(o.n)}">♥ Guardar</button>${o.ai||o.nk?'':`<button data-know="${lvl}:${i}">Ya lo conozco</button>`}</div></article>`}
const LV=[['fam','Familiar Territory','Nivel 1 · cerca de lo que ya escuchas',COL.nar],['cro','Crossover','Nivel 2 · mezclas y géneros vecinos',COL.rosa],['out','Out of Comfort','Nivel 3 · lejos de tu zona de confort',COL.azul]];
let cur={};
function renderRes(){const R=S.res;if(!R)return;
  const top=R.pg.slice(0,4).map(g=>G[g][0]);
  $('#rtitle').textContent=S.seeds.length?'Esto es lo que escuchas.':'Tu punto de partida.';
  $('#rsum').textContent=`Tu zona de confort gira alrededor de ${top.slice(0,-1).join(', ')}${top.length>1?' y ':''}${top[top.length-1]}. Hemos buscado a tres distancias de ahí.`;
  $('#rchips').innerHTML=S.seeds.slice(0,10).map(s=>`<span class="pill">${esc(s)}</span>`).join('');
  cur={};$('#levels').innerHTML=LV.map(([k,t,d,c])=>{const list=R[k].map(x=>{const cn=commN(x.a.n);return {n:x.a.n,s:x.a.s,g:x.to,why:reason(x,k)+(cn?` Lo han guardado ${cn} ${cn===1?'persona':'personas'} en UNLOOP.`:''),col:c}});cur[k]=list;
    return `<section class="lvl"><div class="lvl-h"><div><span class="pill"><i class="dot" style="background:${c}"></i>${d}</span><h2 style="margin-top:12px">${t}</h2></div><span class="mut">${list.length} artistas</span></div><div class="row" id="row-${k}">${list.length?list.map((o,i)=>cardHTML(o,k,c,i)).join(''):'<p class="mut">No hay más en este nivel con tus filtros. Prueba «Otra ronda» o cambia la distancia.</p>'}</div></section>`}).join('');
  drawMap();aiReady();}
function drawMap(){const R=S.res,svg=$('#map'),Wd=1200,MID=195;
  const amp=x=>10+(x/Wd)**1.4*78, wy=(x,k)=>MID+amp(x)*(.35+k*.16)*Math.sin(x/58+k*.12)*Math.sin(Math.min(1,x/120)*Math.PI/2);
  let h='<defs><linearGradient id="jg" x1="0" x2="1"><stop offset="0" stop-color="#FF7D00"/><stop offset=".25" stop-color="#EEC800"/><stop offset=".5" stop-color="#FF0EB8"/><stop offset=".75" stop-color="#A43BF1"/><stop offset="1" stop-color="#2037DC"/></linearGradient></defs>';
  const Z=[[0,400,'Familiar Territory',COL.nar],[400,800,'Crossover',COL.rosa],[800,1200,'Out of Comfort',COL.azul]];
  Z.forEach(([a,b,t,c],i)=>{ if(i) h+=`<line x1="${a}" x2="${a}" y1="70" y2="320" stroke="rgba(255,255,255,.25)" stroke-dasharray="4 6"/>`;
    const cx=(a+b)/2;h+=`<rect x="${cx-78}" y="18" width="156" height="30" rx="15" fill="#000" stroke="${c}"/><circle cx="${cx-58}" cy="33" r="5" fill="${c}"/><text x="${cx+6}" y="38" text-anchor="middle" class="mp">${t}</text>`});
  h+='<g class="wv">';for(let k=0;k<5;k++){let d='';for(let x=0;x<=Wd;x+=6)d+=(x?'L':'M')+x+','+wy(x,k).toFixed(1);h+=`<path d="${d}" fill="none" stroke="url(#jg)" stroke-width="2" opacity="${1-k*.13}"/>`}h+='</g>';
  h+=`<line x1="0" x2="${Wd}" y1="${MID}" y2="${MID}" stroke="rgba(255,255,255,.4)"/>`;
  const tiers=[-1,1,-1.9,1.9];let j=0;
  LV.forEach(([k,,,c],li)=>{const arr=(R[k]||[]).slice().sort((p,q)=>p.d-q.d);const a=Z[li][0]+50,b=Z[li][1]-50;
    arr.forEach((o,i)=>{const x=arr.length>1?a+(b-a)*i/(arr.length-1):(a+b)/2;const y=MID;const t=tiers[j%4];j++;const ly=y+t*58+(t<0?0:10);
      h+=`<g class="bb"><line x1="${x}" x2="${x}" y1="${y}" y2="${ly+(t<0?6:-16)}" stroke="${c}" stroke-opacity=".6"/><circle cx="${x}" cy="${y}" r="9" fill="${c}" stroke="#000" stroke-width="2"><title>${esc(o.a.n)} · ${esc(G[o.to][0])}</title></circle><text x="${x}" y="${ly}" text-anchor="middle" class="ml">${esc(o.a.n)}</text></g>`})});
  const top=R.pg.slice(0,2).map(g=>G[g][0]).join(' · ');
  h+=`<text x="0" y="368" class="me">← Tu zona de confort: ${esc(top)}</text><text x="${Wd}" y="368" text-anchor="end" class="me">Lo desconocido →</text>`;
  svg.innerHTML=h}
$('#levels').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;
  if(b.dataset.save){const [k,i]=b.dataset.save.split(':');toggleSave(cur[k][+i]);b.setAttribute('aria-pressed',isSaved(cur[k][+i].n))}
  if(b.dataset.know){const [k,i]=b.dataset.know.split(':');const o=cur[k][+i];if(!S.seeds.some(s=>norm(s)===norm(o.n)))S.seeds.push(o.n);save();KNOWN=[...new Set([...KNOWN,o.n])];store.set('unloop.known',KNOWN);push({conocidos:KNOWN.join(' | ')});
    const keep=S.seen;compute();S.seen=keep;renderRes();}});
$('#again').addEventListener('click',()=>{compute();renderRes();scrollTo({top:$('#levels').offsetTop-90})});
function toggleSave(o){if(isSaved(o.n))saved=saved.filter(x=>norm(x.n)!==norm(o.n));else saved.push({n:o.n,s:o.s,col:o.col||COL.lila});store.set('unloop.saved',saved);push({mi_lista:saved.map(o=>o.n+' – '+o.s).join(' | ')})}

/* ---------- my list ---------- */
function renderSaved(){$('#mlbox').hidden=!saved.length;$('#swn').textContent=saved.length?`Tienes ${saved.length} ${saved.length===1?'canción':'canciones'} en tu lista.`:'Tu lista está vacía. Guarda la primera.';$('#v-mi-lista').classList.toggle('vacia',!saved.length);MCX.set(saved.map(o=>({n:o.n,s:o.s,top:o.n,sub:'«'+o.s+'»',tag:'Mi lista',col:o.col,del:true})))}
$('#copy').addEventListener('click',async()=>{const t='Mis descubrimientos UNLOOP\n'+saved.map(o=>`· ${o.n} — ${o.s}`).join('\n');try{await navigator.clipboard.writeText(t);$('#copystat').textContent='Lista copiada.'}catch(e){$('#copystat').textContent='No se ha podido copiar: selecciona el texto y cópialo a mano.'}});

/* ---------- optional: more ideas from Claude ---------- */
let sample=null;
function aiReady(){$('#aibox').hidden=!sample}
(async()=>{try{if(window.claude&&claude.use){sample=await claude.use('sample');aiReady()}}catch(e){}})();
$('#aibtn').addEventListener('click',async()=>{if(!sample)return;const st=$('#aistat'),b=$('#aibtn');b.disabled=true;st.textContent='Pensando en artistas para ti…';
  const prompt=`Eres el recomendador musical de UNLOOP, que ayuda a la gente a salir de su bucle de escucha.
Artistas que la persona escucha: ${S.seeds.join(', ')||'(ninguno)'}.
Géneros: ${S.genres.map(g=>G[g][0]).join(', ')||'(sin indicar)'}.
Energía preferida: ${['me da igual','tranquila','equilibrada','con energía'][S.energy]}. Idiomas: ${S.langs.join(', ')||'cualquiera'}.
Ya le hemos sugerido: ${Object.values(cur).flat().map(o=>o.n).join(', ')}.
Propón 6 artistas reales que NO estén en esas listas: 2 de nivel "fam" (cercanos), 2 "cro" (mezcla) y 2 "out" (lejanos). Para cada uno, una canción real y conocida suya y una razón breve en español (máx. 16 palabras) que conecte con sus gustos.
Responde solo con JSON: [{"n":"artista","s":"canción","lvl":"fam|cro|out","why":"razón"}]`;
  try{const v=await sample.json(prompt,{modelTier:'default'});const arr=(Array.isArray(v)?v:[]).filter(o=>o&&o.n&&o.s).slice(0,6);
    const cmap={fam:COL.nar,cro:COL.rosa,out:COL.azul};cur.ai=arr.map(o=>({n:String(o.n),s:String(o.s),why:String(o.why||''),ai:true,col:cmap[o.lvl]||COL.lila}));
    $('#airow').innerHTML=cur.ai.map((o,i)=>cardHTML(o,'ai',o.col,i)).join('');st.textContent=cur.ai.length?'Sugerencias generadas por Claude: comprueba las canciones al escucharlas.':'No han llegado sugerencias. Inténtalo otra vez.';}
  catch(e){st.textContent=e&&e.code==='rate_limited'?'Demasiadas peticiones seguidas: espera un momento.':'No ha sido posible pedir sugerencias ahora.';if(e&&e.code==='not_granted')$('#aibox').hidden=true}
  b.disabled=false});
$('#airow').addEventListener('click',e=>{const b=e.target.closest('[data-save]');if(!b)return;const i=+b.dataset.save.split(':')[1];toggleSave(cur.ai[i]);b.setAttribute('aria-pressed',isSaved(cur.ai[i].n))});

$$('#tabs button').forEach(b=>b.addEventListener('click',()=>{svc=b.dataset.svc;renderHow()}));
/* ---------- burger ---------- */
function menu(open){const m=$('#dmenu');m.hidden=!open;document.body.classList.toggle('menu-open',open);$('#burger').setAttribute('aria-expanded',open);if(open){if(!$('#fmwave').innerHTML)$('#fmwave').innerHTML=$('#wave').innerHTML.replace(/id="wg"/,'id="wg2"').replace(/url\(#wg\)/g,'url(#wg2)');$('#fmx').focus()}}
$('#burger').addEventListener('click',()=>menu(true));$('#fmx').addEventListener('click',()=>menu(false));
$('#dmenu').addEventListener('click',e=>{if(e.target.closest('a'))menu(false)});
addEventListener('keydown',e=>{if(e.key==='Escape'&&!$('#dmenu').hidden){menu(false);$('#burger').focus()}});
/* ---------- genres ---------- */
let gSel=null;
function renderGen(){ if(!gSel){const p=(S.genres&&S.genres[0])||'pop';gSel=G[p]?p:'pop'}
  drawGenMap();
  const arts=ART.filter(a=>a.g.includes(gSel)),others=Object.keys(G).filter(k=>k!==gSel).sort((a,b)=>dist(gSel,a)-dist(gSel,b)),pl=l=>l.map(k=>`<button class="pill" data-gg="${k}"><i class="dot" style="background:${gMix(G[k][1]/100)}"></i>${G[k][0]}</button>`).join('');
  $('#gsn').textContent=G[gSel][0];$('#gsc').textContent=arts.length+(arts.length===1?' artista':' artistas');GCX.set(arts.map(a=>artItem(a,gMix(G[gSel][1]/100))));
  $('#gsnear').innerHTML=`<div><p>Suenan parecido</p><div class="chips">${pl(others.slice(0,4))}</div></div><div><p>Suenan muy distinto</p><div class="chips">${pl(others.slice(-4).reverse())}</div></div>`}
const gPal=['#FF7D00','#EEC800','#FF0EB8','#A43BF1','#2037DC'];
function gMix(t){const i=Math.min(3,Math.floor(t*4)),f=t*4-i,a=gPal[i],b=gPal[i+1],c=k=>Math.round(parseInt(a.substr(k,2),16)*(1-f)+parseInt(b.substr(k,2),16)*f).toString(16).padStart(2,'0');return '#'+c(1)+c(3)+c(5)}
/* Mapa de géneros como un disco: el elegido en el centro y el resto en tres surcos (cerca, a medio camino, lejos) */
const GM={built:false,V:0,rot:0,vel:0,cur:{},from:{},to:{},t0:0,drag:null,hover:null,run:false};
const gmR=()=>innerWidth<700?[.2,.29,.37]:[.2,.295,.39],gmM=()=>innerWidth<700,gmW=k=>gmM()?G[k][0].length*6.6+30:G[k][0].length*7.6+40,gmKy=()=>gmM()?2.15:1;
/* Si dos píldoras chocan, se separan girando sobre su surco (se repite mientras el disco gira) */
function gmRelax(o,rot,N){const V=GM.V||660,ky=gmKy(),ks=Object.keys(o).filter(k=>o[k].b>=0),hh=gmM()?30:36;for(let it=0;it<N;it++){let moved=0;for(let i=0;i<ks.length;i++)for(let j=i+1;j<ks.length;j++){const A=o[ks[i]],B=o[ks[j]];
    const ax=A.r*V*Math.cos(A.a+rot),ay=A.r*V*ky*Math.sin(A.a+rot),bx=B.r*V*Math.cos(B.a+rot),by=B.r*V*ky*Math.sin(B.a+rot),ox=(gmW(ks[i])+gmW(ks[j]))/2+5-Math.abs(ax-bx),oy=hh-Math.abs(ay-by);
    if(ox>0&&oy>0){moved=1;let d=B.a-A.a;while(d>Math.PI)d-=2*Math.PI;while(d<-Math.PI)d+=2*Math.PI;const sg=d>=0?1:-1,st=N>5?.012:.004;A.a-=sg*st;B.a+=sg*st}}if(!moved)break}}
function gmTargets(sel){const o={},K=Object.keys(G).filter(k=>k!==sel).sort((a,b)=>dist(sel,a)-dist(sel,b)),sizes=[8,10,K.length-18],R=gmR();let i=0;
  sizes.forEach((n,b)=>{const grp=K.slice(i,i+n);i+=n;const ang=k=>Math.atan2(G[k][2]-G[sel][2],G[k][1]-G[sel][1]);grp.sort((x,y)=>ang(x)-ang(y));const st=2*Math.PI/grp.length;let sx=0,cy=0;grp.forEach((k,j)=>{const d=ang(k)-j*st;sx+=Math.cos(d);cy+=Math.sin(d)});const off=Math.atan2(cy,sx);
    grp.forEach((k,j)=>o[k]={r:R[b],a:off+j*st,b})});
  gmRelax(o,GM.rot,300);
  o[sel]={r:0,a:0,b:-1};return o}
function gmBuild(){const V=innerWidth<700?400:660,ky=gmKy(),c=V/2,Hh=V*ky,cy=Hh/2,svg=$('#gmap');GM.V=V;svg.setAttribute('viewBox',`0 0 ${V} ${Hh}`);
  let h=`<defs><radialGradient id="gmlab" cx="30%" cy="28%" r="80%"><stop offset="0" stop-color="#FF7D00"/><stop offset=".5" stop-color="#FF0EB8"/><stop offset="1" stop-color="#A43BF1"/></radialGradient></defs><g class="gm-groove">`;
  for(let r=V*.14;r<V*.43;r+=V*.012)h+=`<ellipse cx="${c}" cy="${cy}" rx="${r.toFixed(1)}" ry="${(r*ky).toFixed(1)}"/>`;
  h+=`</g>`+gmR().map((r,i)=>[r,['#FF7D00','#FF0EB8','#5468FF'][i]]).map(([r,col])=>`<ellipse class="gm-ring" cx="${c}" cy="${cy}" rx="${V*r}" ry="${V*r*ky}" style="stroke:${col}"/>`).join('');
  h+=`<g id="gmlines"></g><g id="gmnodes">`+Object.keys(G).map(k=>{const w=gmW(k),col=gMix(G[k][1]/100),n=ART.filter(a=>a.g.includes(k)).length;return `<g class="gm-n" data-gg="${k}" tabindex="0" role="button" aria-label="${G[k][0]}, ${n} artistas"><title>${G[k][0]} · ${n} artistas</title><rect x="${-w/2}" y="${gmM()?-12:-15}" width="${w}" height="${gmM()?24:30}" rx="${gmM()?12:15}"/><circle class="gm-dot" cx="${-w/2+(gmM()?11:15)}" cy="0" r="${gmM()?4:5}" style="fill:${col}"/><text x="${-w/2+(gmM()?20:27)}" y="${gmM()?4:5}">${G[k][0]}</text></g>`}).join('')+`</g>`;
  h+=`<g class="gm-center" transform="translate(${c} ${cy})"><circle r="${V*.135}" fill="#0d0d0d" stroke="rgba(255,255,255,.12)"/><circle r="${V*.1}" fill="url(#gmlab)"/><text id="gmct" y="2" text-anchor="middle"></text><text id="gmcn" y="24" text-anchor="middle"></text></g>`;
  svg.innerHTML=h;GM.built=true;GM.cur={};
  svg.onpointerdown=e=>{if(e.target.closest('.gm-n'))return;const r=svg.getBoundingClientRect();GM.drag=null;GM.drag={cx:r.left+r.width/2,cy:r.top+r.height/2,a:Math.atan2(e.clientY-(r.top+r.height/2),e.clientX-(r.left+r.width/2))};GM.vel=0;svg.setPointerCapture(e.pointerId);svg.classList.add('grab')};
  svg.onpointermove=e=>{const n=e.target.closest&&e.target.closest('.gm-n');GM.hover=n?n.dataset.gg:null;if(!GM.drag)return;const a=Math.atan2(e.clientY-GM.drag.cy,e.clientX-GM.drag.cx);let d=a-GM.drag.a;if(d>Math.PI)d-=2*Math.PI;if(d<-Math.PI)d+=2*Math.PI;GM.rot+=d;GM.vel=d*30;GM.drag.a=a};
  svg.onpointerup=svg.onpointercancel=()=>{GM.drag=null;svg.classList.remove('grab')};svg.onpointerleave=()=>{GM.hover=null}}
function drawGenMap(){const V=innerWidth<700?400:660;if(!GM.built||V!==GM.V)gmBuild();const sel=gSel,now=performance.now();
  GM.from={};Object.keys(G).forEach(k=>GM.from[k]=GM.cur[k]||{r:0,a:0});GM.to=gmTargets(sel);GM.t0=GM.cur[sel]?now:now-1e4;
  // el ángulo de destino se acerca al actual para que nadie dé la vuelta entera
  Object.keys(G).forEach(k=>{const f=GM.from[k],t=GM.to[k];while(t.a-f.a>Math.PI)t.a-=2*Math.PI;while(t.a-f.a<-Math.PI)t.a+=2*Math.PI});
  $('#gmct').textContent=G[sel][0];$('#gmcn').textContent=ART.filter(a=>a.g.includes(sel)).length+' artistas';
  $$('#gmap .gm-n').forEach(n=>{const k=n.dataset.gg;n.classList.toggle('sel',k===sel);n.classList.toggle('mine',S.genres.includes(k)&&k!==sel);n.classList.toggle('near',GM.to[k].b===0)});
  if(!GM.run){GM.run=true;let last=now;(function fr(t){const dt=Math.min(.05,(t-last)/1000);last=t;if(!$('#v-generos').classList.contains('on')||!$('#gmap').isConnected){GM.run=false;return}
    if(!GM.drag){GM.rot+=GM.vel*dt;GM.vel*=Math.pow(.2,dt);if(MOTION&&!GM.hover)GM.rot+=.02*dt}
    const k0=MOTION?Math.min(1,(t-GM.t0)/600):1,e=k0<.5?4*k0*k0*k0:1-Math.pow(-2*k0+2,3)/2,c=GM.V/2,ky=gmKy(),cy=c*ky;let L='';
    if(k0>=1)gmRelax(GM.to,GM.rot,6);
    $$('#gmap .gm-n').forEach(n=>{const k=n.dataset.gg,f=GM.from[k],to=GM.to[k],r=f.r+(to.r-f.r)*e,a=f.a+(to.a-f.a)*e;GM.cur[k]={r,a};const x=c+r*GM.V*Math.cos(a+GM.rot),y=cy+r*GM.V*ky*Math.sin(a+GM.rot);
      n.setAttribute('transform',`translate(${x.toFixed(1)} ${y.toFixed(1)})`);n.style.opacity=k===gSel?Math.max(0,1-e*1.5):1;
      if(to.b===0||k===GM.hover)L+=`<line x1="${c}" y1="${cy}" x2="${x.toFixed(1)}" y2="${y.toFixed(1)}" class="${k===GM.hover?'hov':''}"/>`});
    $('#gmlines').innerHTML=L;requestAnimationFrame(fr)})(now)}}
addEventListener('resize',()=>{if($('#v-generos').classList.contains('on')&&(innerWidth<700?400:660)!==GM.V)drawGenMap()});
$('#v-generos').addEventListener('keydown',e=>{const g=e.target.closest&&e.target.closest('g[data-gg]');if(g&&(e.key==='Enter'||e.key===' ')){e.preventDefault();g.dispatchEvent(new MouseEvent('click',{bubbles:true}))}});
$('#v-generos').addEventListener('click',e=>{const g=e.target.closest('[data-gg]');if(g){gSel=g.dataset.gg;renderGen();if(innerWidth<1000)$('#gsel').scrollIntoView({behavior:'smooth'})}});
/* ---------- new artists ---------- */
function dayIdx(){const d=new Date();return hash(d.getFullYear()+'-'+(d.getMonth()+1)+'-'+d.getDate())%ART.length}
function farFromMe(){ if(!(S.genres.length||S.seeds.length))return ART; const pg=profile().slice(0,4); return ART.filter(a=>Math.min(...a.g.flatMap(x=>pg.map(p=>dist(x,p))))>36) }
const LNAME=Object.fromEntries(LANGS);const ENAME=['','Tranquila','Equilibrada','Con energía'];
const hasProf=()=>!!(S.genres.length||S.seeds.length);
function lvlOf(a){const pg=profile().slice(0,6);let b=1e9;for(const x of a.g)for(const p of pg)b=Math.min(b,dist(x,p));return b<=13?0:b<=36?1:2}
const LVN=[['Familiar Territory',COL.nar],['Crossover',COL.rosa],['Out of Comfort',COL.azul]];
const edots=e=>`<span class="edots" aria-label="Energía ${e} de 3">${[1,2,3].map(k=>`<i class="${k<=e?'on':''}"></i>`).join('')}</span>`;
const dIdx=d=>hash(d.getFullYear()+'-'+(d.getMonth()+1)+'-'+d.getDate())%ART.length;
function renderNew(){renderWeek();mapOpen();slotInit()}
/* encuestas: resultados */
function renderEnc(){const loop=store.get('unloop.loop',null),R=S.res,n=R?R.fam.length+R.cro.length+R.out.length:0;
  $('#encres').innerHTML=`<div style="background:var(--rosa);color:#000"><span>Encuesta de descubrimiento</span>${R?`<b class="big">${n}</b><p>artistas recomendados en tres niveles</p><a href="#resultados">Ver mis resultados →</a>`:`<b class="big">5</b><p>preguntas para empezar a salir de tu bucle.</p><a href="#encuesta">Hacerla ahora →</a>`}</div>
   <div style="background:var(--nar);color:#000"><span>¿Cuánto repites?</span>${loop!=null?`<b class="big">${loop}</b><p>tu índice de bucle, de 0 a 100</p><a href="#test-bucle">Repetir el test →</a>`:`<b class="big">6</b><p>preguntas para saber lo cerrado que está tu bucle.</p><a href="#test-bucle">Hacer el test →</a>`}</div>
   <div style="background:var(--azul);color:#fff"><span>¿Qué te apetece hoy?</span>${moodList.length?`<b class="big">${moodList.length}</b><p>canciones en tu playlist: ${moodList.slice(0,3).map(o=>esc(o.n)).join(', ')}…</p><a href="#tocadiscos" data-mood-dj>Pincharla en el tocadiscos →</a>`:`<b class="big">3</b><p>preguntas para una playlist según tu momento y tu mood.</p><a href="#mood">Crear mi playlist →</a>`}</div>`}
$('#encres').addEventListener('click',e=>{if(e.target.closest('[data-mood-dj]'))djSrc='mood'});
$('#mltd').addEventListener('click',()=>{djSrc='saved'});
/* inicio: hoy */
function renderToday(){const a=ART[dayIdx()],loop=store.get('unloop.loop',null);
  if($('#today3'))$('#today3').innerHTML=`<a href="#nuevos" style="background:var(--g1)"><span class="pill" style="align-self:flex-start"><i class="dot" style="background:var(--rosa)"></i>Artista del día</span>${art(a.n,COL.rosa)}<h3>${esc(a.n)}</h3><p class="mut">${a.g.map(x=>G[x][0]).join(' · ')} · Escucha “${esc(a.s)}”</p></a>
   <a href="#test-bucle" style="background:var(--nar);color:#000"><span>Test</span><h3>¿Cuánto repites?</h3><p>${loop!=null?'Tu último índice de bucle: <b>'+loop+'</b>. ¿Ha cambiado?':'Seis preguntas para medir lo cerrado que está tu bucle.'}</p><span style="margin-top:auto;font-size:26px">→</span></a>
   <a href="#mood" style="background:var(--azul);color:#fff"><span>Playlist</span><h3>¿Qué te apetece hoy?</h3><p>Dinos el momento y el mood y te montamos una playlist para el tocadiscos.</p><span style="margin-top:auto;font-size:26px">→</span></a>`}

/* ---------- investigación: referentes ---------- */
const REFS=[['Spotify Wrapped','#610FB3','Convierte las estadísticas de cada usuario en un resumen visual y emocional de su año, con rankings y curiosidades que invitan a compartir.',['Convertir estadísticas en una historia que despierta curiosidad.','Revelar un dato en cada pantalla.','Dar protagonismo a una cifra o idea principal.','Colores intensos y tipografías grandes.'],'No quiero centrarme en rankings ni en una narrativa anual: quiero usar los datos para investigar hábitos y proponer nuevas formas de descubrir música.','Me quedo con su capacidad para transformar datos en una experiencia atractiva, aplicada a varios años para encontrar patrones y salir de la zona de confort.'],
 ['Played','#1F1D1D','Convierte el historial de Spotify en una especie de diario personal, con calendarios, gráficos e historiales por días, meses y años.',['Combinar estadísticas con imágenes de artistas y álbumes.','Navegar por periodos de tiempo para descubrir patrones.','Un calendario musical para ver la frecuencia de escucha.','Una línea temporal de canciones que se quedan, desaparecen o vuelven.'],'No centraría la experiencia en recordar lo que ya he escuchado, sino en analizar hábitos y fomentar el descubrimiento.','Me quedo con cómo vuelve fáciles de explorar los datos cotidianos y con su calendario como punto de partida para descubrir sonidos nuevos.'],
 ['Last.fm','#D51007','Registra las canciones que escuchas y muestra tus hábitos con estadísticas, rankings e historiales, para ver cómo evolucionan tus gustos.',['Un registro continuo de las escuchas.','Listas y gráficos juntos.','La frecuencia con la que escuchamos cada canción.','Separar lo que escuchamos siempre de lo que olvidamos tras una temporada.'],'No quiero que parezca una base de datos solo para consultar estadísticas: quiero más protagonismo visual.','Me quedo con su sistema de seguimiento para mostrar qué repetimos, qué dejamos y qué recuperamos.'],
 ['Explore My Music Listening History','#302F2F','Transforma el historial en una experiencia visual e interactiva con barras, líneas y animaciones por días y años.',['Convertir miles de reproducciones en una sola composición visual.','Explorar distintos periodos de tiempo.','Formas abstractas, líneas y colores para representar hábitos.','Cada canción como una línea que evoluciona.'],'No usaría algo tan abstracto que cueste entender la información.','Me quedo con cómo cuenta una historia con pocos textos, usando líneas que muestran qué canciones se quedan, desaparecen y vuelven.'],
 ['Mystats.music','#0F0F0F','Permite explorar el historial y ver cómo cambian los gustos con el tiempo: canciones más escuchadas, evolución de artistas y patrones.',['Consultar los datos a distintas escalas de tiempo.','Seguir artistas que aparecen, desaparecen o vuelven.','Comparar años y periodos.','Filtros para ver qué canciones siguen presentes.'],'No quiero que todo sean rankings y tablas: prefiero la exploración visual y algo más dinámico.','Me quedo con la comparación entre etapas para ver qué canciones siguen importando y cuáles han quedado atrás.']];
function renderRefs(){ if($('#refs').children.length) return;
  const IMG=['spotify-wrapped','played','lastfm','explore-my-music','mystats-music'],ACC=['var(--rosa)','var(--nar)','var(--lila)','var(--azul)','var(--ama)'];
  $('#refs').innerHTML=REFS.map(([t,c,trata,si,no,concl],i)=>`<article class="ref2${i%2?' alt':''}" style="--c:${ACC[i%5]}"><div class="ref2-disc"><img tabindex="0" title="Pulsa para ampliar" src="assets/referentes/${IMG[i]}.jpg" alt="Captura de ${esc(t)}" width="500" height="285"></div><div class="ref2-txt"><p class="ref2-n">Referente ${String(i+1).padStart(2,'0')}</p><h3>${esc(t)}</h3><p>${esc(trata)}</p><details><summary>Qué me llevo y qué no</summary><p class="k">Me interesa</p><ul>${(si||[]).map(x=>`<li>${esc(x)}</li>`).join('')}</ul>${no?`<p class="k">No utilizaría</p><p>${esc(no)}</p>`:''}${concl?`<p class="k">Mi conclusión</p><p>${esc(concl)}</p>`:''}</details></div></article>`).join(''); }

/* ---------- encuestas ---------- */
const LOOPQ=[['¿Cuántas veces escuchas tu canción favorita del momento en un día?',['Una o ninguna','2 o 3 veces','Muchas, la tengo en bucle']],
 ['Cuando abres tu app de música, ¿qué haces primero?',['Busco algo nuevo','Pongo una playlist de recomendaciones','Voy directa a mis favoritos']],
 ['¿Cuántos artistas nuevos has descubierto este mes?',['Más de 5','1 o 2','Ninguno']],
 ['¿Escuchas música en otros idiomas que no entiendes?',['Sí, a menudo','A veces','Casi nunca']],
 ['Si te recomiendan un género que no conoces…',['Lo pruebo al momento','Lo guardo para luego','Lo salto']],
 ['¿Tu canción más escuchada de este año es la misma que el año pasado?',['No, cambia mucho','Se parece bastante','Sí, la misma']]];
const MOODQ=[['¿Para qué es la música?',[['Estudiar o concentrarme',1,['ambient','clasica','indiepop','jazz']],['Entrenar',3,['reggaeton','trap','house','hiphop']],['Fiesta',3,['reggaeton','pop','disco','house']],['Relajarme',1,['bossa','soul','folk','rnb']],['Ir en transporte',2,['indierock','pop','latinpop','afro']]]],
 ['¿Cómo te sientes?',[['Con energía',3],['Tranquila / tranquilo',1],['Nostálgica / nostálgico',2],['Con ganas de algo nuevo',0]]],
 ['¿Cuánto quieres arriesgar?',[['Algo conocido',1],['Un poco de todo',2],['Sorpréndeme',3]]]];
let qz=null;
$('#qhub').addEventListener('click',e=>{const b=e.target.closest('[data-quiz]');if(!b)return;qz={t:b.dataset.quiz,i:0,a:[]};drawQuiz();$('#quiz').scrollIntoView({behavior:'smooth'})});
function drawQuiz(){const box=$('#quiz');if(!qz){box.innerHTML='';return}
  const Q=qz.t==='loop'?LOOPQ:MOODQ;
  if(qz.i<Q.length){const [q,opts]=Q[qz.i];box.innerHTML=`<p class="mut" style="margin:0">${qz.t==='loop'?'¿Cuánto repites?':'¿Qué te apetece hoy?'} · ${qz.i+1} de ${Q.length}</p><div class="prog">${Q.map((_,k)=>`<i class="${k<=qz.i?'on':''}"></i>`).join('')}</div><div class="qcard"><h2>${q}</h2><div class="big">${opts.map((o,k)=>`<button class="ch" data-a="${k}"><span>${Array.isArray(o)?o[0]:o}</span></button>`).join('')}</div></div>`;return}
  if(qz.t==='loop'){const sc=Math.round(qz.a.reduce((s,x)=>s+x,0)/(LOOPQ.length*2)*100);const lv=sc<34?['Bucle abierto','Te mueves bastante: ya escuchas cosas distintas. UNLOOP te puede llevar todavía más lejos.',COL.azul]:sc<67?['Bucle a medias','Tienes tus favoritos, pero de vez en cuando sales. Un empujón y descubres mucho más.',COL.rosa]:['Bucle cerrado','Vuelves siempre a los mismos artistas. Normal, nos pasa a casi todos. Empieza por Familiar Territory.',COL.nar];
    box.innerHTML=`<p class="mut" style="margin:0">Tu índice de bucle</p><div class="big-n" style="color:${lv[2]}">${sc}</div><div class="meter"><i id="mt" style="width:0"></i></div><div class="rl"><span>Abierto</span><span>Cerrado</span></div><h2 style="margin-top:28px">${lv[0]}</h2><p class="lead" style="margin:0">${lv[1]}</p><div class="rowbtns"><a class="btn" href="#encuesta">Hacer la encuesta de descubrimiento</a><button class="btn o" data-quiz-again="loop">Repetir el test</button></div>`;
    requestAnimationFrame(()=>requestAnimationFrame(()=>{const m=$('#mt');if(m)m.style.width=sc+'%'}));store.set('unloop.loop',sc);push({indice_bucle:sc});return}
  const [m1,m2,m3]=qz.a;const mom=MOODQ[0][1][m1];let energy=mom[1];const feel=MOODQ[1][1][m2][1];if(feel)energy=Math.round((energy+feel)/2);const risk=MOODQ[2][1][m3][1];
  let gs=mom[2].slice();if(risk>=2){const far=Object.keys(G).filter(k=>Math.min(...gs.map(g=>dist(k,g)))>(risk===3?40:18));gs=gs.slice(0,risk===3?1:3).concat(far.sort(()=>Math.random()-.5).slice(0,risk===3?3:1))}
  let pool=ART.filter(a=>a.g.some(g=>gs.includes(g)));pool.sort((x,y)=>Math.abs(x.e-energy)-Math.abs(y.e-energy)+(Math.random()-.5)*1.2);const pick=pool.slice(0,8);
  moodList=pick.map(a=>({n:a.n,s:a.s}));store.set('unloop.mood',moodList);push({mood:moodList.map(o=>o.n+' – '+o.s).join(' | ')});
  box.innerHTML=`<p class="mut" style="margin:0">Tu playlist de hoy</p><h2>${esc(mom[0])}</h2><div class="mlist">${pick.map(a=>`<div><span class="d" data-ph="${esc(a.n)}" style="background:radial-gradient(circle at 30% 30%,${COL[['nar','ama','rosa','lila','azul'][hash(a.n)%5]]},#000)"></span><span><strong style="font-family:var(--h);font-weight:400">${esc(a.n)}</strong><br><span class="mut">“${esc(a.s)}”</span></span></div>`).join('')}</div><div class="rowbtns"><a class="btn" href="#tocadiscos" id="tomix">Pincharla en el tocadiscos</a><button class="btn o" data-quiz-again="mood">Otra vez</button></div>`;
  $('#tomix').addEventListener('click',()=>{djSrc='mood'});}
$('#quiz').addEventListener('click',e=>{const b=e.target.closest('[data-a]');if(b&&qz){const Q=qz.t==='loop'?LOOPQ:MOODQ;qz.a.push(+b.dataset.a);qz.i++;drawQuiz();return}
  const r=e.target.closest('[data-quiz-again]');if(r){qz={t:r.dataset.quizAgain,i:0,a:[]};drawQuiz()}});
let moodList=store.get('unloop.mood',[]);

/* ---------- tocadiscos: dos platos y mesa de mezclas ---------- */
let djSrc=null,qSrc=null,queue=[],AC=null,M={},noiseBuf=null,mat=2,fx={filter:false,echo:false,cut:false,bass:false,verb:false,phone:false};
const MATS=[['Negro','#111','radial-gradient(circle,#1c1c1c,#050505)'],['Rayas','repeating-linear-gradient(135deg,#111 0 6px,#fff 6px 12px)','repeating-conic-gradient(#0b0b0b 0 10deg,#f2f2f2 10deg 20deg)'],['Arcoíris','conic-gradient(#FF7D00,#EEC800,#FF0EB8,#A43BF1,#2037DC,#FF7D00)','conic-gradient(#FF7D00,#EEC800,#FF0EB8,#A43BF1,#2037DC,#FF7D00)'],['Rosa','#FF0EB8','radial-gradient(circle,#ff5fd0,#FF0EB8 60%,#a1006f)'],['Transparente','linear-gradient(135deg,rgba(255,255,255,.5),rgba(255,255,255,.1))','radial-gradient(circle,rgba(255,255,255,.28),rgba(255,255,255,.06))']];
const vz=$('#viz'),vctx=vz&&vz.getContext('2d');let vbuf=null;
const DCOL=['#FF7D00','#2037DC'],DL=['A','B'];
const ENERGY=n=>{const a=BYK.get(norm(n));return a?a.e:1+hash(n)%3};
function trackArt(n){const pal=Object.values(COL),hh=hash(n);return `radial-gradient(circle at ${30+hh%40}% ${30+(hh>>3)%40}%,${pal[hh%5]},${pal[(hh>>2)%5]} 55%,#111)`}
const fmt=s=>{s=Math.max(0,Math.floor(s||0));return Math.floor(s/60)+':'+String(s%60).padStart(2,'0')};
const spTrack=t=>'https://open.spotify.com/search/'+encodeURIComponent((t.n+' '+(t.s||'')).trim());

/* --- sonido --- */
function initAudio(){ if(AC) return AC; const C=window.AudioContext||window.webkitAudioContext; if(!C) return null; AC=new C();
  M.master=AC.createGain();M.master.gain.value=.9;M.filter=AC.createBiquadFilter();M.filter.type='lowpass';M.filter.frequency.value=18000;M.cut=AC.createGain();
  M.bass=AC.createBiquadFilter();M.bass.type='lowshelf';M.bass.frequency.value=160;M.bass.gain.value=0;
  M.phone=AC.createBiquadFilter();M.phone.type='allpass';M.phone.frequency.value=1600;M.phone.Q.value=1;
  M.pads=AC.createGain();M.pads.gain.value=.9;M.out=AC.createGain();
  M.delay=AC.createDelay(1);M.delay.delayTime.value=.33;M.fb=AC.createGain();M.fb.gain.value=0;M.wet=AC.createGain();M.wet.gain.value=0;
  M.verb=AC.createConvolver();M.vsend=AC.createGain();M.vsend.gain.value=0;{const L=AC.sampleRate*2.2,ir=AC.createBuffer(2,L,AC.sampleRate);for(let c=0;c<2;c++){const x=ir.getChannelData(c);for(let i=0;i<L;i++)x[i]=(Math.random()*2-1)*Math.pow(1-i/L,2.6)}M.verb.buffer=ir}
  M.master.connect(M.bass);M.pads.connect(M.bass);M.bass.connect(M.phone);M.phone.connect(M.filter);M.filter.connect(M.cut);M.cut.connect(M.out);
  M.filter.connect(M.delay);M.delay.connect(M.fb);M.fb.connect(M.delay);M.delay.connect(M.wet);M.wet.connect(M.out);
  M.filter.connect(M.vsend);M.vsend.connect(M.verb);M.verb.connect(M.out);
  M.an=AC.createAnalyser();M.an.fftSize=256;M.out.connect(M.an);M.out.connect(AC.destination);
  try{M.rec=AC.createMediaStreamDestination();M.out.connect(M.rec)}catch(e){M.rec=null}
  noiseBuf=AC.createBuffer(1,AC.sampleRate,AC.sampleRate);const d=noiseBuf.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;
  D.forEach(dk=>buildChain(dk)); return AC}
const mtof=m=>440*Math.pow(2,(m-69)/12);
function env(g,t,a,v,r){g.gain.setValueAtTime(0.0001,t);g.gain.exponentialRampToValueAtTime(v,t+a);g.gain.exponentialRampToValueAtTime(0.0001,t+a+r)}
function kick(out,t){const o=AC.createOscillator(),g=AC.createGain();o.frequency.setValueAtTime(150,t);o.frequency.exponentialRampToValueAtTime(42,t+.12);env(g,t,.004,.9,.32);o.connect(g);g.connect(out);o.start(t);o.stop(t+.4)}
function noise(out,t,f,v,r){const s=AC.createBufferSource(),fl=AC.createBiquadFilter(),g=AC.createGain();s.buffer=noiseBuf;fl.type='highpass';fl.frequency.value=f;env(g,t,.002,v,r);s.connect(fl);fl.connect(g);g.connect(out);s.start(t);s.stop(t+r+.05)}
function tone(out,t,f,type,v,r,lp){const o=AC.createOscillator(),g=AC.createGain();o.type=type;o.frequency.value=f;let n=o;if(lp){const fl=AC.createBiquadFilter();fl.type='lowpass';fl.frequency.value=lp;o.connect(fl);n=fl}env(g,t,.01,v,r);n.connect(g);g.connect(out);o.start(t);o.stop(t+r+.05)}

/* --- platos --- */
const D=[0,1].map(i=>({i,t:null,el:null,wa:false,syn:null,on:false,loop:null,cues:[null,null,null],rate:1,vol:.9,eq:{h:0,m:0,l:0,f:0},arm:-30,armDrag:null,ang:0,drag:null,brake:0,tok:0}));
function buildChain(dk){const n={};n.in=AC.createGain();n.h=AC.createBiquadFilter();n.h.type='highshelf';n.h.frequency.value=3500;n.m=AC.createBiquadFilter();n.m.type='peaking';n.m.frequency.value=1000;n.m.Q.value=.8;
  n.l=AC.createBiquadFilter();n.l.type='lowshelf';n.l.frequency.value=220;n.f=AC.createBiquadFilter();n.f.type='allpass';n.v=AC.createGain();n.x=AC.createGain();
  n.in.connect(n.l);n.l.connect(n.m);n.m.connect(n.h);n.h.connect(n.f);n.f.connect(n.v);n.v.connect(n.x);n.x.connect(M.master);dk.n=n;applyEq(dk);applyMix()}
function applyEq(dk){const n=dk.n;if(!n)return;const t=AC.currentTime;n.h.gain.setTargetAtTime(dk.eq.h,t,.03);n.m.gain.setTargetAtTime(dk.eq.m,t,.03);n.l.gain.setTargetAtTime(dk.eq.l,t,.03);
  const f=dk.eq.f;if(Math.abs(f)<.04){n.f.type='allpass'}else if(f<0){n.f.type='lowpass';n.f.frequency.setTargetAtTime(18000*Math.pow(.012,-f),t,.03);n.f.Q.value=4}else{n.f.type='highpass';n.f.frequency.setTargetAtTime(20*Math.pow(300,f),t,.03);n.f.Q.value=4}}
function xfGain(i){const x=+$('#xf').value;return i===0?Math.cos(x*Math.PI/2):Math.cos((1-x)*Math.PI/2)}
function applyMix(){D.forEach(dk=>{const g=dk.vol*xfGain(dk.i)*(1-dk.brake*.6);if(dk.n){dk.n.v.gain.setTargetAtTime(dk.vol,AC.currentTime,.02);dk.n.x.gain.setTargetAtTime(xfGain(dk.i),AC.currentTime,.02)}if(dk.el&&!dk.wa)dk.el.volume=Math.max(0,Math.min(1,g))})}

/* --- vistas previas de 30 s (catálogo público de Apple Music) --- */
const PREV=new Map();let PREV_OFF=false;
function jsonp(url,ms){return new Promise((res,rej)=>{const cb='ulp'+Math.random().toString(36).slice(2);const s=document.createElement('script');const done=()=>{try{delete window[cb]}catch(e){window[cb]=undefined}s.remove()};const to=setTimeout(()=>{done();rej('timeout')},ms||5000);window[cb]=d=>{clearTimeout(to);done();res(d)};s.onerror=()=>{clearTimeout(to);done();rej('error')};s.src=url+'&callback='+cb;document.head.appendChild(s)})}
async function lookup(t){const k=norm(t.n+'|'+t.s);if(PREV.has(k))return PREV.get(k);if(PREV_OFF)return null;
  try{const d=await jsonp('https://itunes.apple.com/search?media=music&entity=song&limit=8&country=es&term='+encodeURIComponent((t.n+' '+(t.s||'')).trim()),6000);
    const all=(d&&d.results||[]).filter(r=>r.trackName),nn=norm(t.n),ns=norm(t.s||''),okA=x=>{const a=norm(x.artistName||'');return a.includes(nn)||nn.includes(a)},okS=x=>!ns||norm(x.trackName).includes(ns)||ns.includes(norm(x.trackName));
    const pick=f=>all.find(x=>okA(x)&&okS(x)&&f(x))||all.find(x=>okA(x)&&f(x))||all.find(f);
    const r=pick(x=>x.previewUrl&&/^https?:\/\//.test(x.previewUrl)),ra=pick(x=>/^https?:\/\//.test(x.artworkUrl100||''))||r;
    const art=ra&&/^https?:\/\//.test(ra.artworkUrl100||'')?ra.artworkUrl100.replace('100x100bb','600x600bb'):'';
    const v=r||art?{url:r?r.previewUrl:'',art,link:(r||ra).trackViewUrl||''}:null;PREV.set(k,v);return v}
  catch(e){if(e==='error'){PREV_OFF=true;$('#djdemo').hidden=false}PREV.set(k,null);return null}}
function coverHTML(t){const v=t&&PREV.get(norm(t.n+'|'+t.s)),pal=['#A43BF1','#FF0EB8','#2037DC','#FF7D00','#A43BF1'],c=pal[hash(norm(t.n+'|'+(t.s||'')))%5];
  return `<span class="cv tcv" style="--tc:${c};background:${trackArt(t.n)}">${v&&v.art?`<img src="${esc(v.art)}" alt="" loading="lazy" onerror="this.remove()"><i></i>`:''}</span>`}
function artBg(t){const v=t&&PREV.get(norm(t.n+'|'+t.s));return v&&v.art?`center/cover no-repeat url("${v.art.replace(/["\\()]/g,'')}"), ${trackArt(t.n)}`:trackArt(t?t.n:'')}
/* Cada plato tiene dos reproductores fijos que se «desbloquean» con el primer toque (Safari, iPhone y iPad solo dejan sonar audio que empieza con un clic). */
const SILENT='data:audio/wav;base64,UklGRiQAAABXQVZFZm10IBAAAAABAAEARKwAAIhYAQACABAAZGF0YQAAAAA=';
function unlock(){if(!initAudio())return;AC.resume();D.forEach(dk=>{if(dk.pool)return;const mk=cors=>{const el=new Audio();if(cors)el.crossOrigin='anonymous';el.preload='auto';el.playsInline=true;el.setAttribute('playsinline','');el.src=SILENT;el.play().then(()=>el.pause()).catch(()=>{});
      el.addEventListener('ended',()=>{if(dk.el!==el||el.src===SILENT)return;dk.on=false;deckUI(dk.i);djHint()});return el};
    dk.pool={wa:mk(true),plain:mk(false)};try{dk.pool.src=AC.createMediaElementSource(dk.pool.wa);dk.pool.src.connect(dk.n.in)}catch(e){dk.pool.src=null}})}
function setSrc(el,url){return new Promise(res=>{let done=false;const fin=ok=>{if(done)return;done=true;el.removeEventListener('loadedmetadata',y);el.removeEventListener('error',n);res(ok)};const y=()=>fin(true),n=()=>fin(false);
  el.addEventListener('loadedmetadata',y);el.addEventListener('error',n);el.src=url;el.load();setTimeout(()=>fin(el.error?false:'slow'),7000)})}

/* ritmo generado cuando no hay vista previa */
function params(t){const hh=hash(t.n+'|'+t.s),e=ENERGY(t.n);const bpm=[0,82,98,118][e]+hh%12;const root=40+hh%12;const minor=(hh>>3)%2===0;const sc=minor?[0,2,3,5,7,8,10]:[0,2,4,5,7,9,11];
  const kk=[0,4,8,12].concat((hh>>5)%2?[10]:[]);const bass=[0,1,2,3].map(k=>sc[((hh>>(k*3))&7)%7]);const prog=[0,1,2,3].map(k=>[0,3,4,5,2][((hh>>(k*2+8))&7)%5]);return {bpm,root,sc,kick:kk,bass,prog,hat16:e===3,swing:(hh%5)/100}}
let synT=null;
function synTick(){for(const dk of D){const s=dk.syn;if(!s||!dk.on)continue;const p=s.p,stepDur=60/(p.bpm*dk.rate)/4,out=dk.n.in;
  while(s.next<AC.currentTime+.12){const st=s.step%16,bar=Math.floor(s.step/16)%4,t=s.next+(st%2?p.swing:0);
    if(p.kick.includes(st))kick(out,t);if(st===4||st===12){noise(out,t,1800,.35,.16);tone(out,t,190,'triangle',.18,.08)}if(p.hat16||st%2===0)noise(out,t,7500,st%4===2?.12:.06,.04);
    if(st%4===0||st===6||st===14)tone(out,t,mtof(p.root+p.bass[(st/4|0)%4]),'sawtooth',.22,.18,500);
    if(st===0||st===8){const ch=p.prog[bar];[0,2,4].forEach(k=>{const deg=p.sc[(ch+k)%7]+12*Math.floor((ch+k)/7);tone(out,t,mtof(p.root+24+deg),'triangle',.05,.5)})}
    s.next+=stepDur;s.step++}}}

function unload(dk){dk.on=false;if(dk.el){try{dk.el.pause()}catch(e){}}dk.el=null;dk.syn=null;dk.loop=null;dk.cues=[null,null,null]}
async function loadDeck(i,t,autoplay){if(!initAudio()||!t)return;unlock();const dk=D[i],tok=++dk.tok;unload(dk);dk.t=t;deckUI(i,'load');
  const pv=await lookup(t);if(tok!==dk.tok)return;
  if(pv&&pv.url&&dk.pool){let el=null,wa=false;
    if(dk.pool.src&&await setSrc(dk.pool.wa,pv.url)){el=dk.pool.wa;wa=true}else if(await setSrc(dk.pool.plain,pv.url)){el=dk.pool.plain}
    if(tok!==dk.tok)return;
    if(el){dk.el=el;dk.wa=wa;el.preservesPitch=el.webkitPreservesPitch=$('#kl'+i).checked;el.playbackRate=dk.rate;el.currentTime=0}}
  if(!dk.el)dk.syn={p:params(t),step:0,next:0};
  applyMix();deckUI(i);drawQueue();djHint();if(autoplay)playDeck(i)}
function playDeck(i){const dk=D[i];if(!initAudio())return;AC.resume();if(!dk.t){const nx=nextTrack();if(nx){loadDeck(i,nx,true)}else{$('#djhint').textContent='Primero carga una canción en el plato '+DL[i]+' (botón '+DL[i]+' de la lista).'}return}
  if(dk.on)return;dk.on=true;dk.brake=0;applyMix();
  if(dk.el){if(dk.el.ended||dk.el.currentTime>=(dk.el.duration||30)-.2)dk.el.currentTime=0;dk.el.play().catch(err=>{dk.on=false;deckUI(i);$('#djhint').textContent=err&&err.name==='NotAllowedError'?'Tu navegador ha bloqueado el sonido: pulsa «▶ Poner» en el plato '+DL[i]+'.':'No se ha podido reproducir esta canción. Prueba con otra.'})}else if(dk.syn){dk.syn.next=AC.currentTime+.05;dk.syn.step=0;if(!synT)synT=setInterval(synTick,25)}
  deckUI(i);djHint()}
function stopDeck(i,brake){const dk=D[i];if(!dk.on)return;if(!brake||!dk.el){dk.on=false;if(dk.el)dk.el.pause();deckUI(i);djHint();return}
  const r0=dk.rate,t0=performance.now();const iv=setInterval(()=>{const k=Math.min(1,(performance.now()-t0)/650);dk.brake=k;try{dk.el.playbackRate=Math.max(.1,r0*(1-k))}catch(e){}applyMix();
    if(k>=1){clearInterval(iv);dk.on=false;dk.brake=0;dk.el.pause();dk.el.playbackRate=r0;applyMix();deckUI(i);djHint()}},30)}
function deckUI(i,state){const dk=D[i],t=dk.t,root=$('#dk'+i);root.classList.toggle('on',dk.on);root.classList.toggle('empty',!t);
  $('#tt'+i).textContent=t?(t.s||t.n):'';$('#ta'+i).textContent=state==='load'?'Cargando la canción…':t?(t.s?t.n:'')+(dk.el?'':' · ritmo generado'):'';
  $('#cv'+i).style.background=t?artBg(t):'';$('#lab'+i).style.background=t?artBg(t):'';$('#labt'+i).textContent=t?(t.s||t.n):'';
  const pb=root.querySelector('[data-act=play]');pb.setAttribute('aria-pressed',dk.on);pb.textContent=dk.on?'❚❚ Pausa':'▶ Poner';
  root.querySelector('[data-act=loop]').setAttribute('aria-pressed',!!dk.loop);
  root.querySelectorAll('[data-cue]').forEach(b=>b.classList.toggle('set',dk.cues[+b.dataset.cue]!=null));
  $('#sk'+i).disabled=!dk.el;$('#td'+i).textContent=dk.el?fmt(dk.el.duration||30):'∞'}

/* --- mezclar --- */
let mixing=false;
function nextTrack(){const used=new Set(D.filter(d=>d.t).map(d=>norm(d.t.n+'|'+d.t.s)));return queue.find(t=>!used.has(norm(t.n+'|'+t.s)))||queue[0]||null}
async function autoMix(){if(mixing)return;const from=D.find(d=>d.on)||D[+(+$('#xf').value>.5)];const to=D[1-from.i];
  if(!to.t||to.t===from.t){const nx=nextTrack();if(!nx){$('#djhint').textContent='Añade más canciones a la lista para poder mezclar.';return}await loadDeck(to.i,nx,false)}
  mixing=true;$('#mix').disabled=true;if(to.el)to.el.currentTime=0;playDeck(to.i);const x0=+$('#xf').value,x1=to.i===1?1:0,t0=performance.now(),dur=8000;
  const iv=setInterval(()=>{const k=Math.min(1,(performance.now()-t0)/dur);$('#xf').value=x0+(x1-x0)*k;applyMix();if(k>=1){clearInterval(iv);if(from.on)stopDeck(from.i,false);mixing=false;$('#mix').disabled=false;
    if($('#autodj').checked){const nx=nextTrack();if(nx)loadDeck(from.i,nx,false)}djHint()}},40)}
$('#mix').addEventListener('click',()=>{unlock();autoMix()});
$('#djmore').addEventListener('click',()=>{const st=$('#studio'),on=st.classList.toggle('simple');const adv=!on;$('#djmore').setAttribute('aria-pressed',adv);$('#djmore').textContent=adv?'－ Menos controles':'＋ Más controles';try{localStorage.setItem('unloop.djadv',adv?'1':'')}catch(e){}});
try{if(localStorage.getItem('unloop.djadv')){$('#studio').classList.remove('simple');$('#djmore').setAttribute('aria-pressed',true);$('#djmore').textContent='－ Menos controles'}}catch(e){}
$('#xf').addEventListener('input',()=>{if(AC)applyMix()});

/* --- controles de cada plato --- */
$$('.dk').forEach(root=>{const i=+root.dataset.d,dk=D[i];
  root.querySelector('.dk-btns').addEventListener('click',e=>{const b=e.target.closest('[data-act]');if(!b)return;const a=b.dataset.act;unlock();
    if(a==='play'){dk.on?stopDeck(i,false):playDeck(i)}
    if(a==='cue'){if(dk.el){dk.el.currentTime=0}else if(dk.syn){dk.syn.step=0}}
    if(a==='loop'){if(dk.loop){dk.loop=null}else if(dk.el){const b2=dk.el.currentTime,a2=Math.max(0,b2-2);dk.loop={a:a2,b:b2>0.3?b2:2};dk.el.currentTime=dk.loop.a}else if(dk.syn){dk.loop={syn:true}}deckUI(i)}
    if(a==='sync'){const o=D[1-i];dk.rate=o.rate;$('#rt'+i).value=o.rate;setRate(i);if(dk.syn&&o.syn)dk.syn.p.bpm=o.syn.p.bpm}});
  root.querySelector('.dk-cues').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;if(b.dataset.act==='clrcue'){dk.cues=[null,null,null];deckUI(i);return}
    const k=+b.dataset.cue;if(!dk.el)return;if(dk.cues[k]==null){dk.cues[k]=dk.el.currentTime;deckUI(i)}else{dk.el.currentTime=dk.cues[k];if(!dk.on)playDeck(i)}});
  $('#sk'+i).addEventListener('input',e=>{if(dk.el&&dk.el.duration)dk.el.currentTime=e.target.value/1000*dk.el.duration});
  $('#rt'+i).addEventListener('input',()=>{dk.rate=+$('#rt'+i).value;setRate(i)});
  $('#rt'+i).addEventListener('dblclick',()=>{dk.rate=1;$('#rt'+i).value=1;setRate(i)});
  $('#kl'+i).addEventListener('change',e=>{if(dk.el){dk.el.preservesPitch=dk.el.webkitPreservesPitch=e.target.checked}});
  /* brazo */
  const arm=$('#arm'+i);const pivot=()=>{const b=arm.getBoundingClientRect();return {x:b.left+b.width*.76,y:b.top+b.height*.22}};const pAng=e=>{const p=pivot();return Math.atan2(e.clientY-p.y,e.clientX-p.x)*180/Math.PI};
  arm.addEventListener('pointerdown',e=>{e.preventDefault();unlock();dk.armDrag={a:pAng(e),start:dk.arm,moved:false};arm.setPointerCapture(e.pointerId)});
  arm.addEventListener('pointermove',e=>{if(!dk.armDrag)return;let d=pAng(e)-dk.armDrag.a;if(d>180)d-=360;if(d<-180)d+=360;if(Math.abs(d)>2)dk.armDrag.moved=true;dk.arm=Math.max(-34,Math.min(20,dk.armDrag.start+d));
    if(dk.on&&dk.el&&dk.el.duration&&dk.arm>-12){dk.el.currentTime=Math.max(0,Math.min(dk.el.duration-.2,(dk.arm+2)/18*dk.el.duration))}});
  const up=()=>{if(!dk.armDrag)return;const moved=dk.armDrag.moved;dk.armDrag=null;if(!moved){dk.on?stopDeck(i,true):playDeck(i);return}if(dk.arm>-14){if(!dk.on)playDeck(i)}else if(dk.on)stopDeck(i,true)};
  arm.addEventListener('pointerup',up);arm.addEventListener('pointercancel',up);
  arm.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();dk.on?stopDeck(i,true):playDeck(i)}});
  /* scratch */
  const pl=$('#pl'+i);const angAt=e=>{const b=pl.getBoundingClientRect();return Math.atan2(e.clientY-(b.top+b.height/2),e.clientX-(b.left+b.width/2))*180/Math.PI};
  pl.addEventListener('pointerdown',e=>{if(!dk.t)return;initAudio();dk.drag={a:angAt(e),was:dk.on};pl.setPointerCapture(e.pointerId);if(dk.el&&dk.on)dk.el.pause()});
  pl.addEventListener('pointermove',e=>{if(!dk.drag)return;const a=angAt(e);let d=a-dk.drag.a;if(d>180)d-=360;if(d<-180)d+=360;dk.ang+=d;dk.drag.a=a;
    if(dk.el){const el=dk.el;el.currentTime=Math.max(0,Math.min((el.duration||30)-.1,el.currentTime+d/360*1.8))}
    if(AC&&Math.abs(d)>1.5){const s=AC.createBufferSource(),f=AC.createBiquadFilter(),g=AC.createGain();s.buffer=noiseBuf;s.playbackRate.value=Math.min(4,.4+Math.abs(d)/8);f.type='bandpass';f.frequency.value=500+Math.abs(d)*45;g.gain.value=.22*dk.vol*xfGain(i);s.connect(f);f.connect(g);g.connect(M.out);s.start();s.stop(AC.currentTime+.05)}});
  const end=()=>{if(!dk.drag)return;const w=dk.drag.was;dk.drag=null;if(w&&dk.el&&dk.on)dk.el.play().catch(()=>{})};pl.addEventListener('pointerup',end);pl.addEventListener('pointercancel',end);
  pl.querySelector('.dots').innerHTML=(()=>{let s='';for(const r of [48.2,46.4])for(let k=0;k<90;k++){const a=k/90*Math.PI*2;s+=`<circle cx="${50+Math.cos(a)*r}" cy="${50+Math.sin(a)*r}" r="${r>47?.8:.6}" fill="#eee"/>`}return s})()});
function setRate(i){const dk=D[i];$('#rtv'+i).textContent=Math.round(dk.rate*100)+' %';if(dk.el)dk.el.playbackRate=dk.rate}
$$('.mx-col').forEach(col=>{const i=+col.dataset.d;col.addEventListener('input',e=>{const k=e.target.dataset.eq;if(!k)return;const v=+e.target.value;initAudio();if(k==='v')D[i].vol=v;else D[i].eq[k]=v;applyEq(D[i]);applyMix()});
  col.addEventListener('dblclick',e=>{const k=e.target.dataset&&e.target.dataset.eq;if(!k||k==='v')return;e.target.value=0;D[i].eq[k]=0;applyEq(D[i])})});

/* --- lista de canciones --- */
function loadQueue(src){djSrc=src;qSrc=src;let list=[];
  if(src==='res'){if(!S.res&&(S.seeds.length||S.genres.length))compute();const R=S.res;list=R?['fam','cro','out'].flatMap(k=>R[k].map(x=>({n:x.a.n,s:x.a.s}))):[]}
  if(src==='mood')list=moodList.slice();if(src==='saved')list=saved.map(o=>({n:o.n,s:o.s}));
  if(src==='rand')list=ART.slice().sort(()=>Math.random()-.5).slice(0,12).map(a=>({n:a.n,s:a.s}));
  if(src==='paste')list=queue.filter(x=>x.pasted);
  queue=list;$$('#srcs button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.src===src));$('#paste').hidden=src!=='paste';drawQueue();prefetch();
  if(!list.length&&src!=='paste')$('#queue').innerHTML=`<p style="font-size:15px">${src==='res'?'Todavía no tienes resultados. <a href="#encuesta">Haz la encuesta</a> o elige «Al azar».':src==='mood'?'Haz la encuesta <a href="#mood">¿Qué te apetece hoy?</a> para tener tu playlist de mood.':'Guarda canciones con ♥ en tus resultados para verlas aquí.'}</p>`;djHint()}
function drawQueue(){const inD=t=>D.map(d=>d.t&&norm(d.t.n+'|'+d.t.s)===norm(t.n+'|'+t.s));
  $('#queue').innerHTML=queue.map((t,i)=>{const [a,b]=inD(t);return `<div class="qi${a?' inA':''}${b?' inB':''}">${coverHTML(t)}<div><b>${esc(t.s||t.n)}</b><span>${esc(t.s?t.n:'')}</span></div><div class="qa"><a class="sp" href="${spTrack(t)}" target="_blank" rel="noopener" title="Escuchar entera en Spotify">Spotify ↗</a><button class="ld" data-to="0" data-q="${i}" aria-label="Cargar ${esc(t.s||t.n)} en el plato A">A</button><button class="ld" data-to="1" data-q="${i}" aria-label="Cargar ${esc(t.s||t.n)} en el plato B">B</button></div></div>`}).join('')}
$('#queue').addEventListener('click',e=>{const b=e.target.closest('.ld');if(!b)return;unlock();const i=+b.dataset.to,t=queue[+b.dataset.q];const other=D[1-i];loadDeck(i,t,!other.on)});
async function prefetch(){const q=queue.slice(),todo=q.filter(t=>!PREV.has(norm(t.n+'|'+t.s)));let i=0,dirty=0,tm=null;const redraw=()=>{if(queue===q||queue.join()===q.join())drawQueue()};
  async function w(){while(i<todo.length&&!PREV_OFF){const t=todo[i++];await lookup(t);dirty++;clearTimeout(tm);tm=setTimeout(redraw,150)}}
  await Promise.all([w(),w(),w()])}
let djFound=[];
async function djSearch(q){const box=$('#djres');q=q.trim();if(!q){box.innerHTML='';return}box.innerHTML='<p class="mut2">Buscando…</p>';let list=[],from='apple';
  if(!PREV_OFF){try{const d=await jsonp('https://itunes.apple.com/search?media=music&entity=song&limit=8&country=es&term='+encodeURIComponent(q),6000);
    list=(d&&d.results||[]).filter(r=>r.trackName&&r.artistName).map(r=>{const t={n:r.artistName,s:r.trackName};if(r.previewUrl)PREV.set(norm(t.n+'|'+t.s),{url:r.previewUrl,art:(r.artworkUrl100||'').replace('100x100bb','600x600bb'),link:r.trackViewUrl||''});return t})}
    catch(e){if(e==='error'){PREV_OFF=true;$('#djdemo').hidden=false}}}
  if(!list.length){from='cat';const nq=norm(q);list=ART.filter(a=>norm(a.n).includes(nq)||norm(a.s).includes(nq)).slice(0,8).map(a=>({n:a.n,s:a.s}))}
  djFound=list;box.innerHTML=list.length?list.map((t,i)=>`<div class="dr">${coverHTML(t)}<div><b>${esc(t.s)}</b><small>${esc(t.n)}</small></div><div class="qa"><button data-dq="${i}">+ Lista</button><button class="ld" data-to="0" data-dp="${i}" aria-label="Cargar en el plato A">A</button><button class="ld" data-to="1" data-dp="${i}" aria-label="Cargar en el plato B">B</button></div></div>`).join(''):'<p class="mut2">No hemos encontrado esa canción. Prueba con el nombre del artista.</p>'}
$('#djsf').addEventListener('submit',e=>{e.preventDefault();djSearch($('#djq').value)});
$('#djres').addEventListener('click',e=>{unlock();const l=e.target.closest('.ld'),a=e.target.closest('[data-dq]');if(a){const t=djFound[+a.dataset.dq];queue.push(Object.assign({},t));drawQueue();a.textContent='✓ En la lista';a.disabled=true;return}
  if(l){const t=Object.assign({},djFound[+l.dataset.dp]),i=+l.dataset.to;if(!queue.some(q=>norm(q.n+'|'+q.s)===norm(t.n+'|'+t.s))){queue.unshift(t);drawQueue()}loadDeck(i,t,!D[1-i].on)}});
$('#srcs').addEventListener('click',e=>{const b=e.target.closest('[data-src]');if(b)loadQueue(b.dataset.src)});
$('#pgo').addEventListener('click',()=>{const lines=$('#ptxt').value.split('\n').map(s=>s.trim()).filter(Boolean).slice(0,40);queue=lines.map(l=>{const m=l.split(/\s+[-–—]\s+/);return m.length>1?{n:m[0],s:m.slice(1).join(' - '),pasted:true}:{n:l,s:'',pasted:true}});drawQueue();prefetch()});
function djHint(){const el=$('#djhint');if(el)el.textContent=''}
function djOpen(){$('#mats').innerHTML||($('#mats').innerHTML=MATS.map(([n,bg],k)=>`<button data-mat="${k}" aria-pressed="${k===mat}"><i style="background:${bg}"></i>${n}</button>`).join(''),setMat(mat,true),buildPads(),buildSeq());
  if(PREV_OFF)$('#djdemo').hidden=false;if(djSrc&&djSrc!==qSrc)loadQueue(djSrc);else if(!queue.length)loadQueue(S.res||S.seeds.length?'res':moodList.length?'mood':'rand');D.forEach((_,i)=>deckUI(i));djHint()}

/* --- vinilos --- */
function setMat(k,quiet){mat=k;$$('#mats button').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.mat===k));D.forEach(dk=>{const r=$('#rec'+dk.i);r.style.background=MATS[k][2];if(!quiet){r.classList.remove('pop');void r.offsetWidth;r.classList.add('pop')}});
  if(!quiet&&initAudio()){AC.resume();const t=AC.currentTime;tone(M.out,t,880,'sine',.15,.08);tone(M.out,t+.07,1320,'sine',.12,.12)}}
$('#mats').addEventListener('click',e=>{const b=e.target.closest('[data-mat]');if(b)setMat(+b.dataset.mat)});

/* --- efectos generales --- */
$$('.st-fx [data-fx]').forEach(b=>b.addEventListener('click',()=>{if(!initAudio())return;AC.resume();const k=b.dataset.fx;fx[k]=!fx[k];b.setAttribute('aria-pressed',fx[k]);const t=AC.currentTime;
  if(k==='filter')M.filter.frequency.setTargetAtTime(fx.filter?700:18000,t,.25);if(k==='cut')cutLoop();if(k==='echo'){M.fb.gain.setTargetAtTime(fx.echo?.45:0,t,.1);M.wet.gain.setTargetAtTime(fx.echo?.5:0,t,.1)}
  if(k==='bass')M.bass.gain.setTargetAtTime(fx.bass?14:0,t,.1);if(k==='verb')M.vsend.gain.setTargetAtTime(fx.verb?.9:0,t,.1);if(k==='phone'){M.phone.type=fx.phone?'bandpass':'allpass';M.phone.Q.value=fx.phone?2.2:1}}));
let cutT=null;function cutLoop(){clearInterval(cutT);if(!fx.cut){M.cut.gain.setTargetAtTime(1,AC.currentTime,.01);return}let on=true;cutT=setInterval(()=>{on=!on;M.cut.gain.setTargetAtTime(on?1:0,AC.currentTime,.005)},125)}

/* --- pads para tocar encima --- */
const PADS=[['Bombo','1','#FF7D00',t=>kick(M.pads,t)],['Caja','2','#EEC800',t=>{noise(M.pads,t,1800,.5,.18);tone(M.pads,t,190,'triangle',.25,.09)}],['Palmas','3','#FF0EB8',t=>{[0,.012,.026].forEach(o=>noise(M.pads,t+o,1200,.35,.09))}],['Charles','4','#A43BF1',t=>noise(M.pads,t,8000,.22,.05)],
 ['Bajo','5','#2037DC',t=>tone(M.pads,t,mtof(45),'sawtooth',.4,.45,600)],['Acorde','6','#FF7D00',t=>[0,4,7,12].forEach(k=>tone(M.pads,t,mtof(69+k),'triangle',.09,.9))],
 ['Láser','7','#FF0EB8',t=>{const o=AC.createOscillator(),g=AC.createGain();o.type='square';o.frequency.setValueAtTime(1800,t);o.frequency.exponentialRampToValueAtTime(90,t+.35);env(g,t,.005,.18,.35);o.connect(g);g.connect(M.pads);o.start(t);o.stop(t+.4)}],
 ['Bocina','8','#EEC800',t=>{[0,.18,.36].forEach(o=>[466,587,698].forEach(f=>tone(M.pads,t+o,f,'sawtooth',.06,.16,2500)))}]];
function buildPads(){const el=$('#spads');if(el.innerHTML)return;el.innerHTML=PADS.map(([n,k,c],i)=>`<button data-pad="${i}" style="--c:${c}" aria-label="Pad ${n}, tecla ${k}"><small>${k}</small><b>${n}</b></button>`).join('')}
function hitPad(i){if(!initAudio())return;AC.resume();PADS[i][3](AC.currentTime+.005);const b=$(`[data-pad="${i}"]`);if(b){b.classList.add('hit');setTimeout(()=>b.classList.remove('hit'),110)}}
$('#spads').addEventListener('pointerdown',e=>{const b=e.target.closest('[data-pad]');if(b){e.preventDefault();hitPad(+b.dataset.pad)}});
addEventListener('keydown',e=>{if(!$('#v-tocadiscos').classList.contains('on')||e.target.closest('input,textarea,select')||e.metaKey||e.ctrlKey||e.altKey)return;const n=+e.key;if(n>=1&&n<=8){hitPad(n-1);e.preventDefault()}});

/* --- caja de ritmos de 16 pasos --- */
const SEQR=[['Bombo','#FF7D00',t=>kick(M.pads,t)],['Caja','#EEC800',t=>{noise(M.pads,t,1800,.45,.16);tone(M.pads,t,190,'triangle',.2,.08)}],['Palmas','#FF0EB8',t=>{[0,.012,.026].forEach(o=>noise(M.pads,t+o,1200,.3,.08))}],['Charles','#A43BF1',t=>noise(M.pads,t,8000,.16,.04)]];
let SEQ=store.get('unloop.seq',null)||[[0,4,8,12],[4,12],[],[0,2,4,6,8,10,12,14]];let seqOn=false,seqStep=0,seqNext=0,seqT=null;
function buildSeq(){$('#seq').innerHTML=SEQR.map(([n,c],r)=>`<div class="st-row" style="--c:${c}"><span>${n}</span>${Array.from({length:16},(_,i)=>`<button data-sr="${r}" data-si="${i}" aria-pressed="${SEQ[r].includes(i)}" aria-label="${n}, paso ${i+1}"></button>`).join('')}</div>`).join('')}
$('#seq').addEventListener('click',e=>{const b=e.target.closest('[data-sr]');if(!b)return;const r=+b.dataset.sr,i=+b.dataset.si,on=SEQ[r].includes(i);SEQ[r]=on?SEQ[r].filter(x=>x!==i):[...SEQ[r],i];b.setAttribute('aria-pressed',!on);store.set('unloop.seq',SEQ);if(!on&&initAudio()){AC.resume();SEQR[r][2](AC.currentTime+.01)}});
function seqTick(){const spb=60/+$('#bpm').value/4;while(seqNext<AC.currentTime+.12){const s=seqStep%16;SEQ.forEach((row,r)=>{if(row.includes(s))SEQR[r][2](seqNext)});const at=seqNext;setTimeout(()=>{$$('#seq .cur').forEach(x=>x.classList.remove('cur'));$$(`#seq [data-si="${s}"]`).forEach(x=>x.classList.add('cur'))},Math.max(0,(at-AC.currentTime)*1000));seqNext+=spb;seqStep++}}
$('#seqgo').addEventListener('click',()=>{if(!initAudio())return;AC.resume();seqOn=!seqOn;const b=$('#seqgo');b.setAttribute('aria-pressed',seqOn);b.textContent=seqOn?'■ Parar ritmo':'▶ Ritmo';clearInterval(seqT);$$('#seq .cur').forEach(x=>x.classList.remove('cur'));if(seqOn){seqStep=0;seqNext=AC.currentTime+.05;seqT=setInterval(seqTick,25)}});
$('#bpm').addEventListener('input',()=>{$('#bpmv').textContent=$('#bpm').value});
$('#seqclr').addEventListener('click',()=>{SEQ=[[],[],[],[]];store.set('unloop.seq',SEQ);buildSeq()});
$('#seqrnd').addEventListener('click',()=>{const P=[[[0,8],[0,4,8,12],[0,6,8,14],[0,3,8,11]],[[4,12],[4,12,14],[4,10,12]],[[],[12],[4,12],[7,15]],[[0,2,4,6,8,10,12,14],[2,6,10,14],Array.from({length:16},(_,i)=>i)]];SEQ=P.map(o=>o[Math.floor(Math.random()*o.length)].slice());store.set('unloop.seq',SEQ);buildSeq()});

/* --- grabar la mezcla --- */
let recMR=null,recChunks=[],recUrl='';
$('#recb').addEventListener('click',()=>{if(!initAudio())return;AC.resume();const st=$('#recst'),b=$('#recb');
  if(recMR&&recMR.state==='recording'){recMR.stop();return}
  if(!M.rec||!window.MediaRecorder){st.textContent='Tu navegador no permite grabar el sonido.';return}
  recChunks=[];try{recMR=new MediaRecorder(M.rec.stream)}catch(e){st.textContent='Tu navegador no permite grabar el sonido.';return}
  recMR.ondataavailable=e=>{if(e.data.size)recChunks.push(e.data)};
  recMR.onstop=()=>{b.setAttribute('aria-pressed',false);b.textContent='● Grabar';if(recUrl)URL.revokeObjectURL(recUrl);recUrl=URL.createObjectURL(new Blob(recChunks,{type:recMR.mimeType||'audio/webm'}));const a=$('#recdl');a.href=recUrl;a.hidden=false;st.textContent='Listo: ya puedes descargar tu mezcla.'};
  recMR.start();b.setAttribute('aria-pressed',true);b.textContent='■ Parar grabación';$('#recdl').hidden=true;
  st.textContent=D.some(d=>d.el&&!d.wa)?'Grabando… (en este navegador solo se graban efectos, pads y ritmo, no las canciones)':'Grabando…'});

/* --- visualización del sonido --- */
function drawViz(){if(!vctx||!$('#v-tocadiscos').classList.contains('on'))return;const w=vz.clientWidth,h=vz.clientHeight;if(!w)return;if(vz.width!==w*2){vz.width=w*2;vz.height=h*2}
  vctx.clearRect(0,0,vz.width,vz.height);if(!M.an)return;if(!vbuf)vbuf=new Uint8Array(M.an.frequencyBinCount);M.an.getByteFrequencyData(vbuf);
  const n=40,bw=vz.width/n,g=vctx.createLinearGradient(0,0,vz.width,0);['#FF7D00','#EEC800','#FF0EB8','#A43BF1','#2037DC'].forEach((c,i)=>g.addColorStop(i/4,c));vctx.fillStyle=g;
  for(let i=0;i<n;i++){const v=vbuf[Math.floor(i*vbuf.length/n*.8)]/255;const bh=Math.max(3,v*vz.height*.95);vctx.fillRect(i*bw+2,(vz.height-bh)/2,bw-4,bh)}}

/* --- bucle del sonido: giro, brazo, avance, bucles, Auto DJ --- */
let last=performance.now();
(function spin(now){const dt=Math.min(.1,(now-last)/1000);last=now;
  for(const dk of D){const i=dk.i;if(!dk.drag&&dk.on)dk.ang+=dt*200*dk.rate*(1-dk.brake);const r=$('#rec'+i);if(r)r.style.transform=`rotate(${dk.ang}deg)`;
    let pr=0;if(dk.el&&dk.el.duration){pr=dk.el.currentTime/dk.el.duration;if(dk.loop&&dk.loop.b&&dk.el.currentTime>=dk.loop.b)dk.el.currentTime=dk.loop.a;
      $('#tc'+i).textContent=fmt(dk.el.currentTime);if(document.activeElement!==$('#sk'+i))$('#sk'+i).value=Math.round(pr*1000);
      if($('#autodj').checked&&dk.on&&!mixing&&!dk.loop&&dk.el.duration-dk.el.currentTime<8&&!D[1-i].on)autoMix()}
    else if(dk.syn&&dk.on){pr=(dk.syn.step%512)/512;$('#tc'+i).textContent=fmt(dk.syn.step*60/(dk.syn.p.bpm*4))}
    if(!dk.armDrag){const tgt=dk.on?-2+pr*18:-30;dk.arm+=(tgt-dk.arm)*Math.min(1,dt*5)}const ar=$('#armrot'+i);if(ar)ar.style.transform=`rotate(${dk.arm}deg)`}
  drawViz();requestAnimationFrame(spin)})(performance.now());
/* ---------- interacción: vinilo que gira con el scroll, tarjetas que se inclinan, cifras que cuentan, imágenes que se amplían ---------- */
const MOTION=!matchMedia('(prefers-reduced-motion: reduce)').matches;
(function(){const sc=$('#loopscene');if(!sc)return;const disc=$('#lsdisc'),rings=$$('#lsstage .ls-ring'),steps=$$('#loopscene .ls-steps li'),arts=$('#lsarts'),loop=$('#lsstage .ls-loop');
  const FB=[['Rosalía','Bad Bunny','Quevedo'],['Rels B','Bomba Estéreo','Stromae'],['Fujii Kaze','Ludovico Einaudi','Gojira']];
  let lastKey='';function fill(){const r=S&&S.res;const L=r?[r.fam,r.cro,r.out].map((l,i)=>(l||[]).slice(0,3).map(c=>c.a.n).concat(FB[i]).slice(0,3)):FB;const key=L.flat().join('|');if(key===lastKey)return;lastKey=key;
    arts.innerHTML=L.map((l,i)=>l.map((n,j)=>`<span class="ls-a" data-r="${i}" data-j="${j}" data-ph="${esc(n)}" style="background:${trackArt(n)}" title="${esc(n)}"></span>`).join('')).join('')}
  fill();
  let drag=null,spinA=0,vel=0,prog=0,last=performance.now();
  disc.addEventListener('pointerdown',e=>{const r=disc.getBoundingClientRect();drag={cx:r.left+r.width/2,cy:r.top+r.height/2,a:Math.atan2(e.clientY-(r.top+r.height/2),e.clientX-(r.left+r.width/2))};vel=0;disc.setPointerCapture(e.pointerId);disc.classList.add('grab')});
  disc.addEventListener('pointermove',e=>{if(!drag)return;const a=Math.atan2(e.clientY-drag.cy,e.clientX-drag.cx);let d=(a-drag.a)*180/Math.PI;if(d>180)d-=360;if(d<-180)d+=360;spinA+=d;vel=d*30;drag.a=a});
  const up=()=>{drag=null;disc.classList.remove('grab')};disc.addEventListener('pointerup',up);disc.addEventListener('pointercancel',up);
  function frame(now){const dt=Math.min(.05,(now-last)/1000);last=now;
    if(sc.offsetParent!==null){const r=sc.getBoundingClientRect(),H=sc.offsetHeight-innerHeight;prog=MOTION?Math.max(0,Math.min(1,-r.top/Math.max(1,H))):1;
      if(!drag){spinA+=vel*dt;vel*=Math.pow(.15,dt);if(MOTION)spinA+=14*dt}
      const st=prog<.3?0:prog<.62?1:2;steps.forEach((li,i)=>li.classList.toggle('on',MOTION?i===st:true));
      const z=MOTION?.72+.28*Math.min(1,prog/.3):1;disc.style.transform=`scale(${z}) rotate(${spinA+prog*540}deg)`;
      loop.style.opacity=MOTION?Math.max(0,Math.min(1,(prog-.22)/.12))*(st===1?1:.35):1;
      rings.forEach(el=>{const i=+el.dataset.r,k=MOTION?Math.max(0,Math.min(1,(prog-.6-i*.1)/.1)):1;el.style.opacity=k;el.style.transform=`scale(${.55+.45*k})`});
      $$('.ls-a',arts).forEach(el=>{const i=+el.dataset.r,j=+el.dataset.j,k=MOTION?Math.max(0,Math.min(1,(prog-.62-i*.1)/.1)):1;const R=[31,40,49][i]*k,ang=(j*120+i*40+prog*80+now/1000*(MOTION?6:0)*(i%2?-1:1))*Math.PI/180;
        el.style.transform=`translate(-50%,-50%) translate(${Math.cos(ang)*R}cqmin,${Math.sin(ang)*R}cqmin) scale(${.4+.6*k})`;el.style.opacity=k})}
    requestAnimationFrame(frame)}
  requestAnimationFrame(frame);addEventListener('hashchange',()=>setTimeout(fill,50));setInterval(fill,4000)})();
/* Portada: el título se aleja y la onda crece al bajar */
(function(){const h=$('#v-inicio .hero');if(!h||!MOTION)return;const w=h.querySelector('.wrap'),wv=$('#wave');let tk=0;
  addEventListener('scroll',()=>{if(tk)return;tk=requestAnimationFrame(()=>{tk=0;if(h.offsetParent===null)return;const p=Math.max(0,Math.min(1,scrollY/(h.offsetHeight*.8)));w.style.transform=`translateY(${-p*60}px) scale(${1-p*.08})`;w.style.opacity=1-p*.85;wv.style.transform=`scaleY(${1+p*.7})`})},{passive:true})})();
/* Inicio: más escenas que se mueven con el scroll (Qué es, Unloop-it y Tocadiscos) */
(function(){const home=$('#v-inicio');if(!home||!MOTION)return;home.classList.add('scn');
  const cl=(x,a,b)=>Math.max(0,Math.min(1,(x-a)/(b-a))),pass=el=>{const r=el.getBoundingClientRect();return cl(innerHeight-r.top,0,innerHeight+r.height)},
    pinP=el=>{const r=el.getBoundingClientRect(),H=el.offsetHeight-innerHeight;return H>0?cl(-r.top,0,H):pass(el)},ease=k=>k<.5?2*k*k:1-Math.pow(-2*k+2,2)/2;
  const qs=$('#qessteps'),qa=$$('#qessteps>a');
  const fan=$('#pinfan'),fcs=$$('#fanhub .qh');
  const dj=$('#djscene'),djSteps=$$('#djscene .djs-steps li'),vA=$('#djstage .djs-v[data-d="0"]'),vB=$('#djstage .djs-v[data-d="1"]'),arm=$('#djstage .djs-arm'),fd=$('#djstage .djs-fader'),pads=$('#djstage .djs-pads'),padI=$$('#djstage .djs-pads i');
  let spin=0,last=performance.now();
  function frame(now){const dt=Math.min(.05,(now-last)/1000);last=now;
    if(home.offsetParent!==null){
      /* Qué es */
      const q=pass(qs);qs.style.setProperty('--p',cl(q,.08,.38).toFixed(3));qa.forEach((a,i)=>a.classList.toggle('qon',innerWidth>800?q>.12+i*.09:pass(a)>.22));
      /* Unloop-it: del montón al abanico */
      const wide=innerWidth>860;
      if(wide){const k=ease(cl(pinP(fan),.08,.6)),hw=$('#fanhub').offsetWidth;
        fcs.forEach((c,i)=>{const dx=hw/2-(c.offsetLeft+c.offsetWidth/2);c.style.translate=`${dx*(1-k)}px ${(1-k)*(i-1)*-10}px`;c.style.rotate=`${(1-k)*(i-1)*9}deg`;c.style.zIndex=i===1?3:2})}
      else fcs.forEach((c,i)=>{const k=ease(cl(pass(c),.05,.4));c.style.translate=`${(1-k)*(i%2?40:-40)}%`;c.style.rotate=`${(1-k)*(i%2?6:-6)}deg`;c.style.zIndex=''});
      /* Tocadiscos */
      const p=pinP(dj),st=p<.25?0:p<.5?1:p<.75?2:3;djSteps.forEach((li,i)=>li.classList.toggle('on',i===st));
      const inA=ease(cl(p,.0,.14)),armK=ease(cl(p,.27,.38)),mix=ease(cl(p,.5,.6)),kn=ease(cl(p,.6,.73)),pd=ease(cl(p,.76,.84));
      if(armK>.95)spin+=dt*200;
      const s=1-.32*mix,ax=-22*mix,ay=-4*mix+(1-inA)*0;
      vA.style.transform=`translate(-50%,-50%) translate(${ax+(1-inA)*70}cqmin,${ay}cqmin) scale(${s}) rotate(${spin+p*360}deg)`;vA.style.opacity=(inA*(1-.55*kn)).toFixed(3);
      vB.style.transform=`translate(-50%,-50%) translate(${22+(1-mix)*60}cqmin,-4cqmin) scale(.68) rotate(${-spin*.9+p*300}deg)`;vB.style.opacity=(mix*(.45+.55*kn)).toFixed(3);
      arm.style.transform=`rotate(${-6+37*armK}deg)`;arm.style.opacity=(inA*(1-mix)).toFixed(3);
      fd.style.opacity=(mix*(1-pd)).toFixed(3);fd.style.setProperty('--k',kn.toFixed(3));
      pads.style.opacity=pd.toFixed(3);pads.style.transform=`translateY(${(1-pd)*8}cqmin)`;
      const beat=Math.floor(now/180)%8;padI.forEach((el,i)=>el.classList.toggle('lit',pd>.5&&(i===beat||i===(beat*3+1)%8)));}
    requestAnimationFrame(frame)}
  requestAnimationFrame(frame)})();
/* ---------- Sobre UNLOOP: cuatro escenas que se mueven con el scroll y se pueden tocar ---------- */
(function(){const view=$('#v-about');if(!view)return;
  const cl=(x,a,b)=>Math.max(0,Math.min(1,(x-a)/(b-a))),ease=k=>k<.5?2*k*k:1-Math.pow(-2*k+2,2)/2,mix=(a,b,k)=>a+(b-a)*k,TAU=Math.PI*2;
  const prog=el=>{const H=el.offsetHeight-innerHeight;return MOTION&&H>0?cl(-el.getBoundingClientRect().top,0,H):1};
  const seen=el=>{const r=el.getBoundingClientRect();return r.bottom>0&&r.top<innerHeight};
  function scene(sel){const el=$(sel),c=el.querySelector('canvas'),x=c.getContext('2d'),o={el,c,x,w:0,h:0,mx:-999,my:-999};
    o.fit=()=>{const w=c.clientWidth,h=c.clientHeight,d=Math.min(2,devicePixelRatio||1);if(o.w!==w||o.h!==h||o.d!==d){o.w=w;o.h=h;o.d=d;c.width=w*d;c.height=h*d}x.setTransform(d,0,0,d,0,0);x.clearRect(0,0,w,h)};
    el.addEventListener('pointermove',e=>{const r=c.getBoundingClientRect();o.mx=e.clientX-r.left;o.my=e.clientY-r.top},{passive:true});
    ['pointerleave','pointerup','pointercancel'].forEach(t=>el.addEventListener(t,e=>{if(t==='pointerleave'||e.pointerType!=='mouse')o.mx=o.my=-999}));return o}
  const grad=(x,w)=>{const g=x.createLinearGradient(0,0,w,0);gPal.forEach((c,i)=>g.addColorStop(i/4,c));return g};

  /* 1 · La pregunta: las palabras se encienden al bajar y la onda sigue el cursor */
  const Q=scene('#abq'),qt=$('#abqt');
  qt.innerHTML=[...qt.childNodes].map(n=>{const c=n.nodeType===1?n.getAttribute('style'):'';return n.textContent.split(/(\s+)/).map(w=>w.trim()?`<span${c?` style="${c}"`:''}>${w}</span>`:w).join('')}).join('');
  const qw=[...qt.querySelectorAll('span')];let qmx=.5,qk=0;
  function drawQ(t){Q.fit();const p=prog(Q.el),{x,w,h}=Q;qw.forEach((s,i)=>s.classList.toggle('on',p*1.5*qw.length>i));
    const over=Q.mx>-900;qmx=mix(qmx,over?Q.mx/w:.5,.08);qk=mix(qk,over?1:0,.06);x.strokeStyle=grad(x,w);x.lineWidth=2;const y0=h*.84,A=h*(.03+.075*p);
    for(let l=0;l<6;l++){x.beginPath();for(let i=0;i<=w;i+=6){const u=i/w,near=Math.exp(-Math.pow((u-qmx)*5,2))*qk;const y=y0+Math.sin(u*13+t*.9)*Math.sin(u*5-t*.35)*A*(.35+l*.16)*(1+near*1.6);i?x.lineTo(i,y):x.moveTo(i,y)}x.stroke()}}

  /* 2 · Los datos: un punto por cada artista del historial */
  const D=scene('#abd'),N=2249,tops=$$('#abd .abd-t'),dst=$$('#abd .abd-steps li'),hrs=tops.map(e=>+e.dataset.h);let seed=7;const rnd=()=>(seed=seed*16807%2147483647)/2147483647;
  const pts=Array.from({length:N},(_,i)=>({u:rnd(),v:rnd(),f:rnd()*TAU,r:Math.sqrt((i+.5)/N),a:i*2.39996,c:gMix(Math.min(.999,Math.sqrt((i+.5)/N))).replace('#2037DC','#4A5DFF'),x:0,y:0,ox:0,oy:0}));
  function drawD(t){D.fit();const p=MOTION?prog(D.el):.65,{x,w,h}=D,m=w<=860,cx=m?w/2:w*.71,cy=m?h*.36:h*.53,R=m?Math.min(w*.42,h*.24):Math.min(w*.27,h*.38);
    const st=p<.24?0:p<.52?1:p<.8?2:3;dst.forEach((li,i)=>li.classList.toggle('on',!MOTION||i===st));
    const a=ease(cl(p,.17,.3)),b=ease(cl(p,.46,.58)),c=ease(cl(p,.75,.87)),rot=t*.06;
    const s=m?2:3;
    for(const q of pts){const sx=((q.u+t*.004*(1+q.v))%1)*w,sy=q.v*h+Math.sin(t*.5+q.f)*8;
      const an=q.a+rot,dx=cx+Math.cos(an)*q.r*R,dy=cy+Math.sin(an)*q.r*R,rr=(.86+.3*q.r)*R,ex=cx+Math.cos(an)*rr,ey=cy+Math.sin(an)*rr;
      let X=mix(sx,dx,a),Y=mix(sy,dy,a);X=mix(X,ex,b);Y=mix(Y,ey,b);X=mix(X,sx,c);Y=mix(Y,sy,c);
      const ax=X-D.mx,ay=Y-D.my,d=Math.hypot(ax,ay),z=m?70:110;let tx=0,ty=0;if(d<z){const k=(1-d/z)*z*.7/(d||1);tx=ax*k;ty=ay*k}q.ox+=(tx-q.ox)*.14;q.oy+=(ty-q.oy)*.14;
      const tx0=m?Y>h*.66:X<w*.42&&Math.abs(Y-h/2)<h*.24;x.globalAlpha=mix(mix(.8,1,a),.5,c)*(tx0?.22:1);x.fillStyle=q.c;x.fillRect(X+q.ox-s/2,Y+q.oy-s/2,s,s)}
    x.globalAlpha=1;
    if(c>0){x.save();x.globalAlpha=c;x.strokeStyle='#FF0EB8';x.lineWidth=3;x.setLineDash([10,9]);x.lineDashOffset=-t*24;x.beginPath();x.arc(cx,cy,R*.72,0,TAU);x.stroke();x.restore()}
    const big=R*.37,P=[[-.41,-.36],[.41,-.36],[0,.44]];tops.forEach((e,i)=>{const r=big*Math.sqrt(hrs[i]/hrs[0]),an=t*.35+i*TAU/3-Math.PI/2,k=mix(1,.72,c),X=mix(cx+P[i][0]*R,cx+Math.cos(an)*R*.72,c),Y=mix(cy+P[i][1]*R,cy+Math.sin(an)*R*.72,c);
      e.style.width=e.style.height=2*r+'px';e.style.opacity=b.toFixed(3);e.style.transform=`translate(${X-r}px,${Y-r}px) scale(${(b*k).toFixed(3)})`})}

  /* 3 · Los tres niveles: la bola se aleja por la onda y sale un artista del catálogo a esa distancia */
  const O=scene('#abgo'),START=['Bad Bunny','Rosalía','Taylor Swift','Quevedo','Dua Lipa','Arctic Monkeys'].map(n=>ART.find(a=>a.n===n)).filter(Boolean),rg=$('#abgor'),ball=$('#abgoball'),out=$('#abgoout'),lvB=$$('#abgolv button');
  let from=START[0],list=[],shown=null,bx=null;
  function build(){const L=ART.filter(a=>a!==from).map(a=>({a,d:Math.min(...a.g.flatMap(g=>from.g.map(f=>dist(g,f))))})).sort((p,q)=>p.d-q.d||p.a.id-q.a.id);
    const take=(l,n)=>l.length<=n?l:Array.from({length:n},(_,i)=>l[Math.floor((i+.5)*l.length/n)]);
    list=[L.filter(c=>c.d<=13),L.filter(c=>c.d>13&&c.d<=36),L.filter(c=>c.d>=46)].map(l=>take(l,8));shown=null;show()}
  function show(){const v=+rg.value/100.001,l=Math.floor(v*3),arr=list[l],o=arr[Math.floor((v*3-l)*arr.length)].a;if(shown===o)return;shown=o;const c=[COL.nar,COL.rosa,COL.azul][l];
    lvB.forEach((b,i)=>b.setAttribute('aria-pressed',i===l));rg.setAttribute('aria-valuetext',LV[l][1]+': '+o.n);
    ball.innerHTML=`<i data-ph="${esc(o.n)}" style="background:${trackArt(o.n)}"></i>`;ball.style.setProperty('--c',c);phScan(ball);
    out.innerHTML=`<div><span class="pill"><i class="dot" style="background:${c}"></i>${LV[l][1]}</span><h3>${esc(o.n)}</h3><p class="mut">${o.g.map(g=>G[g][0]).join(' · ')} · Escucha «${esc(o.s)}»</p></div><a class="btn o" target="_blank" rel="noopener" href="https://open.spotify.com/search/${encodeURIComponent(o.n+' '+o.s)}">Escuchar en Spotify ↗</a>`}
  $('#abgoch').innerHTML=START.map((a,i)=>`<button class="ch" type="button" data-i="${i}" aria-pressed="${!i}">${esc(a.n)}</button>`).join('');
  $('#abgoch').addEventListener('click',e=>{const b=e.target.closest('[data-i]');if(!b)return;from=START[+b.dataset.i];$$('#abgoch button').forEach(x=>x.setAttribute('aria-pressed',x===b));build()});
  rg.addEventListener('input',show);
  lvB.forEach(b=>b.addEventListener('click',()=>{rg.value=b.dataset.p;show()}));build();
  function drawO(t){O.fit();const{x,w,h}=O,pad=ball.offsetWidth/2,T=+rg.value/100;bx=bx===null||!MOTION?T:mix(bx,T,.2);
    const yy=(u,l)=>h/2+Math.sin(u*20-t*1.4)*h*.36*Math.pow(u,1.25)*(1-l*.17);x.strokeStyle=grad(x,w);x.lineWidth=2;
    for(let l=0;l<6;l++){x.beginPath();for(let i=0;i<=w;i+=5){const y=yy(i/w,l);i?x.lineTo(i,y):x.moveTo(i,y)}x.stroke()}
    const X=pad+bx*(w-2*pad);ball.style.transform=`translate(${X-pad}px,${yy(X/w,0)-pad}px)`}

  /* 4 · Cierre: el bucle se abre y se convierte en la onda */
  const E=scene('#abe'),ew=E.el.querySelector('.wrap');
  function drawE(t){E.fit();const p=prog(E.el),k=ease(cl(p,.12,.72)),{x,w,h}=E,R=Math.min(w*.36,h*.33),n=220;x.strokeStyle=grad(x,w);x.lineWidth=2.5;
    const F=TAU*(1-k),L=mix(TAU*R,w*1.08,k),my=mix(h/2-R,h*.82,k);
    for(let l=0;l<6;l++){x.beginPath();for(let i=0;i<=n;i++){const u=i/n,s=u-.5,th=s*F,q=F>.001?L/F:0,rip=R*(.012*l*Math.sin(u*TAU*6+t*2)+l*.02)*(1-k),wv=Math.sin(u*13+t*.9)*Math.sin(u*5-t*.35)*h*.11*(.35+l*.16)*k;
      const X=w/2+(q?q*Math.sin(th):L*s)+Math.sin(th)*rip,Y=my+(q?q*(1-Math.cos(th)):0)-Math.cos(th)*rip+wv;i?x.lineTo(X,Y):x.moveTo(X,Y)}x.stroke()}
    const v=cl(p,.55,.8);ew.style.opacity=v;ew.style.transform=`translateY(${(1-v)*32}px)`;ew.style.visibility=v>.02?'visible':'hidden'}

  if(!MOTION)[drawQ,drawD,drawO,drawE].forEach(f=>f(0));
  const S4=[[Q,drawQ],[D,drawD],[O,drawO],[E,drawE]];
  (function frame(now){if(view.offsetParent!==null)for(const[o,f]of S4)if(seen(o.el))f(MOTION?now/1000:0);requestAnimationFrame(frame)})(performance.now())})();
/* Tarjetas: se enderezan al pasar por encima y se inclinan siguiendo el cursor */
document.addEventListener('pointermove',e=>{if(!MOTION||e.pointerType!=='mouse')return;const c=e.target.closest&&e.target.closest('.qh,.today3>a,.ref2,.hidx a');if(!c)return;const r=c.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;
  c.style.transform=`perspective(900px) rotateX(${-y*6}deg) rotateY(${x*8}deg) translateY(-4px)`;c.classList.add('tilt');c.style.setProperty('--mx',(x+.5)*100+'%');c.style.setProperty('--my',(y+.5)*100+'%')},{passive:true});
document.addEventListener('pointerout',e=>{const c=e.target.closest&&e.target.closest('.tilt');if(c&&!c.contains(e.relatedTarget)){c.style.transform='';c.classList.remove('tilt')}});
/* Cifras que cuentan hacia arriba al aparecer */
(function(){if(!MOTION||!('IntersectionObserver' in window))return;const io=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;io.unobserve(e.target);const el=e.target,txt=el.textContent.trim(),m=txt.match(/^([\d.,]+)(.*)$/);if(!m)return;
    const dec=/,\d/.test(m[1]),n=parseFloat(m[1].replace(/\./g,'').replace(',','.'));if(!isFinite(n))return;const t0=performance.now(),D=1100;
    (function step(t){const k=Math.min(1,(t-t0)/D),v=n*(1-Math.pow(1-k,3));el.textContent=(dec?v.toLocaleString('es-ES',{minimumFractionDigits:1,maximumFractionDigits:1}):Math.round(v).toLocaleString('es-ES'))+m[2];if(k<1)requestAnimationFrame(step);else el.textContent=txt})(t0)}),{threshold:.6});
  $$('.num b,.stats4 b,.big-n').forEach(el=>{if(/^\d/.test(el.textContent.trim()))io.observe(el)})})();
/* Ampliar imágenes: pulsa una captura o una portada para verla en grande */
(function(){const bx=document.createElement('div');bx.className='zoombox';bx.hidden=true;bx.setAttribute('role','dialog');bx.setAttribute('aria-modal','true');bx.setAttribute('aria-label','Imagen ampliada');bx.innerHTML='<button type="button" class="zb-x" aria-label="Cerrar">×</button><img alt="">';document.body.appendChild(bx);
  let from=null;const close=()=>{bx.classList.remove('on');setTimeout(()=>{bx.hidden=true},300);if(from)from.focus()};
  document.addEventListener('click',e=>{const im=e.target.closest&&e.target.closest('.ref2-disc img,.zoomable');if(!im)return;e.preventDefault();from=im;const i=bx.querySelector('img');i.src=im.currentSrc||im.src;i.alt=im.alt||'';bx.hidden=false;requestAnimationFrame(()=>bx.classList.add('on'));bx.querySelector('.zb-x').focus()});
  bx.addEventListener('click',e=>{if(e.target!==bx.querySelector('img'))close()});addEventListener('keydown',e=>{if(e.key==='Escape'&&!bx.hidden)close();if(e.key==='Enter'&&e.target.matches&&e.target.matches('.ref2-disc img,.zoomable'))e.target.click()})})();

/* ---------- Descubre: piezas que se tocan ---------- */
const tk=t=>norm(t.n+'|'+(t.s||'')),itemCol=n=>COL[['nar','rosa','lila','ama'][hash(n)%4]];
const artItem=(a,col)=>({n:a.n,s:a.s,top:a.n,sub:a.g.map(g=>G[g][0]).join(' · ')+' · «'+a.s+'»',tag:LNAME[a.l]||a.l,col:col||itemCol(a.n)});
/* Un solo reproductor para todo Descubre (vistas previas de 30 s) */
const PV={au:null,key:'',on:false,tok:0};
function pvUI(){$$('[data-pv]').forEach(b=>{const on=PV.on&&b.dataset.k===PV.key;b.classList.toggle('on',on);b.setAttribute('aria-pressed',on);if(b.dataset.lbl)b.textContent=on?'❚❚ Parar':'▶ Escuchar'})}
function pvStop(){PV.tok++;PV.on=false;if(PV.au)PV.au.pause();pvUI()}
async function pvPlay(t){const k=tk(t);if(PV.on&&PV.key===k){pvStop();return}
  if(!PV.au){PV.au=new Audio('data:audio/wav;base64,UklGRiQAAABXQVZFZm10IBAAAAABAAEARKwAAIhYAQACABAAZGF0YQAAAAA=');PV.au.onended=()=>{if(PV.key&&PV.on&&PV.au.src.startsWith('http'))pvStop()};PV.au.play().catch(()=>{})}
  const tok=++PV.tok;PV.key=k;PV.on=true;pvUI();const v=PREV.has(k)?PREV.get(k):await lookup(t);if(tok!==PV.tok)return;
  if(!v||!v.url){pvStop();toast('Esta canción no tiene fragmento. Puedes abrirla en Spotify.');return}
  PV.au.src=v.url;try{await PV.au.play()}catch(e){if(tok===PV.tok){pvStop();toast('No se ha podido reproducir. Vuelve a probar.')}}}
function toast(m){let t=$('#dstoast');if(!t){t=document.createElement('p');t.id='dstoast';t.setAttribute('role','status');document.body.appendChild(t)}t.textContent=m;t.classList.add('on');clearTimeout(toast.t);toast.t=setTimeout(()=>t.classList.remove('on'),3200)}
function toDeck(t){pvStop();if(!queue.some(q=>tk(q)===tk(t)))queue.unshift({n:t.n,s:t.s});qSrc=djSrc;location.hash='tocadiscos';setTimeout(()=>loadDeck(D[0].on?1:0,{n:t.n,s:t.s},!D.some(x=>x.on)),300)}
const dA=t=>`data-n="${esc(t.n)}" data-s="${esc(t.s||'')}" data-k="${esc(tk(t))}"`;
const actsHTML=(t,o)=>`<div class="ds-a"><button type="button" class="btn" data-pv data-lbl="1" ${dA(t)}>${PV.on&&PV.key===tk(t)?'❚❚ Parar':'▶ Escuchar'}</button><button type="button" class="ds-f" data-fav="${esc(t.col||'')}" ${dA(t)} aria-pressed="${isSaved(t.n)}" aria-label="Guardar ${esc(t.n)} en mi lista">♥</button><button type="button" class="btn o" data-dj ${dA(t)}>Al tocadiscos</button><a class="btn o" href="${spTrack(t)}" target="_blank" rel="noopener">Spotify ↗</a></div>`;
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('[data-pv],[data-fav],[data-dj]');if(!b||!b.dataset.n)return;const t={n:b.dataset.n,s:b.dataset.s};
  if('pv' in b.dataset)pvPlay(t);else if('dj' in b.dataset)toDeck(t);
  else{toggleSave({n:t.n,s:t.s,col:b.dataset.fav||itemCol(t.n)});const on=isSaved(t.n);$$('[data-fav]').forEach(x=>{if(x.dataset.n===t.n)x.setAttribute('aria-pressed',on)});if($('#v-mi-lista').classList.contains('on'))renderSaved()}});
addEventListener('hashchange',pvStop);
const dsLoops=[];(function f(t){for(const l of dsLoops)if(l.el.offsetParent!==null){const r=l.el.getBoundingClientRect();if(r.bottom>-50&&r.top<innerHeight+50)l.f(t/1000)}requestAnimationFrame(f)})(performance.now());

/* Caja de discos: se pasan arrastrando, con las flechas o pulsando. El del medio suena y el vinilo sale de la funda */
function crate(sel){const el=$(sel);let L=[],pos=0,to=0,cur=-1,drag=null,out=0,spin=0,last=0,els=[],pf=0;
  el.innerHTML='<div class="cx-st" tabindex="0" role="group" aria-label="Caja de discos. Pasa los discos con las flechas."></div><div class="cx-i"></div>';const st=el.querySelector('.cx-st'),inf=el.querySelector('.cx-i');
  const cl=(v,a,b)=>Math.max(a,Math.min(b,v)),step=()=>st.clientHeight*(innerWidth<700?.5:.62);
  function info(i){cur=i;const t=L[i];if(!t){inf.innerHTML='';return}el.style.setProperty('--c',t.col);
    inf.innerHTML=`<span class="pill"><i class="dot" style="background:${t.col}"></i>${esc(t.tag)}</span><h2${t.top.length>20?' class="lg"':''}>${esc(t.top)}</h2><p class="mut">${esc(t.sub)}</p>${actsHTML(t)}${t.del?`<button type="button" class="cx-del" ${dA(t)}>Quitar de mi lista</button>`:''}`;
    clearTimeout(pf);pf=setTimeout(()=>{if(!PREV.has(tk(t))&&el.offsetParent!==null)lookup(t)},350)}
  const lp=()=>L.length>4,md=i=>((i%L.length)+L.length)%L.length,go=i=>{to=lp()?i:cl(i,0,L.length-1)},near=i=>{if(!lp())return i;let d=md(i-Math.round(to));if(d>L.length/2)d-=L.length;return Math.round(to)+d};
  st.addEventListener('pointerdown',e=>{if(!L.length)return;const c=e.target.closest('.cx-d');drag={x:e.clientX,p:pos,m:0,i:c?+c.dataset.i:-1,v:0,lx:e.clientX,lt:e.timeStamp};st.setPointerCapture(e.pointerId)});
  st.addEventListener('pointermove',e=>{if(!drag)return;const dx=e.clientX-drag.x;drag.m=Math.max(drag.m,Math.abs(dx));if(drag.m<6)return;st.classList.add('grab');pos=to=lp()?drag.p-dx/step():cl(drag.p-dx/step(),-.35,L.length-.65);const dt=e.timeStamp-drag.lt;if(dt>0){drag.v=(e.clientX-drag.lx)/dt;drag.lx=e.clientX;drag.lt=e.timeStamp}});
  const up=e=>{if(!drag)return;const d=drag;drag=null;st.classList.remove('grab');if(e.type!=='pointercancel'&&d.m<6){if(d.i<0)return;if(near(d.i)===Math.round(to))pvPlay(L[d.i]);else go(near(d.i))}else go(Math.round(pos-d.v*1.4))};
  st.addEventListener('pointerup',up);st.addEventListener('pointercancel',up);
  st.addEventListener('keydown',e=>{const k={ArrowLeft:-1,ArrowRight:1}[e.key];if(k){e.preventDefault();go(Math.round(to)+k)}else if((e.key==='Enter'||e.key===' ')&&L[cur]){e.preventDefault();pvPlay(L[cur])}});
  inf.addEventListener('click',e=>{const b=e.target.closest('.cx-del');if(!b)return;saved=saved.filter(x=>norm(x.n)!==norm(b.dataset.n));store.set('unloop.saved',saved);push({mi_lista:saved.map(o=>o.n+' – '+o.s).join(' | ')});renderSaved()});
  dsLoops.push({el,f(t){const dt=Math.min(.05,t-last);last=t;if(!L.length)return;if(!drag)pos=MOTION?pos+(to-pos)*Math.min(1,dt*9):to;const i=lp()?md(Math.round(pos)):cl(Math.round(pos),0,L.length-1);if(i!==cur)info(i);
    const play=PV.on&&PV.key===tk(L[i]);out+=((play?1:0)-out)*(MOTION?Math.min(1,dt*6):1);if(play&&MOTION)spin+=dt*200;const s=step();
    els.forEach((x,n)=>{let d=n-pos;if(lp()){d=((d%L.length)+L.length)%L.length;if(d>L.length/2)d-=L.length}const a=Math.abs(d);if(a>5||(lp()&&a>L.length/2-.4)){x.style.visibility='hidden';return}x.style.visibility='';const g=Math.sign(d)*Math.min(1,a),X=g*s*.95+Math.sign(d)*Math.max(0,a-1)*s*.36-(n===i?out*s*.22:0);
      x.style.transform=`translate(-50%,-50%) translateX(${X}px) translateZ(${-Math.min(1,a)*160-Math.max(0,a-1)*50}px) rotateY(${-g*52}deg)`;x.style.zIndex=100-Math.round(a*10);x.style.opacity=a>4?5-a:1;
      const v=x.firstChild,o=n===i?out:0;v.style.transform=`translateX(${o*46}%) rotate(${spin}deg)`;v.style.opacity=a<1?1:0})}});
  return {go:i=>go(near(i)),wait(m){L=[];els=[];cur=-1;st.innerHTML=`<p class="cx-w"><i></i>${esc(m)}</p>`;inf.innerHTML=''},
    find:n=>L.findIndex(t=>norm(t.n)===norm(n)),
    set(items){const keep=L[cur]&&items.findIndex(t=>tk(t)===tk(L[cur]));L=items;pos=to=keep>0?keep:Math.min(cur>0&&keep===-1?cur:0,Math.max(0,items.length-1));if(L.length<5&&!(keep>=0))pos=to=Math.floor((L.length-1)/2);cur=-1;
      st.innerHTML=L.map((t,i)=>`<div class="cx-d" data-i="${i}"><span class="cx-v"><i style="background:${t.col}"></i></span><span class="cx-c" ${t.img?'':`data-ph="${esc(t.n)}"`} style="background:${trackArt(t.n)}">${t.img?`<img src="${esc(t.img)}" alt="" draggable="false" onerror="this.remove()">`:`<b>${esc(t.top)}</b>`}</span></div>`).join('');els=[...st.children];phScan(st)}}}
const NCX=crate('#novcx'),GCX=crate('#gcx'),MCX=crate('#mlcx');

/* Novedades: tus artistas. Se elige uno y salen sus conciertos, noticias y vídeos */
let foSel=null;
function followUI(list){if(!list.some(n=>n===foSel))foSel=list[0];
  $('#novart').innerHTML=list.map(n=>`<button type="button" data-fo="${esc(n)}" aria-pressed="${n===foSel}"><i data-ph="${esc(n)}" style="background:${trackArt(n)}"></i><span>${esc(n)}</span></button>`).join('');foPanel()}
function foPanel(){const n=foSel;if(!n){$('#novpan').innerHTML='';return}const q=encodeURIComponent(n),mine=(store.get(NOVX,[])||[]).some(x=>norm(x)===norm(n));
  const K=[['Songkick','Conciertos','https://www.songkick.com/search?query='+q,'nar'],['Bandsintown','Conciertos','https://www.bandsintown.com/search?search_term='+q,'ama'],['Ticketmaster','Entradas','https://www.ticketmaster.es/search?q='+q,'rosa'],['Google Noticias','Noticias',`https://news.google.com/search?q=${encodeURIComponent('"'+n+'"')}&hl=es&gl=ES&ceid=ES:es`,'lila'],['YouTube','Vídeos nuevos',`https://www.youtube.com/results?search_query=${q}&sp=CAI%253D`,'azul']];
  $('#novpan').innerHTML=`<div class="fo-ph" data-ph="${esc(n)}" style="background:${trackArt(n)}"></div><div class="fo-x"><h3>${esc(n)}</h3><div class="fo-k">${K.map(k=>`<a href="${k[2]}" target="_blank" rel="noopener" style="--c:var(--${k[3]})"><small>${k[1]}</small><b>${k[0]}</b><span aria-hidden="true">↗</span></a>`).join('')}</div><div class="ds-a"><button type="button" class="btn o" data-fogo>Ver su último lanzamiento</button>${mine?'<button type="button" class="cx-del" data-foun>Dejar de seguir</button>':''}</div></div>`}
$('#v-novedades').addEventListener('click',e=>{const b=e.target.closest('[data-fo]');if(b){foSel=b.dataset.fo;$$('#novart button').forEach(x=>x.setAttribute('aria-pressed',x===b));foPanel();return}
  if(e.target.closest('[data-fogo]')){const i=NCX.find(foSel);if(i<0)toast('No hemos encontrado lanzamientos suyos.');else{NCX.go(i);scrollTo({top:0,behavior:MOTION?'smooth':'auto'})}}
  if(e.target.closest('[data-foun]')){store.set(NOVX,(store.get(NOVX,[])||[]).filter(x=>norm(x)!==norm(foSel)));NOVC=null;renderNov()}});

/* Artistas: la semana en paneles que se abren */
function renderWeek(){const t0=new Date();$('#wk').innerHTML=[...Array(7)].map((_,k)=>{const d=new Date(t0);d.setDate(t0.getDate()+k);const a=ART[dIdx(d)],it=artItem(a);
    return `<div class="wk-p${k?'':' on'}" data-w="${k}"><div class="wk-f" data-ph="${esc(a.n)}" style="background:${trackArt(a.n)}"></div><button type="button" class="wk-o" aria-expanded="${!k}" aria-label="${esc(a.n)}"><b>${k===0?'Hoy':d.toLocaleDateString('es-ES',{weekday:'short'}).replace('.','')}</b><span>${d.getDate()}</span></button>
      <div class="wk-c"><p>${k?d.toLocaleDateString('es-ES',{weekday:'long',day:'numeric',month:'long'}):'Artista del día'}</p><h2>${esc(a.n)}</h2><p>${esc(it.sub)}</p>${actsHTML(it)}</div></div>`}).join('')}
(function(){const wk=$('#wk'),open=p=>{if(!p||p.classList.contains('on'))return;$$('#wk .wk-p').forEach(x=>{const on=x===p;x.classList.toggle('on',on);x.querySelector('.wk-o').setAttribute('aria-expanded',on)})};let t=0;
  wk.addEventListener('click',e=>open(e.target.closest('.wk-p')));wk.addEventListener('pointerover',e=>{if(e.pointerType!=='mouse'||innerWidth<860)return;const p=e.target.closest('.wk-p');clearTimeout(t);t=setTimeout(()=>open(p),110)});wk.addEventListener('pointerleave',()=>clearTimeout(t))})();

/* Artistas: mapa del catálogo. Se arrastra, los del centro crecen y el más centrado enseña su ficha */
const AM={ready:false,x:0,y:0,tx:null,ty:null,vx:0,vy:0,drag:null,sel:-1,lv:-1,hit:null};
function mapBuild(){const m=innerWidth<700,B=AM.b=m?84:116,W=m?1050:1700,H=m?1050:1300;AM.m=m;
  AM.p=ART.map(a=>{let x=0,y=0,w=0;a.g.forEach((g,i)=>{const k=i?1:1.6;x+=G[g][1]*k;y+=G[g][2]*k;w+=k});const h=hash(a.n);return {x:x/w/100*W+h%41-20,y:y/w/100*H+(h>>4)%41-20}});
  for(let it=0;it<240;it++)for(let i=0;i<ART.length;i++)for(let k=i+1;k<ART.length;k++){const p=AM.p[i],q=AM.p[k],dx=q.x-p.x||.1,dy=q.y-p.y||.1,d=Math.hypot(dx,dy),n=B*1.04;if(d<n){const f=(n-d)/d/2;p.x-=dx*f;p.y-=dy*f;q.x+=dx*f;q.y+=dy*f}}
  AM.bx=[Math.min(...AM.p.map(p=>p.x)),Math.max(...AM.p.map(p=>p.x)),Math.min(...AM.p.map(p=>p.y)),Math.max(...AM.p.map(p=>p.y))];
  $('#amw').innerHTML=ART.map((a,i)=>`<div class="am-b" data-i="${i}" style="width:${B}px;height:${B}px"><i style="background:${trackArt(a.n)}"></i></div>`).join('');AM.e=[...$('#amw').children]}
function mapOpen(){if(!AM.ready||AM.m!==(innerWidth<700)){mapBuild();if(!AM.ready){const s=ART.find(a=>S.seeds.some(n=>norm(n)===a.k))||ART.find(a=>a.n==='Rosalía')||ART[0];AM.x=AM.p[s.id].x;AM.y=AM.p[s.id].y}AM.sel=-1;AM.ready=true}
  if(!$('#arg').options.length)$('#arg').innerHTML='<option value="">Todos los géneros</option>'+Object.keys(G).sort((p,q)=>G[p][0].localeCompare(G[q][0])).map(k=>`<option value="${k}">${G[k][0]}</option>`).join('');
  $('#arlvf').innerHTML=LVN.map(([t,c],i)=>`<button type="button" class="ch" data-lv="${i}" aria-pressed="${AM.lv===i}"><i class="dot" style="background:${c}"></i>${t}</button>`).join('');
  AM.e.forEach((e,i)=>e.style.setProperty('--c',LVN[lvlOf(ART[i])][1]));mapFilter(true)}
function mapGo(i){AM.tx=AM.p[i].x;AM.ty=AM.p[i].y;AM.vx=AM.vy=0}
function mapFilter(quiet){const q=norm($('#arq').value||''),g=$('#arg').value;const ok=ART.map(a=>(!q||norm(a.n).includes(q)||norm(a.s).includes(q))&&(!g||a.g.includes(g))&&(AM.lv<0||lvlOf(a)===AM.lv)),n=ok.filter(Boolean).length;
  AM.hit=n===ART.length?null:ok;AM.e.forEach((e,i)=>e.classList.toggle('off',!ok[i]));$('#amt').textContent=!n?'No hay ningún artista con esos filtros.':AM.hit?n+(n===1?' artista':' artistas'):'Arrastra para moverte. Los que están cerca suenan parecido.';
  if(quiet!==true&&n){let b=-1,bd=1e9;ok.forEach((o,i)=>{if(!o)return;const exact=q&&norm(ART[i].n).startsWith(q)?-1e6:0,d=Math.hypot(AM.p[i].x-AM.x,AM.p[i].y-AM.y)+exact;if(d<bd){bd=d;b=i}});mapGo(b)}}
function mapInfo(i){const a=ART[i],l=lvlOf(a),t=artItem(a);$('#ami').innerHTML=`<span class="pill"><i class="dot" style="background:${LVN[l][1]}"></i>${hasProf()?LVN[l][0]:a.g.map(g=>G[g][0]).join(' · ')}</span><h3>${esc(a.n)}</h3><p class="mut">${esc(t.sub)}</p>${actsHTML(t)}`}
(function(){const am=$('#am');
  am.addEventListener('pointerdown',e=>{if(e.target.closest('.am-i'))return;const b=e.target.closest('.am-b');AM.drag={x:e.clientX,y:e.clientY,cx:AM.x,cy:AM.y,m:0,i:b?+b.dataset.i:-1,lx:e.clientX,ly:e.clientY,t:e.timeStamp};AM.tx=null;AM.vx=AM.vy=0;am.setPointerCapture(e.pointerId)});
  am.addEventListener('pointermove',e=>{const d=AM.drag;if(!d)return;const dx=e.clientX-d.x,dy=e.clientY-d.y;d.m=Math.max(d.m,Math.hypot(dx,dy));if(d.m<6)return;am.classList.add('grab');AM.x=d.cx-dx;AM.y=d.cy-dy;const dt=(e.timeStamp-d.t)/1000;if(dt>0){AM.vx=-(e.clientX-d.lx)/dt;AM.vy=-(e.clientY-d.ly)/dt;d.lx=e.clientX;d.ly=e.clientY;d.t=e.timeStamp}});
  const up=e=>{const d=AM.drag;if(!d)return;AM.drag=null;am.classList.remove('grab');if(d.m<6){AM.vx=AM.vy=0;if(d.i>=0&&e.type==='pointerup')mapGo(d.i)}else if(e.timeStamp-d.t>80||!MOTION)AM.vx=AM.vy=0};am.addEventListener('pointerup',up);am.addEventListener('pointercancel',up);
  am.addEventListener('keydown',e=>{if(e.target!==am)return;const v={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]}[e.key];if(!v)return;e.preventDefault();const o=AM.p[AM.sel];let b=-1,bd=1e9;AM.p.forEach((p,i)=>{if(i===AM.sel||(AM.hit&&!AM.hit[i]))return;const dx=p.x-o.x,dy=p.y-o.y,f=dx*v[0]+dy*v[1],s=Math.abs(dx*v[1])+Math.abs(dy*v[0]);if(f<=0||s>f)return;const d=f+s*2;if(d<bd){bd=d;b=i}});if(b>=0)mapGo(b)});
  $('#arq').addEventListener('input',mapFilter);$('#arg').addEventListener('change',mapFilter);$('#arlvf').addEventListener('click',e=>{const b=e.target.closest('[data-lv]');if(!b)return;AM.lv=AM.lv===+b.dataset.lv?-1:+b.dataset.lv;$$('#arlvf button').forEach(x=>x.setAttribute('aria-pressed',+x.dataset.lv===AM.lv));mapFilter()});
  let last=0,lp=0;dsLoops.push({el:am,f(t){if(!AM.ready)return;const dt=Math.min(.05,t-last);last=t;
    if(!AM.drag){if(AM.tx!==null){const k=MOTION?Math.min(1,dt*7):1;AM.x+=(AM.tx-AM.x)*k;AM.y+=(AM.ty-AM.y)*k}else{AM.x+=AM.vx*dt;AM.y+=AM.vy*dt;const f=Math.pow(.04,dt);AM.vx*=f;AM.vy*=f}}
    const[a,b,c,d]=AM.bx;AM.x=Math.max(a,Math.min(b,AM.x));AM.y=Math.max(c,Math.min(d,AM.y));
    const w=am.clientWidth,h=am.clientHeight,m=AM.m,cx=w/2,cy=m?h*.36:h/2,R=AM.b/2;let best=-1,bd=1e9;
    AM.e.forEach((e,i)=>{const p=AM.p[i],X=p.x-AM.x,Y=p.y-AM.y,z=Math.hypot(X/(w*.56),Y/(h*.62)),off=AM.hit&&!AM.hit[i],dd=Math.hypot(X,Y);if(!off&&dd<bd){bd=dd;best=i}
      if(z>1.35){if(!e._h){e.style.visibility='hidden';e._h=1}return}if(e._h!==0){e.style.visibility='';e._h=0}
      const s=Math.max(.2,1.22-.82*Math.pow(z,1.5))*(i===AM.sel&&dd<R?1.18:1)*(off?.45:1);e.style.transform=`translate(${cx+X-R}px,${cy+Y-R}px) scale(${s.toFixed(3)})`;
      if(z<1&&!e._p){e._p=1;e.firstChild.dataset.ph=ART[i].n;lp=1}});
    if(lp){lp=0;phScan(am)}
    const still=!AM.drag&&(AM.tx!==null?Math.hypot(AM.tx-AM.x,AM.ty-AM.y)<30:Math.hypot(AM.vx,AM.vy)<60);
    if(best>=0&&best!==AM.sel&&still){if(AM.sel>=0)AM.e[AM.sel].classList.remove('sel');AM.sel=best;AM.e[best].classList.add('sel');mapInfo(best);if(AM.tx===null)mapGo(best)}}});
  addEventListener('resize',()=>{if(AM.ready&&am.offsetParent!==null&&AM.m!==(innerWidth<700))mapOpen()})})();

/* Artistas: tres rodillos, uno por nivel */
let slBusy=false;
const slTile=a=>`<div class="sl-t" style="background:${trackArt(a.n)}"><b>${esc(a.n)}</b></div>`;
function slotInit(){if($('#sl').children.length)return;$('#sl').innerHTML=LVN.map(([t,c])=>`<div class="sl-r" style="--c:${c}"><p>${t}</p><div class="sl-w"><div class="sl-s"></div></div><div class="sl-c"></div></div>`).join('');slotSpin(true)}
function slotSpin(quiet){if(slBusy)return;slBusy=true;$('#surp').disabled=true;pvStop();const by=[[],[],[]];ART.forEach(a=>by[lvlOf(a)].push(a));let left=3;
  $$('#sl .sl-r').forEach((r,i)=>{const s=r.querySelector('.sl-s'),pool=by[i].length?by[i]:ART,rn=()=>pool[Math.floor(Math.random()*pool.length)],end=rn(),old=s.lastElementChild?s.lastElementChild.outerHTML:'',n=quiet||!MOTION?0:14+i*6;
    s.style.transition='none';s.innerHTML=old+Array.from({length:n},()=>slTile(rn())).join('')+slTile(end);const f=s.lastElementChild;f.dataset.ph=end.n;phScan(s);const cnt=s.children.length;s.style.transform='translateY(0)';r.classList.toggle('go',n>0);
    const cap=r.querySelector('.sl-c');cap.style.opacity=0;const done=()=>{s.innerHTML='';s.appendChild(f);s.style.transition='none';s.style.transform='none';r.classList.remove('go');const t=artItem(end,LVN[i][1]);cap.innerHTML=`<h3>${esc(end.n)}</h3><p class="mut">${esc(t.sub)}</p><div class="ds-a"><button type="button" class="btn o" data-pv data-lbl="1" ${dA(t)}>▶ Escuchar</button><button type="button" class="ds-f" data-fav="${t.col}" ${dA(t)} aria-pressed="${isSaved(end.n)}" aria-label="Guardar ${esc(end.n)} en mi lista">♥</button></div>`;cap.style.opacity=1;if(!--left){slBusy=false;$('#surp').disabled=false}};
    if(!n){done();return}void s.offsetWidth;const T=1500+i*550;s.style.transition=`transform ${T}ms cubic-bezier(.12,.75,.12,1)`;s.style.transform=`translateY(${-(cnt-1)/cnt*100}%)`;setTimeout(done,T+40)})}
$('#surp').addEventListener('click',()=>slotSpin());

/* Mi lista: cartas que se deslizan para guardar o pasar */
let SW=[],swN=0;
function swipeOpen(){SW=ART.filter(a=>!isSaved(a.n)).sort(()=>Math.random()-.5);swDraw()}
function swDraw(){$('#swst').innerHTML=SW.slice(0,3).map((a,i)=>`<div class="sw-c" style="--i:${i}"><div class="sw-f" data-ph="${esc(a.n)}" style="background:${trackArt(a.n)}"></div><div class="sw-x"><h3>${esc(a.n)}</h3><p>${esc(artItem(a).sub)}</p></div><span class="sw-y">Me la quedo</span><span class="sw-no">Paso</span></div>`).reverse().join('')||'<p class="mut">Ya has pasado por todo el catálogo.</p>';phScan($('#swst'));
  const b=$('[data-sw="0"]'),a=SW[0];if(a){b.dataset.k=tk(a);b.dataset.pv='';b.removeAttribute('data-n')}pvUI();if(a&&!PREV.has(tk(a)))setTimeout(()=>{if(SW[0]===a&&$('#v-mi-lista').classList.contains('on'))lookup(a)},400)}
function swGo(d){const a=SW[0],c=$('#swst').lastElementChild;if(!a||!c||c.dataset.gone)return;c.dataset.gone=1;c.style.transition='transform .4s ease-in,opacity .4s';c.style.transform=`translateX(${d*140}%) rotate(${d*24}deg)`;c.style.opacity=0;if(PV.key===tk(a))pvStop();
  if(d>0){toggleSave({n:a.n,s:a.s,col:itemCol(a.n)});renderSaved()}setTimeout(()=>{SW.shift();swDraw()},MOTION?300:0)}
(function(){const st=$('#swst');let g=null;
  st.addEventListener('pointerdown',e=>{const c=st.lastElementChild;if(!c||!c.contains(e.target)||c.dataset.gone)return;g={x:e.clientX,c,dx:0};c.style.transition='none';st.setPointerCapture(e.pointerId)});
  st.addEventListener('pointermove',e=>{if(!g)return;const dx=g.dx=e.clientX-g.x;g.c.style.transform=`translateX(${dx}px) rotate(${dx*.06}deg)`;g.c.style.setProperty('--y',Math.max(0,Math.min(1,dx/90)));g.c.style.setProperty('--n',Math.max(0,Math.min(1,-dx/90)))});
  const up=()=>{if(!g)return;const{c,dx}=g;g=null;if(Math.abs(dx)>90)swGo(Math.sign(dx));else{c.style.transition='transform .35s cubic-bezier(.2,.8,.2,1)';c.style.transform='';c.style.setProperty('--y',0);c.style.setProperty('--n',0)}};st.addEventListener('pointerup',up);st.addEventListener('pointercancel',up);
  $('#sw').addEventListener('click',e=>{const b=e.target.closest('[data-sw]');if(!b||!SW[0])return;const d=+b.dataset.sw;d?swGo(d):pvPlay({n:SW[0].n,s:SW[0].s})})})();

route();
}
