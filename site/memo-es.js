// es grammar pools for "Make it memorable": N noun, V verb with an object, S verb on its own,
// A adjective (ES/PT: masculine|feminine), F feminine nouns. Built by tools/words/picture.py.
(window.ASP_MEMO = window.ASP_MEMO || {}).es = {
  order: {"2": "NS", "3": "NAS", "4": "NAVN", "5": "NAVNA"},
  plain: {},
  N: `
abeja abrazo abrigo abuela abuelo aceite acera acero actor actriz adobe adorno adulta adulto agenda agente agua aguja alarma aldea
aleta alfa alumna alumno amiga amigo ancla anillo antena arca arce arco arena arroyo arroz asado asilo asta astro atlas
atleta aula aurora auto autor avena aviso azotea azufre baba baile balde balsa banana banca banco banda barba barca barco
barra barril barrio barro basura bata bate batido bebida beso bici bigote bikini bingo blanco bloque blusa boca bocina bodega
bola boleto bolsa bolso bombo bonito borde bordo bosque bota bote brazo brillo brisa broche broma bronce brote bruja buceo
bucle buey buitre bulto buque busto cabeza cabina cable cabo cabra cacao cactus cadena caja cajero cajita caldo calle cama
camino camisa campo canal cancha canela canto capa capo cara careta carga carne carpa carril carro carta cartel casa casco
caseta casita cauce caucho cebada ceja celda cena ceniza centro cera cerca cerco cerdo cereal cero cerro cesta chapa charco
chasis chavo chef cheque chica chicha chicle chico chip chispa chivo chofer chorro ciego cielo cierre ciervo cima cine cinta
circo cisne ciudad clan clara clavo clip clon cloro closet club cobra cobre coche cocina coco codo cofre cohete colega
colina collar color combo cometa comida compra conde conejo copa coral coro corona corral correa correo corro corta costa crema
criada criado cruce cruz cuadra cuadro cuarto cuarzo cuatro cubo cuello cuenca cuento cuerda cuerno cuero cuerpo cuervo cueva cumbre
cuna curry curva dado dama danza dedo delta diana diario dibujo diente diesel dije dinero dique disco docena doctor dorado
dorso dosis dron ducha duende dulce duque encaje envase equipo escala escape escena escoba escudo esfera espada espejo espina esposa
esposo espuma estufa euro examen faja falda faro fauna fecha feria fibra ficha fiera fiesta figura fila film filme filo
filtro finca firma flauta flecha flor flota foco folio foro fosa foto franja frasco freno frente fresa fresco frijol fruta
fruto fuego fuente funda gallo gancho ganso garaje garra garza gata gatito gato gemela gemelo genio gira globo golfo goma
gong gorila gorra gorro gota granja grano grasa grifo gris grito guante guarda guiso gusano hacha hada halo harina haya
helada helado hembra hielo hierba hierro hija hijo hilo hincha hito hocico hogar hoja hombre hombro honda hongo hora horno
hotel hoyo hueco huella huerta huerto hueso humano humo icono imagen iris isla istmo jade jaguar jarabe jarra jaula jefa
jefe jersey joven joya joyas juego juez jueza jugo jungla labio ladera lago laguna lana lancha lanza lata laurel lava
lazo lecho lengua lente leona letra libro liceo liebre lienzo liga lila lima lino lira lista llama llano llave lluvia
lobo local lodo logo loma lomo lona loro lote luna lunar lupa madera madre magia mago maleta malla malta mambo
manada mancha mando manga mango manija mano manta manto manual mapa marca marco marea marfil marido marino marte masa mate
maza mazo mecha media meme menta mero mesa metal metro micro miel mijo mina minero molde mole molino moneda mono
monte mora morro mosca motel moto motor mozo mueble muelle mujer mula multa mundo mural muro museo muslo nacho nafta
nana nariz nasa nata nave nena nene nevada nevera nicho nido niebla nieta nieto nieve ninja noche novela novia novio
nube nuca nudo nuez oasis objeto obrera obrero oliva olivo olla onda oreja orilla oveja pala paleta palma palo paloma
panda panel panza papel parche pared parque pasta pastel pasto pata patio pato pavo payaso pecho pedazo pelo pelota peluca
pepa pepino pera perfil perla perro pesa pesca peso piano pibe piedra piel pienso pierna pieza pijama pila pilar pileta
piloto pinar pincel pino pintor pinza pipa pirata piso pista pizza placa plano planta plato playa plaza plomo pluma podio
poema poeta pollo polo popa portal posada postal poste poster postre potro pozo prado premio prenda prensa presa prima primo
prisma proa pueblo puente puerta puerto pulgar pulpa pulpo pulso puma punta punto queso radar radio rama ramo rampa rana
rata raya rayo receta recibo recta regalo regla reina reja reloj remo ribera risa roble robot roca rodeo rollo romero
ronda ropa rosa rosca rostro rueda ruido ruina ruta sabina sable saco sala salida salsa salto santo sapo sastre sauce
seda sello selva semana senda sensor sierra silla sirena sobre socia socio soda soga soja sombra sonda sopa soya subte
sudor suegra suegro suelo suero sushi tabla taller tallo tambor tango tanque tapa tapia tarta taxi taza teatro techo tecla
tejado tejido tela tele templo tenis termo tesoro texto tibia tienda tierra tigre timbre tina tinta tinte tira toalla tocado
tocino tomate tope topo torero torno toro torre torso torta trago traje trampa trapo tribu trigo trofeo tronco trono trozo
trucha trueno tubo turbo urna vaca vacuna valla valle vapor vara vaso vecina vecino vejiga vela velo vena venado venda
verano verde vereda video vidrio viejo viento villa vinilo viola viuda vuelo vuelta yate yegua yerba yerno yeso yoga yogur
yuca yugo zanja zapato zinc zorro zumo
`,
  F: `
abeja abuela acera actriz adulta agenda agua aguja alarma aldea aleta alfa alumna amiga ancla antena arca arena asta aula
aurora avena azotea baba balsa banana banca banda barba barca barra basura bata bebida bici blusa boca bocina bodega bola
bolsa bota brisa broma bruja cabeza cabina cabra cadena caja cajita calle cama camisa cancha canela capa cara careta carga
carne carpa carta casa caseta casita cebada ceja celda cena ceniza cera cerca cesta chapa chica chicha chispa cima cinta
ciudad clara cobra cocina colina cometa comida compra copa corona correa corta costa crema criada cruz cuadra cuenca cuerda cueva
cumbre cuna curva dama danza diana docena dosis ducha escala escena escoba esfera espada espina esposa espuma estufa faja falda
fauna fecha feria fibra ficha fiera fiesta figura fila finca firma flauta flecha flor flota fosa foto franja frente fresa
fruta fuente funda garra garza gata gemela gira goma gorra gota granja grasa guarda hacha hada harina haya helada hembra
hierba hija hoja honda hora huella huerta imagen isla jarra jaula jefa joya joyas jueza jungla ladera laguna lana lancha
lanza lata lava lengua leona letra liebre liga lila lima lira lista llama llave lluvia loma lona luna lupa madera
madre magia maleta malla malta manada mancha manga manija mano manta marca marea masa maza mecha media menta mesa miel
mina moneda mora mosca moto mujer mula multa nafta nana nariz nasa nata nave nena nevada nevera niebla nieta nieve
noche novela novia nube nuca nuez obrera oliva olla onda oreja orilla oveja pala paleta palma paloma panza pared pasta
pata pelota peluca pepa pera perla pesa pesca piedra piel pierna pieza pila pileta pinza pipa pista pizza placa planta
playa plaza pluma popa posada postal prenda prensa presa prima proa puerta pulpa punta radio rama rampa rana rata raya
receta recta regla reina reja ribera risa roca ronda ropa rosa rosca rueda ruina ruta sabina sala salida salsa seda
selva semana senda sierra silla sirena socia soda soga soja sombra sonda sopa soya suegra tabla tapa tapia tarta taza
tecla tela tele tibia tienda tierra tina tinta tira toalla torre torta trampa tribu trucha urna vaca vacuna valla vara
vecina vejiga vela vena venda vereda villa viola viuda vuelta yegua yerba yuca zanja
`,
  V: `
aborda abraza abre acecha acerca aclara activa acusa adapta admira adopta adora aferra afloja agarra agita agota agrega agrupa ahoga
ahorra alaba alarga alarma alegra aleja alerta aloja alza anima anota apaga apoya apunta arroja arruga aspira asusta ataca aterra
atrapa ayuda baja barre bate besa borda borra brinda bromea burla busca cabe caduca cala calza cambia cansa canta capta
carga centra cesa checa choca cierra clava cobra coloca come comete compra copia corta cotiza crece cruza cubre cuela cuelga
cuida cursa debuta dedica deduce deja delata desata dibuja dice dirige divide dobla echa edita educa eleva elige emana emerge
emplea empuja encara enfada enfoca enlaza enoja entra erige escapa escoge escupe espera estima estira evita exhibe exige extrae falla
fija filma filtra finge forja forma frena fuma funde goza graba grita habita habla hereda hierve huele hunde ignora iguala
imita impone incita induce inunda invade invoca irrita jala juega late libera lidera limpia lleva lucha maneja merece miente milita
mira moja mola monta motiva muerde mueve navega niega nutre obliga ocurre odia olvida omite opina opone opta ordena paga
pasa patea pega pela pesa pide piensa pierde pilla pincha pinta pisa pone porta posa posee postea prende presta pulsa
quema quiere quita rasca recoge relaja relata remata remite repara repasa resume reta retira retoma revela revive rinde rodea rompe
roza saca sacude saluda seduce sella sigue simula sirve somete sopla sube suelta sujeta tala tiende tira toca tolera toma
topa trae traga tuitea ubica urge valora vende vibra vierte vigila viste voltea vota vuelca
`,
  S: `
aborda abraza abre acecha acerca aclara activa acusa adapta admira adopta adora aferra afloja agarra agita agota agrega agrupa ahoga
ahorra alaba alarga alarma alegra aleja alerta aloja alza anda anima anota apaga apoya apunta arde arroja arruga asoma aspira
asusta ataca aterra atrapa avanza ayuda baila baja barre bate besa borda borra brilla brinda bromea brota burla busca cabe
caduca cala calla calza cambia camina cansa canta capta carga centra cesa charla checa choca cierra clava cobra coloca come
compra copia corre corta cotiza crece cruza cubre cuela cuelga cuida cursa debuta dedica deduce deja delata desata dibuja dice
dirige divide dobla duerme echa edita educa eleva elige emana emerge emplea empuja encara enfada enfoca enlaza enoja entra erige
escapa escoge escupe espera estima estira evita exhibe exige extrae falla fija filma filtra finge fluye forja forma frena fuma
funde gira goza graba grita habita habla hereda hierve huele hunde huye ignora iguala imita impone incita induce inunda invade
invoca irrita jala juega late libera lidera limpia llega lleva llora llueve lucha maneja merece miente milita mira moja mola
monta motiva muerde mueve nace navega niega nutre obliga ocurre odia olvida omite opina opone opta ordena oscila paga pasa
pasea patea pega pela pesa pide piensa pierde pilla pincha pinta pisa pita pone porta posa posee postea prende presta
pulsa quema quiere quita rasca recoge relaja relata remata remite repara repasa resume reta retira retoma revela revive reza rinde
rodea rompe ronca roza ruega saca sacude salta saluda sangra seduce sella sigue simula sirve somete sopla sube suda suelta
suena sufre sujeta tala tarda tiende tira toca tolera toma topa trae traga tuitea ubica urge valora vende viaja vibra
viene vierte vigila viste vive voltea vota vuela vuelca vuelve yace
`,
  A: `
activo|activa adulto|adulta aguado|aguada agudo|aguda alegre alerta alto|alta amable amante amargo|amarga amplio|amplia ancho|ancha apache asado|asada astuto|astuta atado|atada atento|atenta atroz audaz azul
bajo|baja batido|batida bebido|bebida bello|bella blanco|blanca blando|blanda bonito|bonita borde bravo|brava bronco|bronca brusco|brusca brutal bueno|buena calvo|calva canela canino|canina canso|cansa caribe caro|cara casado|casada
casero|casera celoso|celosa chico|chica ciego|ciega claro|clara cocido|cocida coral corto|corta crema crudo|cruda cruel deluxe denso|densa dental divino|divina doble dorado|dorada dorsal dulce duro|dura
echado|echada enorme escaso|escasa espeso|espesa exacto|exacta facial falso|falsa famoso|famosa feliz feroz fiero|fiera fino|fina firme flojo|floja floral fluido|fluida fresco|fresca frito|frita fuerte fugaz
gemelo|gemela grande gris grueso|gruesa guapo|guapa guiado|guiada harto|harta hecho|hecha helado|helada hippie hondo|honda hostil hueco|hueca humano|humana inerte infame joven jugoso|jugosa largo|larga lejano|lejana
lento|lenta ligero|ligera lila limpio|limpia lindo|linda liso|lisa listo|lista llano|llana lleno|llena lujoso|lujosa maduro|madura malo|mala manso|mansa marino|marina masivo|masiva mate medio|media menudo|menuda metido|metida minero|minera
mixto|mixta mojado|mojada molido|molida mono|mona morado|morada movido|movida mudo|muda mural nevado|nevada obrero|obrera odioso|odiosa oliva opaco|opaca oscuro|oscura oval pardo|parda pelado|pelada peludo|peluda picado|picada pillo|pilla
plano|plana pobre poco|poca polaco|polaca polar postal puro|pura quieto|quieta quinto|quinta raro|rara recto|recta reptil ritual rival rojo|roja romo|roma rosa rosado|rosada roto|rota rubio|rubia
rudo|ruda rural salado|salada salvo|salva sano|sana santo|santa seco|seca sereno|serena severo|severa sobrio|sobria solito|solita solo|sola sonoro|sonora sordo|sorda suave sucio|sucia suelto|suelta sumiso|sumisa sumo|suma tapado|tapada
tenso|tensa tenue tibio|tibia tierno|tierna tinto|tinta torpe tribal turbio|turbia urbano|urbana usado|usada vacuno|vacuna vago|vaga vasto|vasta vecino|vecina veloz verde viejo|vieja viral viudo|viuda vivido|vivida
vivo|viva vocal zurdo|zurda
`
};
