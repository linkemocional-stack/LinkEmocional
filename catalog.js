/* ===== Link Emocional: sistema de paginas (crear.html) ===== */
window.LE_TEMPLATE_SLUGS = ["anniversary-times", "arbol-amor", "buzon-cartas", "caja", "capsula-tiempo", "cielo-farolillos", "constelacion", "constelacion-amor-pro", "corazon-cristal-pro", "corazon-galactico-pro", "cosmos-pro", "cumple-soplar", "fenix", "flores", "flores-amarillas-pro", "frasco-razones", "galaxia-rosa-roja", "girasol-eterno-pro", "linternas-deseo-pro", "luciernagas", "maquina-amor", "mariposa-infinita-pro", "medusa-bio", "nuestra-historia", "nuestro-aniversario", "nuestro-cielo", "regalo-caja-carrusel", "rosa", "rosa-cristal-pro", "rosa-eterna-pro", "rosa-eterna-ultra", "rosa-imperial", "saturno", "tendedero-recuerdos", "teleferico-hasta-ti", "avion-de-papel", "nuestro-mundo", "todo-me-lleva-a-ti", "premios-de-amor", "nuestro-planeta", "el-estreno", "tren-hasta-ti", "caso-abierto", "mi-faro", "llueve-pienso-en-ti", "atrapa-mi-corazon", "amanecer-en-la-colina", "contigo-amanece", "te-dibuje-el-cielo", "hecho-de-nosotros", "la-pocion", "la-feria-de-nosotros", "el-libro-que-cobra-vida", "nuestro-videojuego", "el-hilo-rojo", "el-rio-de-nosotros", "nuestra-casita", "nuestra-constelacion", "aventura-8bits", "nuestra-pelicula", "nuestro-tren", "nuestro-acuario", "el-universo-que-hice-para-ti", "calendario-de-sorpresas", "noticiero-del-amor", "nuestro-libro-popup", "nuestro-arbolito", "el-libro-de-nosotros", "la-casita-que-vamos-a-tener", "nuestra-bola-de-cristal", "pinta-nuestro-mundo", "nuestra-reaccion-en-cadena", "nuestra-bola-de-nieve", "ventana-lluvia", "ventana-magica", "calendario-magico", "lienzo-link", "nuestro-cine", "nuestros-farolillos", "nuestro-chat", "nuestro-futuro", "nuestra-playlist", "ultima-hora-te-amo", "jardin-de-papel"];
(function(){var st=document.createElement('style');st.textContent='.le-crear{display:block;width:100%;box-sizing:border-box;text-align:center;margin-bottom:12px;padding:15px 18px;border-radius:16px;font-weight:800;font-size:15px;text-decoration:none;color:#0d0a1e;background:linear-gradient(120deg,#6fd6e8 0%,#8b6ff0 55%,#6f5bc0 100%);box-shadow:0 10px 26px rgba(139,111,240,.28)}.le-crear:active{transform:scale(.97)}';document.head.appendChild(st);})();
/* ===================== DATOS DE PRODUCTOS ===================== */
var WHATSAPP_NUMBER = "59178550176";
var WHATSAPP_SVG = '<svg viewBox="0 0 24 24" width="13" height="13" fill="currentColor" style="flex-shrink:0"><path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.48 1.32 4.99L2.05 22l5.25-1.38a9.9 9.9 0 0 0 4.74 1.21h.01c5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.82 9.82 0 0 0 12.04 2zm5.79 14.1c-.24.68-1.4 1.3-1.94 1.38-.5.08-1.13.11-1.82-.12-.42-.13-.96-.31-1.65-.6-2.9-1.25-4.8-4.17-4.94-4.36-.14-.19-1.18-1.57-1.18-3 0-1.42.75-2.12 1.01-2.41.26-.29.57-.36.76-.36h.55c.18 0 .42-.07.65.5.24.58.81 2 .88 2.15.07.15.12.32.02.51-.1.19-.15.3-.29.47-.15.17-.31.37-.44.5-.15.15-.3.31-.13.6.17.29.75 1.24 1.62 2.01 1.11.99 2.05 1.3 2.34 1.45.29.15.46.13.63-.08.17-.21.72-.85.92-1.14.19-.29.38-.24.64-.14.26.1 1.66.79 1.94.93.29.14.47.22.55.34.07.12.07.7-.17 1.38z"/></svg>';
/* ===================== CONVERSION A BOLIVIANOS =====================
Tipo de cambio fijo usado en todo el sitio para mostrar el precio en
Bs junto al precio en dolares: 1 USD = 10 Bs. Si el tipo de cambio
cambia, solo hay que actualizar este numero. */
var USD_TO_BOB = 10;
function formatPrice(usd){
return '$ ' + usd.toFixed(2) + ' / Bs ' + Math.round(usd * USD_TO_BOB);
}
/* ===================== BOTONES DE PAGO (Takenos / Meru / QR) =====================
Se muestran en cada producto, en la tarjeta del catalogo y en la vista de detalle.
- Takenos y Meru: si el producto todavia no tiene su link cargado (pagoTakenos /
pagoMeru en null, arriba en PRODUCTS), el boton muestra un aviso "muy pronto".
En cuanto se pega el link real en el producto, el boton abre ese link directo.
- QR: pensado para clientes de Bolivia. Por ahora es solo el boton (sin imagen
todavia); mas adelante se le puede sumar un link o una imagen de QR igual que
Takenos/Meru. */
function paymentRowHtml(p, isFree){
if (isFree) return '';
var waMsg = encodeURIComponent('Hola! Quiero pedir el diseño "' + p.name + '" y coordinar el pago 💗');
var waHref = 'https://wa.me/' + WHATSAPP_NUMBER + '?text=' + waMsg;
return '<a class="pago-more" href="' + waHref + '" target="_blank" style="font-size:12px;margin-top:10px;">💬 El pago se coordina por WhatsApp</a>';
}
function initPagoButtons(){
document.querySelectorAll('.btn-pago').forEach(function(btn){
btn.addEventListener('click', function(e){
e.stopPropagation();
var id = btn.getAttribute('data-product-id');
var metodo = btn.getAttribute('data-pago');
var product = PRODUCTS.filter(function(p){ return p.id === id; })[0];
if (!product) return;
if (metodo === 'takenos') {
if (product.pagoTakenos) { window.open(product.pagoTakenos, '_blank'); }
else { showToast('Muy pronto vas a poder pagar con Takenos aquí 💳 — mientras tanto, coordínalo por WhatsApp.', '💳'); }
} else if (metodo === 'meru') {
if (product.pagoMeru) { window.open(product.pagoMeru, '_blank'); }
else { showToast('Muy pronto vas a poder pagar con Meru aquí 🪙 — mientras tanto, coordínalo por WhatsApp.', '🪙'); }
} else if (metodo === 'qr') {
if (product.pagoQR) { window.open(product.pagoQR, '_blank'); }
else { showToast('Muy pronto vas a poder pagar por QR (Bolivia) aquí 📱 — mientras tanto, coordínalo por WhatsApp.', '📱'); }
}
});
});
}
var PRODUCTS = [
{
id: "rosa-cristal-pro",
pagoTakenos: null, // pega aca tu link de pago Takenos para "rosa-cristal-pro" cuando lo tengas
pagoMeru: null, // pega aca tu link de pago Meru para "rosa-cristal-pro" cuando lo tengas
name: "Rosa de Cristal PRO",
tag: "Amor",
dim: "3D",
desc: "Una rosa de partículas que abre sus pétalos dentro de una cúpula de cristal, en un jardín nocturno con luciérnagas, luna y estrellas fugaces.",
precioPersonalizado: 4.49,
precioNoPersonalizado: 3.49,
ordenPersonalizado: -0.61,
ordenNoPersonalizado: -0.61,
videoUrl: "https://www.tiktok.com/@linkemocional1/video/7687281721162681621",
isPro: true,
features: ["Color principal editable","6 tipografías","Frases que orbitan ilimitadas","Fotos flotando (hasta 10)","Música de fondo opcional","Ráfaga y rastro al tocar (4 formas)","Figura que se transforma: capullo → rosa abierta","Cúpula de cristal","Luciérnagas ajustables","Pétalos flotando y estrellas fugaces"],
preview: "frame-rosa-cristal-pro"
},
{
id: "mariposa-infinita-pro",
pagoTakenos: null, // pega aca tu link de pago Takenos para "mariposa-infinita-pro" cuando lo tengas
pagoMeru: null, // pega aca tu link de pago Meru para "mariposa-infinita-pro" cuando lo tengas
name: "Mariposa Infinita PRO",
tag: "Amor",
dim: "3D",
desc: "Una mariposa de partículas que aletea y se transforma en el símbolo del infinito, entre pétalos que suben, estrellas fugaces y una aurora de color.",
precioPersonalizado: 4.49,
precioNoPersonalizado: 3.49,
ordenPersonalizado: -0.59,
ordenNoPersonalizado: -0.59,
videoUrl: "https://www.tiktok.com/@linkemocional1/video/7688203058559356181?is_from_webapp=1&sender_device=pc&web_id=7680607510172780049",
isPro: true,
features: ["Color principal editable","6 tipografías","Frases que orbitan ilimitadas","Fotos flotando (hasta 10)","Música de fondo opcional","Ráfaga y rastro al tocar (4 formas)","Figura que se transforma: mariposa → infinito","Velocidad y fuerza del aleteo ajustables","Pétalos flotando y estrellas fugaces"],
preview: "frame-mariposa-infinita-pro"
},
{
id: "flores-amarillas-pro",
pagoTakenos: null, // pega aca tu link de pago Takenos para "flores-amarillas-pro" cuando lo tengas
pagoMeru: null, // pega aca tu link de pago Meru para "flores-amarillas-pro" cuando lo tengas
name: "Flores Amarillas PRO",
tag: "Amor",
dim: "3D",
desc: "Una galaxia dorada donde un corazón de partículas se transforma en una flor y vuelve a corazón, con fotos y frases para el Día de las Flores Amarillas.",
precioPersonalizado: 4.49,
precioNoPersonalizado: 3.49,
ordenPersonalizado: -0.58,
ordenNoPersonalizado: -0.58,
videoUrl: null,
isPro: true,
features: ["Color principal editable","6 tipografías","Frases que orbitan ilimitadas","Fotos flotando (hasta 10)","Música de fondo opcional","Ráfaga y rastro al tocar (4 formas)","Galaxia dorada de fondo","Corazón de partículas que se transforma en flor"],
preview: "frame-flores-amarillas-pro"
},
{
id: "corazon-galactico-pro",
pagoTakenos: null, // pega aca tu link de pago Takenos para "corazon-galactico-pro" cuando lo tengas
pagoMeru: null, // pega aca tu link de pago Meru para "corazon-galactico-pro" cuando lo tengas
name: "Corazón Galáctico PRO",
tag: "Amor",
dim: "3D",
desc: "Un corazón de partículas brillante flotando sobre una galaxia espiral de cuatro brazos, con fotos y frases orbitando alrededor.",
precioPersonalizado: 4.49,
precioNoPersonalizado: 3.49,
ordenPersonalizado: -0.57,
ordenNoPersonalizado: -0.57,
videoUrl: null,
isPro: true,
features: ["Color principal editable","6 tipografías","Frases que orbitan ilimitadas","Fotos flotando (hasta 10)","Música de fondo opcional","Ráfaga y rastro al tocar (4 formas)","Galaxia espiral de fondo","Corazón de partículas brillante"],
preview: "frame-corazon-galactico-pro"
},
{
id: "girasol-eterno-pro",
pagoTakenos: null, // pega aca tu link de pago Takenos para "girasol-eterno-pro" cuando lo tengas
pagoMeru: null, // pega aca tu link de pago Meru para "girasol-eterno-pro" cuando lo tengas
name: "Girasol Eterno PRO",
tag: "Amistad",
dim: "3D",
desc: "Un girasol de partículas que se abre al atardecer y se transforma en corazón, entre polen dorado, luciérnagas y estrellas fugaces, con una corona de flores y tus frases y fotos orbitando.",
precioPersonalizado: 4.49,
precioNoPersonalizado: 3.49,
ordenPersonalizado: -0.6,
ordenNoPersonalizado: -0.6,
videoUrl: "https://www.tiktok.com/@linkemocional1/video/7687275360957779221",
isPro: true,
features: ["Color principal editable","6 tipografías","Frases que orbitan ilimitadas","Fotos flotando (hasta 10)","Música de fondo opcional","Ráfaga y rastro al tocar (4 formas)","Figura que se transforma: girasol → corazón (9 figuras a elegir)","Corona de flores","Luciérnagas ajustables","Polen dorado y estrellas fugaces","Carta con mensaje personalizado"],
preview: "frame-girasol-eterno-pro"
},
{
    id: "corazon-cristal-pro",
    name: "Corazón de Cristal PRO",
    tag: "Amor",
    dim: "3D",
    desc: "Una gema de corazón tallada envuelta en una cinta de luz en espiral, con gemas orbitando, confeti de cristal cayendo y una figura de partículas que pasa de flor a estrella, entre tus frases.",
    precioPersonalizado: 4.49,
    precioNoPersonalizado: 3.49,
    ordenPersonalizado: 0.45,
    ordenNoPersonalizado: 0.45,
    videoUrl: "https://www.tiktok.com/@linkemocional1/video/7688207773812657428?is_from_webapp=1&sender_device=pc&web_id=7680607510172780049",
    isPro: true,
    features: ["Color principal editable","6 tipografías","Frases que orbitan ilimitadas","Fotos flotando (hasta 10)","Música de fondo opcional","Ráfaga y rastro al tocar (4 formas)","Figura que se transforma: flor → estrella (9 figuras a elegir)","Gema de corazón tallada con cinta de luz","Gemas orbitando ajustables","Confeti de cristal y estrellas fugaces","Carta con mensaje personalizado"],
    preview: "frame-corazon-cristal-pro"
},
{
id: "saturno",
pagoTakenos: null, // pega aca tu link de pago Takenos para "saturno" cuando lo tengas
pagoMeru: null, // pega aca tu link de pago Meru para "saturno" cuando lo tengas
name: "Saturno de Recuerdos",
tag: "Amor",
dim: "3D",
desc: "Un planeta 3D interactivo con mensajes, fotos y palabras orbitando alrededor.",
precioPersonalizado: 2.49,
precioNoPersonalizado: 1.99,
ordenPersonalizado: -0.47,
ordenNoPersonalizado: -0.47,
videoUrl: null,
features: ["Color y paleta","6 tipografías","Ráfagas: corazón o estrella","Frases centrales ilimitadas","Palabras orbitando","Hasta 6 fotos flotantes","Música de fondo opcional","Velocidad de frases ajustable"],
preview: "frame-saturno"
},
{
id: "rosa",
pagoTakenos: null, // pega aca tu link de pago Takenos para "rosa" cuando lo tengas
pagoMeru: null, // pega aca tu link de pago Meru para "rosa" cuando lo tengas
name: "Rosa Eterna",
tag: "Amor",
dim: "3D",
desc: "Una rosa 3D que florece por completo, con frases y fotos flotando alrededor.",
precioPersonalizado: 2.49,
precioNoPersonalizado: 1.99,
ordenPersonalizado: -0.48,
ordenNoPersonalizado: -0.48,
videoUrl: "https://www.tiktok.com/@linkemocional1/video/7687799323014319381?is_from_webapp=1&sender_device=pc&web_id=7680607510172780049",
features: ["Color y paleta","6 tipografías","Ráfagas: corazón o estrella","Frases centrales ilimitadas","Palabras orbitando","Hasta 6 fotos flotantes","Música de fondo opcional","Velocidad de frases ajustable"],
preview: "frame-rosa"
},
{
id: "fenix",
pagoTakenos: null, // pega aca tu link de pago Takenos para "fenix" cuando lo tengas
pagoMeru: null, // pega aca tu link de pago Meru para "fenix" cuando lo tengas
name: "Fénix Renaciente",
tag: "Renacer",
dim: "3D",
desc: "Un Fénix de fuego que renace desde las cenizas, con tu mensaje en el pecho.",
precioPersonalizado: 2.49,
precioNoPersonalizado: 1.99,
ordenPersonalizado: -0.42,
ordenNoPersonalizado: -0.42,
videoUrl: null,
features: ["Color y paleta","6 tipografías","Ráfagas: corazón o estrella","Frases centrales ilimitadas","Palabras orbitando","Hasta 6 fotos flotantes","Música de fondo opcional","Velocidad de frases ajustable"],
preview: "frame-fenix"
},
{
id: "caja",
pagoTakenos: null, // pega aca tu link de pago Takenos para "caja" cuando lo tengas
pagoMeru: null, // pega aca tu link de pago Meru para "caja" cuando lo tengas
name: "Caja Sorpresa",
tag: "Sorpresa",
dim: "3D",
desc: "Una caja de regalo que se abre y libera una nube de luz con tu mensaje adentro.",
precioPersonalizado: 2.49,
precioNoPersonalizado: 1.99,
ordenPersonalizado: -0.38,
ordenNoPersonalizado: -0.38,
videoUrl: "https://www.tiktok.com/@linkemocional1/video/7687799323014319381?is_from_webapp=1&sender_device=pc&web_id=7680607510172780049",
features: ["Color y paleta","6 tipografías","Ráfagas: corazón o estrella","Frases centrales ilimitadas","Palabras orbitando","Hasta 6 fotos flotantes","Música de fondo opcional","Velocidad de frases ajustable"],
preview: "frame-caja"
},
{
id: "flores",
pagoTakenos: null, // pega aca tu link de pago Takenos para "flores" cuando lo tengas
pagoMeru: null, // pega aca tu link de pago Meru para "flores" cuando lo tengas
name: "Flores Amarillas",
tag: "Amor",
dim: "2D",
desc: "Un jardín de girasoles que florece en forma de corazón, con tus frases y música de fondo.",
precioPersonalizado: 2.49,
precioNoPersonalizado: 1.99,
ordenPersonalizado: -0.32,
ordenNoPersonalizado: -0.32,
videoUrl: null,
features: ["Frases personalizadas ilimitadas","Música de fondo opcional"],
preview: "frame-flores"
},
{
id: "corazon-particulas",
pagoTakenos: null, // pega aca tu link de pago Takenos para "corazon-particulas" cuando lo tengas
pagoMeru: null, // pega aca tu link de pago Meru para "corazon-particulas" cuando lo tengas
name: "Corazón de Partículas",
tag: "Amor",
dim: "3D",
desc: "Un corazón de partículas ci que se arma en el aire y brilla.",
precioPersonalizado: null,
precioNoPersonalizado: 0,
ordenPersonalizado: -0.27,
ordenNoPersonalizado: -0.27,
videoUrl: "https://www.tiktok.com/@linkemocional1/video/7687122506234236168",
features: [],
highlights: ["Miles de partículas armando un corazón brillante en el aire, en 3D","Ideal para probar cómo se siente un regalo Link Emocional, sin gastar nada","Se ve igual de bien en cualquier celular, sin instalar nada"],
preview: "three-corazon"
},
{
id: "cumpleanos",
pagoTakenos: null, // pega aca tu link de pago Takenos para "cumpleanos" cuando lo tengas
pagoMeru: null, // pega aca tu link de pago Meru para "cumpleanos" cuando lo tengas
name: "Feliz Cumpleaños",
tag: "Cumpleaños",
dim: "2D",
desc: "Una torta con vela que se sopla al tocarla, entre confeti y un mensaje de cumpleaños.",
precioPersonalizado: null,
precioNoPersonalizado: 1.99,
ordenPersonalizado: -0.26,
ordenNoPersonalizado: -0.26,
videoUrl: null,
features: [],
highlights: ["Vela que se apaga de verdad al tocar la pantalla, con su humito","Lluvia de confeti de cumpleaños justo en ese momento","Mensaje de feliz cumpleaños ya integrado, para abrir y sorprender"],
preview: "cumple2d"
},
{
id: "dia-de-la-novia",
pagoTakenos: null, // pega aca tu link de pago Takenos para "dia-de-la-novia" cuando lo tengas
pagoMeru: null, // pega aca tu link de pago Meru para "dia-de-la-novia" cuando lo tengas
name: "Día de la Novia",
tag: "Amor",
dim: "2D",
desc: "Una galaxia de partículas rosa que revela un 'Te Amo' y termina en una tarjeta especial para tu novia.",
precioPersonalizado: null,
precioNoPersonalizado: 1.99,
ordenPersonalizado: -0.25,
ordenNoPersonalizado: -0.25,
videoUrl: null,
features: [],
highlights: ["Galaxia de partículas rosa que se abre revelando un 'Te Amo' gigante","Termina en una tarjeta especial pensada para el Día de la Novia","Pantalla romántica, lista para enviar ese mismo día"],
preview: "novia2d"
},
{
id: "buzon-cartas",
pagoTakenos: null, // pega aca tu link de pago Takenos para "buzon-cartas" cuando lo tengas
pagoMeru: null, // pega aca tu link de pago Meru para "buzon-cartas" cuando lo tengas
name: "Buzón de Cartas",
tag: "Amor",
dim: "2D",
desc: "Un buzón que se abre con la puerta girando en 3D y libera varios sobres para elegir y leer, con confeti al abrir cada uno.",
precioPersonalizado: 2.49,
precioNoPersonalizado: null,
ordenPersonalizado: -0.35,
ordenNoPersonalizado: -0.35,
videoUrl: null,
features: ["Título e instrucción editables","Entre 1 y 8 cartas","Etiqueta y mensaje por carta","Foto opcional por carta","Confeti al abrir cada carta"],
preview: "frame-buzon-cartas"
},
{
id: "capsula-tiempo",
pagoTakenos: null, // pega aca tu link de pago Takenos para "capsula-tiempo" cuando lo tengas
pagoMeru: null, // pega aca tu link de pago Meru para "capsula-tiempo" cuando lo tengas
name: "Cápsula del Tiempo",
tag: "Amor",
dim: "2D",
desc: "Cartas selladas para abrir cuando quieras, o con candado hasta la fecha que elijas para cada una.",
precioPersonalizado: 2.49,
precioNoPersonalizado: null,
ordenPersonalizado: -0.33,
ordenNoPersonalizado: -0.33,
videoUrl: null,
features: ["Título e instrucción editables","Entre 1 y 8 cartas","Fecha de apertura opcional por carta","Foto opcional por carta","Confeti al abrir"],
preview: "frame-capsula-tiempo"
},
{
id: "regalo-caja-carrusel",
pagoTakenos: null, // pega aca tu link de pago Takenos para "regalo-caja-carrusel" cuando lo tengas
pagoMeru: null, // pega aca tu link de pago Meru para "regalo-caja-carrusel" cuando lo tengas
name: "Un Regalo Para Ti",
tag: "Sorpresa",
dim: "3D",
desc: "Una caja de regalo 3D que se abre con un estallido de corazones y pasa a un carrusel de fotos: cada una se voltea y revela un mensaje.",
precioPersonalizado: 2.49,
precioNoPersonalizado: null,
ordenPersonalizado: -0.4,
ordenNoPersonalizado: -0.4,
videoUrl: null,
features: ["Título y pistas editables","Entre 1 y 10 fotos","Mensaje al voltear cada foto","Animación de apertura con corazones"],
preview: "frame-regalo-caja-carrusel"
},
{
id: "nuestra-historia",
pagoTakenos: null, // pega aca tu link de pago Takenos para "nuestra-historia" cuando lo tengas
pagoMeru: null, // pega aca tu link de pago Meru para "nuestra-historia" cuando lo tengas
name: "Nuestra Historia",
tag: "Amor",
dim: "2D",
desc: "Un libro interactivo: dedicatoria, línea del tiempo, galería de recuerdos, medidor de amor, ruleta de planes y un quiz de '¿cuánto me conoces?'.",
precioPersonalizado: 2.49,
precioNoPersonalizado: null,
ordenPersonalizado: -0.44,
ordenNoPersonalizado: -0.44,
videoUrl: null,
features: ["Portada y dedicatoria editables","Línea del tiempo (hasta 6 momentos)","Galería con mensajes ocultos","Ruleta de planes personalizable","Quiz de '¿cuánto me conoces?' con puntaje"],
preview: "frame-nuestra-historia"
},
{
id: "maquina-amor",
pagoTakenos: null, // pega aca tu link de pago Takenos para "maquina-amor" cuando lo tengas
pagoMeru: null, // pega aca tu link de pago Meru para "maquina-amor" cuando lo tengas
name: "Máquina de Amor",
tag: "Amor",
dim: "2D",
desc: "Una máquina expendedora con 9 casilleros: cada uno puede ser una frase, una foto o un 'rasca y descubre' sorpresa.",
precioPersonalizado: 2.49,
precioNoPersonalizado: null,
ordenPersonalizado: -0.37,
ordenNoPersonalizado: -0.37,
videoUrl: null,
features: ["Título e instrucción editables","9 casilleros personalizables","Cada casillero: frase, foto o rasca y descubre","Confeti al dispensar"],
preview: "frame-maquina-amor"
},
{
id: "anniversary-times",
pagoTakenos: null, // pega aca tu link de pago Takenos para "anniversary-times" cuando lo tengas
pagoMeru: null, // pega aca tu link de pago Meru para "anniversary-times" cuando lo tengas
name: "The Anniversary Times",
tag: "Aniversario",
dim: "2D",
desc: "Un periódico de una sola edición con titular, foto y cita destacada, sopa de letras, rasca y gana, encuesta y memorama del amor.",
precioPersonalizado: 2.49,
precioNoPersonalizado: null,
ordenPersonalizado: -0.49,
ordenNoPersonalizado: -0.49,
videoUrl: null,
features: ["Titular, foto y cita editables","Índice de amor con barras","Sopa de letras con tu palabra","Rasca y descubre","Galería de hasta 6 fotos","Encuesta y memorama personalizables"],
preview: "frame-anniversary-times"
},
{
id: "rama-floreciente",
pagoTakenos: null, // pega aca tu link de pago Takenos para "rama-floreciente" cuando lo tengas
pagoMeru: null, // pega aca tu link de pago Meru para "rama-floreciente" cuando lo tengas
name: "Rama Floreciente para Ti",
tag: "Amor",
dim: "3D",
desc: "Una ramita que crece de a poco y se llena de flores doradas, entre luciérnagas y estrellas fugaces de fondo.",
precioPersonalizado: null,
precioNoPersonalizado: 0,
ordenPersonalizado: -0.24,
ordenNoPersonalizado: -0.24,
videoUrl: null,
features: [],
highlights: ["La ramita crece y florece en tiempo real, frente a tus ojos, en 3D","Luciérnagas y estrellas fugaces de fondo, animación suave y tranquila","También es gratis — perfecta para un primer regalo sin gastar nada"],
preview: "three-rama"
},
{
id: "flores-amarillas-3d",
pagoTakenos: null, // pega aca tu link de pago Takenos para "flores-amarillas-3d" cuando lo tengas
pagoMeru: null, // pega aca tu link de pago Meru para "flores-amarillas-3d" cuando lo tengas
name: "Flores Amarillas 3D",
tag: "Amor",
dim: "3D",
desc: "Un sol de girasoles con anillo dorado tipo planeta, ramitos y palabras orbitando, con frases que van cambiando en el centro.",
precioPersonalizado: null,
precioNoPersonalizado: 1.99,
ordenPersonalizado: -0.23,
ordenNoPersonalizado: -0.23,
videoUrl: "https://www.tiktok.com/@linkemocional1/video/7687153278211083541",
features: [],
highlights: ["Sol de girasoles con un anillo dorado tipo planeta girando alrededor","Ramitos y palabras orbitando, con frases que van cambiando solas en el centro","Pensada especial para el Día de las Flores Amarillas"],
preview: "three-flores-dorado"
},
{
id: "constelacion",
pagoTakenos: null, // pega aca tu link de pago Takenos para "constelacion" cuando lo tengas
pagoMeru: null, // pega aca tu link de pago Meru para "constelacion" cuando lo tengas
name: "Tu Constelación",
tag: "Amor",
dim: "3D",
desc: "Un cielo 3D donde cada estrella guarda un mensaje distinto: se van encendiendo una a una hasta formar tu constelación completa.",
precioPersonalizado: 2.49,
precioNoPersonalizado: 1.99,
ordenPersonalizado: -0.46,
ordenNoPersonalizado: -0.46,
videoUrl: null,
features: ["Título e instrucción editables","Color de las estrellas (paleta o personalizado)","3 formas de constelación: corazón, estrella o círculo","Mensajes editables (uno por estrella, hasta agregar los que quieras)","Mensaje final al completar la constelación"],
preview: "frame-constelacion"
},
{
id: "galaxia-rosa-roja",
pagoTakenos: null, // pega aca tu link de pago Takenos para "galaxia-rosa-roja" cuando lo tengas
pagoMeru: null, // pega aca tu link de pago Meru para "galaxia-rosa-roja" cuando lo tengas
name: "Galaxia Espiral del Corazón",
tag: "Amor",
dim: "3D",
desc: "Una galaxia espiral que converge en un corazón de partículas, con rosas y ramos orbitando y ráfagas al tocar la pantalla.",
precioPersonalizado: 2.49,
precioNoPersonalizado: 1.99,
ordenPersonalizado: -0.51,
ordenNoPersonalizado: -0.51,
videoUrl: "https://www.tiktok.com/@linkemocional1/video/7687861562094259476?is_from_webapp=1&sender_device=pc&web_id=7680607510172780049",
features: ["Color principal editable","Forma de las ráfagas: corazón o estrella","6 tipografías para el texto y las palabras","Texto de amor central editable","Palabras orbitando personalizables","Hasta 6 fotos flotando","Música de fondo opcional (mp3)"],
preview: "frame-galaxia-rosa-roja"
},
{
id: "cielo-farolillos",
pagoTakenos: null, // pega aca tu link de pago Takenos para "cielo-farolillos" cuando lo tengas
pagoMeru: null, // pega aca tu link de pago Meru para "cielo-farolillos" cuando lo tengas
name: "Un Cielo de Farolillos",
tag: "Amor",
dim: "2D",
desc: "Un atardecer con farolillos apagados esperando: cada uno guarda un deseo y se enciende y vuela al tocarlo.",
precioPersonalizado: 2.49,
precioNoPersonalizado: 1.99,
ordenPersonalizado: -0.36,
ordenNoPersonalizado: -0.36,
videoUrl: null,
features: ["Título e instrucción editables","Color de los farolillos","Deseos editables (uno por farolillo)","Mensaje final al soltarlos todos"],
preview: "frame-cielo-farolillos"
},
{
id: "frasco-razones",
pagoTakenos: null, // pega aca tu link de pago Takenos para "frasco-razones" cuando lo tengas
pagoMeru: null, // pega aca tu link de pago Meru para "frasco-razones" cuando lo tengas
name: "Un Frasco de Razones",
tag: "Amor",
dim: "2D",
desc: "Un frasco de vidrio lleno de estrellitas: cada una guarda una razón distinta por la que la quieres, y brilla más al abrirlas todas.",
precioPersonalizado: 2.49,
precioNoPersonalizado: 1.99,
ordenPersonalizado: -0.34,
ordenNoPersonalizado: -0.34,
videoUrl: null,
features: ["Título e instrucción editables","Razones editables (una por estrella, hasta agregar las que quieras)","Mensaje final al abrir todas"],
preview: "frame-frasco-razones"
},
{
id: "quieres-salir-conmigo",
pagoTakenos: null, // pega aca tu link de pago Takenos para "quieres-salir-conmigo" cuando lo tengas
pagoMeru: null, // pega aca tu link de pago Meru para "quieres-salir-conmigo" cuando lo tengas
name: "¿Quieres Salir Conmigo?",
tag: "Sorpresa",
dim: "2D",
desc: "Un sobre que se abre y revela la gran pregunta: el botón 'NO' se escapa cada vez que lo tocas, hasta que solo queda el 'SÍ'.",
precioPersonalizado: null,
precioNoPersonalizado: 1.99,
ordenPersonalizado: -0.22,
ordenNoPersonalizado: -0.22,
videoUrl: "https://www.tiktok.com/@linkemocional1/video/7687292732821261589",
features: [],
highlights: ["El botón 'NO' se escapa cada vez que lo tocan — no hay forma de decir que no 😏","Sobre animado que se abre revelando la gran pregunta","Perfecta para pedir salir de una forma tierna y divertida"],
preview: "citas2d"
},
{
id: "constelacion-amor-pro",
pagoTakenos: null, // pega aca tu link de pago Takenos para "constelacion-amor-pro" cuando lo tengas
pagoMeru: null, // pega aca tu link de pago Meru para "constelacion-amor-pro" cuando lo tengas
name: "Constelación de Amor PRO",
tag: "Amor",
dim: "3D",
desc: "Un cielo de aurora sobre montañas, con una figura de partículas que se transforma entre estrellas, constelaciones que se trazan y estrellas fugaces.",
precioPersonalizado: 4.49,
precioNoPersonalizado: 3.49,
ordenPersonalizado: -0.56,
ordenNoPersonalizado: -0.56,
videoUrl: null,
isPro: true,
features: ["Color principal editable", "6 tipografías", "Frases que orbitan ilimitadas", "Fotos flotando (hasta 10)", "Música de fondo opcional", "Ráfaga y rastro al tocar (4 formas)", "Carta con mensaje personalizado", "Figura que se transforma (6 figuras a elegir)", "Aurora y constelaciones que se trazan", "Cielo estrellado con estrellas fugaces"],
preview: "frame-constelacion-amor-pro"
},
{
id: "rosa-eterna-ultra",
pagoTakenos: null, // pega aca tu link de pago Takenos para "rosa-eterna-ultra" cuando lo tengas
pagoMeru: null, // pega aca tu link de pago Meru para "rosa-eterna-ultra" cuando lo tengas
name: "Rosa Eterna ULTRA",
tag: "Amor",
dim: "3D",
desc: "Una rosa de partículas que late y se transforma en corazón, anillo, luna y más, con historia por capítulos, contador en vivo y fuegos artificiales.",
precioPersonalizado: 4.49,
precioNoPersonalizado: 3.49,
ordenPersonalizado: -0.55,
ordenNoPersonalizado: -0.55,
videoUrl: null,
isPro: true,
features: ["Color principal editable", "6 tipografías", "Frases que orbitan ilimitadas", "Fotos flotando (hasta 10)", "Música de fondo opcional", "Ráfaga y rastro al tocar (4 formas)", "Carta con mensaje personalizado", "Figura que se transforma (8 figuras a elegir)", "Latido y pétalos ajustables", "Modo historia por capítulos con frases que se escriben solas", "Texto 3D y foto convertida en partículas", "Contador en vivo (juntos desde / faltan)", "Temas de un clic", "Fuegos artificiales y música reactiva", "Candado con código opcional"],
preview: "frame-rosa-eterna-ultra"
},
{
id: "linternas-deseo-pro",
pagoTakenos: null, // pega aca tu link de pago Takenos para "linternas-deseo-pro" cuando lo tengas
pagoMeru: null, // pega aca tu link de pago Meru para "linternas-deseo-pro" cuando lo tengas
name: "Linternas del Deseo PRO",
tag: "Amor",
dim: "3D",
desc: "Un cielo de atardecer lleno de linternas que suben flotando, con una figura de partículas que se transforma, luna, fuegos y corazones.",
precioPersonalizado: 4.49,
precioNoPersonalizado: 3.49,
ordenPersonalizado: -0.54,
ordenNoPersonalizado: -0.54,
videoUrl: null,
isPro: true,
features: ["Color principal editable", "6 tipografías", "Frases que orbitan ilimitadas", "Fotos flotando (hasta 10)", "Música de fondo opcional", "Ráfaga y rastro al tocar (4 formas)", "Carta con mensaje personalizado", "Figura que se transforma (6 figuras a elegir)", "Linternas del deseo ajustables", "Fuegos artificiales y corazones", "Cielo con luna y estrellas fugaces"],
preview: "frame-linternas-deseo-pro"
},
{
id: "medusa-bio",
pagoTakenos: null, // pega aca tu link de pago Takenos para "medusa-bio" cuando lo tengas
pagoMeru: null, // pega aca tu link de pago Meru para "medusa-bio" cuando lo tengas
name: "Medusa Bioluminiscente",
tag: "Amor",
dim: "3D",
desc: "Un océano bioluminiscente con medusas que brillan, cardúmenes de luz y una figura de partículas que se transforma flotando en el agua.",
precioPersonalizado: 4.49,
precioNoPersonalizado: 3.49,
ordenPersonalizado: -0.53,
ordenNoPersonalizado: -0.53,
videoUrl: null,
isPro: true,
features: ["Color principal editable", "6 tipografías", "Frases que orbitan ilimitadas", "Fotos flotando (hasta 10)", "Música de fondo opcional", "Ráfaga y rastro al tocar (4 formas)", "Carta con mensaje personalizado", "Figura que se transforma (6 figuras a elegir)", "Medusas ajustables", "Cardumen de peces de luz", "Agua y luz ajustables"],
preview: "frame-medusa-bio"
},
{
id: "mi-faro",
pagoTakenos: null, // pega aca tu link de pago Takenos para "mi-faro" cuando lo tengas
pagoMeru: null, // pega aca tu link de pago Meru para "mi-faro" cuando lo tengas
name: "Mi Faro",
tag: "Amor",
dim: "3D",
desc: "Un faro en medio de la tormenta, botellas con mensajes, una ballena que pasa y un amanecer que revela su nombre. Termina con una carta.",
precioPersonalizado: 4.49,
precioNoPersonalizado: 3.49,
ordenPersonalizado: -0.69,
ordenNoPersonalizado: -0.69,
videoUrl: null,
isPro: true,
features: ["Faro 3D en una noche de tormenta", "Botellas con mensaje, foto y recuerdo", "Ballena, nombre en partículas y amanecer", "Carta final con foto", "Colores y efectos editables", "Música de fondo opcional"],
preview: "frame-mi-faro"
},
{
id: "llueve-pienso-en-ti",
pagoTakenos: null, // pega aca tu link de pago Takenos para "llueve-pienso-en-ti" cuando lo tengas
pagoMeru: null, // pega aca tu link de pago Meru para "llueve-pienso-en-ti" cuando lo tengas
name: "Llueve y pienso en ti",
tag: "Amor",
dim: "2D",
desc: "Una ventana empañada por la lluvia: limpia el vaho, dibuja un corazón, toca las gotas con sus razones y enciende las luces de la ciudad hasta que amanece.",
precioPersonalizado: 3.49,
precioNoPersonalizado: 2.49,
ordenPersonalizado: -0.68,
ordenNoPersonalizado: -0.68,
videoUrl: null,
isPro: false,
features: ["Ventana empañada que se limpia con el dedo", "Corazón dibujado y gotas con razones", "Ciudad que se enciende y amanecer", "Recuerdos con foto y carta final", "Temas, colores y candado opcional", "Música de fondo opcional"],
preview: "frame-llueve-pienso-en-ti"
},
{
id: "atrapa-mi-corazon",
pagoTakenos: null, // pega aca tu link de pago Takenos para "atrapa-mi-corazon" cuando lo tengas
pagoMeru: null, // pega aca tu link de pago Meru para "atrapa-mi-corazon" cuando lo tengas
name: "Atrapa mi Corazón",
tag: "Amor",
dim: "2D",
desc: "Una máquina de peluches donde cada premio guarda un mensaje. Al final se descubre su corazón y una carta.",
precioPersonalizado: 3.49,
precioNoPersonalizado: 2.49,
ordenPersonalizado: -0.65,
ordenNoPersonalizado: -0.65,
videoUrl: null,
isPro: false,
features: ["Máquina de garra con peluches", "Un peluche con su cara", "Mensajes y carta final", "Colores editables", "Candado con código opcional", "Música de fondo opcional"],
preview: "frame-atrapa-mi-corazon"
},
{
id: "amanecer-en-la-colina",
pagoTakenos: null, // pega aca tu link de pago Takenos para "amanecer-en-la-colina" cuando lo tengas
pagoMeru: null, // pega aca tu link de pago Meru para "amanecer-en-la-colina" cuando lo tengas
name: "Amanecer en la Colina",
tag: "Amor",
dim: "2D",
desc: "Una noche junto al lago que se convierte en amanecer. Mantén presionado para llamar a la luz, toca las flores y mira cómo su nombre se forma con partículas.",
precioPersonalizado: 3.49,
precioNoPersonalizado: 2.49,
ordenPersonalizado: -0.63,
ordenNoPersonalizado: -0.63,
videoUrl: null,
isPro: false,
features: ["Amanecer animado junto a un lago", "Flores que brotan al tocar", "Nombre escrito con partículas", "Carta final", "Colores editables", "Música de fondo opcional"],
preview: "frame-amanecer-en-la-colina"
},
{
id: "contigo-amanece",
pagoTakenos: null, // pega aca tu link de pago Takenos para "contigo-amanece" cuando lo tengas
pagoMeru: null, // pega aca tu link de pago Meru para "contigo-amanece" cuando lo tengas
name: "Contigo Amanece",
tag: "Amor",
dim: "2D",
desc: "Una rosa que crece capítulo a capítulo, desde la noche hasta el amanecer, con recuerdos, razones y una carta final.",
precioPersonalizado: 2.49,
precioNoPersonalizado: 1.99,
ordenPersonalizado: -0.62,
ordenNoPersonalizado: -0.62,
videoUrl: null,
isPro: false,
features: ["Rosa que florece en seis capítulos", "Recuerdos con foto", "Razones y carta final", "Colores editables", "Música de fondo opcional"],
preview: "frame-contigo-amanece"
},
{
id: "te-dibuje-el-cielo",
pagoTakenos: null, // pega aca tu link de pago Takenos para "te-dibuje-el-cielo" cuando lo tengas
pagoMeru: null, // pega aca tu link de pago Meru para "te-dibuje-el-cielo" cuando lo tengas
name: "Te dibujé el cielo",
tag: "Amor",
dim: "3D",
desc: "Un cielo lleno de estrellas que se unen con el dedo y dibujan figuras de su historia —una taza, un avión, una casita—. Cada figura cobra vida con un recuerdo y al final se escribe su nombre con estrellas.",
precioPersonalizado: 4.49,
precioNoPersonalizado: 3.49,
ordenPersonalizado: -0.71,
ordenNoPersonalizado: -0.71,
videoUrl: null,
isPro: true,
features: ["Cielo estrellado 3D que se dibuja con el dedo", "Hasta 10 constelaciones con figura, foto y mensaje", "10 figuras: taza, avión, casita, gatito, luna…", "Su nombre escrito con estrellas", "Colores del cielo y de los trazos", "Carta final con foto", "Música de fondo opcional"],
preview: "frame-te-dibuje-el-cielo"
},
{
id: "hecho-de-nosotros",
pagoTakenos: null, // pega aca tu link de pago Takenos para "hecho-de-nosotros" cuando lo tengas
pagoMeru: null, // pega aca tu link de pago Meru para "hecho-de-nosotros" cuando lo tengas
name: "Hecho de nosotros",
tag: "Amor",
dim: "3D",
desc: "Miles de puntitos de luz que flotan como polvo y, con tus dedos, se juntan para armar cada foto de su historia. Al final los dos ponen un dedo y se arma el recuerdo más grande.",
precioPersonalizado: 4.49,
precioNoPersonalizado: 3.49,
ordenPersonalizado: -0.72,
ordenNoPersonalizado: -0.72,
videoUrl: null,
isPro: true,
features: ["Miles de puntos de luz 3D que se arman con tus dedos", "Hasta 8 fotos que se forman con polvo de luz", "Un gesto distinto para cada recuerdo", "Final a dos manos con sus nombres", "5 colores del regalo", "Carta final con foto", "Música de fondo opcional"],
preview: "frame-hecho-de-nosotros"
},
{
id: "la-pocion",
pagoTakenos: null, // pega aca tu link de pago Takenos para "la-pocion" cuando lo tengas
pagoMeru: null, // pega aca tu link de pago Meru para "la-pocion" cuando lo tengas
name: "La Poción",
tag: "Sorpresa",
dim: "2D",
desc: "Un libro de pociones mágico: arrastras frascos a un caldero, lo revuelves, explota en chispas y al beberla se revela lo que siente por ti. Con gato, búho, mariposas de luz y fuegos artificiales.",
precioPersonalizado: 3.49,
precioNoPersonalizado: 2.49,
ordenPersonalizado: -0.7,
ordenNoPersonalizado: -0.7,
videoUrl: null,
isPro: false,
features: ["Frascos con mensaje que arrastras al caldero", "Hasta 8 ingredientes con dibujo, color y foto", "Gato, búho y mariposas de luz opcionales", "Efectos o vales al final", "Fuegos artificiales y botón de WhatsApp", "Candado con código opcional", "Música de fondo opcional"],
preview: "frame-la-pocion"
},
{
id: "la-feria-de-nosotros",
pagoTakenos: null, // pega aca tu link de pago Takenos para "la-feria-de-nosotros" cuando lo tengas
pagoMeru: null, // pega aca tu link de pago Meru para "la-feria-de-nosotros" cuando lo tengas
name: "La feria de nosotros",
tag: "Amor",
dim: "3D",
desc: "Una feria nocturna en 3D con luces y guirnaldas: atrapan peluches en la máquina, revientan globos con razones, recorren la montaña rusa de sus recuerdos y suben a la rueda hasta lo más alto. Cierra con drones y fuegos artificiales.",
precioPersonalizado: 4.49,
precioNoPersonalizado: 3.49,
ordenPersonalizado: -0.89,
ordenNoPersonalizado: -0.89,
videoUrl: null,
isPro: true,
features: ["Feria nocturna 3D con luces y guirnaldas", "Máquina de peluches, globos, montaña rusa y rueda", "Hasta 8 recuerdos con foto y frase", "Razones que salen al reventar los globos", "Final con drones y fuegos artificiales", "Carta final", "Música de fondo opcional"],
preview: "frame-la-feria-de-nosotros"
},
{
id: "el-libro-que-cobra-vida",
pagoTakenos: null, // pega aca tu link de pago Takenos para "el-libro-que-cobra-vida" cuando lo tengas
pagoMeru: null, // pega aca tu link de pago Meru para "el-libro-que-cobra-vida" cuando lo tengas
name: "El libro que cobra vida",
tag: "Amor",
dim: "3D",
desc: "Un libro con tapa de cuero que se abre y levanta escenas pop-up en 3D: un café, un parque de diversiones, un campamento, su casa. Pasan las páginas con sus fotos y al final soplan las velas del pastel.",
precioPersonalizado: 4.49,
precioNoPersonalizado: 3.49,
ordenPersonalizado: -0.82,
ordenNoPersonalizado: -0.82,
videoUrl: null,
isPro: true,
features: ["Libro 3D con tapa de cuero que se abre", "5 páginas con escenas pop-up: café, parque, playa, cine…", "Foto en cada marco", "Pastel final con velas que se soplan", "5 colores de tapa", "Carta final", "Música de fondo opcional"],
preview: "frame-el-libro-que-cobra-vida"
},
{
id: "nuestro-videojuego",
pagoTakenos: null, // pega aca tu link de pago Takenos para "nuestro-videojuego" cuando lo tengas
pagoMeru: null, // pega aca tu link de pago Meru para "nuestro-videojuego" cuando lo tengas
name: "Nuestro Videojuego",
tag: "Sorpresa",
dim: "2D",
desc: "Su historia convertida en un videojuego de plataformas estilo retro: ustedes como personajes, un nivel por cada recuerdo, un jefe final (la distancia) y premios al terminar. Con mascota, dificultad y hasta su cara real.",
precioPersonalizado: 4.49,
precioNoPersonalizado: 3.49,
ordenPersonalizado: -1.0,
ordenNoPersonalizado: -1.0,
videoUrl: null,
isPro: true,
features: ["Videojuego retro de plataformas con ustedes como personajes", "Hasta 8 niveles, uno por recuerdo, con 7 escenarios", "Jefe final (la distancia) y premios al terminar", "Mascota, dificultad y su cara real en el personaje", "Frases en el camino y mensaje por nivel", "WhatsApp y candado con código opcionales", "Música de fondo opcional"],
preview: "frame-nuestro-videojuego"
},
{
id: "el-hilo-rojo",
pagoTakenos: null, // pega aca tu link de pago Takenos para "el-hilo-rojo" cuando lo tengas
pagoMeru: null, // pega aca tu link de pago Meru para "el-hilo-rojo" cuando lo tengas
name: "El hilo rojo",
tag: "Amor",
dim: "3D",
desc: "Un juego para dos atados por un hilo rojo: nadie sube si el otro no sube. Cada nivel superado es un recuerdo, y al llegar a la luna los dos quedan unidos.",
precioPersonalizado: 4.49,
precioNoPersonalizado: 3.49,
ordenPersonalizado: -0.88,
ordenNoPersonalizado: -0.88,
videoUrl: null,
isPro: true,
features: ["Juego 3D para dos atados por un hilo rojo", "Hasta 8 niveles, cada uno guarda un recuerdo", "Personajes con tu ropa y peinado", "Llegada a la luna con fuegos artificiales", "Carta final con foto", "Colores del hilo", "Música de fondo opcional"],
preview: "frame-el-hilo-rojo"
},
{
id: "el-rio-de-nosotros",
pagoTakenos: null, // pega aca tu link de pago Takenos para "el-rio-de-nosotros" cuando lo tengas
pagoMeru: null, // pega aca tu link de pago Meru para "el-rio-de-nosotros" cuando lo tengas
name: "El río de nosotros",
tag: "Amor",
dim: "3D",
desc: "Una barca que navega por cinco mundos distintos —atardecer, noche, lluvia, aurora, flores— y en cada parada flota un farol con un recuerdo. Al llegar al mar sueltan faroles al cielo.",
precioPersonalizado: 4.49,
precioNoPersonalizado: 3.49,
ordenPersonalizado: -0.85,
ordenNoPersonalizado: -0.85,
videoUrl: null,
isPro: true,
features: ["Barca 3D que navega por 5 mundos distintos", "Hasta 8 faroles con recuerdo, foto y mensaje", "Frases entre cada parada", "Faroles al cielo y corazón de luz al final", "Carta final con foto", "Colores del regalo", "Música de fondo opcional"],
preview: "frame-el-rio-de-nosotros"
},
{
id: "nuestra-casita",
pagoTakenos: null, // pega aca tu link de pago Takenos para "nuestra-casita" cuando lo tengas
pagoMeru: null, // pega aca tu link de pago Meru para "nuestra-casita" cuando lo tengas
name: "Nuestra Casita",
tag: "Amor",
dim: "2D",
desc: "Una casita vacía que van llenando juntos: tocan la llave, desempacan cajas y cada cuarto —sala, cocina, baile, dormitorio— cobra vida con un recuerdo. Al final sueltan farolitos con sus sueños.",
precioPersonalizado: 3.49,
precioNoPersonalizado: 2.49,
ordenPersonalizado: -0.83,
ordenNoPersonalizado: -0.83,
videoUrl: null,
isPro: false,
features: ["Casita que se llena cuarto por cuarto", "Hasta 8 cuartos: sala, cocina, baile, dormitorio…", "Ustedes, mascota y hasta hijos como personajes", "Farolitos con sus sueños y reglas de la casa", "Clima: noche, nieve, lluvia o pétalos", "Candado con código y WhatsApp opcionales", "Música de fondo opcional"],
preview: "frame-nuestra-casita"
},
{
id: "nuestra-bola-de-nieve",
pagoTakenos: null, // pega aca tu link de pago Takenos para "nuestra-bola-de-nieve" cuando lo tengas
pagoMeru: null, // pega aca tu link de pago Meru para "nuestra-bola-de-nieve" cuando lo tengas
name: "Nuestra bola de nieve",
tag: "Navidad",
dim: "2D",
desc: "Una bola de nieve con su historia adentro: la agitan, cae la nieve y en cada recuerdo aparece una escena en miniatura con ustedes dos. Al final frotan el vidrio empañado y se revela la carta.",
precioPersonalizado: 4.49,
precioNoPersonalizado: 3.49,
ordenPersonalizado: -0.77,
ordenNoPersonalizado: -0.77,
videoUrl: null,
isPro: true,
features: ["Bola de nieve que se agita con el dedo", "Hasta 8 recuerdos como escenas en miniatura", "Ustedes, mascota y hasta hijos dentro de la bola", "Vidrio empañado que se frota para leer la carta", "Ocasión: Navidad, aniversario o cumpleaños", "Qué cae: nieve, corazones, pétalos o estrellas", "Candado con código y WhatsApp opcionales", "Música de fondo opcional"],
preview: "frame-nuestra-bola-de-nieve"
},
{
id: "nuestra-reaccion-en-cadena",
pagoTakenos: null, // pega aca tu link de pago Takenos para "nuestra-reaccion-en-cadena" cuando lo tengas
pagoMeru: null, // pega aca tu link de pago Meru para "nuestra-reaccion-en-cadena" cuando lo tengas
name: "Nuestra reacción en cadena",
tag: "Sorpresa",
dim: "2D",
desc: "Una máquina de Rube Goldberg hecha con su historia: jalan la palanca y una canica recorre rampas, dominós, globos, engranajes y una catapulta. Cada truco abre un recuerdo y al final se prende un letrero de focos.",
precioPersonalizado: 3.49,
precioNoPersonalizado: 2.49,
ordenPersonalizado: -0.74,
ordenNoPersonalizado: -0.74,
videoUrl: null,
isPro: false,
features: ["Máquina de canicas con rampas, dominós, globos y catapulta", "Hasta 10 trucos, cada uno con su recuerdo y foto", "Letrero de focos con tu mensaje final", "Ustedes y mascota como personajes", "4 estilos de taller", "Candado con código y WhatsApp opcionales", "Música de fondo opcional"],
preview: "frame-nuestra-reaccion-en-cadena"
},
{
id: "pinta-nuestro-mundo",
pagoTakenos: null, // pega aca tu link de pago Takenos para "pinta-nuestro-mundo" cuando lo tengas
pagoMeru: null, // pega aca tu link de pago Meru para "pinta-nuestro-mundo" cuando lo tengas
name: "Pinta nuestro mundo",
tag: "Amor",
dim: "3D",
desc: "Una isla flotante gris y sin vida: la pintan con el dedo y brotan flores, aves y arcoíris. Al colorear cada rincón aparece un corazón con un recuerdo, y al terminar el cielo se llena de color.",
precioPersonalizado: 4.49,
precioNoPersonalizado: 3.49,
ordenPersonalizado: -0.75,
ordenNoPersonalizado: -0.75,
videoUrl: null,
isPro: true,
features: ["Isla 3D gris que se pinta con el dedo", "Flores, aves y arcoíris aparecen al colorear", "4 rincones con recuerdo, foto y frase", "El cielo se llena de color al terminar", "Carta final", "Música de fondo opcional"],
preview: "frame-pinta-nuestro-mundo"
},
{
id: "nuestra-bola-de-cristal",
pagoTakenos: null, // pega aca tu link de pago Takenos para "nuestra-bola-de-cristal" cuando lo tengas
pagoMeru: null, // pega aca tu link de pago Meru para "nuestra-bola-de-cristal" cuando lo tengas
name: "Nuestras bolas de cristal",
tag: "Navidad",
dim: "3D",
desc: "Una repisa de bolas de cristal, cada una con un recuerdo en miniatura. Las agitan, las voltean y entran a caminar dentro de la escena. Cuando las abren todas aparece una última bola dorada con la carta.",
precioPersonalizado: 4.49,
precioNoPersonalizado: 3.49,
ordenPersonalizado: -0.79,
ordenNoPersonalizado: -0.79,
videoUrl: null,
isPro: true,
features: ["Repisa 3D de bolas de cristal con recuerdos", "Se agitan, se voltean y se entra a caminar adentro", "Hasta 8 bolas con escena, foto y frase", "Bola dorada final con la carta", "5 escenas: baile, café, playa, hogar y concierto", "Música de fondo opcional"],
preview: "frame-nuestra-bola-de-cristal"
},
{
id: "la-casita-que-vamos-a-tener",
pagoTakenos: null, // pega aca tu link de pago Takenos para "la-casita-que-vamos-a-tener" cuando lo tengas
pagoMeru: null, // pega aca tu link de pago Meru para "la-casita-que-vamos-a-tener" cuando lo tengas
name: "La casita que vamos a tener",
tag: "Amor",
dim: "3D",
desc: "Una casa 3D a oscuras que van encendiendo cuarto por cuarto: la cocina, la sala, la noche de película, el taller, el retrato familiar y su dormitorio. Cada cuarto guarda un recuerdo con foto y al final llega una carta al buzón.",
precioPersonalizado: 4.49,
precioNoPersonalizado: 3.49,
ordenPersonalizado: -0.93,
ordenNoPersonalizado: -0.93,
videoUrl: null,
isPro: true,
features: ["Casa 3D flotante que se enciende cuarto por cuarto", "6 cuartos con recuerdo, foto y mensaje", "Cocina, sala, película, taller, retrato familiar y dormitorio", "Ellos dos como personajes: ropa, pelo y peinado", "Clima: nieve, pétalos, lluvia o luciérnagas", "Carta en el buzón con foto", "Música de fondo opcional"],
preview: "frame-la-casita-que-vamos-a-tener"
},
{
id: "el-libro-de-nosotros",
pagoTakenos: null, // pega aca tu link de pago Takenos para "el-libro-de-nosotros" cuando lo tengas
pagoMeru: null, // pega aca tu link de pago Meru para "el-libro-de-nosotros" cuando lo tengas
name: "El libro de nosotros",
tag: "Amor",
dim: "3D",
desc: "Un libro de cuero que se abre y levanta cada página como una escena de papel en 3D: un atardecer, la feria, la luna, la lluvia. Cada capítulo guarda un recuerdo con su foto y al final queda la página en blanco que falta.",
precioPersonalizado: 4.49,
precioNoPersonalizado: 3.49,
ordenPersonalizado: -0.84,
ordenNoPersonalizado: -0.84,
videoUrl: null,
isPro: true,
features: ["Libro de cuero 3D que levanta cada página como escena", "Hasta 8 capítulos con foto y frase", "Atardecer, feria, luna, lluvia y deseo en papel", "5 colores de tapa", "Carta final con foto", "Música de fondo opcional"],
preview: "frame-el-libro-de-nosotros"
},
{
id: "nuestro-arbolito",
pagoTakenos: null, // pega aca tu link de pago Takenos para "nuestro-arbolito" cuando lo tengas
pagoMeru: null, // pega aca tu link de pago Meru para "nuestro-arbolito" cuando lo tengas
name: "Nuestro arbolito",
tag: "Navidad",
dim: "2D",
desc: "Un arbolito vacío que van decorando juntos: cuelgan adornos que guardan un recuerdo con foto, ponen la estrella en la punta, abren los regalos con vales y piden un deseo. Termina con las luces escribiendo su mensaje.",
precioPersonalizado: 4.49,
precioNoPersonalizado: 3.49,
ordenPersonalizado: -0.95,
ordenNoPersonalizado: -0.95,
videoUrl: null,
isPro: true,
features: ["Arbolito de Navidad que decoran con sus recuerdos", "Hasta 10 adornos con foto y mensaje", "Estrella, regalos con vales y deseo al cielo", "Las luces escriben su mensaje", "Ustedes, mascota y hasta hijos con gorritos navideños", "Cuenta regresiva opcional para abrirlo en una fecha", "Candado con código y WhatsApp opcionales", "Música de fondo opcional"],
preview: "frame-nuestro-arbolito"
},
{
id: "nuestro-libro-popup",
pagoTakenos: null, // pega aca tu link de pago Takenos para "nuestro-libro-popup" cuando lo tengas
pagoMeru: null, // pega aca tu link de pago Meru para "nuestro-libro-popup" cuando lo tengas
name: "Nuestro libro pop-up",
tag: "Amor",
dim: "2D",
desc: "Un libro de cuento donde cada página levanta una escena de papel con ustedes dos. Tiran de la lengüeta, abren la solapa con un mensaje escondido y de noche leen la tinta invisible con la linterna. Al final, la carta en un sobre.",
precioPersonalizado: 4.49,
precioNoPersonalizado: 3.49,
ordenPersonalizado: -0.73,
ordenNoPersonalizado: -0.73,
videoUrl: null,
isPro: true,
features: ["Libro de cuento con escenas de papel que se levantan", "Hasta 10 páginas con 10 escenas distintas", "Solapa con mensaje escondido y tinta invisible con linterna", "Ellos dos y su mascota como personajes", "Carta final en un sobre", "Candado con código y WhatsApp opcionales", "Música de fondo opcional"],
preview: "frame-nuestro-libro-popup"
},
{
id: "noticiero-del-amor",
pagoTakenos: null, // pega aca tu link de pago Takenos para "noticiero-del-amor" cuando lo tengas
pagoMeru: null, // pega aca tu link de pago Meru para "noticiero-del-amor" cuando lo tengas
name: "Noticiero del amor",
tag: "Sorpresa",
dim: "2D",
desc: "Un noticiero de último momento sobre su historia: presentador animado, reportajes con fotos, mapa del lugar de los hechos, entrevistas a testigos, clima del corazón y estadísticas. Cierra con cámara en vivo, la pregunta en directo y la portada del diario.",
precioPersonalizado: 3.49,
precioNoPersonalizado: 2.49,
ordenPersonalizado: -0.78,
ordenNoPersonalizado: -0.78,
videoUrl: null,
isPro: false,
features: ["Noticiero de último momento con presentadora animada", "Reportajes con fotos, mapa, entrevistas, clima y deportes", "Cámara en vivo y pregunta en directo", "Portada de diario para guardar como imagen", "Editorial final con su carta", "Música de fondo opcional"],
preview: "frame-noticiero-del-amor"
},
{
id: "calendario-de-sorpresas",
pagoTakenos: null, // pega aca tu link de pago Takenos para "calendario-de-sorpresas" cuando lo tengas
pagoMeru: null, // pega aca tu link de pago Meru para "calendario-de-sorpresas" cuando lo tengas
name: "Calendario de sorpresas",
tag: "Sorpresa",
dim: "2D",
desc: "Un calendario de puertas numeradas: cada día se abre una sorpresa distinta, un vale, un reto, un mensaje o una foto. Pueden abrirlo a su ritmo o una puerta por día desde una fecha. Al abrir todas aparece la carta final.",
precioPersonalizado: 3.49,
precioNoPersonalizado: 2.49,
ordenPersonalizado: -0.76,
ordenNoPersonalizado: -0.76,
videoUrl: null,
isPro: false,
features: ["Calendario de puertas numeradas (hasta 31 días)", "Cada día una sorpresa: vale, reto, mensaje o foto", "Se abren libres o una puerta por día desde una fecha", "Los vales y fotos se guardan como imagen", "Carta final al abrir todas"],
preview: "frame-calendario-de-sorpresas"
},
{
id: "el-universo-que-hice-para-ti",
pagoTakenos: null, // pega aca tu link de pago Takenos para "el-universo-que-hice-para-ti" cuando lo tengas
pagoMeru: null, // pega aca tu link de pago Meru para "el-universo-que-hice-para-ti" cuando lo tengas
name: "El universo que hice para ti",
tag: "Amor",
dim: "3D",
desc: "Empieza con un big bang: de la nada nace un universo con una galaxia por cada recuerdo. Al entrar a cada galaxia se dibuja su constelación y aparece la foto. Al final descubren un planeta con su nombre y una carta desde el espacio.",
precioPersonalizado: 4.49,
precioNoPersonalizado: 3.49,
ordenPersonalizado: -0.92,
ordenNoPersonalizado: -0.92,
videoUrl: null,
isPro: true,
features: ["Big bang y universo 3D que nace de la nada", "5 galaxias con constelación, foto y mensaje", "Planeta final con su nombre en el anillo", "Carta desde el espacio con foto", "Color del universo y del planeta a elegir", "Música de fondo opcional"],
preview: "frame-el-universo-que-hice-para-ti"
},
{
id: "nuestro-acuario",
pagoTakenos: null, // pega aca tu link de pago Takenos para "nuestro-acuario" cuando lo tengas
pagoMeru: null, // pega aca tu link de pago Meru para "nuestro-acuario" cuando lo tengas
name: "Nuestro acuario",
tag: "Amor",
dim: "2D",
desc: "Un acuario donde viven sus recuerdos: son tímidos y solo salen si les dan de comer. Cada animalito guarda una foto y un mensaje, al apagar la luz brilla el plancton, y al final hay un cofre con vales y una botella para escribir.",
precioPersonalizado: 4.49,
precioNoPersonalizado: 3.49,
ordenPersonalizado: -0.91,
ordenNoPersonalizado: -0.91,
videoUrl: null,
isPro: true,
features: ["Acuario con animalitos tímidos que salen al darles de comer", "Hasta 10 peces, tortugas, medusas y pulpitos con recuerdo y foto", "Ustedes con cascos de buzo y su mascota", "Plancton que escribe un mensaje de noche", "Cofre con vales y botella para escribir", "3 colores de agua, cuenta regresiva opcional", "Candado con código y WhatsApp opcionales", "Música de fondo opcional"],
preview: "frame-nuestro-acuario"
},
{
id: "nuestro-tren",
pagoTakenos: null, // pega aca tu link de pago Takenos para "nuestro-tren" cuando lo tengas
pagoMeru: null, // pega aca tu link de pago Meru para "nuestro-tren" cuando lo tengas
name: "Nuestro tren",
tag: "Amor",
dim: "2D",
desc: "Un viaje nocturno en tren donde cada ventana es una estación de su historia: bosque con luciérnagas, mar y faro, pueblo nevado, aurora. En cada parada sube una tarjeta con foto y mensaje. Al llegar, escriben el destino en el vidrio empañado y reciben su carta y sus boletos de regalo.",
precioPersonalizado: 4.49,
precioNoPersonalizado: 3.49,
ordenPersonalizado: -0.9,
ordenNoPersonalizado: -0.9,
videoUrl: null,
isPro: true,
features: ["Viaje nocturno en tren con ventanas animadas", "Hasta 10 estaciones con paisaje, foto y mensaje", "Ustedes y su mascota viajando juntos", "Escriben el destino en el vidrio empañado", "Carta final y boletos de regalo", "Candado con código, música y fecha de apertura"],
preview: "frame-nuestro-tren"
},
{
id: "nuestra-pelicula",
pagoTakenos: null, // pega aca tu link de pago Takenos para "nuestra-pelicula" cuando lo tengas
pagoMeru: null, // pega aca tu link de pago Meru para "nuestra-pelicula" cuando lo tengas
name: "Nuestra película",
tag: "Amor",
dim: "3D",
desc: "Su historia como una película de cine en 3D: logo del estudio, claqueta, tráiler de apertura, cinco escenas con su foto y subtítulos, créditos con cargos inventados, teaser de la secuela y la carta como escena post-créditos.",
precioPersonalizado: 4.49,
precioNoPersonalizado: 3.49,
ordenPersonalizado: -0.96,
ordenNoPersonalizado: -0.96,
videoUrl: null,
isPro: true,
features: ["Su historia como película de cine en 3D", "Logo del estudio, claqueta y tráiler de apertura", "5 escenas con foto y subtítulos", "Créditos con cargos inventados y teaser de la secuela", "Carta como escena post-créditos", "4 looks de cine, luces de color y música"],
preview: "frame-nuestra-pelicula"
},
{
id: "aventura-8bits",
pagoTakenos: null, // pega aca tu link de pago Takenos para "aventura-8bits" cuando lo tengas
pagoMeru: null, // pega aca tu link de pago Meru para "aventura-8bits" cuando lo tengas
name: "Nuestra aventura 8 bits",
tag: "Sorpresa",
dim: "2D",
desc: "Un videojuego retro de pixeles: caminan por su pueblo, entran a 4 casitas para revivir recuerdos con foto, y al final enfrentan al jefe en un combate por turnos. Si ganan, se abre el cofre del tesoro con la carta.",
precioPersonalizado: 3.49,
precioNoPersonalizado: 2.49,
ordenPersonalizado: -0.87,
ordenNoPersonalizado: -0.87,
videoUrl: null,
isPro: false,
features: ["Videojuego retro de pixeles para dos jugadores", "4 casitas con recuerdos: tu foto se pixela al estilo 8 bits", "Combate por turnos contra el jefe final", "Cofre del tesoro con la carta", "Se juega con botones táctiles o teclado"],
preview: "frame-aventura-8bits"
},
{
id: "calendario-magico",
pagoTakenos: null,
pagoMeru: null,
name: "Calendario mágico",
tag: "Navidad",
dim: "2D",
desc: "Un calendario de puertas que se abren una a una con una sorpresa distinta cada día: mensajes, vales, retos y planes, con fotos y efectos de nieve, corazones o confeti. Al abrir la última puerta aparece la carta final.",
precioPersonalizado: 4.49,
precioNoPersonalizado: 3.49,
ordenPersonalizado: -1.2,
ordenNoPersonalizado: -1.2,
videoUrl: null,
isPro: true,
features: ["De 4 a 31 puertas, cada una con su sorpresa", "Mensajes, vales, retos y planes", "Foto y efecto especial en cada puerta", "Se abren cuando quieras o según la fecha", "Cuenta regresiva a la próxima puerta", "3 temas: Navidad, Amor y Fiesta", "Carta final con fuegos artificiales", "Descarga cada sorpresa como imagen", "Música de fondo opcional"],
preview: "frame-calendario-magico"
},
{
id: "lienzo-link",
pagoTakenos: null,
pagoMeru: null,
name: "Lienzo Link",
tag: "Arte",
dim: "2D",
desc: "Una tarjeta animada pintada en acuarela: cada página se llena de color con un pincel que se expande, escribe tu mensaje palabra por palabra y hace crecer flores, ramas, corazones o estrellas dibujados a mano. Con tus fotos, tu música y un contador de días.",
precioPersonalizado: 4.49,
precioNoPersonalizado: 3.49,
ordenPersonalizado: -1.3,
ordenNoPersonalizado: -1.3,
videoUrl: null,
isPro: true,
features: ["Fondo de acuarela que se pinta página por página", "Hasta 12 páginas con texto, foto y adorno propio", "Flores, ramas, corazones y estrellas dibujados a mano", "6 paletas de color y 2 tipos de letra", "3 marcos para tus fotos", "Contador de días juntos", "Se desliza con el dedo o con toques", "Música de fondo opcional"],
preview: "frame-lienzo-link"
},
{
id: "nuestro-cine",
pagoTakenos: null,
pagoMeru: null,
name: "Nuestro cine",
tag: "Amor",
dim: "2D",
desc: "Su historia como una serie de streaming: eligen su perfil, ven la portada, el avance y cada episodio con subtítulos, su foto y hasta su propia voz. Al final hay créditos, un Top 10 de lo que más amas, regalos y una invitación a la próxima temporada.",
precioPersonalizado: 4.49,
precioNoPersonalizado: 3.49,
ordenPersonalizado: -1.9,
ordenNoPersonalizado: -1.9,
videoUrl: null,
isPro: true,
features: ["Perfiles con tu foto y la de tu pareja", "Portada, avance y episodios con subtítulos", "Voz propia en cada episodio", "Top 10, galería y próximamente", "Créditos finales y regalos canjeables", "Candado y fecha de apertura"],
preview: "frame-nuestro-cine"
},
{
id: "nuestros-farolillos",
pagoTakenos: null,
pagoMeru: null,
name: "Nuestros farolillos",
tag: "Amor",
dim: "2D",
desc: "Un cielo nocturno donde cada farolillo guarda un recuerdo: se mantienen presionados para encenderlo, leen la historia con su foto y su voz, y lo sueltan para que suba. Al final las luces escriben una frase y llega la carta.",
precioPersonalizado: 4.49,
precioNoPersonalizado: 3.49,
ordenPersonalizado: -1.8499999999999999,
ordenNoPersonalizado: -1.8499999999999999,
videoUrl: null,
isPro: true,
features: ["Farolillos que se encienden al mantener presionado", "Foto y voz en cada recuerdo", "3 cielos de noche a elegir", "Las luces escriben una frase", "Carta final y regalos canjeables", "Candado y fecha de apertura"],
preview: "frame-nuestros-farolillos"
},
{
id: "nuestro-chat",
pagoTakenos: null,
pagoMeru: null,
name: "Nuestro chat",
tag: "Amor",
dim: "2D",
desc: "Su historia como una conversación de mensajería: pantalla de bloqueo con notificaciones, mensajes que van llegando, fotos, notas de voz, stickers, un mensaje que se borra y otro que empieza y se arrepiente. Termina con una pregunta que se queda esperando respuesta.",
precioPersonalizado: 4.49,
precioNoPersonalizado: 3.49,
ordenPersonalizado: -1.7999999999999998,
ordenNoPersonalizado: -1.7999999999999998,
videoUrl: null,
isPro: true,
features: ["Pantalla de bloqueo con notificaciones", "Fotos, notas de voz, stickers y ubicación", "Mensaje que se borra y otro que se arrepiente", "Pregunta final con botones traviesos", "Hasta 80 mensajes", "Candado y fecha de apertura"],
preview: "frame-nuestro-chat"
},
{
id: "nuestro-futuro",
pagoTakenos: null,
pagoMeru: null,
name: "Nuestro futuro",
tag: "Amor",
dim: "3D",
desc: "Una isla en miniatura donde se construye todo lo que van a vivir: una casita, una cafetería, un perrito, un viaje, un bebé. El contador de años avanza y cada sueño aparece en la isla cuando llega su año.",
precioPersonalizado: 4.49,
precioNoPersonalizado: 3.49,
ordenPersonalizado: -1.75,
ordenNoPersonalizado: -1.75,
videoUrl: null,
isPro: true,
features: ["Isla 3D donde se construye su futuro", "Casa, cafetería, mascota, viaje y más", "Contador de años que avanza", "Cambia de mañana a noche", "Texto final personalizado"],
preview: "frame-nuestro-futuro"
},
{
id: "nuestra-playlist",
pagoTakenos: null,
pagoMeru: null,
name: "Nuestra playlist",
tag: "M\u00fasica",
dim: "2D",
desc: "Una app de música hecha solo para ustedes: inicio, buscador, biblioteca y un reproductor con vinilo que gira. Cada canción tiene su portada, su audio y una dedicatoria que se lee como letra. Al final llega un Wrapped con los números de la relación.",
precioPersonalizado: 4.49,
precioNoPersonalizado: 3.49,
ordenPersonalizado: -1.7,
ordenNoPersonalizado: -1.7,
videoUrl: null,
isPro: true,
features: ["App de música con inicio, buscador y biblioteca", "Reproductor con vinilo que gira", "Portada y dedicatoria por canción", "Wrapped con los números de ustedes", "6 colores de acento"],
preview: "frame-nuestra-playlist"
},
{
id: "ultima-hora-te-amo",
pagoTakenos: null,
pagoMeru: null,
name: "Última hora: te amo",
tag: "Humor",
dim: "3D",
desc: "Un noticiero de televisión en 3D con su logo, su estudio y su cintillo que corre: cada recuerdo es una noticia con foto, hay pronóstico del clima del amor y una encuesta nacional. Termina con una noticia de último momento y la carta.",
precioPersonalizado: 4.49,
precioNoPersonalizado: 3.49,
ordenPersonalizado: -1.65,
ordenNoPersonalizado: -1.65,
videoUrl: null,
isPro: true,
features: ["Noticiero 3D con estudio y presentadores", "Cada recuerdo es una noticia con foto", "Pronóstico del clima del amor y encuesta", "Cintillo que corre abajo", "4 looks y 5 colores", "Noticia de último momento y carta"],
preview: "frame-ultima-hora-te-amo"
},
{
id: "jardin-de-papel",
pagoTakenos: null,
pagoMeru: null,
name: "Jardín de papel",
tag: "Amor",
dim: "3D",
desc: "Un jardín hecho de papel recortado en 3D: capas de colinas que se levantan, flores de origami que se abren al tocarlas y guardan un recuerdo en una tarjeta plegable. Pueden tocar el sol, el conejo y el cielo para que cambie de día a noche, y al completar el jardín aparece su nombre con mariposas y la carta.",
precioPersonalizado: 4.49,
precioNoPersonalizado: 3.49,
ordenPersonalizado: -1.5999999999999999,
ordenNoPersonalizado: -1.5999999999999999,
videoUrl: null,
isPro: true,
features: ["Jardín de papel recortado en 3D", "5 flores de origami con tarjeta plegable", "Sol, luna y conejo con sorpresas", "Cambia de día a noche", "Su nombre con mariposas al final", "4 paletas de color"],
preview: "frame-jardin-de-papel"
},
{
id: "nuestra-constelacion",
pagoTakenos: null, // pega aca tu link de pago Takenos para "nuestra-constelacion" cuando lo tengas
pagoMeru: null, // pega aca tu link de pago Meru para "nuestra-constelacion" cuando lo tengas
name: "Nuestra Constelación",
tag: "Amor",
dim: "2D",
desc: "Dos estrellas que se buscan en un cielo enorme y, al unirlas con el dedo, forman un corazón de estrellas con su nombre. Tocan cada estrella para leer una frase y al final aparece la carta.",
precioPersonalizado: 2.49,
precioNoPersonalizado: 1.99,
ordenPersonalizado: 999,
ordenNoPersonalizado: 999,
videoUrl: null,
isPro: false,
features: ["Dos estrellas que se unen con el dedo", "Corazón de estrellas con su nombre", "Frases ocultas en cada estrella", "Contador de días juntos", "Hasta 3 fotos en la carta", "3 paletas de colores", "Música de fondo opcional"],
preview: "frame-nuestra-constelacion"
},
{
id: "nuestro-mundo",
pagoTakenos: null, // pega aca tu link de pago Takenos para "nuestro-mundo" cuando lo tengas
pagoMeru: null, // pega aca tu link de pago Meru para "nuestro-mundo" cuando lo tengas
name: "Nuestro Mundo",
tag: "Amor",
dim: "3D",
desc: "Un planeta pequeño y gris que cobra vida mientras caminan juntos: cada recuerdo construye un lugar —un cine, un café, una feria— y al final el mundo gira rodeado de su nombre.",
precioPersonalizado: 4.49,
precioNoPersonalizado: 3.49,
ordenPersonalizado: -0.99,
ordenNoPersonalizado: -0.99,
videoUrl: null,
isPro: true,
features: ["Planeta 3D que se llena de vida con cada recuerdo", "Los dos personajes se personalizan: peinado, piel y ropa", "Hasta 8 lugares para construir: café, cine, feria, playa y más", "Foto y mensaje en cada recuerdo", "Su nombre rodea el planeta en un anillo de luz", "Carta final con foto", "Música de fondo opcional"],
preview: "frame-nuestro-mundo"
},
{
id: "todo-me-lleva-a-ti",
pagoTakenos: null, // pega aca tu link de pago Takenos para "todo-me-lleva-a-ti" cuando lo tengas
pagoMeru: null, // pega aca tu link de pago Meru para "todo-me-lleva-a-ti" cuando lo tengas
name: "Todo me lleva a ti",
tag: "Amor",
dim: "3D",
desc: "Una cadena de fichas, engranajes y trampas que por más vueltas que dé termina siempre en el mismo lugar: la persona que quieres. Cada trampa guarda un recuerdo.",
precioPersonalizado: 4.49,
precioNoPersonalizado: 3.49,
ordenPersonalizado: -0.94,
ordenNoPersonalizado: -0.94,
videoUrl: null,
isPro: true,
features: ["Reacción en cadena 3D con engranajes y trampas", "Hasta 8 recuerdos con foto y mensaje", "Frases entre cada trampa", "Colores del muro y del corazón", "Carta final con foto", "Música de fondo opcional"],
preview: "frame-todo-me-lleva-a-ti"
},
{
id: "premios-de-amor",
pagoTakenos: null, // pega aca tu link de pago Takenos para "premios-de-amor" cuando lo tengas
pagoMeru: null, // pega aca tu link de pago Meru para "premios-de-amor" cuando lo tengas
name: "Premios de Amor",
tag: "Amor",
dim: "3D",
desc: "Una máquina de peluches en 3D donde cada premio guarda un recuerdo. Al final cae el osito del premio mayor con su nombre en el corazón.",
precioPersonalizado: 4.49,
precioNoPersonalizado: 3.49,
ordenPersonalizado: -0.86,
ordenNoPersonalizado: -0.86,
videoUrl: null,
isPro: true,
features: ["Máquina de peluches 3D con letrero iluminado", "Hasta 10 peluches con recuerdo, foto y mensaje", "Premio mayor con su nombre", "Colores de la máquina y del neón", "Carta final con foto", "Música de fondo opcional"],
preview: "frame-premios-de-amor"
},
{
id: "nuestro-planeta",
pagoTakenos: null, // pega aca tu link de pago Takenos para "nuestro-planeta" cuando lo tengas
pagoMeru: null, // pega aca tu link de pago Meru para "nuestro-planeta" cuando lo tengas
name: "Nuestro Pequeño Planeta",
tag: "Amor",
dim: "3D",
desc: "Un planeta con cinco lugares que son de ustedes: lo giras, tocas los corazones y descubres cada recuerdo. Al final su nombre se forma con luces y un cohete trae la carta.",
precioPersonalizado: 4.49,
precioNoPersonalizado: 3.49,
ordenPersonalizado: -0.8,
ordenNoPersonalizado: -0.8,
videoUrl: null,
isPro: true,
features: ["Planeta 3D con cinco lugares para explorar", "Foto y frase en cada lugar", "Su nombre se forma con luces", "Cohete que entrega la carta", "Música de fondo opcional"],
preview: "frame-nuestro-planeta"
},
{
id: "el-estreno",
pagoTakenos: null, // pega aca tu link de pago Takenos para "el-estreno" cuando lo tengas
pagoMeru: null, // pega aca tu link de pago Meru para "el-estreno" cuando lo tengas
name: "El Estreno",
tag: "Amor",
dim: "2D",
desc: "Su historia convertida en película: una entrada de cine que se corta, una sala con cortinas, escenas con sus fotos, créditos finales y un póster para guardar.",
precioPersonalizado: 3.49,
precioNoPersonalizado: 2.49,
ordenPersonalizado: -0.81,
ordenNoPersonalizado: -0.81,
videoUrl: null,
isPro: false,
features: ["Entrada de cine que se rasga para empezar", "Escenas con sus fotos y filtros de película", "Créditos finales y escena poscréditos", "Póster para descargar", "Candado con código opcional", "Música de fondo opcional"],
preview: "frame-el-estreno"
},
{
id: "tren-hasta-ti",
pagoTakenos: null, // pega aca tu link de pago Takenos para "tren-hasta-ti" cuando lo tengas
pagoMeru: null, // pega aca tu link de pago Meru para "tren-hasta-ti" cuando lo tengas
name: "Tren hasta Ti",
tag: "Amor",
dim: "3D",
desc: "Un tren de vapor cruza cinco paisajes —cerezos, mar, nieve, ciudad de noche y campo— y se detiene en cada estación para mostrar un recuerdo.",
precioPersonalizado: 3.49,
precioNoPersonalizado: 2.49,
ordenPersonalizado: -0.66,
ordenNoPersonalizado: -0.66,
videoUrl: null,
isPro: false,
features: ["Tren 3D que recorre cinco paisajes", "Una estación por recuerdo, con foto y frase", "Fuegos artificiales y su nombre en el cielo", "Color del tren a elección", "Carta final", "Música de fondo opcional"],
preview: "frame-tren-hasta-ti"
},
{
id: "caso-abierto",
pagoTakenos: null, // pega aca tu link de pago Takenos para "caso-abierto" cuando lo tengas
pagoMeru: null, // pega aca tu link de pago Meru para "caso-abierto" cuando lo tengas
name: "Caso Abierto",
tag: "Sorpresa",
dim: "2D",
desc: "Un expediente de detective para declarar su amor: buscan pistas con una linterna, toman su huella, descubren al culpable de robar un corazón y firman la sentencia.",
precioPersonalizado: 3.49,
precioNoPersonalizado: 2.49,
ordenPersonalizado: -0.67,
ordenNoPersonalizado: -0.67,
videoUrl: null,
isPro: false,
features: ["Búsqueda de pistas con linterna", "Tablero de investigación con hilos", "Huella digital, ficha del culpable y sentencia", "Firma en pantalla y respuesta por WhatsApp", "Candado con código opcional", "Música de fondo opcional"],
preview: "frame-caso-abierto"
},
{
id: "teleferico-hasta-ti",
pagoTakenos: null, // pega aca tu link de pago Takenos para "teleferico-hasta-ti" cuando lo tengas
pagoMeru: null, // pega aca tu link de pago Meru para "teleferico-hasta-ti" cuando lo tengas
name: "Teleférico hasta Ti",
tag: "Amor",
dim: "3D",
desc: "Un viaje en teleférico sobre una ciudad de montaña que se enciende al caer la noche: cada estación guarda un recuerdo, las luces escriben su nombre y al final llega una carta.",
precioPersonalizado: 4.49,
precioNoPersonalizado: 3.49,
ordenPersonalizado: -0.97,
ordenNoPersonalizado: -0.97,
videoUrl: null,
isPro: true,
features: ["Boleto personalizable: origen, destino y precio","Viaje en teleférico sobre una ciudad de montaña","Hasta 6 estaciones con foto y mensaje","Letrero de neón y nombre escrito con luces","Fuegos artificiales opcionales","Carta final con foto","Color de la cabina y de las luces editables","Música de fondo opcional"],
preview: "frame-teleferico-hasta-ti"
},
{
id: "avion-de-papel",
pagoTakenos: null, // pega aca tu link de pago Takenos para "avion-de-papel" cuando lo tengas
pagoMeru: null, // pega aca tu link de pago Meru para "avion-de-papel" cuando lo tengas
name: "Avión de Papel",
tag: "Amor",
dim: "2D",
desc: "Un avión de papel que se dobla con tus dedos y cruza el cielo del atardecer a la noche: atrapa luces para abrir recuerdos, cruza una tormenta y escribe su nombre en el cielo.",
precioPersonalizado: 3.49,
precioNoPersonalizado: 2.49,
ordenPersonalizado: -0.64,
ordenNoPersonalizado: -0.64,
videoUrl: null,
isPro: false,
features: ["Doblas el avión y lo lanzas con tu dedo","Hasta 8 recuerdos con foto","Retos: atrapar luces y cruzar una tormenta","Fuegos artificiales y nombre en el cielo","Carta final que se escribe sola","Colores del avión y la cinta editables","Música de fondo opcional"],
preview: "frame-avion-de-papel"
},
{
id: "rosa-eterna-pro",
pagoTakenos: null, // pega aca tu link de pago Takenos para "rosa-eterna-pro" cuando lo tengas
pagoMeru: null, // pega aca tu link de pago Meru para "rosa-eterna-pro" cuando lo tengas
name: "Rosa Eterna PRO",
tag: "Amor",
dim: "3D",
desc: "Una rosa de partículas que florece y late sobre un cielo estrellado, con pétalos, estrellas fugaces y tus frases y fotos orbitando.",
precioPersonalizado: 4.49,
precioNoPersonalizado: 3.49,
ordenPersonalizado: -0.52,
ordenNoPersonalizado: -0.52,
videoUrl: null,
isPro: true,
features: ["Color principal editable", "6 tipografías", "Frases que orbitan ilimitadas", "Fotos flotando (hasta 10)", "Música de fondo opcional", "Ráfaga y rastro al tocar (4 formas)", "Carta con mensaje personalizado", "Figura que se transforma (8 figuras a elegir)", "Latido y aleteo ajustables", "Pétalos flotando y estrellas fugaces"],
preview: "frame-rosa-eterna-pro"
},
{
id: "rosa-imperial",
pagoTakenos: null, // pega aca tu link de pago Takenos para "rosa-imperial" cuando lo tengas
pagoMeru: null, // pega aca tu link de pago Meru para "rosa-imperial" cuando lo tengas
name: "Rosa Eterna IMPERIAL",
tag: "Amor",
dim: "3D",
desc: "La versión de cine: una rosa 3D bajo una cúpula de cristal con auroras, reflejo en el suelo de luz, luciérnagas doradas e intro de película.",
precioPersonalizado: 4.49,
precioNoPersonalizado: 3.49,
ordenPersonalizado: -0.98, destacado: true,
ordenNoPersonalizado: 0,
videoUrl: null,
isPro: true,
features: ["Color principal editable", "6 tipografías", "Frases que orbitan ilimitadas", "Fotos flotando (hasta 10)", "Música de fondo opcional", "Ráfaga y rastro al tocar (4 formas)", "Carta con mensaje personalizado", "Cúpula de cristal con rosa 3D real", "Brillo cinematográfico, auroras y suelo con reflejo", "Intro de película y cámara que orbita sola", "Carta que se escribe sola", "Modo historia por capítulos con frases que se escriben solas", "Texto 3D y foto convertida en partículas", "Contador en vivo (juntos desde / faltan)", "Temas de un clic", "Fuegos artificiales y música reactiva", "Candado con código opcional"],
preview: "frame-rosa-imperial"
},
{
id: "cosmos-pro",
pagoTakenos: null, // pega aca tu link de pago Takenos para "cosmos-pro" cuando lo tengas
pagoMeru: null, // pega aca tu link de pago Meru para "cosmos-pro" cuando lo tengas
name: "Cosmos PRO",
tag: "Amor",
dim: "3D",
desc: "Un cosmos de partículas que se transforma entre corazón, anillo, infinito, galaxia y texto, con fotos y frases flotando y un contador de días juntos.",
precioPersonalizado: 2.49,
precioNoPersonalizado: 1.99,
ordenPersonalizado: -0.5,
ordenNoPersonalizado: -0.5,
videoUrl: null,
isPro: true,
features: ["5 formas que se transforman (corazón, anillo, infinito, galaxia, texto)", "Texto 3D personalizable", "Paletas y colores principal y secundario", "Contador en vivo de días juntos", "Galería 3D de fotos (hasta 10)", "Frases que flotan alrededor", "Música de fondo y partículas que bailan con el ritmo", "Estrellas, aurora y lluvia de corazones"],
preview: "frame-cosmos-pro"
},
{
id: "nuestro-aniversario",
pagoTakenos: null, // pega aca tu link de pago Takenos para "nuestro-aniversario" cuando lo tengas
pagoMeru: null, // pega aca tu link de pago Meru para "nuestro-aniversario" cuando lo tengas
name: "Nuestro Aniversario",
tag: "Aniversario",
dim: "3D",
desc: "Un universo con un corazón de partículas, dos planetas con sus nombres y lunas que guardan cada recuerdo, con contador de días juntos.",
precioPersonalizado: 2.49,
precioNoPersonalizado: 1.99,
ordenPersonalizado: -0.43,
ordenNoPersonalizado: -0.43,
videoUrl: null,
features: ["Nombres de cada planeta", "Título y texto de inicio editables", "Contador en vivo de tiempo juntos", "Color del universo", "Hasta 8 recuerdos (cada uno es una luna)", "Música de fondo opcional"],
preview: "frame-nuestro-aniversario"
},
{
id: "luciernagas",
pagoTakenos: null, // pega aca tu link de pago Takenos para "luciernagas" cuando lo tengas
pagoMeru: null, // pega aca tu link de pago Meru para "luciernagas" cuando lo tengas
name: "Luciérnagas que Escriben",
tag: "Amor",
dim: "2D",
desc: "Cientos de luciérnagas que escriben tus frases en el cielo nocturno y se dejan guiar por tu dedo.",
precioPersonalizado: 2.49,
precioNoPersonalizado: null,
ordenPersonalizado: -0.41,
ordenNoPersonalizado: -0.41,
videoUrl: null,
features: ["Título y texto de inicio editables", "Hasta 12 frases que escriben las luciérnagas", "Color de la luz", "Escritura automática o al tocar", "Música de fondo opcional"],
preview: "frame-luciernagas"
},
{
id: "tendedero-recuerdos",
pagoTakenos: null, // pega aca tu link de pago Takenos para "tendedero-recuerdos" cuando lo tengas
pagoMeru: null, // pega aca tu link de pago Meru para "tendedero-recuerdos" cuando lo tengas
name: "Tendedero de Recuerdos",
tag: "Amor",
dim: "2D",
desc: "Fotos colgadas de un tendedero con luces: toca una, frótala con el dedo para revelarla y al final se abre un mensaje.",
precioPersonalizado: 2.49,
precioNoPersonalizado: null,
ordenPersonalizado: -0.31,
ordenNoPersonalizado: -0.31,
videoUrl: null,
features: ["Título y destinatario editables", "Hasta 10 fotos con frase", "Mensaje final", "Color de las luces", "Música de fondo opcional"],
preview: "frame-tendedero-recuerdos"
},
{
id: "ventana-magica",
pagoTakenos: null, // pega aca tu link de pago Takenos para "ventana-magica" cuando lo tengas
pagoMeru: null, // pega aca tu link de pago Meru para "ventana-magica" cuando lo tengas
name: "Ventana Mágica",
tag: "Sorpresa",
dim: "2D",
desc: "Mensajes escondidos en el aire: gira el celular a tu alrededor para encontrarlos con la cámara de fondo.",
precioPersonalizado: 2.49,
precioNoPersonalizado: null,
ordenPersonalizado: -0.3,
ordenNoPersonalizado: -0.3,
videoUrl: null,
features: ["Título y destinatario editables", "Hasta 8 mensajes escondidos", "Mensaje final al encontrarlos todos", "Cámara del celular como fondo (opcional)", "Color de la magia y música opcional"],
preview: "frame-ventana-magica"
},
{
id: "arbol-amor",
pagoTakenos: null, // pega aca tu link de pago Takenos para "arbol-amor" cuando lo tengas
pagoMeru: null, // pega aca tu link de pago Meru para "arbol-amor" cuando lo tengas
name: "Nuestro Árbol",
tag: "Amor",
dim: "2D",
desc: "Mantén presionado para que crezca un árbol que se llena de flores brillantes; cada flor guarda un recuerdo.",
precioPersonalizado: 2.49,
precioNoPersonalizado: null,
ordenPersonalizado: -0.29,
ordenNoPersonalizado: -0.29,
videoUrl: null,
features: ["Nombres, título y texto de inicio editables", "Hasta 10 recuerdos (cada uno es una flor)", "Color de las flores", "Crece solo o al mantener presionado", "Música de fondo opcional"],
preview: "frame-arbol-amor"
},
{
id: "nuestro-cielo",
pagoTakenos: null, // pega aca tu link de pago Takenos para "nuestro-cielo" cuando lo tengas
pagoMeru: null, // pega aca tu link de pago Meru para "nuestro-cielo" cuando lo tengas
name: "Nuestro Cielo",
tag: "Amor",
dim: "3D",
desc: "Un cielo donde cada recuerdo es una estrella que se enciende y se une en un corazón de constelación, con contador de días juntos.",
precioPersonalizado: 2.49,
precioNoPersonalizado: 1.99,
ordenPersonalizado: -0.45,
ordenNoPersonalizado: -0.45,
videoUrl: null,
features: ["Nombres, título y texto de inicio editables", "Hasta 14 recuerdos con fecha", "Contador en vivo de tiempo juntos", "Color del cielo", "Estrellas fugaces y música opcional"],
preview: "frame-nuestro-cielo"
},
{
id: "cumple-soplar",
pagoTakenos: null, // pega aca tu link de pago Takenos para "cumple-soplar" cuando lo tengas
pagoMeru: null, // pega aca tu link de pago Meru para "cumple-soplar" cuando lo tengas
name: "Sopla y Pide un Deseo",
tag: "Cumpleaños",
dim: "2D",
desc: "Una torta con velas que se apagan al soplar al micrófono o al tocarlas, con confeti y un mensaje de cumpleaños.",
precioPersonalizado: 2.49,
precioNoPersonalizado: null,
ordenPersonalizado: -0.28,
ordenNoPersonalizado: -0.28,
videoUrl: null,
features: ["Título y destinatario editables", "De 1 a 12 velas", "Mensaje al apagar las velas", "Color del pastel", "Música de fondo opcional"],
preview: "frame-cumple-soplar"
},
{
id: "ventana-lluvia",
pagoTakenos: null, // pega aca tu link de pago Takenos para "ventana-lluvia" cuando lo tengas
pagoMeru: null, // pega aca tu link de pago Meru para "ventana-lluvia" cuando lo tengas
name: "Ventana de Lluvia",
tag: "Amor",
dim: "2D",
desc: "Un vidrio empañado con la lluvia de una ciudad de noche: límpialo con el dedo para descubrir frases escondidas y una carta.",
precioPersonalizado: 2.49,
precioNoPersonalizado: 1.99,
ordenPersonalizado: -0.39,
ordenNoPersonalizado: -0.39,
videoUrl: null,
features: ["Título y destinatario editables", "Hasta 8 frases escondidas en el vidrio", "Carta final", "Color de las luces", "Velocidad del vaho y cantidad de gotas"],
preview: "frame-ventana-lluvia"
}
];
var catalogMode = "personalizado";
var subTab = "todos";
var gridObserver = null;
/* ===================== TOAST DE AVISO ===================== */
var toastTimer = null;
function showToast(message, icon){
var toast = document.getElementById('appToast');
var text = document.getElementById('appToastText');
var iconEl = toast.querySelector('.toast-icon');
text.textContent = message;
iconEl.textContent = icon || '🎬';
toast.classList.add('open');
if (toastTimer) clearTimeout(toastTimer);
toastTimer = setTimeout(function(){ toast.classList.remove('open'); }, 3600);
}
/* ===================== NAVEGACION ENTRE VISTAS ===================== */
var tierFilter = null;
var occFilter = "", dimFilter = "", sortMode = "rec", queryText = "";
var CAT_PAGE_SIZE = 12, catPage = 1, catPageSig = "";
function tiersCfg(){ return (window.LE_CONFIG && LE_CONFIG.NIVELES) || []; }
function tierIdOf(price){
var N = tiersCfg(), prev = -1;
for (var i = 0; i < N.length; i++) { if (price > prev + 0.001 && price <= N[i].max + 0.001) return N[i].id; prev = N[i].max; }
return null;
}
function showView(name, mode, tier){
document.getElementById('viewHome').style.display = (name === 'home') ? 'block' : 'none';
document.getElementById('viewCatalogo').style.display = (name === 'catalogo') ? 'block' : 'none';
var vp = document.getElementById('viewPlanes');
if (vp) vp.style.display = (name === 'planes') ? 'block' : 'none';
try {
if (name === 'planes') history.replaceState(null, '', '#planes');
else if (/^#(planes|precios)$/.test(location.hash)) history.replaceState(null, '', location.pathname + location.search);
} catch (e) {}
window.scrollTo(0, 0);
if (name === 'catalogo') {
tierFilter = tier || null;
setCatalogMode(mode || 'personalizado');
}
}
function setTier(id){ tierFilter = id || null; setCatalogMode('personalizado'); }
function renderTierTabs(){
var box = document.getElementById('tierTabs'); if (!box) return;
var N = tiersCfg(); if (!N.length) { box.style.display = 'none'; return; }
var prices = {};
PRODUCTS.forEach(function(p){ if (p.precioPersonalizado != null) { var t = tierIdOf(p.precioPersonalizado); if (t) (prices[t] = prices[t] || []).push(p.precioPersonalizado); } });
var h = '<button class="cat-tab' + (!tierFilter ? ' active' : '') + '" data-tier="">Todos</button>';
N.forEach(function(n){
var a = prices[n.id]; if (!a || !a.length) return;
var mn = Math.min.apply(null, a), mx = Math.max.apply(null, a);
var rng = Math.abs(mx - mn) < 0.005 ? '$' + mn.toFixed(2) : '$' + mn.toFixed(2) + '–' + mx.toFixed(2);
h += '<button class="cat-tab' + (tierFilter === n.id ? ' active' : '') + '" data-tier="' + n.id + '"><span class="ct-n">' + n.nombre + '</span><small class="ct-p">' + rng + '</small></button>';
});
box.innerHTML = h; box.style.display = 'grid';
box.onclick = function(e){ var b = e.target.closest('button[data-tier]'); if (b) setTier(b.getAttribute('data-tier')); };
}
function syncCatTabs(){
var free = catalogMode === 'nopersonalizado' && subTab === 'gratis';
var set = function(id, on){ var e = document.getElementById(id); if (e) { e.classList.toggle('active', on); e.setAttribute('aria-selected', String(on)); } };
set('tabCon', catalogMode === 'personalizado');
set('tabTodos', catalogMode === 'nopersonalizado' && !free);
set('tabGratis', free);
var n1 = PRODUCTS.filter(function(p){ return p.precioPersonalizado != null; }).length;
var n2 = PRODUCTS.filter(function(p){ return p.precioNoPersonalizado != null; }).length;
var n3 = PRODUCTS.filter(function(p){ return p.precioNoPersonalizado === 0; }).length;
[['cntCon', n1], ['cntTodos', n2], ['cntSin', n2], ['cntGra', n3]].forEach(function(x){ var e = document.getElementById(x[0]); if (e) e.textContent = x[1]; });
}
function setCatalogMode(mode){
var wantFree = mode === 'gratis';
if (wantFree) mode = 'nopersonalizado';
if (mode !== catalogMode) { occFilter = ""; dimFilter = ""; sortMode = "rec"; queryText = ""; }
catalogMode = mode;
var note = document.getElementById('catNote');
var sub = document.getElementById('catalogoSubtitulo');
document.getElementById('catalogoTitulo').textContent = 'Catálogo';
var kt = document.getElementById('catKickT'); if (kt) kt.textContent = 'Regalos animados';
if (mode === 'personalizado') {
var tcfg = tiersCfg().filter(function(n){ return n.id === tierFilter; })[0];
if (tierFilter && !tcfg) tierFilter = null;
sub.textContent = tcfg ? 'Nivel ' + tcfg.nombre + ': elige un diseño y hazlo tuyo.' : 'Cambia frases, fotos, colores y música. Pruébalo 16 horas gratis.';
var pk = document.getElementById('catPerks'); if (pk) pk.style.display = 'flex';
note.style.display = 'none';
syncCatTabs();
renderTierTabs();
renderGrid();
} else {
var tt = document.getElementById('tierTabs'); if (tt) tt.style.display = 'none';
var pk2 = document.getElementById('catPerks'); if (pk2) pk2.style.display = 'none';
setSubTab(wantFree ? 'gratis' : 'todos');
}
}
function setSubTab(tab){
subTab = tab;
var note = document.getElementById('catNote');
var sub = document.getElementById('catalogoSubtitulo');
if (tab === 'gratis') {
sub.textContent = 'Diseños gratis, listos para regalar.';
note.style.display = 'block'; note.classList.add('note-on');
note.textContent = 'Para llevártelo gratis, síguenos en TikTok, Instagram y Facebook y mándanos la captura.';
} else {
sub.textContent = 'Diseños ya armados, listos para regalar. Algunos son gratis.';
note.style.display = 'none'; note.classList.remove('note-on');
}
syncCatTabs();
renderGrid();
}
/* ===================== RENDER DEL GRID ===================== */
function thumbIdFor(p){
return 'thumb-' + p.id + '-' + catalogMode + (catalogMode === 'nopersonalizado' ? ('-' + subTab) : '');
}
function previewKindFor(p){
return (catalogMode !== 'personalizado' && p.previewAlt) ? p.previewAlt : p.preview;
}
function buildCardHtml(p, priceShown, isFree, rightBadge, thumbId){
var isThree = previewKindFor(p).indexOf('three-') === 0;
var thumbInner = isThree
? '<canvas id="' + thumbId + '"></canvas>'
: '<div class="thumb2d" id="' + thumbId + '"></div>';
var priceHtml = isFree ? 'Gratis' : formatPrice(priceShown);
var pedirLabel = isFree ? 'Escríbenos' : 'Pedir';
var waMsg = encodeURIComponent('Hola! Me interesa el diseño "' + p.name + '" 💗');
var waHref = 'https://wa.me/' + WHATSAPP_NUMBER + '?text=' + waMsg;
var noEditorHtml = '';
if (catalogMode === 'personalizado' && p.precioNoPersonalizado != null) {
noEditorHtml = '<div class="also-noeditor">🔓 Sin editor: ' + formatPrice(p.precioNoPersonalizado) + '</div>';
}
var introOverlayHtml = '';
if (p.id === 'flores-amarillas-3d') {
introOverlayHtml =
'<div class="mini-intro-overlay" id="introOverlay-' + thumbId + '">' +
'<div class="mini-intro-badge">&#10022; LOVE YOU &#10022;</div>' +
'<div class="mini-intro-title">🌼 FLORES AMARILLAS 🌼</div>' +
'<div class="mini-intro-sub">para ti</div>' +
'<svg class="mini-bouquet" viewBox="0 0 100 90" width="64" height="58">' +
'<use href="#flowerShape2d" x="34" y="4" width="22" height="22"></use>' +
'<use href="#flowerShape2d" x="14" y="24" width="18" height="18"></use>' +
'<use href="#flowerShape2d" x="58" y="24" width="18" height="18"></use>' +
'<use href="#flowerShape2d" x="24" y="42" width="16" height="16"></use>' +
'<use href="#flowerShape2d" x="52" y="42" width="16" height="16"></use>' +
'<use href="#flowerShape2d" x="38" y="34" width="15" height="15"></use>' +
'</svg>' +
'<button type="button" class="mini-intro-btn">Ver mi regalo &rarr;</button>' +
'</div>';
}
var proRibbonHtml = p.isPro ? '<span class="pro-ribbon">✨ PRO</span>' : '';
return {
thumbId: thumbId,
html:
'<div class="card-thumb" data-3d="' + isThree + '">' +
'<div class="thumb-badges-left">' +
'<span class="tag">' + p.tag + '</span>' +
'<span class="badge-3d" title="Animación ' + p.dim + ' interactiva">' + (p.dim === '2D' ? '🌼' : '🧊') + ' ' + p.dim + '</span>' +
'</div>' +
rightBadge +
thumbInner +
proRibbonHtml +
introOverlayHtml +
'</div>' +
'<div class="card-body">' +
'<h3>' + p.name + '</h3>' +
'<p>' + p.desc + '</p>' +
'<div class="price' + (isFree ? ' gratis' : '') + '">' + priceHtml + '</div>' +
noEditorHtml +
'<button type="button" class="btn btn-details" data-product-id="' + p.id + '">🎁 Ver qué incluye</button>' +
'<div class="card-actions">' +
'<button type="button" class="btn btn-video" data-product-id="' + p.id + '">Ver Video</button>' +
'<a class="btn whatsapp" href="' + waHref + '" target="_blank">' + WHATSAPP_SVG + pedirLabel + '</a>' +
'</div>' +
paymentRowHtml(p, isFree) +
'</div>'
};
}
function rightBadgeFor(p){
var proCls = p.isPro ? ' pro-badge' : '';
if (catalogMode === 'personalizado') {
return '<button type="button" class="editor-badge' + proCls + '" data-features="' + p.features.join(';') + '">✎ Con editor</button>';
} else if (p.precioPersonalizado) {
return '<button type="button" class="editor-badge also-badge' + proCls + '" data-features="' + p.features.join(';') + '" data-also-price="' + formatPrice(p.precioPersonalizado) + '">🎨 Hay editor</button>';
}
return '';
}
function appendGridSection(container, list){
if (!list.length) return;
var grid = document.createElement('div');
grid.className = 'grid';
list.forEach(function(p, i){
var isFree = catalogMode !== 'personalizado' && p.precioNoPersonalizado === 0;
var priceShown = (catalogMode === 'personalizado') ? p.precioPersonalizado : p.precioNoPersonalizado;
var card = document.createElement('div');
card.className = 'card';
var built = buildCardHtml(p, priceShown, isFree, rightBadgeFor(p), thumbIdFor(p));
card.innerHTML = built.html;
grid.appendChild(card);
});
container.appendChild(grid);
}
function shuffleArray(arr){
for (var i = arr.length - 1; i > 0; i--){
var j = Math.floor(Math.random() * (i + 1));
var tmp = arr[i]; arr[i] = arr[j]; arr[j] = tmp;
}
return arr;
}

/* ===================== FILTROS DEL CATALOGO (ocasion, 2D/3D, orden, busqueda) ===================== */
function shownPrice(p){ return catalogMode === 'personalizado' ? p.precioPersonalizado : p.precioNoPersonalizado; }
function baseListForFilters(){
if (catalogMode === 'personalizado') return PRODUCTS.filter(function(p){ return p.precioPersonalizado != null && (!tierFilter || tierIdOf(p.precioPersonalizado) === tierFilter); });
return PRODUCTS.filter(function(p){
if (p.precioNoPersonalizado == null) return false;
if (subTab === 'sinEditor') return p.precioNoPersonalizado > 0;
if (subTab === 'gratis') return p.precioNoPersonalizado === 0;
return true;
});
}
function applyCatFilters(list){
var q = queryText.trim().toLowerCase();
var out = list.filter(function(p){
if (occFilter && p.tag !== occFilter) return false;
if (dimFilter && p.dim !== dimFilter) return false;
if (q && (p.name + ' ' + p.desc + ' ' + p.tag).toLowerCase().indexOf(q) < 0) return false;
return true;
});
if (sortMode === 'asc') out.sort(function(a,b){ return shownPrice(a) - shownPrice(b); });
else if (sortMode === 'desc') out.sort(function(a,b){ return shownPrice(b) - shownPrice(a); });
renderCatFilters(out.length);
return out;
}
var CF_CHEV='<svg class="cf-chev" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg>';
var CF_CHECK='<svg class="cf-ck" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>';
function cfDropdown(id, label, opts, cur){
var curOpt = opts.filter(function(o){ return o[0] === cur; })[0] || opts[0];
var h = '<div class="cf-dd" data-dd="' + id + '"><button type="button" class="cf-dd-btn" aria-haspopup="listbox" aria-expanded="false"><span class="cf-dd-l">' + label + '</span><b>' + curOpt[1] + '</b>' + CF_CHEV + '</button><ul class="cf-dd-list" role="listbox" hidden>';
opts.forEach(function(o){
h += '<li role="option" tabindex="0" data-v="' + o[0] + '" aria-selected="' + (o[0] === cur) + '" class="' + (o[0] === cur ? 'on' : '') + '"><span>' + o[1] + '</span>' + (o[2] != null ? '<small>' + o[2] + '</small>' : '') + CF_CHECK + '</li>';
});
return h + '</ul></div>';
}
function cfCloseAll(except){
document.querySelectorAll('.cf-dd').forEach(function(d){
if (d === except) return;
var l = d.querySelector('.cf-dd-list'), b = d.querySelector('.cf-dd-btn');
if (l) l.hidden = true; if (b) b.setAttribute('aria-expanded', 'false'); d.classList.remove('open');
});
}
var cfBound = false;
function renderCatFilters(count){
var box = document.getElementById('catFilters'); if (!box) return;
var base = baseListForFilters(), occ = {};
base.forEach(function(p){ occ[p.tag] = (occ[p.tag] || 0) + 1; });
var tags = Object.keys(occ).sort(function(a,b){ return occ[b] - occ[a]; });
var occOpts = [['', 'Todas', base.length]];
tags.forEach(function(t){ occOpts.push([t, t, occ[t]]); });
var sortOpts = [['rec', 'Recomendados'], ['asc', 'Precio: menor a mayor'], ['desc', 'Precio: mayor a menor']];
var h = '<div class="cf-bar">';
h += cfDropdown('occ', 'Ocasión', occOpts, occFilter);
h += '<div class="cf-seg" role="group" aria-label="Tipo de animación">';
[['', 'Todos'], ['2D', '2D'], ['3D', '3D']].forEach(function(d){ h += '<button type="button" class="' + (dimFilter === d[0] ? 'on' : '') + '" data-dim="' + d[0] + '">' + d[1] + '</button>'; });
h += '</div>';
h += '<label class="cf-search"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="6.5"/><path d="M16 16l4.5 4.5"/></svg><input type="search" id="cfQ" placeholder="Buscar diseño" value="' + queryText.replace(/"/g, '&quot;') + '" autocomplete="off"></label>';
h += cfDropdown('sort', 'Ordenar', sortOpts, sortMode);
h += '<span class="cf-count" id="cfCount">' + count + (count === 1 ? ' diseño' : ' diseños') + '</span></div>';
var active = document.activeElement && document.activeElement.id === 'cfQ';
box.innerHTML = h;
box.onclick = function(e){
var d = e.target.closest('[data-dim]'); if (d) { dimFilter = d.getAttribute('data-dim'); renderGrid(); return; }
var btn = e.target.closest('.cf-dd-btn');
if (btn) {
var dd = btn.parentNode, list = dd.querySelector('.cf-dd-list'), willOpen = list.hidden;
cfCloseAll(dd); list.hidden = !willOpen; btn.setAttribute('aria-expanded', String(willOpen)); dd.classList.toggle('open', willOpen);
e.stopPropagation(); return;
}
var li = e.target.closest('.cf-dd-list li');
if (li) {
var kind = li.closest('.cf-dd').getAttribute('data-dd'), v = li.getAttribute('data-v');
if (kind === 'occ') occFilter = v; else sortMode = v;
renderGrid();
}
};
box.onkeydown = function(e){
var li = e.target.closest && e.target.closest('.cf-dd-list li');
if (li && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); li.click(); }
};
if (!cfBound) {
cfBound = true;
document.addEventListener('click', function(e){ if (!e.target.closest || !e.target.closest('.cf-dd')) cfCloseAll(); });
document.addEventListener('keydown', function(e){ if (e.key === 'Escape') cfCloseAll(); });
}
var qi = document.getElementById('cfQ');
if (qi) {
var tm; qi.oninput = function(){ clearTimeout(tm); tm = setTimeout(function(){ queryText = qi.value; renderGrid(); var n = document.getElementById('cfQ'); if (n) { n.focus(); n.setSelectionRange(n.value.length, n.value.length); } }, 250); };
if (active) { qi.focus(); qi.setSelectionRange(qi.value.length, qi.value.length); }
}
if (!count) { var g = document.getElementById('grid'); if (g) g.innerHTML = '<div class="cat-empty"><b>No encontramos diseños con esos filtros</b><span>Prueba con otra ocasión o quita la búsqueda.</span><button type="button" class="cf-reset" onclick="occFilter=\'\';dimFilter=\'\';queryText=\'\';renderGrid()">Quitar filtros</button></div>'; }
}
function renderCatPager(total, pages){
var g = document.getElementById('grid'); if (!g) return;
var box = document.getElementById('catPager');
if (!box) { box = document.createElement('nav'); box.id = 'catPager'; box.className = 'cat-pager'; box.setAttribute('aria-label', 'Páginas del catálogo'); g.parentNode.insertBefore(box, g.nextSibling); }
if (pages <= 1) { box.innerHTML = ''; box.style.display = 'none'; return; }
box.style.display = '';
var from = (catPage - 1) * CAT_PAGE_SIZE + 1, to = Math.min(total, catPage * CAT_PAGE_SIZE);
var nums = [];
for (var i = 1; i <= pages; i++) { if (i === 1 || i === pages || Math.abs(i - catPage) <= 1) nums.push(i); else if (nums[nums.length - 1] !== '…') nums.push('…'); }
var h = '<p class="cp-info">Mostrando ' + from + '–' + to + ' de ' + total + ' diseños</p><div class="cp-row">';
h += '<button type="button" class="cp-btn cp-arrow" data-pg="' + (catPage - 1) + '" aria-label="Página anterior"' + (catPage === 1 ? ' disabled' : '') + '>←</button>';
nums.forEach(function(n){ h += n === '…' ? '<span class="cp-dots">…</span>' : '<button type="button" class="cp-btn' + (n === catPage ? ' on' : '') + '" data-pg="' + n + '"' + (n === catPage ? ' aria-current="page"' : '') + '>' + n + '</button>'; });
h += '<button type="button" class="cp-btn cp-arrow" data-pg="' + (catPage + 1) + '" aria-label="Página siguiente"' + (catPage === pages ? ' disabled' : '') + '>→</button></div>';
box.innerHTML = h;
box.onclick = function(e){
var b = e.target.closest('[data-pg]'); if (!b || b.disabled) return;
catPage = +b.getAttribute('data-pg'); renderGrid();
var top = document.getElementById('catFilters'); if (top && top.scrollIntoView) top.scrollIntoView({ behavior: 'smooth', block: 'start' });
};
}
function renderGrid(){
var container = document.getElementById('grid');
container.innerHTML = '';
var list;
if (catalogMode === 'personalizado') {
list = PRODUCTS.filter(function(p){ return p.precioPersonalizado != null && (!tierFilter || tierIdOf(p.precioPersonalizado) === tierFilter); });
list.sort(function(a,b){
var av = (a.ordenPersonalizado === undefined || a.ordenPersonalizado === null) ? 99 : a.ordenPersonalizado;
var bv = (b.ordenPersonalizado === undefined || b.ordenPersonalizado === null) ? 99 : b.ordenPersonalizado;
return av - bv;
});
} else {
var base = PRODUCTS.filter(function(p){ return p.precioNoPersonalizado != null; });
/* en "sin editor" no fijamos el orden: se mezcla cada vez que se abre
la vista, asi ningun producto (ni siquiera los PRO) se queda pegado
siempre arriba quitándole protagonismo al resto. */
shuffleArray(base);
base.sort(function(a,b){ return (b.destacado?1:0) - (a.destacado?1:0); });
if (subTab === 'sinEditor') {
list = base.filter(function(p){ return p.precioNoPersonalizado > 0; });
} else if (subTab === 'gratis') {
list = base.filter(function(p){ return p.precioNoPersonalizado === 0; });
} else {
list = base;
}
}
list = applyCatFilters(list);
/* paginado: 12 diseños por pagina. Si cambia cualquier filtro, vuelve a la pagina 1 */
var pgSig = [catalogMode, subTab, tierFilter, occFilter, dimFilter, queryText, sortMode].join('|');
if (pgSig !== catPageSig) { catPageSig = pgSig; catPage = 1; }
var catTotal = list.length, catPages = Math.max(1, Math.ceil(catTotal / CAT_PAGE_SIZE));
if (catPage > catPages) catPage = catPages;
list = list.slice((catPage - 1) * CAT_PAGE_SIZE, catPage * CAT_PAGE_SIZE);
appendGridSection(container, list);
renderCatPager(catTotal, catPages);
requestAnimationFrame(function(){
initTooltips();
initVideoButtons();
initDetailsButtons();
initPagoButtons();
if (gridObserver) { gridObserver.disconnect(); gridObserver = null; }
var supportsObserver = typeof IntersectionObserver === "function";
if (supportsObserver) {
gridObserver = new IntersectionObserver(function(entries){
entries.forEach(function(entry){
var el = entry.target;
var kind = el.getAttribute('data-preview-kind');
var isThree = kind && (kind.indexOf('three-') === 0 || kind.indexOf('frame-') === 0);
if (entry.isIntersecting) {
if (el.getAttribute('data-preview-active') !== '1') {
startPreview(kind, el.id);
el.setAttribute('data-preview-active', '1');
}
if (!isThree) {
/* las 2D son livianas (SVG, sin WebGL): arrancan una vez y listo */
gridObserver.unobserve(el);
}
} else if (isThree && el.getAttribute('data-preview-active') === '1') {
/* se fue de pantalla: apaga el contexto WebGL reemplazando el canvas por
uno nuevo y vacio, para liberar memoria en celulares. Al volver a
entrar en pantalla se vuelve a armar desde cero, mas abajo. */
var freshCanvas = document.createElement(kind.indexOf('frame-') === 0 ? 'div' : 'canvas');
if (kind.indexOf('frame-') === 0) freshCanvas.className = 'thumb2d';
freshCanvas.id = el.id;
freshCanvas.setAttribute('data-preview-kind', kind);
if (el.parentNode) el.parentNode.replaceChild(freshCanvas, el);
gridObserver.unobserve(el);
gridObserver.observe(freshCanvas);
}
});
}, { root: null, rootMargin: '250px 0px', threshold: 0.01 });
}
list.forEach(function(p){
var tId = thumbIdFor(p);
var thumbEl = document.getElementById(tId);
if (thumbEl) {
if (supportsObserver) {
thumbEl.setAttribute('data-preview-kind', previewKindFor(p));
gridObserver.observe(thumbEl);
} else {
/* navegador muy viejo sin soporte: arranca todo de una, como antes */
startPreview(previewKindFor(p), tId);
}
}
if (p.id === 'flores-amarillas-3d') {
var overlayEl = document.getElementById('introOverlay-' + tId);
if (overlayEl) {
overlayEl.addEventListener('click', function(){
overlayEl.classList.add('hide');
});
setTimeout(function(){ overlayEl.classList.add('hide'); }, 3200);
}
}
});
});
}
/* ===================== MODAL "QUE INCLUYE" ===================== */
/* Arma el contenido del modal segun si, en la vista actual, el producto
tiene editor disponible o no. Reutiliza p.features (lo que se puede
personalizar) cuando hay editor; si no hay editor, usa una descripcion
generica basada en p.desc y p.dim, sin inventar personalizacion que no
existe. */
function detailsContentFor(p, isFree){
/* antes: "editorAqui" se activaba tambien cuando el producto tenia
version con editor en OTRO lado del catalogo, aunque se lo estuviera
viendo desde la seccion "sin editor" — por eso mostraba el contenido
de editor donde no correspondia. Ahora depende solo de la seccion en
la que el usuario esta parado ahora mismo. */
var editorAqui = (catalogMode === 'personalizado');
if (editorAqui && p.features && p.features.length) {
var nota = (p.precioNoPersonalizado != null)
? '🔓 ¿Prefieres algo ya armado y más barato? También existe sin editor, tal como está, por ' + formatPrice(p.precioNoPersonalizado) + '.'
: null;
return {
intro: 'No es un video armado por otro: es TU regalo, con tu foto y tu frase, abriéndose frente a esa personita especial 💫',
heading: '✏️ Con el Editor Link Emocional lo haces 100% tuyo',
items: p.features,
closing: 'Lo editas las veces que quieras hasta que quede perfecto. Recién cuando estés conforme, se genera tu HTML final — listo para enviar.',
note: nota
};
}
var itemsBase = (p.highlights && p.highlights.length) ? p.highlights.slice() : [
'Animación ' + p.dim + ' profesional, exactamente igual a la vista previa y al video — sin sorpresas',
'Mensaje y estilo ya armados por nosotros, pensados para emocionar'
];
itemsBase.push('Se guarda para siempre — lo puede reabrir todas las veces que quiera, como un recuerdo');
var notaSinEditor;
if (isFree) {
/* los productos gratis no se pagan: en vez de mostrar medios de pago
o la nota de upgrade, se explica como reclamarlo */
notaSinEditor = '🎁 Para tenerlo gratis: sigue todas nuestras redes sociales (TikTok, Instagram y Facebook) y mándanos la captura por WhatsApp al pedirlo.';
} else {
notaSinEditor = (p.precioPersonalizado != null)
? '🎨 ¿Quieres personalizarlo? Existe la versión CON Editor Link Emocional por ' + formatPrice(p.precioPersonalizado) + ' — eliges colores, fotos y frases antes de enviarlo.'
: '💌 ¿Quieres sumarle un nombre o una fecha especial? Escríbenos por WhatsApp al pedirlo y lo coordinamos.';
}
return {
intro: 'Esta versión ya viene hecha y lista tal cual la ves en la vista previa y el video — no tiene el Editor Link Emocional, no se personaliza.',
heading: '🎁 Así llega, listo para sorprender',
items: itemsBase,
closing: null,
note: notaSinEditor
};
}
/* ===================== VISTA DE DETALLE (pantalla completa, no popup) ===================== */
var detalleThumbId = 'detalleThumb';
var detalleActivePreviewKind = null;
/* libera el contexto WebGL de la preview 3D de la vista de detalle
al salir, igual que hace el observer del grid al perder de vista una tarjeta */
function teardownDetallePreview(){
if (detalleActivePreviewKind && (detalleActivePreviewKind.indexOf('three-') === 0 || detalleActivePreviewKind.indexOf('frame-') === 0)) {
var el = document.getElementById(detalleThumbId);
if (el && el.parentNode) {
var fresh = document.createElement(detalleActivePreviewKind.indexOf('frame-') === 0 ? 'div' : 'canvas');
if (detalleActivePreviewKind.indexOf('frame-') === 0) fresh.className = 'thumb2d';
fresh.id = detalleThumbId;
el.parentNode.replaceChild(fresh, el);
}
}
detalleActivePreviewKind = null;
}
function openDetailsView(p){
teardownDetallePreview();
var isFree = catalogMode !== 'personalizado' && p.precioNoPersonalizado === 0;
var c = detailsContentFor(p, isFree);
var priceShown = (catalogMode === 'personalizado') ? p.precioPersonalizado : p.precioNoPersonalizado;
document.getElementById('detalleTag').textContent = p.tag;
document.getElementById('detalleDim').textContent = p.dim;
document.getElementById('detalleTitulo').textContent = p.name;
document.getElementById('detallePrice').innerHTML = isFree ? 'Gratis 🎁' : formatPrice(priceShown);
document.getElementById('detallePrice').className = 'detalle-price' + (isFree ? ' gratis' : '');
document.getElementById('detalleDesc').textContent = p.desc;
document.getElementById('detalleIntro').textContent = c.intro;
document.getElementById('detalleHeading').textContent = c.heading.replace(/^[^A-Za-zÁÉÍÓÚÑ¿¡]+/,'');
var list = document.getElementById('detalleList');
list.innerHTML = '';
c.items.forEach(function(f){
var li = document.createElement('li');
li.textContent = f;
list.appendChild(li);
});
var closingEl = document.getElementById('detalleClosing');
if (c.closing) { closingEl.style.display = 'block'; closingEl.textContent = c.closing; }
else { closingEl.style.display = 'none'; }
var noteEl = document.getElementById('detalleNote');
if (c.note) { noteEl.style.display = 'block'; noteEl.textContent = c.note.replace(/^[^A-Za-zÁÉÍÓÚÑ¿¡]+/,''); }
else { noteEl.style.display = 'none'; }
var waMsg = encodeURIComponent('Hola! Me interesa el diseño "' + p.name + '" 💗');
var waHref = 'https://wa.me/' + WHATSAPP_NUMBER + '?text=' + waMsg;
var pedirLabel = isFree ? 'Escríbenos' : 'Pedir';
/* --- Link Emocional: boton "Crear mi pagina" (sistema de paginas con vencimiento) --- */
var leSlug = (p.preview && p.preview.indexOf('frame-') === 0) ? p.preview.slice(6) : null;
var leCrear = (leSlug && catalogMode === 'personalizado' && window.LE_TEMPLATE_SLUGS && window.LE_TEMPLATE_SLUGS.indexOf(leSlug) >= 0)
? '<a class="le-crear" href="crear.html?t=' + leSlug + '">✨ Crear mi página gratis · 16 h</a>' : '';
document.getElementById('detalleActions').innerHTML = leCrear +
'<div class="detalle-actions-main">' +
'<button type="button" class="btn btn-video" data-product-id="' + p.id + '">Ver Video</button>' +
'<a class="btn whatsapp" href="' + waHref + '" target="_blank">' + WHATSAPP_SVG + pedirLabel + '</a>' +
'</div>' +
paymentRowHtml(p, isFree);
initVideoButtons();
initPagoButtons();
/* la vista tiene que estar visible ANTES de armar el preview 3D: si el
canvas se crea mientras el contenedor esta en display:none, Three.js lo
mide con ancho/alto 0 y queda todo negro */
document.getElementById('viewCatalogo').style.display = 'none';
document.getElementById('viewDetalle').style.display = 'block';
window.scrollTo(0, 0);
/* preview en vivo, la misma animacion que ya se usa en la tarjeta */
var kind = previewKindFor(p);
var isThree = kind.indexOf('three-') === 0;
var existing = document.getElementById(detalleThumbId);
if (existing) existing.remove();
var el = isThree ? document.createElement('canvas') : document.createElement('div');
el.id = detalleThumbId;
if (!isThree) el.className = 'thumb2d';
document.getElementById('detalleThumbWrap').appendChild(el);
startPreview(kind, detalleThumbId);
detalleActivePreviewKind = kind;
}
function closeDetailView(){
teardownDetallePreview();
document.getElementById('viewDetalle').style.display = 'none';
document.getElementById('viewCatalogo').style.display = 'block';
window.scrollTo(0, 0);
}
function initDetailsButtons(){
document.querySelectorAll('.btn-details').forEach(function(btn){
btn.addEventListener('click', function(e){
e.stopPropagation();
var id = btn.getAttribute('data-product-id');
var product = PRODUCTS.filter(function(p){ return p.id === id; })[0];
if (product) openDetailsView(product);
});
});
}
function initVideoButtons(){
document.querySelectorAll('.btn-video').forEach(function(btn){
btn.addEventListener('click', function(e){
e.stopPropagation();
var id = btn.getAttribute('data-product-id');
var product = PRODUCTS.filter(function(p){ return p.id === id; })[0];
if (product && product.videoUrl) {
window.open(product.videoUrl, '_blank');
} else {
showToast('Pronto se publicará el video en nuestras redes sociales 🎥', '🎬');
}
});
});
}
(function(){
var canvas = document.getElementById("stars");
var ctx = canvas.getContext("2d");
var stars = [];
function resize(){ canvas.width = window.innerWidth; canvas.height = window.innerHeight; }
function build(){
stars = [];
var count = Math.floor((window.innerWidth * window.innerHeight) / 9000);
for (var i = 0; i < count; i++) {
var angle = Math.random()*Math.PI*2;
var speed = Math.random()*0.06 + 0.015;
stars.push({
x: Math.random()*canvas.width,
y: Math.random()*canvas.height,
r: Math.random()*1.4+0.3,
a: Math.random()*0.6+0.2,
s: Math.random()*0.015+0.005,
vx: Math.cos(angle)*speed,
vy: Math.sin(angle)*speed
});
}
}
function draw(){
ctx.clearRect(0, 0, canvas.width, canvas.height);
stars.forEach(function(st){
st.a += st.s;
st.x += st.vx;
st.y += st.vy;
if (st.x < -5) st.x = canvas.width + 5;
if (st.x > canvas.width + 5) st.x = -5;
if (st.y < -5) st.y = canvas.height + 5;
if (st.y > canvas.height + 5) st.y = -5;
var op = 0.35 + 0.35 * Math.sin(st.a);
ctx.beginPath();
ctx.arc(st.x, st.y, st.r, 0, Math.PI * 2);
ctx.fillStyle = "rgba(180,255,240," + op + ")";
ctx.fill();
});
requestAnimationFrame(draw);
}
window.addEventListener("resize", function(){ resize(); build(); });
resize(); build(); draw();
})();
function initTooltips(){
var tooltip = document.getElementById("sharedTooltip");
if (!tooltip) {
tooltip = document.createElement("div");
tooltip.id = "sharedTooltip";
tooltip.innerHTML = '<span class="tooltip-title">Qué se puede personalizar</span><span class="tooltip-price" id="tooltipPrice" style="display:none;"></span><ul></ul>';
document.body.appendChild(tooltip);
}
var tooltipList = tooltip.querySelector("ul");
var tooltipPrice = tooltip.querySelector("#tooltipPrice");
var currentBadge = null;
function closeTooltip(){
tooltip.classList.remove("open");
currentBadge = null;
}
/* recalcula la posicion del tooltip respecto a su badge */
function positionTooltip(){
if (!currentBadge) return;
var rect = currentBadge.getBoundingClientRect();
var tw = tooltip.offsetWidth, th = tooltip.offsetHeight;
var left = rect.right - tw;
left = Math.max(8, Math.min(left, window.innerWidth - tw - 8));
var top = rect.bottom + 8;
if (top + th > window.innerHeight - 8) top = Math.max(8, rect.top - th - 8);
tooltip.style.left = left + "px";
tooltip.style.top = top + "px";
}
function openTooltipFor(badge){
var featuresAttr = badge.getAttribute("data-features") || "";
var features = featuresAttr.split(";").map(function(s){ return s.trim(); }).filter(Boolean);
tooltipList.innerHTML = "";
features.forEach(function(f){
var li = document.createElement("li");
li.textContent = f;
tooltipList.appendChild(li);
});
var alsoPrice = badge.getAttribute("data-also-price");
if (alsoPrice) {
tooltipPrice.style.display = "block";
tooltipPrice.textContent = "Versión con editor: " + alsoPrice;
} else {
tooltipPrice.style.display = "none";
}
tooltip.scrollTop = 0;
currentBadge = badge;
positionTooltip();
tooltip.classList.add("open");
}
document.querySelectorAll(".editor-badge").forEach(function(badge){
badge.addEventListener("click", function(e){
e.stopPropagation();
if (currentBadge === badge && tooltip.classList.contains("open")) {
closeTooltip();
return;
}
openTooltipFor(badge);
});
});
tooltip.addEventListener("click", function(e){ e.stopPropagation(); });
/* initTooltips() corre de nuevo en cada render del grid, pero el tooltip es siempre
el mismo elemento. Guardamos las funciones actuales en el propio elemento y
registramos los listeners globales una sola vez, para que no se dupliquen ni
queden apuntando a una version vieja. */
tooltip._close = closeTooltip;
tooltip._reposition = positionTooltip;
tooltip._hasBadge = function(){ return !!currentBadge; };
tooltip._badgeRect = function(){ return currentBadge ? currentBadge.getBoundingClientRect() : null; };
if (!tooltip._globalsBound) {
tooltip._globalsBound = true;
document.addEventListener("click", function(){ tooltip._close(); });
window.addEventListener("scroll", function(e){
/* si el scroll ocurre dentro del propio tooltip no lo cerramos:
el usuario esta leyendo la lista */
if (e.target === tooltip || (e.target.nodeType === 1 && tooltip.contains(e.target))) return;
if (!tooltip._hasBadge()) return;
/* si el badge se fue de pantalla cerramos; si no, el tooltip lo sigue */
var r = tooltip._badgeRect();
if (!r || r.bottom < 0 || r.top > window.innerHeight) { tooltip._close(); return; }
tooltip._reposition();
}, true);
window.addEventListener("resize", function(){ tooltip._close(); });
}
}
