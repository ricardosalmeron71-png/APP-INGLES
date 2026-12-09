/* =========================================================
   PHRASAL VERBS: datos, repaso espaciado y ejercicios
   Formato de cada fila:
     phrasal|significado|nivel|tipo|tema|ejemplo con [fragmento]|traducción
   tipo: s = separable (turn it off) · i = inseparable (look after him) · n = sin objeto (wake up)
   tema: d día a día · r relaciones · t trabajo y estudio · v viajes · e emociones y salud · c comunicación · m dinero y compras
   ========================================================= */
window.Phrasal = (function () {
  const RAW = `wake up|despertarse|A2|n|d|I [wake up] at seven every day.|Me despierto a las siete todos los días.
get up|levantarse (de la cama)|A2|n|d|She [gets up] early on Mondays.|Ella se levanta temprano los lunes.
turn on|encender|A2|s|d|Can you [turn on] the light, please?|¿Puedes encender la luz, por favor?
turn off|apagar|A2|s|d|Don't forget to [turn off] the TV.|No olvides apagar la tele.
put on|ponerse (ropa)|A2|s|d|[Put on] your jacket, it's cold.|Ponte la chamarra, hace frío.
take off|quitarse (ropa) / despegar|A2|s|d|Please [take off] your shoes.|Por favor quítate los zapatos.
sit down|sentarse|A2|n|d|Please [sit down] and relax.|Por favor siéntate y relájate.
stand up|ponerse de pie|A2|n|d|Everybody [stood up] when the teacher came in.|Todos se pusieron de pie cuando entró el maestro.
come in|entrar / pasar|A2|n|d|[Come in], the door is open.|Pasa, la puerta está abierta.
go out|salir (a divertirse)|A2|n|r|We [went out] for dinner last night.|Salimos a cenar anoche.
come back|regresar|A2|n|v|I will [come back] tomorrow.|Regresaré mañana.
look for|buscar|A2|i|d|I'm [looking for] my keys.|Estoy buscando mis llaves.
look at|mirar|A2|i|d|[Look at] this photo!|¡Mira esta foto!
pick up|recoger / levantar|A2|s|d|I'll [pick up] the kids at three.|Recogeré a los niños a las tres.
fill in|llenar (un formulario)|A2|s|t|Please [fill in] this form.|Por favor llena este formulario.
write down|anotar / apuntar|A2|s|t|[Write down] the new words.|Anota las palabras nuevas.
hurry up|darse prisa|A2|n|d|[Hurry up]! The bus is coming.|¡Apúrate! Ya viene el camión.
grow up|crecer (una persona)|A2|n|r|I [grew up] in a small town.|Crecí en un pueblo pequeño.
try on|probarse (ropa)|A2|s|m|Can I [try on] these jeans?|¿Me puedo probar estos jeans?
throw away|tirar (a la basura)|A2|s|d|Don't [throw away] that box.|No tires esa caja.
clean up|limpiar / ordenar|A2|s|d|Let's [clean up] the kitchen.|Vamos a limpiar la cocina.
get on|subirse (a un transporte)|A2|i|v|We [got on] the train at nine.|Nos subimos al tren a las nueve.
get off|bajarse (de un transporte)|A2|i|v|[Get off] the bus at the next stop.|Bájate del camión en la siguiente parada.
lie down|acostarse (a descansar)|A2|n|e|I need to [lie down] for a while.|Necesito acostarme un rato.
slow down|ir más despacio|A2|n|v|[Slow down], you're driving too fast!|¡Más despacio, vas demasiado rápido!
go away|irse / marcharse|A2|n|d|Please [go away], I'm busy.|Por favor vete, estoy ocupado.
turn up|subir (el volumen)|A2|s|d|[Turn up] the music, I love this song!|¡Sube la música, me encanta esta canción!
turn down|bajar (volumen) / rechazar|B1|s|d|Please [turn down] the volume.|Por favor baja el volumen.
give back|devolver|A2|s|d|I'll [give back] your book tomorrow.|Te devuelvo tu libro mañana.
call back|devolver la llamada|A2|s|c|I'll [call] you [back] later.|Te devuelvo la llamada más tarde.
check in|registrarse (hotel, vuelo)|A2|n|v|We [checked in] at the hotel at noon.|Nos registramos en el hotel al mediodía.
check out|dejar el hotel / revisar|B1|s|v|We have to [check out] before eleven.|Tenemos que dejar el hotel antes de las once.
eat out|comer fuera|A2|n|r|We [eat out] every Friday.|Comemos fuera cada viernes.
dress up|arreglarse / disfrazarse|B1|n|r|She [dressed up] for the party.|Ella se arregló para la fiesta.
give up|rendirse / dejar (un hábito)|B1|s|e|Don't [give up]! You can do it.|¡No te rindas! Tú puedes.
find out|averiguar / enterarse|B1|s|c|I [found out] the truth yesterday.|Me enteré de la verdad ayer.
look after|cuidar|B1|i|r|She [looks after] her little brother.|Ella cuida a su hermano menor.
look up|buscar (en diccionario o internet)|B1|s|t|[Look up] the word in the dictionary.|Busca la palabra en el diccionario.
look forward to|tener ganas de / esperar con ilusión|B1|i|e|I'm [looking forward to] the holidays.|Tengo muchas ganas de que lleguen las vacaciones.
get along with|llevarse bien con|B1|i|r|I [get along with] my coworkers.|Me llevo bien con mis compañeros de trabajo.
run out of|quedarse sin|B1|i|d|We [ran out of] milk.|Nos quedamos sin leche.
set up|montar / instalar / crear|B1|s|t|They [set up] a new company.|Crearon una empresa nueva.
carry on|continuar|B1|n|t|[Carry on], you're doing great.|Sigue, lo estás haciendo muy bien.
go on|continuar / pasar (suceder)|B1|n|c|What's [going on] here?|¿Qué está pasando aquí?
find out about|enterarse de|B1|i|c|How did you [find out about] the party?|¿Cómo te enteraste de la fiesta?
put off|posponer|B1|s|t|Don't [put off] your homework.|No pospongas tu tarea.
call off|cancelar|B1|s|t|They [called off] the meeting.|Cancelaron la reunión.
break down|descomponerse (máquina) / derrumbarse|B1|n|v|My car [broke down] on the highway.|Mi coche se descompuso en la carretera.
break up|terminar (una relación)|B1|n|r|They [broke up] after two years.|Terminaron después de dos años.
make up|inventar / reconciliarse|B1|s|r|He [made up] an excuse.|Él inventó una excusa.
show up|aparecer / llegar|B1|n|r|He didn't [show up] to the party.|Él no llegó a la fiesta.
take care of|cuidar / encargarse de|B1|i|r|I'll [take care of] the dog this weekend.|Yo me encargo del perro este fin de semana.
work out|hacer ejercicio / resolver|B1|n|e|I [work out] three times a week.|Hago ejercicio tres veces por semana.
figure out|entender / resolver|B1|s|t|I can't [figure out] this problem.|No logro resolver este problema.
come up with|ocurrírsele (una idea)|B1|i|t|She [came up with] a great idea.|A ella se le ocurrió una gran idea.
get back|regresar / recuperar|B1|n|v|When did you [get back] from your trip?|¿Cuándo regresaste de tu viaje?
get over|superar / recuperarse de|B1|i|e|It took me months to [get over] the flu.|Me tomó meses recuperarme de la gripe.
go back|regresar (a un lugar)|A2|n|v|I want to [go back] to Spain.|Quiero regresar a España.
hang out|pasar el rato|B1|n|r|We usually [hang out] at the park.|Normalmente pasamos el rato en el parque.
hang up|colgar (el teléfono)|B1|n|c|She [hung up] without saying goodbye.|Ella colgó sin despedirse.
hold on|esperar (un momento)|B1|n|c|[Hold on], I'll get my pen.|Espera, voy por mi pluma.
keep on|seguir (haciendo algo)|B1|i|t|He [kept on] talking.|Él siguió hablando.
let down|decepcionar|B1|s|e|Don't [let] me [down].|No me decepciones.
look out|tener cuidado|B1|n|e|[Look out]! There's a car coming.|¡Cuidado! Viene un coche.
pay back|devolver (dinero)|B1|s|m|I'll [pay] you [back] next week.|Te devuelvo el dinero la próxima semana.
put away|guardar (en su lugar)|B1|s|d|[Put away] your toys, please.|Guarda tus juguetes, por favor.
run away|escaparse / huir|B1|n|e|The dog [ran away] yesterday.|El perro se escapó ayer.
set off|salir (de viaje)|B1|n|v|We [set off] at dawn.|Salimos de viaje al amanecer.
sort out|resolver / organizar|B1|s|t|We need to [sort out] this problem.|Necesitamos resolver este problema.
take after|parecerse a (un familiar)|B1|i|r|She [takes after] her mother.|Ella se parece a su mamá.
think over|pensarlo bien|B1|s|t|I need to [think] it [over].|Necesito pensarlo bien.
turn into|convertirse en|B1|i|d|The caterpillar [turned into] a butterfly.|La oruga se convirtió en mariposa.
use up|gastar por completo|B1|s|m|We [used up] all the paper.|Gastamos todo el papel.
calm down|calmarse|B1|n|e|[Calm down], everything is fine.|Cálmate, todo está bien.
cheer up|animarse / animar a alguien|B1|s|e|[Cheer up]! Tomorrow is another day.|¡Anímate! Mañana es otro día.
cut down on|reducir (el consumo de)|B1|i|e|I'm trying to [cut down on] sugar.|Estoy tratando de reducir el azúcar.
drop off|dejar (a alguien en un lugar)|B1|s|v|Can you [drop] me [off] at the station?|¿Me puedes dejar en la estación?
fall down|caerse|A2|n|e|The baby [fell down] but didn't cry.|El bebé se cayó pero no lloró.
fill up|llenar (por completo)|B1|s|v|[Fill up] the tank, please.|Llene el tanque, por favor.
get together|reunirse|B1|n|r|Let's [get together] on Sunday.|Reunámonos el domingo.
give away|regalar|B1|s|m|She [gave away] her old clothes.|Ella regaló su ropa vieja.
go over|repasar / revisar|B1|i|t|Let's [go over] the lesson again.|Repasemos la lección otra vez.
go through|pasar por (una situación difícil)|B2|i|e|She's [going through] a hard time.|Ella está pasando por un momento difícil.
hand in|entregar (tarea, documento)|B1|s|t|[Hand in] your homework on Friday.|Entreguen su tarea el viernes.
hand out|repartir|B1|s|t|The teacher [handed out] the exams.|El maestro repartió los exámenes.
leave out|omitir / excluir|B1|s|c|Don't [leave out] any details.|No omitas ningún detalle.
log in|iniciar sesión|A2|n|t|[Log in] with your email.|Inicia sesión con tu correo.
log out|cerrar sesión|A2|n|t|Remember to [log out] of your account.|Recuerda cerrar sesión de tu cuenta.
pass away|fallecer|B1|n|e|His grandfather [passed away] last year.|Su abuelo falleció el año pasado.
point out|señalar / hacer notar|B1|s|c|She [pointed out] my mistake.|Ella señaló mi error.
put up with|aguantar / soportar|B2|i|e|I can't [put up with] this noise.|No soporto este ruido.
run into|encontrarse (por casualidad)|B1|i|r|I [ran into] an old friend at the mall.|Me encontré a un viejo amigo en el centro comercial.
save up|ahorrar (para algo)|B1|n|m|I'm [saving up] for a new phone.|Estoy ahorrando para un celular nuevo.
shut up|callarse (informal)|B1|n|c|Please [shut up] and listen.|Por favor cállate y escucha.
sign up|inscribirse|B1|n|t|I [signed up] for an English course.|Me inscribí en un curso de inglés.
take up|empezar (un pasatiempo)|B1|s|e|I [took up] yoga last year.|Empecé yoga el año pasado.
throw up|vomitar|B1|n|e|He felt sick and [threw up].|Se sintió mal y vomitó.
try out|probar (algo nuevo)|B1|s|d|I want to [try out] the new app.|Quiero probar la nueva app.
turn around|darse la vuelta|B1|n|d|[Turn around] and look at me.|Date la vuelta y mírame.
wash up|lavar los trastes|B1|n|d|I'll [wash up] after dinner.|Yo lavo los trastes después de cenar.
watch out|tener cuidado|B1|n|e|[Watch out] for the ice!|¡Cuidado con el hielo!
work on|trabajar en (un proyecto)|B1|i|t|I'm [working on] a new project.|Estoy trabajando en un proyecto nuevo.
get away|escaparse (de vacaciones)|B1|n|v|We want to [get away] this weekend.|Queremos escaparnos este fin de semana.
come across|encontrar por casualidad|B2|i|d|I [came across] an old photo.|Encontré por casualidad una foto vieja.
bring up|sacar (un tema) / criar|B2|s|c|Don't [bring up] politics at dinner.|No saques el tema de la política en la cena.
carry out|llevar a cabo|B2|s|t|They [carried out] a survey.|Llevaron a cabo una encuesta.
catch up|ponerse al día|B2|n|t|I need to [catch up] on my emails.|Necesito ponerme al día con mis correos.
come down with|enfermarse de|B2|i|e|I think I'm [coming down with] a cold.|Creo que me estoy enfermando de gripe.
count on|contar con|B1|i|r|You can [count on] me.|Puedes contar conmigo.
deal with|lidiar con / encargarse de|B2|i|t|I'll [deal with] the problem.|Yo me encargo del problema.
fall apart|desmoronarse|B2|n|e|The old house is [falling apart].|La casa vieja se está desmoronando.
fall out|pelearse / distanciarse|B2|n|r|They [fell out] over money.|Se pelearon por dinero.
get across|transmitir (una idea)|B2|s|c|He couldn't [get] his message [across].|No logró transmitir su mensaje.
get by|arreglárselas|B2|n|m|I can [get by] with a little English.|Me las arreglo con un poco de inglés.
give in|ceder / rendirse|B2|n|r|After hours of arguing, he [gave in].|Después de horas de discutir, él cedió.
go off|sonar (alarma) / explotar|B2|n|d|My alarm [went off] at six.|Mi alarma sonó a las seis.
hold up|retrasar / asaltar|B2|s|v|Sorry, I was [held up] in traffic.|Perdón, me retrasé por el tráfico.
keep up with|mantener el ritmo de|B2|i|t|It's hard to [keep up with] the class.|Es difícil seguirle el ritmo a la clase.
let in|dejar entrar|B1|s|d|Open the door and [let] the dog [in].|Abre la puerta y deja entrar al perro.
look down on|menospreciar|B2|i|r|Don't [look down on] other people.|No menosprecies a los demás.
look into|investigar|B2|i|t|The police are [looking into] the case.|La policía está investigando el caso.
look up to|admirar|B2|i|r|I [look up to] my father.|Admiro a mi papá.
make out|distinguir / entender|B2|s|c|I can't [make out] what he's saying.|No logro entender lo que dice.
mix up|confundir|B1|s|c|I always [mix up] the twins.|Siempre confundo a los gemelos.
pass out|desmayarse|B2|n|e|She [passed out] because of the heat.|Ella se desmayó por el calor.
pull over|orillarse (con el coche)|B2|n|v|The police told us to [pull over].|La policía nos dijo que nos orilláramos.
put out|apagar (fuego, cigarro)|B2|s|d|The firefighters [put out] the fire.|Los bomberos apagaron el incendio.
rule out|descartar|B2|s|t|We can't [rule out] that option.|No podemos descartar esa opción.
run over|atropellar|B2|s|v|The cat was [run over] by a car.|Un coche atropelló al gato.
see off|despedir (a alguien que se va)|B2|s|v|We went to the airport to [see] her [off].|Fuimos al aeropuerto a despedirla.
set aside|apartar / reservar|B2|s|m|[Set aside] some money every month.|Aparta algo de dinero cada mes.
settle down|establecerse / calmarse|B2|n|r|They want to [settle down] and have kids.|Quieren establecerse y tener hijos.
show off|presumir|B1|n|r|He's always [showing off] his car.|Siempre está presumiendo su coche.
stand out|destacar|B2|n|t|Her work really [stands out].|Su trabajo realmente destaca.
stick to|apegarse a / cumplir|B2|i|t|[Stick to] the plan.|Apégate al plan.
take over|tomar el control|B2|s|t|A big company [took over] the business.|Una gran empresa tomó el control del negocio.
talk into|convencer de|B2|s|c|She [talked] me [into] going.|Ella me convenció de ir.
tell off|regañar|B2|s|r|The teacher [told] him [off].|El maestro lo regañó.
turn out|resultar|B2|n|d|The movie [turned out] to be great.|La película resultó ser muy buena.
wear out|desgastar / agotar|B2|s|e|These shoes are [worn out].|Estos zapatos están desgastados.
back up|respaldar / hacer copia de seguridad|B2|s|t|Always [back up] your files.|Siempre respalda tus archivos.
blow up|explotar / inflar|B2|s|d|They [blew up] fifty balloons.|Inflaron cincuenta globos.
break in|forzar la entrada (robar)|B2|n|d|Someone [broke in] last night.|Alguien se metió a robar anoche.
brush up on|repasar / refrescar (un tema)|B2|i|t|I need to [brush up on] my English.|Necesito repasar mi inglés.
drop out|abandonar (estudios)|B2|n|t|He [dropped out] of college.|Él dejó la universidad.
end up|terminar (acabar) en|B2|n|d|We [ended up] eating pizza.|Terminamos comiendo pizza.
get rid of|deshacerse de|B2|i|d|I want to [get rid of] these old clothes.|Quiero deshacerme de esta ropa vieja.
go ahead|adelante / proceder|B1|n|c|[Go ahead], ask me anything.|Adelante, pregúntame lo que quieras.
kick off|empezar|B2|n|t|The meeting [kicked off] at nine.|La reunión empezó a las nueve.
lay off|despedir (por recorte)|B2|s|t|The company [laid off] fifty workers.|La empresa despidió a cincuenta trabajadores.
pick out|elegir|B1|s|m|[Pick out] a dress you like.|Elige un vestido que te guste.
put up|alojar / colgar|B2|s|v|Can you [put] me [up] for a night?|¿Me puedes alojar una noche?
run out|agotarse / acabarse|B1|n|m|Time is [running out].|El tiempo se está acabando.
take back|devolver (a la tienda) / retractarse|B1|s|m|I [took back] the shoes because they were small.|Devolví los zapatos porque me quedaban chicos.
turn in|entregar / irse a dormir|B2|s|t|It's late, I'm going to [turn in].|Es tarde, me voy a dormir.
come along|acompañar / venir|B1|n|r|Do you want to [come along]?|¿Quieres venir con nosotros?
cross out|tachar|B1|s|t|[Cross out] the wrong answers.|Tacha las respuestas incorrectas.
look around|echar un vistazo|A2|n|m|We're just [looking around], thanks.|Solo estamos viendo, gracias.
plug in|enchufar / conectar|A2|s|d|[Plug in] the charger.|Conecta el cargador.
put down|dejar (algo) / colgar|B1|s|d|[Put down] that knife!|¡Deja ese cuchillo!
switch on|encender|A2|s|d|[Switch on] the computer.|Enciende la computadora.
switch off|apagar|A2|s|d|[Switch off] your phone in class.|Apaga tu celular en clase.`;

  const TOPICS = {
    d: { icon: '🏠', name: 'Día a día' }, r: { icon: '👫', name: 'Relaciones' }, t: { icon: '💼', name: 'Trabajo y estudio' },
    v: { icon: '✈️', name: 'Viajes y transporte' }, e: { icon: '💚', name: 'Emociones y salud' }, c: { icon: '💬', name: 'Comunicación' }, m: { icon: '🛍️', name: 'Dinero y compras' }
  };
  const TYPES = {
    s: { name: 'Separable', desc: 'El objeto puede ir en medio: turn the TV off / turn it off' },
    i: { name: 'Inseparable', desc: 'El objeto siempre va después: look after the baby / look after her' },
    n: { name: 'Sin objeto', desc: 'No lleva objeto: wake up, sit down' }
  };

  const list = RAW.split('\n').map((row) => {
    const [pv, es, level, type, topic, ex, exEs] = row.split('|');
    const words = pv.split(' ');
    return { id: pv, verb: words[0], particle: words.slice(1).join(' '), es, level, type, topic, ex, exEs };
  });
  const byId = new Map(list.map((p) => [p.id, p]));
  const PARTICLES = [...new Set(list.map((p) => p.particle))];
  const SINGLE = PARTICLES.filter((x) => !x.includes(' '));
  const MULTI = PARTICLES.filter((x) => x.includes(' '));
  const VERBS = [...new Set(list.map((p) => p.verb))];

  /** Qué aporta cada partícula (para la guía) */
  const PARTICLE_GUIDE = [
    { p: 'up', icon: '⬆️', idea: 'Hacia arriba, aumentar o completar', ex: 'stand up · turn up · clean up · use up' },
    { p: 'down', icon: '⬇️', idea: 'Hacia abajo, reducir o anotar', ex: 'sit down · slow down · turn down · write down' },
    { p: 'out', icon: '🚪', idea: 'Salir, terminar o descubrir', ex: 'go out · run out · find out · figure out' },
    { p: 'off', icon: '✂️', idea: 'Separar, apagar o cancelar', ex: 'turn off · take off · call off · get off' },
    { p: 'on', icon: '▶️', idea: 'Encender, ponerse o continuar', ex: 'turn on · put on · carry on · hold on' },
    { p: 'back', icon: '↩️', idea: 'Regresar o devolver', ex: 'come back · give back · call back · pay back' },
    { p: 'away', icon: '💨', idea: 'Alejarse o desaparecer', ex: 'go away · throw away · give away · run away' },
    { p: 'over', icon: '🔁', idea: 'Revisar, repetir o pasar de un lado a otro', ex: 'go over · think over · take over · get over' },
    { p: 'in / into', icon: '📥', idea: 'Entrar o convertirse', ex: 'come in · log in · hand in · turn into' }
  ];

  /* ------------------ REPASO ESPACIADO ------------------ */
  const BOX_DAYS = [0, 1, 2, 4, 8, 16, 32];
  const today = () => window.Store.today();
  const prog = (u) => u.progress.phrasal || {};
  function record(u, id, ok) {
    const p = (u.progress.phrasal = u.progress.phrasal || {});
    const r = (p[id] = p[id] || { box: 0, ok: 0, bad: 0, due: today() });
    if (ok) { r.ok++; r.box = Math.min(6, r.box + 1); } else { r.bad++; r.box = Math.max(1, r.box - 2); }
    const d = new Date(); d.setDate(d.getDate() + BOX_DAYS[r.box]);
    r.due = today(d);
    r.last = Date.now();
  }
  function stats(u, items = list) {
    const p = prog(u);
    return { total: items.length, seen: items.filter((x) => p[x.id]).length, mastered: items.filter((x) => (p[x.id] || {}).box >= 4).length };
  }
  const due = (u) => { const p = prog(u), t = today(); return list.filter((x) => p[x.id] && p[x.id].due <= t && p[x.id].box < 6); };
  const hard = (u) => { const p = prog(u); return list.filter((x) => p[x.id] && p[x.id].bad > 0).sort((a, b) => (p[b.id].bad - p[b.id].ok) - (p[a.id].bad - p[a.id].ok)); };
  const LEVEL_ORDER = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'];
  /** Phrasal verbs adecuados al nivel del alumno (su nivel y los anteriores) */
  function forLevel(level) {
    const i = Math.max(1, LEVEL_ORDER.indexOf(level));
    return list.filter((x) => LEVEL_ORDER.indexOf(x.level) <= i);
  }

  /* ------------------ GRUPOS ------------------ */
  const GROUPS = [
    { id: 'A2', icon: '🌱', name: 'Esenciales', desc: 'Los más usados (nivel A2)', filter: (x) => x.level === 'A2' },
    { id: 'B1', icon: '🌿', name: 'Intermedios', desc: 'Nivel B1', filter: (x) => x.level === 'B1' },
    { id: 'B2', icon: '🌳', name: 'Avanzados', desc: 'Nivel B2', filter: (x) => x.level === 'B2' },
    ...Object.entries(TOPICS).map(([k, t]) => ({ id: 't-' + k, icon: t.icon, name: t.name, desc: 'Por tema', topic: true, filter: (x) => x.topic === k })),
    ...['up', 'out', 'off', 'down', 'on', 'back', 'away', 'over'].map((p) => ({ id: 'p-' + p, icon: '🔹', name: `Con "${p}"`, desc: 'Por partícula', particle: true, filter: (x) => x.particle === p })),
    { id: 'all', icon: '📚', name: 'Todos', desc: 'El reto completo', filter: () => true }
  ];
  const groupItems = (id) => { const g = GROUPS.find((x) => x.id === id); return g ? list.filter(g.filter) : []; };

  /** Elige phrasal verbs para una sesión: primero los que tocan repasar, luego los nuevos */
  function pickForSession(u, items, n) {
    const p = prog(u), t = today(), sh = window.Lessons.shuffle;
    const d = items.filter((x) => p[x.id] && p[x.id].due <= t && p[x.id].box < 4);
    const fresh = items.filter((x) => !p[x.id]);
    const rest = items.filter((x) => p[x.id] && !d.includes(x));
    return [...sh(d), ...sh(fresh), ...sh(rest)].slice(0, n);
  }

  /* ------------------ EJERCICIOS ------------------ */
  const shuffle = (a) => window.Lessons.shuffle(a);
  /** Frase de ejemplo sin corchetes */
  const plain = (x) => x.ex.replace(/[[\]]/g, '');
  const firstEs = (x) => x.es.split(' / ')[0];
  /** Frase con la partícula como hueco: "Don't give ___! You can do it." */
  function particleGap(x) {
    // el hueco va en el último fragmento marcado, donde está la partícula
    let s = x.ex;
    const lastBr = s.lastIndexOf('[');
    const seg = s.slice(lastBr + 1, s.indexOf(']', lastBr));
    const p = seg.toLowerCase().lastIndexOf(x.particle);
    if (p < 0) return null;
    const newSeg = seg.slice(0, p) + '___' + seg.slice(p + x.particle.length);
    s = s.slice(0, lastBr + 1) + newSeg + s.slice(lastBr + 1 + seg.length);
    return s.replace(/[[\]]/g, '');
  }
  function particleOptions(x) {
    const pool = x.particle.includes(' ') ? MULTI : SINGLE;
    // evita distractores que también serían correctos con el mismo verbo
    const bad = new Set(list.filter((y) => y.verb === x.verb).map((y) => y.particle));
    const wrong = shuffle(pool.filter((p) => !bad.has(p))).slice(0, 3);
    return shuffle([x.particle, ...wrong]);
  }
  /** Significados sin paréntesis, para no poner como distractor un sinónimo (turn off / switch off) */
  const keys = (x) => x.es.split(' / ').map((m) => m.replace(/\(.*?\)/g, '').trim().toLowerCase());
  const overlaps = (a, b) => { const k = keys(b); return keys(a).some((m) => k.includes(m)); };
  const audio = (x) => ({ say: x.id, sayAfter: `${x.id}. ${plain(x)}`, speakBoth: true });

  function meaningEx(x, items) {
    const wrong = shuffle(items.filter((y) => y.id !== x.id && !overlaps(x, y))).slice(0, 3).map(firstEs);
    const opts = shuffle([firstEs(x), ...wrong]);
    return { type: 'choice', skill: 'vocab', phrasal: x.id, question: `¿Qué significa "${x.id}"?`, options: opts, answer: opts.indexOf(firstEs(x)), explain: `${x.id} = ${x.es}. ${plain(x)} — ${x.exEs}`, audio: x.id, sayAfter: plain(x) };
  }
  function reverseEx(x, items) {
    const wrong = shuffle(items.filter((y) => y.id !== x.id && !overlaps(x, y))).slice(0, 3).map((y) => y.id);
    const opts = shuffle([x.id, ...wrong]);
    return { type: 'choice', skill: 'vocab', phrasal: x.id, question: `¿Cómo se dice "${firstEs(x)}"?`, options: opts, answer: opts.indexOf(x.id), explain: `${x.id} = ${x.es}`, speakOptions: true, ...audio(x), say: null };
  }
  function particleEx(x) {
    const gap = particleGap(x);
    if (!gap) return null;
    const opts = particleOptions(x);
    return { type: 'fill', skill: 'grammar', phrasal: x.id, question: `Completa con la partícula correcta (${firstEs(x)})`, sentence: gap, options: opts, answer: opts.indexOf(x.particle), explain: `${x.id} = ${x.es}. ${x.exEs}` };
  }
  function verbEx(x) {
    const bad = new Set(list.filter((y) => y.particle === x.particle).map((y) => y.verb));
    const wrong = shuffle(VERBS.filter((v) => !bad.has(v))).slice(0, 3);
    const opts = shuffle([x.verb, ...wrong]);
    return { type: 'fill', skill: 'grammar', phrasal: x.id, question: `¿Qué verbo forma "${firstEs(x)}"?`, sentence: `___ ${x.particle}`, options: opts, answer: opts.indexOf(x.verb), explain: `${x.id} = ${x.es}` };
  }
  function writeEx(x) {
    return { type: 'translate', skill: 'writing', phrasal: x.id, strict: true, question: 'Escribe el phrasal verb', source: `${x.es}  →  ${x.verb} …`, answers: [x.id], explain: `${plain(x)} — ${x.exEs}`, ...audio(x), say: null };
  }
  function listenEx(x) {
    const t = plain(x);
    return { type: 'listen_type', skill: 'listening', phrasal: x.id, question: 'Escucha y escribe la frase', audio: t, answers: [t], translation: `${x.exEs} (${x.id} = ${firstEs(x)})` };
  }
  function speakEx(x) {
    return { type: 'speak', skill: 'speaking', phrasal: x.id, question: `Di la frase con "${x.id}"`, text: plain(x), translation: x.exEs };
  }
  function sentenceTransEx(x) {
    const opts = shuffle([x.exEs, ...shuffle(list.filter((y) => y.id !== x.id && y.topic === x.topic)).slice(0, 2).map((y) => y.exEs)]);
    return { type: 'choice', skill: 'reading', phrasal: x.id, question: '¿Qué significa esta frase?', audio: plain(x), options: opts, answer: opts.indexOf(x.exEs), explain: `${x.id} = ${x.es}` };
  }
  /** Separable: ¿dónde va el pronombre? (turn it off / turn off it) */
  function separableEx(x) {
    if (x.type === 'n') return null;
    const good = x.type === 's' ? `${x.verb} it ${x.particle}` : `${x.id} it`;
    const badOpt = x.type === 's' ? `${x.id} it` : `${x.verb} it ${x.particle}`;
    const opts = shuffle([good, badOpt]);
    return { type: 'choice', skill: 'grammar', phrasal: x.id, question: `¿Cuál es correcta? ("${x.id}" con "it")`, options: opts, answer: opts.indexOf(good), speakOptions: true,
      explain: x.type === 's' ? `"${x.id}" es separable: con un pronombre (it, him, her, them) este va en medio → ${good}.` : `"${x.id}" es inseparable: el objeto siempre va después → ${good}.` };
  }

  /** Crea una sesión de práctica. mode: mix | write | oral */
  function buildSession(items, mode, poolForOptions) {
    const pool = poolForOptions && poolForOptions.length >= 8 ? poolForOptions : list;
    const out = [];
    items.forEach((x, i) => {
      if (mode === 'write') {
        out.push(writeEx(x));
        out.push(particleEx(x) || verbEx(x));
        if (i % 2 === 0) out.push(listenEx(x));
      } else if (mode === 'oral') {
        out.push(speakEx(x));
        if (i % 2 === 0) out.push(listenEx(x));
      } else {
        out.push(meaningEx(x, pool));
        const r = i % 5;
        if (r === 0) out.push(particleEx(x) || reverseEx(x, pool));
        if (r === 1) out.push(reverseEx(x, pool));
        if (r === 2) out.push(separableEx(x) || particleEx(x) || verbEx(x));
        if (r === 3) out.push(i % 2 ? speakEx(x) : listenEx(x));
        if (r === 4) out.push(writeEx(x));
        if (i % 3 === 1) out.push(sentenceTransEx(x));
      }
    });
    if (mode === 'mix' && items.length >= 4) {
      const pairs = shuffle(items).slice(0, 5).map((x) => [x.id, firstEs(x)]);
      if (new Set(pairs.map((p) => p[1])).size === pairs.length) out.push({ type: 'match', skill: 'vocab', question: 'Une cada phrasal verb con su significado', pairs });
    }
    const all = out.filter(Boolean);
    // primero se reconoce (opción múltiple) y después se produce
    return mode === 'mix' ? [...all.filter((e) => e.type === 'choice' && e.question.startsWith('¿Qué significa "')), ...shuffle(all.filter((e) => !(e.type === 'choice' && e.question.startsWith('¿Qué significa "'))))] : all;
  }

  /** Pregunta rápida para el contrarreloj de partículas */
  function quickQuestion(items) {
    for (let k = 0; k < 10; k++) {
      const x = items[Math.floor(Math.random() * items.length)];
      const gap = particleGap(x);
      if (gap) { const opts = particleOptions(x); return { x, gap, opts, answer: opts.indexOf(x.particle) }; }
    }
    return null;
  }

  function search(q) {
    const norm = (s) => s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');
    const n = norm(q.trim());
    if (!n) return list;
    return list.filter((x) => x.id.includes(n) || norm(x.es).includes(n));
  }

  return { list, byId, TOPICS, TYPES, PARTICLE_GUIDE, GROUPS, groupItems, record, stats, due, hard, forLevel, pickForSession, buildSession, quickQuestion, particleGap, plain, firstEs, search };
})();
