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
switch off|apagar|A2|s|d|[Switch off] your phone in class.|Apaga tu celular en clase.
talk over|hablar de / discutir (un asunto)|B1|s|c|Let's [talk] it [over] with the team.|Hablémoslo con el equipo.
call up|llamar por teléfono|A2|s|c|I'll [call] you [up] tonight.|Te llamo por teléfono esta noche.
call on|pedir la participación de / visitar|B1|i|r|The teacher [called on] me to answer.|El maestro me pidió que respondiera.
act up|portarse mal / fallar|B2|n|d|My laptop is [acting up] again.|Mi laptop está fallando otra vez.
add up|sumar / tener sentido|B2|n|t|His story doesn't [add up].|Su historia no tiene sentido.
ask out|invitar a salir|B1|s|r|He [asked] her [out] to the movies.|Él la invitó a salir al cine.
ask for|pedir|A2|i|d|She [asked for] the bill.|Ella pidió la cuenta.
back down|echarse para atrás / ceder|B2|n|r|He refused to [back down].|Se negó a echarse para atrás.
back off|retroceder / dejar en paz|B2|n|r|[Back off]! Give me some space.|¡Aléjate! Dame espacio.
be over|terminar (acabarse)|A2|n|d|The class [is over].|La clase terminó.
bear with|tener paciencia con|B2|i|c|Please [bear with] me for a moment.|Por favor ténganme paciencia un momento.
blow out|apagar (soplando)|A2|s|d|[Blow out] the candles!|¡Apaga las velas!
boil over|derramarse al hervir|B2|n|d|The milk [boiled over].|La leche se derramó al hervir.
break into|entrar a la fuerza en|B2|i|d|Thieves [broke into] the house.|Unos ladrones entraron a la fuerza en la casa.
break out|estallar (guerra, incendio)|B2|n|d|A fire [broke out] in the kitchen.|Se desató un incendio en la cocina.
break off|romper (un compromiso) / interrumpir|B2|s|r|They [broke off] their engagement.|Rompieron su compromiso.
bring about|provocar / causar|B2|s|t|The internet [brought about] many changes.|Internet provocó muchos cambios.
bring back|traer de vuelta / recordar|B1|s|e|This song [brings back] memories.|Esta canción me trae recuerdos.
bring in|traer / introducir|B2|s|t|The company [brought in] new rules.|La empresa introdujo nuevas reglas.
bring down|bajar / derribar|B2|s|m|They want to [bring down] prices.|Quieren bajar los precios.
bring out|lanzar (un producto) / sacar|B2|s|t|The company [brought out] a new phone.|La empresa lanzó un nuevo teléfono.
build up|acumular / aumentar|B2|s|e|Stress [builds up] over time.|El estrés se acumula con el tiempo.
bump into|toparse con|B1|i|r|I [bumped into] my teacher at the store.|Me topé con mi maestro en la tienda.
burn down|quemarse por completo|B2|s|d|The old factory [burned down].|La vieja fábrica se quemó por completo.
burst into|romper a (llorar, reír)|B2|i|e|She [burst into] tears.|Ella rompió a llorar.
butt in|interrumpir / entrometerse|B2|n|c|Sorry to [butt in], but I have a question.|Perdón por interrumpir, pero tengo una pregunta.
call for|requerir|B2|i|t|This situation [calls for] patience.|Esta situación requiere paciencia.
call in|llamar para avisar|B2|s|t|She [called in] sick today.|Ella llamó para avisar que está enferma.
care for|cuidar a / gustar|B2|i|r|She [cares for] her sick mother.|Ella cuida a su madre enferma.
catch on|ponerse de moda / entender|B2|n|d|The trend [caught on] quickly.|La moda se popularizó rápido.
catch up with|alcanzar (a alguien)|B1|i|r|Go ahead, I'll [catch up with] you.|Adelántate, yo te alcanzo.
check on|ver cómo está|B1|i|r|I'll [check on] the baby.|Voy a ver cómo está el bebé.
check up on|vigilar / supervisar|B2|i|r|My boss always [checks up on] me.|Mi jefe siempre me está vigilando.
cheer on|animar (a quien compite)|B2|s|r|We [cheered on] our team.|Animamos a nuestro equipo.
chill out|relajarse|B1|n|e|Let's [chill out] this weekend.|Relajémonos este fin de semana.
chip in|cooperar (con dinero)|B2|n|m|We all [chipped in] for her gift.|Todos cooperamos para su regalo.
clean out|vaciar y limpiar|B1|s|d|I [cleaned out] the fridge.|Vacié y limpié el refri.
clear up|aclarar / despejarse|B2|s|c|Let's [clear up] this misunderstanding.|Aclaremos este malentendido.
clear out|desocupar|B2|s|d|I [cleared out] my closet.|Desocupé mi clóset.
click on|hacer clic en|A2|i|t|[Click on] the link.|Haz clic en el enlace.
close down|cerrar (un negocio)|B2|s|t|The store [closed down] last year.|La tienda cerró el año pasado.
come about|suceder|B2|n|d|How did this [come about]?|¿Cómo sucedió esto?
come apart|deshacerse / romperse|B2|n|d|The old book [came apart] in my hands.|El libro viejo se deshizo en mis manos.
come around|cambiar de opinión / visitar|B2|n|r|She'll [come around] eventually.|Al final cambiará de opinión.
come down|bajar|A2|n|d|[Come down] from the tree!|¡Bájate del árbol!
come from|venir de / ser de|A2|i|v|Where do you [come from]?|¿De dónde eres?
come off|desprenderse|B2|n|d|A button [came off] my shirt.|Se me cayó un botón de la camisa.
come on|¡vamos! / encenderse|A2|n|c|[Come on], we're late!|¡Vamos, llegamos tarde!
come out|salir / publicarse|B1|n|d|Her new album [comes out] next week.|Su nuevo álbum sale la próxima semana.
come over|venir (a casa)|A2|n|r|[Come over] for dinner tonight.|Ven a cenar a la casa esta noche.
come through|salir adelante / cumplir|B2|n|e|He [came through] the operation well.|Él salió bien de la operación.
come up|surgir|B1|n|t|Something [came up], I can't go.|Surgió algo, no puedo ir.
count in|incluir (a alguien)|B2|s|r|If you're going, [count] me [in]!|Si van a ir, ¡cuenten conmigo!
cover up|encubrir / tapar|B2|s|c|They tried to [cover up] the mistake.|Intentaron encubrir el error.
cut back|recortar (gastos)|B2|n|m|We need to [cut back] this year.|Necesitamos recortar gastos este año.
cut off|cortar (un servicio) / interrumpir|B2|s|d|They [cut off] our electricity.|Nos cortaron la luz.
cut out|eliminar / recortar|B2|s|e|I [cut out] sugar from my diet.|Eliminé el azúcar de mi dieta.
cut up|cortar en pedazos|A2|s|d|[Cut up] the vegetables.|Corta las verduras en pedazos.
die out|extinguirse|B2|n|d|Dinosaurs [died out] millions of years ago.|Los dinosaurios se extinguieron hace millones de años.
dig in|empezar a comer|B2|n|d|The food is ready, [dig in]!|La comida está lista, ¡a comer!
do over|hacer de nuevo|B2|s|t|I had to [do] my homework [over].|Tuve que hacer mi tarea de nuevo.
do without|arreglárselas sin|B2|i|m|I can't [do without] coffee.|No puedo vivir sin café.
do up|abrochar / renovar|B2|s|d|[Do up] your seatbelt.|Abróchate el cinturón.
drag on|alargarse demasiado|B2|n|t|The meeting [dragged on] for hours.|La reunión se alargó por horas.
draw up|redactar (un documento)|B2|s|t|The lawyer [drew up] the contract.|El abogado redactó el contrato.
drink up|terminarse la bebida|B1|s|d|[Drink up], we have to go.|Termínate la bebida, nos tenemos que ir.
drop by|pasar a visitar|B1|n|r|[Drop by] whenever you want.|Pasa cuando quieras.
drop in|pasar sin avisar|B1|n|r|My aunt [dropped in] yesterday.|Mi tía pasó ayer sin avisar.
dry off|secarse|A2|n|d|[Dry off] before you come in.|Sécate antes de entrar.
dwell on|darle vueltas a|B2|i|e|Don't [dwell on] the past.|No le des vueltas al pasado.
eat up|comerse todo|A2|s|d|[Eat up] your vegetables.|Cómete todas tus verduras.
fall behind|atrasarse / quedarse atrás|B2|n|t|I [fell behind] with my studies.|Me atrasé en mis estudios.
fall for|enamorarse de / caer en (un engaño)|B2|i|r|He [fell for] her immediately.|Él se enamoró de ella de inmediato.
fall off|caerse de|A2|i|d|He [fell off] his bike.|Se cayó de la bici.
fall over|caerse (perder el equilibrio)|A2|n|d|The vase [fell over].|El florero se cayó.
fall through|fracasar / no concretarse|B2|n|t|Our plans [fell through].|Nuestros planes no se concretaron.
feel up to|sentirse con ánimo para|B2|i|e|I don't [feel up to] going out.|No me siento con ánimo de salir.
fight back|defenderse / reaccionar|B2|n|e|The team [fought back] and won.|El equipo reaccionó y ganó.
fill out|llenar (un formulario)|A2|s|t|[Fill out] the application.|Llena la solicitud.
fit in|encajar / adaptarse|B1|n|r|It's hard to [fit in] at a new school.|Es difícil adaptarse en una escuela nueva.
fix up|arreglar / renovar|B2|s|d|They [fixed up] the old house.|Arreglaron la casa vieja.
follow up|dar seguimiento|B2|n|t|I'll [follow up] with an email.|Daré seguimiento con un correo.
fool around|hacer tonterías|B2|n|d|Stop [fooling around] and study.|Deja de hacer tonterías y estudia.
freak out|asustarse / ponerse como loco|B2|n|e|She [freaked out] when she saw the spider.|Se puso como loca cuando vio la araña.
get ahead|progresar / salir adelante|B2|n|t|You have to work hard to [get ahead].|Tienes que trabajar duro para salir adelante.
get around|desplazarse|B2|n|v|It's easy to [get around] by metro.|Es fácil moverse en metro.
get at|insinuar / querer decir|B2|i|c|What are you [getting at]?|¿Qué quieres decir?
get down|deprimir / bajar|B1|s|e|This weather [gets] me [down].|Este clima me deprime.
get in|entrar / subirse (a un coche)|A2|n|v|[Get in], I'll drive you home.|Súbete, te llevo a casa.
get out|salir / bajarse (de un coche)|A2|n|v|[Get out] of the car.|Bájate del coche.
get through|superar / pasar por|B2|i|e|We'll [get through] this together.|Saldremos de esto juntos.
get to|llegar a|A2|i|v|How do I [get to] the station?|¿Cómo llego a la estación?
get on with|llevarse bien con / continuar con|B2|i|r|I [get on with] my neighbors.|Me llevo bien con mis vecinos.
give out|repartir / agotarse|B2|s|t|They [gave out] free samples.|Repartieron muestras gratis.
give off|despedir (olor, calor)|B2|i|d|The flowers [give off] a nice smell.|Las flores despiden un olor agradable.
go after|ir tras / perseguir|B2|i|e|[Go after] your dreams.|Ve tras tus sueños.
go against|ir en contra de|B2|i|c|It [goes against] my principles.|Va en contra de mis principios.
go along with|estar de acuerdo con|B2|i|c|I'll [go along with] your plan.|Estoy de acuerdo con tu plan.
go by|pasar (el tiempo)|B1|n|d|Time [goes by] so fast.|El tiempo pasa muy rápido.
go down|bajar / disminuir|B1|n|m|Prices [went down] this month.|Los precios bajaron este mes.
go for|elegir / intentar|B1|i|d|I'll [go for] the chicken.|Yo pido el pollo.
go in|entrar|A2|n|d|Let's [go in], it's cold.|Entremos, hace frío.
go up|subir / aumentar|A2|n|m|The price of gas [went up].|El precio de la gasolina subió.
go with|combinar con / acompañar|B1|i|m|That tie [goes with] your shirt.|Esa corbata combina con tu camisa.
go without|pasar sin|B2|i|m|I can't [go without] my morning coffee.|No puedo pasar sin mi café de la mañana.
grow out of|dejar de quedarle (ropa) al crecer|B2|i|r|He [grew out of] his old clothes.|Su ropa vieja ya no le queda porque creció.
hand back|devolver (a quien lo entregó)|B1|s|t|The teacher [handed back] our exams.|El maestro nos devolvió los exámenes.
hand over|entregar|B2|s|t|[Hand over] the keys.|Entrega las llaves.
hang on|esperar / agarrarse|B1|n|c|[Hang on] a second.|Espera un segundo.
hang around|andar por ahí|B2|n|r|Teenagers [hang around] the mall.|Los adolescentes andan por el centro comercial.
head for|dirigirse a|B2|i|v|We're [heading for] the beach.|Vamos rumbo a la playa.
hear from|tener noticias de|B1|i|c|Have you [heard from] Ana?|¿Has sabido algo de Ana?
heat up|calentar|A2|s|d|[Heat up] the soup.|Calienta la sopa.
help out|echar una mano|B1|s|r|Can you [help] me [out]?|¿Me echas una mano?
hit on|coquetear con / ocurrírsele|B2|i|r|He was [hitting on] her all night.|Estuvo coqueteando con ella toda la noche.
hold back|contener / retener|B2|s|e|She [held back] her tears.|Ella contuvo las lágrimas.
iron out|resolver (detalles)|B2|s|t|We need to [iron out] a few problems.|Tenemos que resolver unos problemas.
join in|unirse / participar|B1|n|r|Can I [join in]?|¿Puedo participar?
jot down|apuntar rápido|B2|s|t|[Jot down] the address.|Apunta rápido la dirección.
keep away|mantenerse alejado|B1|n|e|[Keep away] from the fire.|Mantente alejado del fuego.
keep off|no pisar / mantenerse fuera de|B2|i|d|[Keep off] the grass.|No pisar el pasto.
keep out|no entrar|B1|n|d|[Keep out]! Private property.|¡No entrar! Propiedad privada.
keep up|seguir así / mantener|B1|s|t|[Keep up] the good work!|¡Sigue así!
key in|introducir (datos)|B2|s|t|[Key in] your password.|Introduce tu contraseña.
kick out|echar (expulsar)|B2|s|r|They [kicked] him [out] of the club.|Lo echaron del club.
knock down|derribar|B2|s|d|They [knocked down] the old building.|Derribaron el edificio viejo.
knock out|noquear / eliminar|B2|s|d|The boxer [knocked out] his opponent.|El boxeador noqueó a su oponente.
knock over|tirar (algo sin querer)|B1|s|d|The cat [knocked over] my glass.|El gato tiró mi vaso.
lead to|llevar a / causar|B2|i|t|Stress can [lead to] illness.|El estrés puede causar enfermedades.
leave behind|dejar atrás / olvidar|B1|s|v|I [left] my umbrella [behind].|Se me olvidó el paraguas.
light up|iluminarse|B2|n|e|Her face [lit up] with joy.|Su cara se iluminó de alegría.
line up|hacer fila|B1|n|d|Please [line up] at the door.|Por favor hagan fila en la puerta.
live on|vivir de|B2|i|m|They [live on] a small salary.|Viven de un sueldo pequeño.
live up to|estar a la altura de|B2|i|e|The movie didn't [live up to] my expectations.|La película no estuvo a la altura de mis expectativas.
lock up|cerrar con llave|B1|s|d|Don't forget to [lock up].|No olvides cerrar con llave.
look back|mirar atrás (recordar)|B2|n|e|When I [look back], I feel proud.|Cuando miro atrás, me siento orgulloso.
look over|revisar|B1|s|t|Can you [look over] my essay?|¿Puedes revisar mi ensayo?
look through|hojear|B1|i|t|I [looked through] the magazine.|Hojeé la revista.
make up for|compensar|B2|i|r|I'll [make up for] it tomorrow.|Mañana te lo compenso.
mess up|arruinar / desordenar|B1|s|d|I [messed up] the exam.|Me fue mal en el examen.
miss out|perderse (una oportunidad)|B2|n|e|Don't [miss out] on this offer!|¡No te pierdas esta oferta!
move in|mudarse (a un lugar)|B1|n|d|We [moved in] last week.|Nos mudamos la semana pasada.
move out|irse de (una casa)|B1|n|d|She [moved out] of her parents' house.|Ella se fue de la casa de sus padres.
move on|seguir adelante|B1|n|e|It's time to [move on].|Es hora de seguir adelante.
nod off|cabecear (quedarse dormido)|B2|n|e|I [nodded off] during the movie.|Me quedé dormido durante la película.
note down|anotar|B1|s|t|[Note down] the key points.|Anota los puntos clave.
open up|sincerarse / abrir|B2|n|e|He finally [opened up] about his problems.|Por fin habló abiertamente de sus problemas.
own up|admitir (la culpa)|B2|n|c|Nobody [owned up] to breaking the window.|Nadie admitió haber roto la ventana.
pass by|pasar (cerca)|A2|n|v|I [passed by] your house.|Pasé por tu casa.
pass on|transmitir (un mensaje)|B2|s|c|Please [pass on] the message.|Por favor pasa el mensaje.
pay for|pagar (algo)|A2|i|m|Who's going to [pay for] dinner?|¿Quién va a pagar la cena?
pay off|valer la pena / liquidar (una deuda)|B2|s|m|Hard work [pays off].|El trabajo duro vale la pena.
pick on|molestar (a alguien)|B2|i|r|Stop [picking on] your sister.|Deja de molestar a tu hermana.
pile up|acumularse|B2|n|t|The dishes are [piling up].|Los trastes se están acumulando.
pull out|sacar / retirarse|B2|s|d|He [pulled out] his wallet.|Sacó su cartera.
pull up|detenerse (un vehículo)|B2|n|v|A taxi [pulled up] in front of the hotel.|Un taxi se detuvo frente al hotel.
pull through|recuperarse|B2|n|e|The doctors think she'll [pull through].|Los doctores creen que se recuperará.
put back|regresar a su lugar|B1|s|d|[Put] the book [back] on the shelf.|Regresa el libro al estante.
put forward|proponer|B2|s|t|She [put forward] a new plan.|Ella propuso un plan nuevo.
put in|dedicar / instalar|B2|s|t|He [put in] a lot of effort.|Él dedicó mucho esfuerzo.
put through|comunicar (por teléfono)|B2|s|c|Can you [put] me [through] to the manager?|¿Me comunica con el gerente?
put together|armar / reunir|B1|s|t|I [put together] the new desk.|Armé el escritorio nuevo.
reach out|contactar / tender la mano|B2|n|c|Feel free to [reach out] if you need help.|Contáctame si necesitas ayuda.
read out|leer en voz alta|B1|s|t|The teacher [read out] the results.|El maestro leyó los resultados en voz alta.
read up on|informarse sobre|B2|i|t|I [read up on] the topic before the exam.|Me informé sobre el tema antes del examen.
ring up|llamar por teléfono (británico)|B2|s|c|I'll [ring] you [up] later.|Te llamo más tarde.
rip off|estafar / cobrar de más|B2|s|m|That taxi driver [ripped] us [off].|Ese taxista nos cobró de más.
run after|correr tras|B1|i|d|The dog [ran after] the ball.|El perro corrió tras la pelota.
run through|repasar rápidamente|B2|i|t|Let's [run through] the plan once more.|Repasemos el plan una vez más.
see to|encargarse de|B2|i|t|Don't worry, I'll [see to] it.|No te preocupes, yo me encargo.
sell out|agotarse (boletos, producto)|B2|n|m|The tickets [sold out] in an hour.|Los boletos se agotaron en una hora.
send back|devolver (enviar de vuelta)|B1|s|m|I [sent back] the soup because it was cold.|Devolví la sopa porque estaba fría.
set out|emprender / partir|B2|n|v|They [set out] on a long journey.|Emprendieron un largo viaje.
settle in|adaptarse / instalarse|B2|n|r|Are you [settling in] OK?|¿Te estás adaptando bien?
shop around|comparar precios|B2|n|m|It's smart to [shop around] before buying.|Es inteligente comparar precios antes de comprar.
show around|mostrar (un lugar)|B1|s|v|Let me [show] you [around].|Déjame mostrarte el lugar.
shut down|apagar / cerrar|B2|s|t|[Shut down] the computer before you leave.|Apaga la computadora antes de irte.
sign in|registrarse (al llegar)|A2|n|t|[Sign in] at the front desk.|Regístrate en la recepción.
sit back|relajarse|B2|n|e|[Sit back] and enjoy the show.|Relájate y disfruta el espectáculo.
sit up|sentarse derecho|B1|n|e|[Sit up] straight!|¡Siéntate derecho!
sleep in|dormir hasta tarde|B1|n|d|I [slept in] on Saturday.|El sábado dormí hasta tarde.
sleep over|quedarse a dormir|B1|n|r|Can my friend [sleep over]?|¿Mi amigo se puede quedar a dormir?
sneak out|escabullirse|B2|n|r|He [snuck out] of the house.|Se escabulló de la casa.
speak up|hablar más fuerte|B1|n|c|Please [speak up], I can't hear you.|Por favor habla más fuerte, no te oigo.
spell out|explicar con detalle|B2|s|c|Do I have to [spell] it [out] for you?|¿Te lo tengo que explicar con detalle?
split up|separarse|B2|n|r|My parents [split up] when I was ten.|Mis papás se separaron cuando yo tenía diez años.
stand back|hacerse para atrás|B1|n|d|[Stand back]! It's dangerous.|¡Háganse para atrás! Es peligroso.
stand by|apoyar / estar listo|B2|i|r|I'll [stand by] you.|Te voy a apoyar.
stand for|significar (siglas) / tolerar|B2|i|c|What does ASAP [stand for]?|¿Qué significa ASAP?
stand up for|defender|B2|i|r|[Stand up for] what you believe.|Defiende lo que crees.
start over|empezar de nuevo|B1|n|t|Let's [start over].|Empecemos de nuevo.
stay up|quedarse despierto|A2|n|d|I [stayed up] late watching movies.|Me quedé despierto hasta tarde viendo películas.
stay in|quedarse en casa|A2|n|d|Let's [stay in] tonight.|Quedémonos en casa esta noche.
step down|renunciar (a un cargo)|B2|n|t|The president [stepped down].|El presidente renunció.
stick out|sobresalir|B2|n|d|Your label is [sticking out].|Se te ve la etiqueta.
stock up|abastecerse|B2|n|m|We [stocked up] on food.|Nos abastecimos de comida.
stop by|pasar (de visita)|B1|n|r|I'll [stop by] after work.|Paso después del trabajo.
stop over|hacer escala|B2|n|v|We [stopped over] in Dallas.|Hicimos escala en Dallas.
take apart|desarmar|B1|s|d|He [took apart] the radio.|Él desarmó el radio.
take away|llevarse / quitar|B1|s|d|The waiter [took away] our plates.|El mesero se llevó nuestros platos.
take down|anotar / bajar|B2|s|t|[Take down] my number.|Anota mi número.
take in|asimilar|B2|s|t|It's a lot of information to [take in].|Es mucha información para asimilar.
take on|asumir / contratar|B2|s|t|She [took on] a new project.|Ella asumió un nuevo proyecto.
take out|sacar|A2|s|d|[Take out] the trash, please.|Saca la basura, por favor.
talk back|contestar de mala manera|B2|n|r|Don't [talk back] to your mother.|No le contestes mal a tu mamá.
tear up|romper (papel)|B1|s|d|She [tore up] the letter.|Ella rompió la carta.
tear down|demoler|B2|s|d|They [tore down] the old bridge.|Demolieron el puente viejo.
think about|pensar en / considerar|A2|i|e|I'm [thinking about] moving.|Estoy pensando en mudarme.
think up|idear / inventar|B2|s|t|He [thought up] a clever plan.|Ideó un plan ingenioso.
throw out|tirar / echar|B1|s|d|I [threw out] my old shoes.|Tiré mis zapatos viejos.
tidy up|ordenar|A2|s|d|[Tidy up] your room.|Ordena tu cuarto.
tie up|amarrar / ocupar|B2|s|d|[Tie up] the dog outside.|Amarra al perro afuera.
top up|recargar (saldo)|B1|s|m|I need to [top up] my phone.|Necesito recargar mi celular.
touch down|aterrizar|B2|n|v|The plane [touched down] at noon.|El avión aterrizó al mediodía.
track down|localizar / dar con|B2|s|t|I finally [tracked down] my old friend.|Por fin di con mi viejo amigo.
turn back|regresarse|B1|n|v|We had to [turn back] because of the storm.|Tuvimos que regresarnos por la tormenta.
turn over|voltear|B1|s|d|[Turn over] the page.|Voltea la página.
turn to|recurrir a|B2|i|r|I can always [turn to] my family.|Siempre puedo recurrir a mi familia.
wait for|esperar (a alguien o algo)|A2|i|d|I'm [waiting for] the bus.|Estoy esperando el camión.
wait up|esperar despierto|B2|n|r|Don't [wait up] for me.|No me esperes despierto.
walk away|alejarse / irse|B1|n|e|He just [walked away].|Él simplemente se fue.
walk out|salirse (en protesta)|B2|n|t|The workers [walked out].|Los trabajadores se salieron en protesta.
warm up|calentar (antes del ejercicio)|B1|n|e|Always [warm up] before running.|Siempre calienta antes de correr.
wear off|pasarse (el efecto)|B2|n|e|The medicine is [wearing off].|El efecto de la medicina se está pasando.
wind down|relajarse / ir terminando|B2|n|e|I read to [wind down] at night.|Leo para relajarme por la noche.
wipe out|agotar / eliminar|B2|s|e|The trip [wiped] me [out].|El viaje me dejó agotado.
wrap up|terminar / envolver|B2|s|t|Let's [wrap up] the meeting.|Terminemos la reunión.
write back|contestar (por escrito)|B1|n|c|She never [wrote back].|Ella nunca contestó.
write up|redactar|B2|s|t|I need to [write up] the report.|Necesito redactar el informe.
zip up|subir el cierre|A2|s|d|[Zip up] your jacket.|Súbete el cierre de la chamarra.
zone out|distraerse|B2|n|e|I [zoned out] during the lecture.|Me distraje durante la clase.
beat up|golpear (dar una paliza)|B2|s|d|Some boys [beat] him [up] after school.|Unos chicos le dieron una paliza después de clases.
blow away|impresionar / volar (con el viento)|B2|s|e|The view [blew] me [away].|La vista me impresionó muchísimo.`;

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
    ...['up', 'out', 'off', 'down', 'on', 'in', 'back', 'away', 'over', 'around', 'for'].map((p) => ({ id: 'p-' + p, icon: '🔹', name: `Con "${p}"`, desc: 'Por partícula', particle: true, filter: (x) => x.particle === p })),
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
  /** Como en los libros: "She ___ at 6:45 (wake up)" → escribir el phrasal en el tiempo correcto */
  function tenseEx(x) {
    const m = x.ex.match(/\[[^\]]+\]/g) || [];
    if (m.length !== 1) return null;
    const chunk = m[0].slice(1, -1);
    const gap = x.ex.replace(m[0], '___');
    const base = chunk.toLowerCase() === x.id;
    return { type: 'translate', skill: 'grammar', phrasal: x.id, strict: true,
      question: base ? 'Completa con el phrasal verb' : 'Completa con el phrasal verb en el tiempo correcto',
      source: `${gap}   (${x.id})`, hint: base ? '' : 'Fíjate en el tiempo de la frase: puede ir en pasado, con -ing, con -s…',
      answers: [chunk], explain: `${plain(x)} — ${x.exEs}`, sayAfter: plain(x) };
  }
  function listenEx(x) {
    const t = plain(x);
    return { type: 'listen_type', skill: 'listening', phrasal: x.id, question: 'Escucha y escribe la frase', audio: t, answers: [t], translation: `${x.exEs} (${x.id} = ${firstEs(x)})` };
  }
  function speakEx(x) {
    return { type: 'speak', skill: 'speaking', phrasal: x.id, question: `Di la frase con "${x.id}"`, text: plain(x), translation: x.exEs };
  }
  /* ------------------ PHRASAL VERBS EN SUS DIFERENTES TIEMPOS ------------------ */
  const verbOf = (x) => window.Verbs.conjugate(x.verb);
  /** Conjuga el phrasal: "She gave up" · "She didn't give up" · "Did she give up?" */
  function conj(x, tid, pid, pol) {
    const r = window.Tenses.conj(verbOf(x), tid, pid, pol || 'aff');
    const add = (t) => (t.endsWith('?') ? `${t.slice(0, -1)} ${x.particle}?` : `${t} ${x.particle}`);
    return { text: add(r.text), answers: r.answers.map(add), subject: r.subject };
  }
  const POL_ES = { aff: 'afirmativa', neg: 'negativa', q: 'pregunta' };
  const pick = (a) => a[Math.floor(Math.random() * a.length)];
  const tensesFor = (opts) => (opts && opts.tenses && opts.tenses.length ? opts.tenses : window.Tenses.TENSES.slice(0, 5));
  /** Escribir el phrasal en un tiempo dado: "she / give up → pasado simple" */
  function tenseFormEx(x, opts) {
    const t = pick(tensesFor(opts));
    const pid = pick(['I', 'you', 'he', 'she', 'we', 'they']);
    const pol = Math.random() < 0.6 ? 'aff' : pick(['neg', 'q']);
    const c = conj(x, t.id, pid, pol);
    return { type: 'translate', skill: 'grammar', phrasal: x.id, tense: t.id, strict: true,
      question: `${t.icon} Escribe en ${t.name.toLowerCase()} (${POL_ES[pol]})`,
      source: `${c.subject} / ${x.id}  (${firstEs(x)})`, hint: `Fórmula: ${pol === 'neg' ? t.neg : pol === 'q' ? t.q : t.aff} — la partícula "${x.particle}" no cambia`,
      answers: c.answers, explain: `${t.name}: ${c.text}`, sayAfter: c.text };
  }
  /** Reconocer el tiempo: "¿Qué frase está en presente perfecto?" */
  function tenseChoiceEx(x, opts) {
    const pool = tensesFor(opts).length >= 4 ? tensesFor(opts) : window.Tenses.TENSES.slice(0, 5);
    const ts = shuffle(pool).slice(0, 4), t = ts[0];
    const pid = pick(['I', 'you', 'he', 'she', 'we', 'they']);
    const texts = ts.map((y) => conj(x, y.id, pid, 'aff').text);
    if (new Set(texts).size < texts.length) return null;
    const opts2 = shuffle(texts);
    return { type: 'choice', skill: 'grammar', phrasal: x.id, tense: t.id, question: `${t.icon} ¿Qué frase está en ${t.name.toLowerCase()}?`,
      options: opts2, answer: opts2.indexOf(texts[0]), speakOptions: true, explain: `${t.name}: ${t.aff}. ${t.use}` };
  }
  /** Tabla con los 9 tiempos para una persona */
  function tenseTable(x, pid, pol) {
    return window.Tenses.TENSES.map((t) => ({ t, text: conj(x, t.id, pid, pol).text }));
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

  /** Crea una sesión de práctica. mode: mix | write | oral | tenses. opts.tenses = tiempos del nivel del alumno */
  function buildSession(items, mode, poolForOptions, opts) {
    const pool = poolForOptions && poolForOptions.length >= 8 ? poolForOptions : list;
    const out = [];
    items.forEach((x, i) => {
      if (mode === 'tenses') {
        out.push(tenseChoiceEx(x, opts) || tenseFormEx(x, opts));
        out.push(tenseFormEx(x, opts));
        if (i % 2 === 0) out.push(tenseEx(x) || tenseFormEx(x, opts));
      } else if (mode === 'write') {
        out.push(tenseEx(x) || writeEx(x));
        if (i % 3 === 2) out.push(tenseFormEx(x, opts));
        out.push(particleEx(x) || verbEx(x));
        if (i % 2 === 0) out.push(i % 4 === 0 ? writeEx(x) : listenEx(x));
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
        if (r === 4) out.push(tenseEx(x) || writeEx(x));
        if (i % 3 === 1) out.push(sentenceTransEx(x));
        if (i % 4 === 3) out.push(tenseChoiceEx(x, opts) || tenseFormEx(x, opts));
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

  return { conj, tenseTable, POL_ES, list, byId, TOPICS, TYPES, PARTICLE_GUIDE, GROUPS, groupItems, record, stats, due, hard, forLevel, pickForSession, buildSession, quickQuestion, particleGap, plain, firstEs, search };
})();
