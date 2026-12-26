// Login, modo de prueba, voz del navegador y app instalable.
window.Base=(()=>{
  const $=i=>document.getElementById(i);let listo;const espera=new Promise(r=>listo=r);let alErr=()=>{},base=null,abierto=false;
  const ver=q=>{$('login').hidden=!q;for(const i of['flog','lcfg','lwait'])$(i).hidden=i!==q};
  const mem=()=>{ // base en memoria, solo para probar
    const st={},ls=new Set(),mz=(a,b)=>{const o={...a};for(const k in b)o[k]=b[k]&&typeof b[k]==='object'&&!Array.isArray(b[k])?mz(o[k]||{},b[k]):b[k];return o},ya=()=>ls.forEach(f=>f());
    [['Medialunas',6000,'docena'],['Pan francés',2800,'kg'],['Criollos',4500,'kg'],['Facturas',7000,'docena'],['Bizcochuelo',9000,'unidad']].forEach(([n,p,u],i)=>st['products/e'+i]={n,p,u,on:true,o:i});
    const g=p=>async o=>{st[p]=mz(st[p]||{},o);ya()},q=(c,f)=>({where:(k,o,v)=>q(c,[...f,d=>o==='=='?d[k]===v:o==='>='?d[k]>=v:d[k]<=v]),orderBy:()=>q(c,f),limit:()=>q(c,f),onSnapshot:n=>{const l=()=>n({docs:Object.keys(st).filter(p=>p.startsWith(c+'/')&&f.every(x=>x(st[p]))).map(p=>({id:p.split('/')[1],data:()=>st[p]})),metadata:{fromCache:false}});ls.add(l);setTimeout(l);return()=>ls.delete(l)}});
    return{doc:p=>({put:g(p),set:g(p),update:g(p)}),collection:c=>q(c,[])}};
  const demo=()=>{abierto=true;ver('');listo({db:mem(),yo:{nombre:'Prueba',rol:'todo'},demo:true})};
  const arrancar=()=>{
    $('godemo').onclick=demo;if(location.hash==='#demo')return demo();if(!window.FIREBASE)return ver('lcfg');ver('lwait');
    base=window.Nube.conectar(window.FIREBASE,{alError:c=>alErr(c),alUsuario:u=>{
      if(!u){if(abierto)location.reload();return ver('flog')}if(abierto)return;
      const p=window.PERSONAS[u];if(!p){$('lerr').textContent='Ese usuario no está en la lista de personas.';base.salir();return ver('flog')}
      abierto=true;ver('');listo({db:base.db,yo:p,salir:()=>base.salir()})}});
    $('flog').onsubmit=async e=>{e.preventDefault();const b=e.target.querySelector('button');$('lerr').textContent='';b.disabled=true;
      try{await base.entrar($('lu').value.trim().toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,''),$('lp').value);$('lp').value=''}
      catch(x){$('lerr').textContent=/network/.test(x.code)?'No hay internet. La primera vez hace falta.':/too-many/.test(x.code)?'Demasiados intentos. Esperá unos minutos.':/credential|password|user|email/.test(x.code)?'El usuario o la contraseña no son correctos.':'No se pudo entrar. Probá de nuevo.'}b.disabled=false}};
  // Voz: usa el reconocimiento y la lectura que trae el navegador
  const dictado=()=>{const SR=window.SpeechRecognition||window.webkitSpeechRecognition;if(!SR)return null;let r=null,h={f:()=>{},p:()=>{},s:()=>{}},motivo='';
    return{active:()=>!!r,stop:async()=>{motivo='stopped';r?.stop()},onFinal:f=>h.f=f,onPartial:f=>h.p=f,onState:f=>h.s=f,
      start:()=>new Promise((ok,mal)=>{const x=r=new SR();motivo='stopped';x.lang='es-AR';x.interimResults=true;x.continuous=false;h.s({state:'starting'});
        x.onstart=()=>{h.s({state:'listening'});ok()};x.onresult=e=>{let i='';for(let j=e.resultIndex;j<e.results.length;j++){const t=e.results[j][0].transcript;e.results[j].isFinal?h.f({text:' '+t.trim()}):i+=t}h.p({text:i})};
        x.onerror=e=>{motivo='error';mal({code:e.error==='not-allowed'?'not_granted':e.error==='no-speech'||e.error==='aborted'?'stopped':'error'})};x.onend=()=>{r=null;h.s({state:'idle',reason:motivo})};
        try{x.start()}catch{r=null;mal({code:'error'})}})}};
  const voz=()=>window.speechSynthesis?{stop:()=>speechSynthesis.cancel(),speak:t=>new Promise(ok=>{speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(t);u.lang='es-AR';u.onend=ok;u.onerror=ok;speechSynthesis.speak(u)})}:null;
  window.claude={use:async n=>n==='db'?(await espera).db:n==='dictation'?dictado():n==='tts'?voz():null};
  if('serviceWorker'in navigator&&location.protocol==='https:')navigator.serviceWorker.register('sw.js').catch(()=>{});
  arrancar();
  return{lista:f=>{alErr=f;return espera}};
})();
