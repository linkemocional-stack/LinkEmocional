/* Linky: contenido del asistente de Link Emocional (ideas, guías y respuestas). */
window.LINKY_DATA = (function () {
var D = {};

/* ---------------- motivos: ideas de mensajes ---------------- */
D.motivos = [
{id:"cumple",n:"Cumpleaños",rom:true,w:"cumple cumpleanos cumpleaños feliz cumple festejo nacimiento natalicio",
 a:["{n}Feliz cumpleaños.","{n}Hoy el mundo celebra que naciste.","{n}Hoy es tu día y quería que lo sintieras en todo.","{n}Un año más, y yo con más motivos para agradecer que existas.","{n}Hoy te toca a ti brillar.","{n}Cumplir años contigo cerca es mi parte favorita del calendario."],
 c:["Ojalá este año te devuelva todo lo bueno que le das a los demás.","Que se cumplan los deseos que pediste y también los que no te animaste a decir.","Gracias por ser de esas personas que hacen más bonito cualquier lugar.","Mereces un año lleno de risas, calma y sorpresas lindas.","Que no te falte nunca gente que te quiera como yo, aunque yo sea difícil de superar.","Me encanta quien eres y quien estás llegando a ser.","Que cada día de este nuevo año tenga al menos un motivo para sonreír.","Hay personas que hacen el mundo mejor solo por existir, y tú eres una de ellas."],
 z:["Pide un deseo, sopla fuerte y que se cumpla.","Que este día sea tan especial como tú.","A disfrutarlo, que solo se cumple una vez al año.","Te quiero celebrar siempre.","Con todo mi cariño, hoy y todos los días.","Que sea el mejor año hasta ahora."],
 m:["Hoy es tu día","Un año más de ti","Feliz cumple","Pide un deseo","Que lo celebres a lo grande","Hoy brillas tú","Tu día, tus reglas","Contigo cada año es mejor","Un brindis por ti","Te mereces todo"]},
{id:"aniversario",n:"Aniversario",rom:true,w:"aniversario meses mesiversario años juntos pareja novios cumpliendo",
 a:["{n}Hoy celebramos lo que somos.","{n}Feliz aniversario.","{n}Otro capítulo más de nuestra historia.","{n}Si tuviera que volver a elegir, te elegiría otra vez.","{n}Hoy se cumple otro tiempo a tu lado y lo agradezco.","{n}Cuánto hemos recorrido juntos."],
 c:["Gracias por quedarte en los días buenos y por abrazarme en los difíciles.","Contigo aprendí que el amor también es calma, risa y estar ahí.","Cada recuerdo contigo es mi favorito, y los que faltan prometen más.","Me gusta nuestra forma de querernos: simple, sincera y con mucho hogar.","Si pudiera guardar un momento, guardaría cualquiera de los que viví contigo.","Eres mi casualidad más bonita y mi decisión más acertada.","Lo mejor de nuestra historia es que todavía nos quedan páginas por escribir.","Gracias por crecer conmigo, por apoyarme y por no soltarme."],
 z:["Por muchos más juntos.","Te amo hoy más que ayer, y menos que mañana.","Sigamos escribiendo esta historia.","Gracias por ser mi lugar favorito.","Aquí estoy, y aquí me quedo.","Feliz aniversario, mi amor."],
 m:["Nuestra historia","Un año más de nosotros","Juntos desde siempre","Lo que somos","Contigo, todo","Por muchos más","Mi lugar favorito","Gracias por elegirme","Aniversario de los dos","Lo nuestro es lo mejor"]},
{id:"teamo",n:"Declarar mi amor / Te quiero",rom:true,w:"te amo te quiero amor declaracion declarar sorpresa romantica enamorado enamorada pareja cariño",
 a:["{n}Tengo algo que decirte.","{n}No necesito una fecha especial para recordártelo.","{n}Hay cosas que se sienten más de lo que se dicen, pero lo intento.","{n}Quería que lo leyeras con calma.","{n}Esto es para ti, solo para ti.","{n}Pensé mucho cómo decirlo y al final lo más simple es lo más cierto."],
 c:["Me haces feliz de una forma tranquila, de esas que no hacen ruido pero lo llenan todo.","Contigo hasta lo cotidiano se vuelve especial.","Me gusta cómo te ríes, cómo me miras y cómo me haces sentir en casa.","Cuando algo bueno me pasa, tú eres la primera persona a la que quiero contárselo.","No sé en qué momento te volviste tan importante, pero aquí estás, en todo lo que me importa.","Gracias por hacerme querer ser mejor persona.","Contigo aprendí que el amor es hacerse compañía, incluso en silencio.","Eres mi pensamiento favorito del día."],
 z:["Te quiero. Así de simple y así de enorme.","Gracias por existir en mi vida.","Eres lo mejor que me ha pasado.","Y esto es solo una parte de lo que siento.","Contigo todo, siempre.","Te quiero muchísimo."],
 m:["Te quiero","Eres mi favorito","Mi lugar seguro","Pienso en ti","Contigo es mejor","Mi persona favorita","Algo para ti","Gracias por ser tú","Me haces feliz","Para mi persona especial"]},
{id:"perdon",n:"Pedir perdón",rom:true,w:"perdon perdoname disculpa disculpas lo siento error arreglar contentar reconciliar",
 a:["{n}Antes que nada, perdóname.","{n}Sé que me equivoqué.","{n}Te debo una disculpa sincera.","{n}No quiero justificarme, quiero pedirte perdón.","{n}Hoy no vengo con excusas.","{n}Me duele haberte hecho sentir mal."],
 c:["Entiendo cómo te sentiste y quiero hacerlo mejor.","Valoro demasiado lo que tenemos como para dejar que esto se quede así.","Aprendí de lo que pasó y no quiero repetirlo.","No hay nada que me importe más que tu tranquilidad.","Si me das la oportunidad, quiero demostrarte con hechos que puedo cambiar.","Tú mereces cariño, respeto y paciencia, y eso quiero darte.","Me hacen falta tu risa y nuestra complicidad.","Me importas muchísimo, y por eso me animo a decirlo."],
 z:["Perdóname, de verdad.","Cuando estés lista o listo, aquí estaré.","Gracias por escucharme.","Te quiero, y quiero arreglarlo.","Dame la oportunidad de demostrártelo.","Con todo mi respeto y mi cariño."],
 m:["Perdóname","Lo siento de verdad","Quiero arreglarlo","Me equivoqué","Te debo una disculpa","Dame otra oportunidad","Importas mucho","Hablemos","Hacerlo mejor","Volver a sonreír juntos"]},
{id:"mama",n:"Mamá",rom:false,w:"mama mamá madre dia de la madre mami mamita ma",
 a:["{n}Mamá, gracias.","{n}Hoy quiero decirte lo que a veces no digo.","{n}Para la mujer que me dio todo.","{n}Si algo bueno hay en mí, lo aprendí de ti.","{n}Mamá, te escribo con todo el cariño del mundo.","{n}Feliz día, mamá."],
 c:["Gracias por tus cuidados, tus consejos y tu paciencia infinita.","Eres mi ejemplo de fortaleza, de ternura y de entrega.","Nada se compara con tu abrazo cuando todo se siente difícil.","Cada sacrificio tuyo lo llevo en el corazón y lo valoro más de lo que imaginas.","Contigo aprendí que el amor se demuestra con hechos de todos los días.","Eres mi lugar seguro y mi mayor orgullo.","Gracias por creer en mí incluso cuando yo dudaba.","Ojalá pueda devolverte aunque sea un poquito de todo lo que me has dado."],
 z:["Te quiero con todo mi corazón.","Eres la mejor mamá del mundo.","Gracias por todo, siempre.","Tu hijo o hija que te adora.","Te amo, mamá.","Gracias por ser mi mamá."],
 m:["Gracias, mamá","Para la mejor mamá","Mi lugar seguro","Todo te lo debo a ti","Eres mi ejemplo","Te quiero, mami","Mi mayor orgullo","Tu abrazo lo cura todo","Mamá, eres lo máximo","Feliz día, mamá"]},
{id:"papa",n:"Papá",rom:false,w:"papa papá padre dia del padre papi papito pa",
 a:["{n}Papá, gracias.","{n}Hoy quiero decirte lo que a veces me cuesta decir.","{n}Para mi primer héroe.","{n}Feliz día, papá.","{n}Papá, aprendí de ti más de lo que crees.","{n}Si hoy soy quien soy, es en buena parte gracias a ti."],
 c:["Gracias por tu esfuerzo, por tus consejos y por estar siempre presente.","Eres mi ejemplo de trabajo, de responsabilidad y de valentía.","Aunque no siempre lo diga, valoro todo lo que haces por nosotros.","Me enseñaste a levantarme y a seguir, aunque cueste.","Tu apoyo en silencio ha sido mi mayor fuerza.","Cuando necesito un consejo, sé que tu mejor respuesta es tu experiencia.","Ojalá algún día pueda ser tan fuerte y tan bueno como tú.","Admiro la persona que eres y lo que has construido."],
 z:["Te quiero mucho, papá.","Gracias por todo, siempre.","Eres el mejor papá.","Con todo mi cariño y mi respeto.","Tu hijo o hija que te admira.","Feliz día, héroe."],
 m:["Gracias, papá","Para el mejor papá","Mi primer héroe","Tu ejemplo me guía","Eres mi orgullo","Te quiero, papi","Siempre contigo","Papá, eres grande","Feliz día, papá","Un abrazo enorme"]},
{id:"amistad",n:"Amistad",rom:false,w:"amigo amiga amistad mejor amigo mejor amiga amigos hermanos compañero",
 a:["{n}Para mi persona favorita para reír.","{n}Quería agradecerte por ser mi amigo o amiga.","{n}Hay amistades que se sienten como familia.","{n}Contigo todo es más divertido.","{n}Gracias por estar, siempre.","{n}Hoy es día de recordarte lo mucho que vales."],
 c:["Gracias por escucharme sin juzgar y por reírte de mis tonterías.","Contigo aprendí que los buenos amigos se quedan cuando todo se complica.","Me encanta que podamos hablar de todo o de nada y pasarla increíble.","En los días malos, tu mensaje ha sido justo lo que necesitaba.","Gracias por celebrar mis logros como si fueran tuyos.","No cambiaría ni una de nuestras locuras.","Eres de esas personas que uno agradece haber encontrado.","Contar contigo es de las mejores cosas que me ha pasado."],
 z:["Cuenta conmigo siempre.","Por todas las historias que nos faltan.","Gracias por ser tú.","Te quiero un montón, amigo o amiga.","Esto no se acaba nunca.","Eres lo máximo."],
 m:["Mi mejor amigo","Gracias por estar","Contigo todo es mejor","Amigos de verdad","Para mi cómplice","Eres de la familia","Siempre juntos","Por más locuras","Cuenta conmigo","Mi persona favorita"]},
{id:"gracias",n:"Agradecer",rom:false,w:"gracias agradecer agradecimiento reconocer profesor maestra jefe ayuda favor",
 a:["{n}Quería darte las gracias.","{n}Hay cosas que no se pagan, solo se agradecen.","{n}Gracias de corazón.","{n}Hoy quiero reconocer lo que hiciste por mí.","{n}No sé si te lo dije lo suficiente: gracias.","{n}Mereces que alguien te lo diga en voz alta: gracias."],
 c:["Tu ayuda llegó justo cuando más la necesitaba.","Valoro mucho tu tiempo, tu paciencia y tu forma de tratar a los demás.","Pequeños gestos como los tuyos cambian días enteros.","Gracias por confiar en mí y por apoyarme sin pedir nada a cambio.","Lo que hiciste dejó una huella que no voy a olvidar.","Eres de esas personas que hacen más fácil el camino a los demás.","Gracias por enseñarme, por guiarme y por creer en mí.","Ojalá la vida te devuelva todo lo bueno que repartes."],
 z:["Gracias, de verdad.","Cuenta conmigo para lo que necesites.","Con aprecio y gratitud.","Siempre te lo agradeceré.","Gracias por tanto.","Con todo mi cariño."],
 m:["Gracias de corazón","Gracias por tanto","Siempre lo recordaré","Cuánto agradezco","Una huella en mí","Gracias por creer en mí","Gracias por estar","Tu ayuda valió oro","Gracias por todo","Con gratitud"]},
{id:"extrano",n:"Extrañar / Distancia",rom:true,w:"extraño extrano extrañar distancia lejos larga distancia viaje ausencia falta",
 a:["{n}Te extraño.","{n}La distancia es solo un número, pero cómo pesa.","{n}Hoy te pensé más de lo normal.","{n}Hay días en que la distancia se siente más.","{n}Aunque no estés aquí, estás en todo.","{n}Tengo ganas de abrazarte."],
 c:["Cuento los días para volver a verte.","Cada mensaje tuyo me acerca un poco más.","Me acostumbré a tu voz, a tu risa, a tu forma de estar, y ahora me falta.","No hay kilómetros que puedan con lo que sentimos.","Lo bueno es que, cuando nos veamos, será como si nunca nos hubiéramos separado.","Pienso en nuestro próximo abrazo como el mejor regalo.","La distancia nos enseña cuánto valemos el uno para el otro.","Mientras tanto, te llevo conmigo a todas partes."],
 z:["Falta menos para vernos.","Te espero, siempre.","Pronto estaremos juntos.","Eres mi lugar, estés donde estés.","Un abrazo enorme hasta entonces.","Te quiero, aunque estemos lejos."],
 m:["Te extraño","Falta menos","Pronto juntos","Aunque estés lejos","Cuento los días","Distancia no es olvido","Un abrazo enorme","Estás en mi mente","Nos veremos pronto","Te llevo conmigo"]},
{id:"navidad",n:"Navidad",rom:true,w:"navidad navideño navideña noche buena nochebuena fiestas diciembre regalo posada",
 a:["{n}Feliz Navidad.","{n}Llegó la época más linda del año.","{n}Que esta noche esté llena de luz.","{n}En estas fiestas quería acordarme de ti.","{n}Cada luz de estas fiestas me recuerda a ti.","{n}Navidad es compañía, y la tuya vale mucho."],
 c:["Que no falte la mesa llena, la casa tibia ni las risas.","Ojalá sientas todo el cariño que hay en estos días.","Deseo que el nuevo año te abrace con salud, paz y alegría.","Para mí el mejor regalo es poder compartir esto contigo.","Gracias por hacer que estas fiestas sean más especiales.","Que la ilusión de esta noche te dure todo el año.","Que cada deseo que pidas se acerque un poquito más.","Que la magia de la Navidad te encuentre donde estés."],
 z:["Feliz Navidad.","Con mucho cariño en estas fiestas.","Que la pases hermoso.","Brindo por nosotros.","Que sea una noche inolvidable.","Felices fiestas."],
 m:["Feliz Navidad","La magia de Navidad","Luz para ti","Con cariño, en Navidad","Mi mejor regalo eres tú","Una noche especial","Felices fiestas","Que no falte la ilusión","Navidad contigo","Deseos de paz"]},
{id:"propuesta",n:"Pedir noviazgo o matrimonio",rom:true,w:"propuesta pedir noviazgo novia novio casarse casamiento matrimonio compromiso pedir mano quieres ser mi",
 a:["{n}Tengo una pregunta importante.","{n}Esto lo pensé muchísimo.","{n}Quiero decirte algo que viene del corazón.","{n}Contigo todo se siente tan bien que quiero dar un paso más.","{n}Hoy quiero preguntarte algo.","{n}No sé si hay un momento perfecto, pero este me parece el indicado."],
 c:["Me gusta quien soy cuando estoy contigo.","Quiero compartir mis días buenos y también los difíciles a tu lado.","Imagino mi futuro y siempre apareces en él.","Contigo descubrí lo que es sentirse en casa.","Prometo cuidarte, escucharte y reírme contigo hasta de lo más tonto.","Quiero seguir conociéndote y quedarme en tu vida.","Eres la persona con la que quiero compartir los planes y los sueños.","Todo lo que quiero está en cómo me haces sentir."],
 z:["¿Quieres ser mi pareja?","¿Quieres casarte conmigo?","¿Me das la oportunidad de quererte todos los días?","Te lo pregunto con el corazón: ¿aceptas?","¿Seguimos juntos escribiendo esta historia?","¿Quieres caminar la vida conmigo?"],
 m:["Una pregunta","¿Quieres?","Algo importante","Quiero un futuro contigo","Te elijo a ti","¿Me das el sí?","Contigo quiero más","Mi mejor decisión","Un paso más contigo","Di que sí"]},
{id:"graduacion",n:"Graduación / Logros",rom:false,w:"graduacion graduación logro felicitar felicitaciones titulo egreso ascenso trabajo meta triunfo",
 a:["{n}Felicidades.","{n}Lo lograste.","{n}Qué orgullo verte llegar hasta aquí.","{n}Este momento es tuyo.","{n}Todo el esfuerzo valió la pena.","{n}Hoy se cumple lo que tanto soñaste."],
 c:["Detrás de este logro hay noches largas, constancia y mucha valentía.","Nadie merece más este momento que tú.","Eres prueba de que con esfuerzo y fe los sueños se hacen realidad.","Gracias por inspirarnos con tu dedicación.","Esto es solo el comienzo de todo lo bueno que viene.","Cada reto que superaste te trajo hasta aquí.","Celebro contigo cada paso que diste para lograrlo.","Que este título sea la puerta a todo lo que sueñas."],
 z:["Felicitaciones, campeón o campeona.","A seguir alcanzando metas.","Qué orgullo tenerte cerca.","Brindemos por ti.","Vamos por más.","Eres increíble."],
 m:["Lo lograste","Felicidades","Orgullo total","Sueño cumplido","El esfuerzo valió","Vamos por más","Gran logro","Hoy brillas","Meta alcanzada","Eres increíble"]},
{id:"anonuevo",n:"Año Nuevo",rom:true,w:"año nuevo ano nuevo fin de año nochevieja propósitos 2027",
 a:["{n}Se acaba un año y empieza otro.","{n}Feliz año nuevo.","{n}Antes de que termine el año quería darte las gracias.","{n}Un nuevo comienzo está por llegar.","{n}Cerremos el año con gratitud.","{n}Este año tuvo algo muy bueno: tú."],
 c:["Gracias por cada momento compartido.","Que el año que viene te regale salud, paz y motivos para celebrar.","Que se cumplan tus propósitos y que no te falte la ilusión.","Dejemos atrás lo que pesó y quedémonos con lo que nos hizo bien.","Me alegra empezar un nuevo ciclo con personas como tú.","Que cada mes traiga algo nuevo para sonreír.","Que lo mejor del año que termina sea apenas el comienzo.","Te deseo todo lo bueno que mereces, y más."],
 z:["Feliz año nuevo.","Que sea un año increíble.","Brindo por lo que viene.","A empezar con el pie derecho.","Con cariño, para todo el año.","Salud, amor y éxito."],
 m:["Feliz año nuevo","Nuevo comienzo","Brindo por ti","Lo mejor está por venir","Cerrando con gratitud","Que este año sea tuyo","Nuevas metas","Un año por escribir","Salud y alegría","A empezar de cero"]},
{id:"animo",n:"Dar ánimo / Apoyo",rom:true,w:"animo ánimo apoyo fuerza tristeza motivar motivacion consuelo mejorate aliento",
 a:["{n}Quería recordarte algo.","{n}Si hoy no es tu mejor día, está bien.","{n}Aquí estoy para ti.","{n}Sé que estás pasando por algo difícil.","{n}No estás solo ni sola.","{n}Un recordatorio rápido: eres más fuerte de lo que crees."],
 c:["Los días difíciles también pasan, y tú ya superaste otros.","Descansar también es avanzar.","Estoy aquí para escucharte, sin prisas ni juicios.","Lo que sientes es válido, y no tienes que poder con todo hoy.","Eres valiente, aunque no te sientas así.","Poco a poco, un paso a la vez, todo se acomoda.","Confío en ti, en tu fuerza y en tu manera de salir adelante.","Cuenta conmigo para lo que necesites."],
 z:["Un abrazo enorme.","Todo va a mejorar.","Aquí estoy, siempre.","Te quiero mucho.","Un paso a la vez.","Respira, que vas bien."],
 m:["Aquí estoy","Todo va a pasar","Eres fuerte","Un paso a la vez","No estás solo","Un abrazo enorme","Confío en ti","Respira","Vas bien","Cuenta conmigo"]}
];

/* ---------------- tonos (aperturas y cierres que se mezclan) ---------------- */
D.tonos = {
 romantico:{n:"Romántico",o:["Si pudiera elegir un lugar favorito, sería a tu lado.","Hay personas que llegan y lo cambian todo.","Me gustas más cada día, y eso ya parece un récord.","Eres mi pensamiento favorito.","Contigo hasta el silencio es bonito.","Si el amor tuviera un nombre, tendría el tuyo.","Mi corazón sabe dónde queda tu casa.","Nunca imaginé que sería tan fácil quererte."],
  z:["Eres mi lugar favorito.","Contigo, siempre.","Mi corazón te elige cada día.","Gracias por ser mi hogar.","Eres lo mejor de mi vida.","Te quiero más de lo que las palabras alcanzan.","Si me preguntan por mi felicidad, digo tu nombre.","Aquí te espero, en cada vida."]},
 divertido:{n:"Divertido",o:["Aviso importante: este mensaje contiene cariño en cantidades peligrosas.","Spoiler: eres de lo mejor que me ha pasado.","Que quede constancia de que lo pensé con calma.","Prometo ser breve, pero nada serio.","Lo que sigue es 100% sincero y 0% copiado de internet.","Atención: se detectó un exceso de cariño.","Advertencia: puede causar sonrisas involuntarias.","Si estás leyendo esto, ya ganaste algo."],
  z:["Fin del mensaje, pero no del cariño.","Puedes agradecerme con un abrazo.","Este mensaje se autodestruye en cuanto sonrías.","Lo firmo con mi puño y mis emojis imaginarios.","Si lloraste, fue por el viento.","Me debes una sonrisa, pago en abrazos.","Gracias por aguantarme, de nada.","Mensaje enviado con éxito, cariño recibido."]},
 emotivo:{n:"Emotivo",o:["Hay cosas que se sienten más de lo que se pueden decir.","A veces las palabras no alcanzan, pero igual lo intento.","Hoy quise parar un momento a agradecer.","Esto sale directo del corazón.","Hay momentos que no se olvidan, y este quiero que sea uno.","Con la voz un poco temblorosa, pero con el alma tranquila.","Me costó encontrar las palabras, pero aquí están.","Hoy me detuve a mirar lo que de verdad importa."],
  z:["Gracias por tanto, de corazón.","Esto lo digo con el alma.","Que nunca te falte amor.","Llevas un lugar muy grande en mí.","Ojalá lo sientas tan fuerte como yo.","Con todo lo que soy.","Gracias por estar, por siempre.","Te llevo conmigo siempre."]}
};

/* ---------------- firmas y despedidas cortas ---------------- */
D.firmas = ["Con cariño","Con todo mi amor","Siempre tuyo","Siempre tuya","Tu persona favorita","Con todo mi corazón","Para siempre","Quien más te quiere","Tu fan número uno","Hecho con amor","Con ternura","Tu cómplice","De parte de alguien que te quiere","Con mucho cariño","Tuyo de corazón","Tuya de corazón","Con gratitud","Con admiración","Un abrazo enorme","Tu amigo de siempre","Tu amiga de siempre","Quien te adora","Con muchísimo cariño","Siempre aquí"];

/* ---------------- guías de escenas (Calendario Pro / Power Link) ---------------- */
D.diasIdeas = [
 "Día 1: el momento en que nos conocimos","Día 2: la foto que más me gusta de los dos","Día 3: una razón por la que te quiero","Día 4: nuestra canción","Día 5: un recuerdo que me hace reír","Día 6: algo que admiro de ti","Día 7: un plan que quiero hacer contigo","Día 8: la primera vez que supe que me gustabas","Día 9: un chiste que solo entendemos nosotros","Día 10: mi lugar favorito contigo","Día 11: lo que más extraño cuando no estás","Día 12: tres cosas que me enseñaste","Día 13: nuestro mejor viaje o salida","Día 14: una carta corta para ti","Día 15: lo que me imagino para nuestro futuro","Día 16: la foto más graciosa de los dos","Día 17: algo que nunca te dije","Día 18: lo que significa tu abrazo","Día 19: una promesa pequeña","Día 20: un recuerdo de cuando éramos nuevos","Día 21: una canción para ti","Día 22: cómo me haces sentir","Día 23: tu manía que más amo","Día 24: algo que quiero que sepas hoy","Día 25: un deseo para los dos","Día 26: un agradecimiento sincero","Día 27: una adivinanza sobre nosotros","Día 28: nuestra comida favorita","Día 29: un sueño que quiero cumplir contigo","Día 30: lo que más espero del año que viene","Día 31: gracias por cada día"
];
D.estructuras = {
 aniversario:["Foto grande de los dos con el título «Nuestra historia»","Carrusel con 4 fotos de momentos distintos","Contador de tiempo juntos (fecha de inicio)","Carta con lo que más valoras de la relación","Botón sorpresa con una promesa para el futuro","Final: «Por muchos más» con corazones"],
 cumple:["Título: «Hoy es tu día» con confeti","Foto de la persona con marco polaroid","Carrusel de recuerdos del año","Texto con tus mejores deseos","Botón sorpresa: «Pide un deseo»","Final con fuegos artificiales y firma"],
 sorpresa:["Texto enigmático: «Tengo algo para ti»","Botón que revela la primera pista","Foto que explica la sorpresa","Contador con la fecha del plan","Mensaje final con los detalles del regalo","Cierre con corazones y firma"],
 declaracion:["Título romántico con efecto de corazones","Foto de los dos, sola, sin texto","Carta corta de lo que sientes","Carrusel de momentos que te hicieron sonreír","Botón: «Toca si quieres saber algo»","Pregunta final: «¿Quieres ser mi pareja?»"],
 perdon:["Título sencillo: «Perdóname»","Carta sincera, sin excusas","Foto de un recuerdo bonito","Lo que aprendiste y vas a cambiar","Botón con una promesa","Cierre con luz suave y firma"],
 mama:["Título: «Gracias, mamá»","Carrusel de fotos de toda la vida","Carta con lo que te enseñó","Un recuerdo de la infancia","Botón sorpresa: «Lo que quiero decirte»","Final con flores y tu firma"],
 amistad:["Título divertido sobre la amistad","Foto grupal o de los dos","Carrusel de las mejores locuras","Carta corta de agradecimiento","Contador: «Amigos desde hace…»","Final con confeti"],
 distancia:["Título: «Te extraño»","Foto del último momento juntos","Contador de cuenta regresiva para verse","Carta con lo que más extrañas","Foto de un plan para cuando se vean","Final: «Falta menos» con estrellas"]
};

/* ---------------- recomendador de diseños por motivo ---------------- */
D.disenos = {
 cumple:["cumple-soplar","nuestro-cine","jardin-de-papel","caja","ultima-hora-te-amo","regalo-caja-carrusel"],
 aniversario:["nuestro-aniversario","anniversary-times","nuestro-mundo","rosa-imperial","nuestra-historia","nuestro-futuro"],
 teamo:["rosa-imperial","teleferico-hasta-ti","nuestro-chat","rosa-eterna-pro","todo-me-lleva-a-ti","corazon-cristal-pro"],
 perdon:["buzon-cartas","ventana-lluvia","frasco-razones","llueve-pienso-en-ti","nuestro-chat","el-libro-de-nosotros"],
 mama:["girasol-eterno-pro","flores-amarillas-pro","jardin-de-papel","tendedero-recuerdos","el-libro-que-cobra-vida","frasco-razones"],
 papa:["frasco-razones","capsula-tiempo","tendedero-recuerdos","buzon-cartas","nuestra-playlist","noticiero-del-amor"],
 amistad:["girasol-eterno-pro","nuestra-playlist","ultima-hora-te-amo","nuestro-videojuego","aventura-8bits","noticiero-del-amor"],
 gracias:["buzon-cartas","frasco-razones","girasol-eterno-pro","capsula-tiempo","flores","nuestra-playlist"],
 extrano:["avion-de-papel","buzon-cartas","teleferico-hasta-ti","tren-hasta-ti","nuestro-cielo","luciernagas"],
 navidad:["nuestro-arbolito","nuestra-bola-de-nieve","nuestra-bola-de-cristal","calendario-magico","calendario-de-sorpresas","cielo-farolillos"],
 propuesta:["rosa-imperial","nuestro-mundo","el-estreno","regalo-caja-carrusel","caja","atrapa-mi-corazon"],
 graduacion:["premios-de-amor","nuestro-futuro","noticiero-del-amor","nuestro-cine","capsula-tiempo","nuestra-playlist"],
 anonuevo:["cielo-farolillos","nuestros-farolillos","linternas-deseo-pro","calendario-magico","nuestro-futuro","capsula-tiempo"],
 animo:["fenix","mi-faro","amanecer-en-la-colina","frasco-razones","contigo-amanece","buzon-cartas"]
};

/* ---------------- guías por tipo de campo ---------------- */
D.tipsCampo = {
 titulo:["Un título corto funciona mejor: entre 2 y 5 palabras.","Evita escribir todo en mayúsculas; se lee mejor con la primera letra grande.","Si dudas, usa el nombre de la persona o una frase que solo ustedes entiendan."],
 mensaje:["Escribe como hablas: lo natural emociona más que lo perfecto.","Cuenta un recuerdo concreto (un lugar, una frase suya) en vez de frases generales.","Párrafos cortos: 2 o 3 frases se leen mejor en el celular.","Termina con algo que mire al futuro: un plan, una promesa o un deseo."],
 foto:["Elige fotos con buena luz y donde se vean sonriendo o abrazados.","Las fotos verticales se ven mejor en el celular.","Mezcla una foto reciente con una de cuando se conocieron.","Si subes varias, que no sean todas iguales: varía lugares y momentos."],
 musica:["Una canción que signifique algo para los dos emociona más que una famosa.","Funcionan canciones de hasta unos 8 minutos; si pesa mucho, se comprime sola.","La música empieza cuando la persona toca la pantalla, así que no se asusta."]
};
return D;
})();
