# Oposican · web pública

Web estática de la app Oposican: inicio (`index.html`), política de privacidad (`privacidad.html`) y borrado de cuenta (`borrar-cuenta.html`). Sin dependencias ni compilación: HTML, `estilo.css`, `tema.js` (botón claro/oscuro), `lista-espera.js` (formulario de lista de espera → tabla `lista_espera` del Supabase de Oposican, solo INSERT con la clave publishable; requiere la migración `20261214160000_lista_espera.sql`) e imágenes en `img/`. Todas las rutas son relativas, así que funciona igual en `usuario.github.io/opositor-web/` que en un dominio propio.

## Estado

**Publicada** en GitHub Pages (rama `main`, raíz): https://darkodixit.github.io/opositor-web/ — repositorio público desde el 14-dic-2026.

## Cómo se publica

1. En GitHub: *Settings → Pages → Source: Deploy from a branch*, rama `main`, carpeta `/ (root)`.
2. Con dominio propio (opcional):
   - Crear en la raíz un fichero `CNAME` con el dominio en una sola línea (por ejemplo `oposican.es` o `www.oposican.es`).
   - En el DNS del dominio:
     - Dominio raíz: registros `A` a `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153` (y `AAAA` a `2606:50c0:8000::153`, `2606:50c0:8001::153`, `2606:50c0:8002::153`, `2606:50c0:8003::153`).
     - Subdominio `www`: registro `CNAME` a `darkodixit.github.io`.
   - En *Settings → Pages*, escribir el dominio y, cuando el certificado esté listo, marcar **Enforce HTTPS**.
3. Ojo: con el plan gratuito, Pages solo publica repositorios públicos.

## Pendiente antes de publicar

- Dirección postal del titular en la política (punto 1): el hueco está comentado en `privacidad.html`; no se publica hasta que Yared lo diga.
- Correo propio de Oposican, si se crea (hoy se usa `opositor.app@gmail.com`).
