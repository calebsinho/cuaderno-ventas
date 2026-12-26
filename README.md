# Cuaderno de ventas

App web para administrar un negocio chico. Se publica con GitHub Pages y guarda los datos en Firebase (Firestore).

- `config.js`: conexión con Firebase y lista de personas.
- `firestore.rules`: quién puede leer y escribir. Es lo que protege los datos. Se pega en Firestore > Reglas.
- `src/nube.js`: conexión con Firebase. Después de cambiarlo: `npm install && npm run build`.
- Para probar sin guardar: abrir la página con `#demo` al final.

Los usuarios se crean en Firebase > Authentication con el mail `usuario@cuaderno.example.com`
(ese dominio no existe: es solo el nombre de usuario). En la app se entra con `usuario` y la contraseña.
