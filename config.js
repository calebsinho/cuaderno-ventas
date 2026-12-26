// Datos de conexión de Firebase. No son secretos: lo que protege los datos es firestore.rules.
window.FIREBASE = {
  apiKey: 'AIzaSyA8e4I9R9wv2euBedsHNbPuQXgdtL67QNs',
  authDomain: 'cuaderno-ventas-38cb2.firebaseapp.com',
  projectId: 'cuaderno-ventas-38cb2',
  storageBucket: 'cuaderno-ventas-38cb2.firebasestorage.app',
  messagingSenderId: '1018292520584',
  appId: '1:1018292520584:web:49b767ffdc6677778d013d'
};

// Quiénes usan la app. Los permisos de verdad están en firestore.rules: si cambiás algo acá, cambialo también allá.
// rol "todo": ve y edita todo. rol "venta": vende, anota encargos y cobra fiado.
window.PERSONAS = {
  caleb:   { nombre: 'Caleb',   rol: 'todo' },
  hermana: { nombre: 'Hermana', rol: 'todo' },
  mama:    { nombre: 'Mamá',    rol: 'venta' },
  sandra:  { nombre: 'Sandra',  rol: 'venta' }
};
