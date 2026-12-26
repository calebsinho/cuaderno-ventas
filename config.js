// Datos de conexión de Firebase. No son secretos: lo que protege los datos es firestore.rules.
window.FIREBASE = null;

// Quiénes usan la app. Los permisos de verdad están en firestore.rules: si cambiás algo acá, cambialo también allá.
// rol "todo": ve y edita todo. rol "venta": vende, anota encargos y cobra fiado.
window.PERSONAS = {
  caleb:   { nombre: 'Caleb',   rol: 'todo' },
  hermana: { nombre: 'Hermana', rol: 'todo' },
  mama:    { nombre: 'Mamá',    rol: 'venta' }
};
