// Conecta la página con Firebase. Se compila a vendor/nube.js con: npm run build
import {initializeApp} from 'firebase/app';
import {initializeAuth,indexedDBLocalPersistence,browserLocalPersistence,onAuthStateChanged,signInWithEmailAndPassword,signOut,connectAuthEmulator} from 'firebase/auth';
import {initializeFirestore,persistentLocalCache,persistentMultipleTabManager,connectFirestoreEmulator,doc,collection,query,where,orderBy,limit,setDoc,updateDoc,onSnapshot} from 'firebase/firestore';
const DOM='@cuaderno.example.com'; // dominio reservado: no recibe mails, solo sirve de usuario
export function conectar(cfg,{alUsuario,alError}){
  const app=initializeApp(cfg),auth=initializeAuth(app,{persistence:[indexedDBLocalPersistence,browserLocalPersistence]});
  const fs=initializeFirestore(app,{ignoreUndefinedProperties:true,localCache:persistentLocalCache({tabManager:persistentMultipleTabManager()})});
  if(cfg.emulador){connectAuthEmulator(auth,'http://127.0.0.1:9099',{disableWarnings:true});connectFirestoreEmulator(fs,'127.0.0.1',8080)}
  // Sin internet la promesa de Firestore no termina hasta reconectar: no se espera, se avisa si después falla.
  const suelta=p=>{p.catch(e=>alError(e.code||'error'))};
  const ref=p=>({id:p.split('/').pop(),put:async o=>suelta(setDoc(doc(fs,p),o,{merge:true})),set:async o=>suelta(setDoc(doc(fs,p),o)),update:async o=>suelta(updateDoc(doc(fs,p),o))});
  const q=(c,f)=>({where:(...a)=>q(c,[...f,where(...a)]),orderBy:(...a)=>q(c,[...f,orderBy(...a)]),limit:n=>q(c,[...f,limit(n)]),
    onSnapshot:(ok,mal)=>onSnapshot(query(collection(fs,c),...f),{includeMetadataChanges:true},s=>{
      // Los datos guardados en el celu sirven: cada anotación se guarda por separado y nunca pisa a otra.
      ok({docs:s.docs.map(d=>({id:d.id,data:()=>d.data()})),metadata:{fromCache:s.metadata.fromCache&&s.empty&&navigator.onLine,servidor:!s.metadata.fromCache}})},mal)});
  onAuthStateChanged(auth,u=>alUsuario(u&&u.email.endsWith(DOM)?u.email.slice(0,-DOM.length):u?u.email:null));
  return{db:{doc:ref,collection:c=>q(c,[])},entrar:(u,c)=>signInWithEmailAndPassword(auth,u.includes('@')?u:u+DOM,c),salir:()=>signOut(auth)};
}
