# Oposican · web pública

Web estática de la app Oposican: inicio (`index.html`), política de privacidad (`privacidad.html`) y borrado de cuenta (`borrar-cuenta.html`). Sin dependencias ni compilación: HTML, `estilo.css`, `tema.js` (botón claro/oscuro) e imágenes en `img/`. Todas las rutas son relativas, así que funciona igual en `usuario.github.io/opositor-web/` que en un dominio propio.

## Estado

**No está publicada.** El repositorio es privado y GitHub Pages está desactivado.

## Cómo publicarla (cuando se decida)

1. En GitHub: *Settings → Pages → Source: Deploy from a branch*, rama `main`, carpeta `/ (root)`.
2. Con dominio propio (opcional):
   - Crear en la raíz un fichero `CNAME` con el dominio en una sola línea (por ejemplo `oposican.es` o `www.oposican.es`).
   - En el DNS del dominio:
     - Dominio raíz: registros `A` a `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153` (y `AAAA` a `2606:50c0:8000::153`, `2606:50c0:8001::153`, `2606:50c0:8002::153`, `2606:50c0:8003::153`).
     - Subdominio `www`: registro `CNAME` a `darkodixit.github.io`.
   - En *Settings → Pages*, escribir el dominio y, cuando el certificado esté listo, marcar **Enforce HTTPS**.
3. Ojo: con el plan gratuito, Pages solo publica repositorios públicos.

## Pendiente antes de publicar

- Nombre, NIF y dirección del titular en la política de privacidad (punto 1).
- Correo propio de Oposican, si se crea (hoy se usa `opositor.app@gmail.com`).
