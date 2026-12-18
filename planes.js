/* Link Emocional — planes y precios (USD primero). Se carga después de config.js.
   Para cambiar un precio de un nivel: edita aquí "max/min" y el precio de cada diseño en templates.json. */
(function () {
  var C = window.LE_CONFIG = window.LE_CONFIG || {};
  C.USD_BOB = C.USD_BOB || 10;
  C.PRECIO_ENLACE_USD = 1.49;      // enlace con tu nombre (solo)
  C.ENLACE_COMBO_USD = 0.99;       // enlace con tu nombre junto con un diseño
  C.NIVELES = [
    { id: 'esencial', nombre: 'Esencial', max: 2.49, min: 2.49, thumb: 'arbol-amor' },
    { id: 'especial', nombre: 'Especial', max: 3.49, min: 3.49, thumb: 'ventana-lluvia' },
    { id: 'pro',      nombre: 'Pro',      max: 99,   min: 4.49, thumb: 'rosa' }
  ];
  C.PACKS_ACTIVOS = false;        // sin descuentos por ahora (precios simples)
  C.PROMO_TIKTOK = false;
  C.PROMO_REFERIDOS = false;
  C.PACKS = [                      // n = páginas, off = % de descuento
    { n: 2, off: 10, nombre: 'Dúo · 2 páginas' },
    { n: 4, off: 25, nombre: 'Compra 3, lleva 4' },
    { n: 6, off: 33, nombre: 'Compra 4, lleva 6' }
  ];
  /* Pago automático (cuando Dodo te apruebe): pon aquí el enlace de pago, con {id} donde va el ID de la página.
     Ejemplo: "https://checkout.dodopayments.com/buy/PRODUCTO?metadata_id={id}". Vacío = se coordina por WhatsApp. */
  C.CHECKOUT_URL = C.CHECKOUT_URL || "";
})();
