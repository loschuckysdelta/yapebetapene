# Chucky Voucher

Generador Angular en la ruta raíz `/`, con 15 formatos de demostración.
Los recursos se publican desde este proyecto y la generación no usa un backend.

```sh
npm ci
npm start
```

Abre `http://localhost:4176`. En desarrollo, el generador omite la publicidad.
El build de producción conserva el anuncio de cinco segundos y la comprobación del bloqueador antes de generar.

```sh
npm run build
```

Publica `dist/chucky-voucher/browser` como sitio estático. El anuncio usa el proveedor configurado en `public/ad.html`.
