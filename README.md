<div align="center">

# Reinos Abiertos 🦀

**Open Realms** · versión 3.25.0

Plataformas 2D de mundo abierto en pixel-art protagonizadas por **Rumbo**, un explorador con gorra de aviador, gafas y bufanda al viento: **18 reinos** para explorar, **18 guardianes**, taladros, gancho, tiempo detenido, portales de espejo, pompas para montar, faroles que encienden puentes de luz, un jardín donde te encoges o te haces gigante, un observatorio donde caminas por el techo, un taller de papel donde recortas y pegas el mundo con tijeras, unas dunas donde cavas y viertes arena con una pala, un valle de sueños donde duermes a los bichos con una canción de cuna para usarlos de nube, una feria nocturna donde enciendes mechas con chispas y vuelas en morteros, un ferrocarril de montaña donde corres en vagoneta y tiendes tus propios rieles, música chiptune original y un motor propio escrito en **Rust**.

<img src="docs/media/trailer.gif" width="780" alt="Clips reales del juego: la Aldea Raíz, el Super Taladro atravesando la roca, un puente de cajas sobre la tinta, el gancho en las Cumbres del Trueno, el tiempo detenido en la Relojería, el Teclado Gigante, el Lago Helado y la Estrella Prisma">

<sub>Clips reales del juego, grabados con el mismo motor y el mismo renderer que corren en el iPhone (<code>npm run preview:clips</code>).</sub>

</div>

> 🤖 **¿Eres un agente de IA (Gemini, Claude u otro)?** Lee primero [`AGENTS.md`](AGENTS.md). No necesitas compilar nada: editas, abres un PR y GitHub Actions compila el motor Rust, lo prueba y publica con EAS Update.

> 🔮 **Plans for later** (Expo rename to `open-realms` and moving the whole game to English): [`FUTURE.md`](FUTURE.md).

## 📸 Galería

### Los dieciocho reinos

<table>
  <tr>
    <td width="50%"><img src="docs/screenshots/r1-aldea.png" width="100%" alt="Aldea Raíz: el Abuelo Raíz saluda junto a su casa y el puesto del Búho mercader"></td>
    <td width="50%"><img src="docs/screenshots/r1-caverna.png" width="100%" alt="Caverna de Cristal con cristales violetas bajo tierra"></td>
  </tr>
  <tr><td colspan="2" align="center"><b>R-1 Raíces Hondas</b> · la Aldea Raíz, con el Abuelo Raíz y el Búho mercader, y la Caverna de Cristal bajo tierra</td></tr>
  <tr>
    <td><img src="docs/screenshots/r2-barco.png" width="100%" alt="Barco naufragado con su vela sobre el mar de tinta"></td>
    <td><img src="docs/screenshots/r2-puente.png" width="100%" alt="Puente de cajas de madera construido sobre la tinta"></td>
  </tr>
  <tr><td colspan="2" align="center"><b>R-2 Archipiélago Tinta</b> · el barco naufragado y un puente de cajas tendido sobre el mar de tinta</td></tr>
  <tr>
    <td><img src="docs/screenshots/r3-muelle.png" width="100%" alt="Muelle industrial de noche con una casa y un robot aldeano"></td>
    <td><img src="docs/screenshots/r3-oceano.png" width="100%" alt="Buceando en el océano de la Fosa Magnética entre algas"></td>
  </tr>
  <tr><td colspan="2" align="center"><b>R-3 Fosa Magnética</b> · los muelles de noche y el océano abisal, donde los bloques imán te lanzan fuera del agua</td></tr>
  <tr>
    <td><img src="docs/screenshots/r4-gancho.png" width="100%" alt="Balanceándose con el gancho de un anillo dorado entre torres de mármol"></td>
    <td><img src="docs/screenshots/r4-jardin.png" width="100%" alt="Jardín Colgante: una isla de pasto flotando sobre el mar de nubes"></td>
  </tr>
  <tr><td colspan="2" align="center"><b>R-4 Cumbres del Trueno</b> · el gancho entre anillos dorados y el Jardín Colgante sobre el mar de nubes</td></tr>
  <tr>
    <td><img src="docs/screenshots/r5-tiempo.png" width="100%" alt="Tiempo detenido: péndulos y enemigos congelados dentro de una burbuja"></td>
    <td><img src="docs/screenshots/r5-eco.png" width="100%" alt="El eco violeta del pasado pisa una placa de presión"></td>
  </tr>
  <tr><td colspan="2" align="center"><b>R-5 Relojería Eterna</b> · ¡tiempo detenido! y tu eco de hace 2 segundos pisando las placas por ti</td></tr>
  <tr>
    <td><img src="docs/screenshots/r6-piano.png" width="100%" alt="Teclado Gigante con un arpa dorada y corcheas saltarinas"></td>
    <td><img src="docs/screenshots/r6-compas.png" width="100%" alt="Puente del Compás con bloques rojos y azules que cambian al ritmo"></td>
  </tr>
  <tr><td colspan="2" align="center"><b>R-6 Sinfonía Celeste</b> · el Teclado Gigante y el Puente del Compás, cuyos bloques cambian al ritmo de la música</td></tr>
  <tr>
    <td><img src="docs/screenshots/r7-aldea.png" width="100%" alt="Aldea Iglú nevada bajo la luna"></td>
    <td><img src="docs/screenshots/r7-lago.png" width="100%" alt="Lago Helado con témpanos y agua congelada para cruzar"></td>
  </tr>
  <tr><td colspan="2" align="center"><b>R-7 Glaciar Aurora</b> · la Aldea Iglú y el Lago Helado, que se cruza congelando el agua</td></tr>
  <tr>
    <td><img src="docs/screenshots/r8-puente.png" width="100%" alt="Puente de Basalto: columnas de roca volcánica sobre un río de lava, con una salamandra y un cangrejo"></td>
    <td><img src="docs/screenshots/r8-crater.png" width="100%" alt="Mirador del Cráter con una salamandra dorada, un cofre y la Estrella Prisma"></td>
  </tr>
  <tr><td colspan="2" align="center"><b>R-8 Forja de Magma</b> · el Puente de Basalto sobre el río de lava y el Mirador del Cráter</td></tr>
  <tr>
    <td><img src="docs/screenshots/r9-plaza.png" width="100%" alt="Plaza del Caleidoscopio: el espejo Luna abierto en el panel de azogue de la plaza"></td>
    <td><img src="docs/screenshots/r9-espejo.png" width="100%" alt="Rumbo sale por el espejo Sol, en lo alto de la Torre del Primer Reflejo, junto a un cofre"></td>
  </tr>
  <tr><td colspan="2" align="center"><b>R-9 Palacio de los Espejos</b> · abre el espejo Luna en la plaza, entra por él… y sal por el espejo Sol en lo alto de la torre</td></tr>
  <tr>
    <td><img src="docs/screenshots/r10-pompa.png" width="100%" alt="¡ATRAPADO! Un erizo de espuma encerrado en una pompa rosada junto a un cangrejo dorado, en la orilla de la laguna"></td>
    <td><img src="docs/screenshots/r10-burbujero.png" width="100%" alt="Rumbo sube montado en la pompa del burbujero hasta el Mirador de la aldea, sobre la laguna turquesa"></td>
  </tr>
  <tr><td colspan="2" align="center"><b>R-10 Laguna de Pompas</b> · encierra a un enemigo en una pompa y súbete encima, o deja que un burbujero te lleve hasta lo alto</td></tr>
  <tr>
    <td><img src="docs/screenshots/r11-puente.png" width="100%" alt="Dos faroles encienden el Puente de Luz: Rumbo camina sobre bloques de luz ámbar por encima de un foso oscuro"></td>
    <td><img src="docs/screenshots/r11-cueva.png" width="100%" alt="Cueva de las Sombras: un farol enciende el puente de luz sobre el foso de púas, entre vetas y orbes"></td>
  </tr>
  <tr><td colspan="2" align="center"><b>R-11 Bosque de Faroles</b> · lanza un farol y su luz hace aparecer los puentes de luz… y disuelve los muros de sombra</td></tr>
  <tr>
    <td><img src="docs/screenshots/r12-hojas.png" width="100%" alt="Rumbo, diminuto, parado sobre una hoja por encima de la Pradera de Zarzas"></td>
    <td><img src="docs/screenshots/r12-galletas.png" width="100%" alt="Rumbo, gigante, atraviesa el Muro de Galletas y lo hace migas"></td>
  </tr>
  <tr><td colspan="2" align="center"><b>R-12 Jardín del Gigante</b> · encógete para pararte sobre las hojas y pasar por las ratoneras… o hazte gigante para romper el Muro de Galletas</td></tr>
  <tr>
    <td><img src="docs/screenshots/r13-galeria.png" width="100%" alt="Rumbo, cabeza abajo, camina por el techo de la Galería de Cuarzo; abajo, los cristales que cortan"></td>
    <td><img src="docs/screenshots/r13-boveda.png" width="100%" alt="Una caída larga hacia arriba rompió el techo de meteorito: Rumbo entra a la Bóveda escondida y encuentra una reliquia"></td>
  </tr>
  <tr><td colspan="2" align="center"><b>R-13 Observatorio Invertido</b> · invierte tu gravedad para caminar por el techo… y rompe las rocas de meteorito cayendo hacia arriba</td></tr>
  <tr>
    <td><img src="docs/screenshots/r14-muro.png" width="100%" alt="Rumbo recortó dos hojas de la base del Muro de Papel y las lleva en el HUD; el muro queda colgando del techo de cartón"></td>
    <td><img src="docs/screenshots/r14-pliegue.png" width="100%" alt="Un tramo del puente de pliegues se dobló en V bajo Rumbo, que cae al Barranco del Pliegue"></td>
  </tr>
  <tr><td colspan="2" align="center"><b>R-14 Taller de Papel</b> · recorta hojas de papel con las tijeras y pégalas donde las necesites… pero no te quedes parado sobre un pliegue</td></tr>
  <tr>
    <td><img src="docs/screenshots/r15-dunas.png" width="100%" alt="En el Mar de Dunas, Rumbo cava con la pala la arena suelta dorada y lleva 3 puñados en el HUD: ARENA 1/5, 2/5, 3/5"></td>
    <td><img src="docs/screenshots/r15-movedizas.png" width="100%" alt="Rumbo vierte arena junto a las arenas movedizas, un foso oscuro de arena espesa que se traga todo lo que se queda quieto"></td>
  </tr>
  <tr><td colspan="2" align="center"><b>R-15 Dunas del Reloj de Arena</b> · cava arena suelta con la pala y viértela para armar rampas, rellenar arenas movedizas y enterrar bichos</td></tr>
  <tr>
    <td><img src="docs/screenshots/r16-sueno.png" width="100%" alt="En el Prado de las Ovejas, una oveja soñadora se durmió con la canción de cuna y quedó convertida en una nube mullida, con «Zzz» encima"></td>
    <td><img src="docs/screenshots/r16-espinas.png" width="100%" alt="Un muro de espinas de pesadilla, moradas y con ojos rojos que parpadean, corta el paso al Bosque de las Pesadillas"></td>
  </tr>
  <tr><td colspan="2" align="center"><b>R-16 Valle de los Sueños</b> · duerme a los bichos con una canción de cuna para usarlos de nube, y despiértalos con el despertador para salir volando</td></tr>
  <tr>
    <td><img src="docs/screenshots/r17-mecha.png" width="100%" alt="En el Callejón de las Mechas, una chispa encendió el Puente de Mecha y el fuego corre por él sobre el foso de púas"></td>
    <td><img src="docs/screenshots/r17-cohete.png" width="100%" alt="Rumbo sube por las brasas que dejó la palmera de un cohete, junto a la noria y las carpas de la feria"></td>
  </tr>
  <tr><td colspan="2" align="center"><b>R-17 Feria de Fuegos</b> · enciende mechas con chispas, revienta pólvora en cadena y sube por las brasas de tus propios cohetes</td></tr>
  <tr>
    <td><img src="docs/screenshots/r18-vagoneta.png" width="100%" alt="Rumbo va de pie en la vagoneta por la vía de la Estación del Valle, con su balasto, un vagón de carbón y el tope a rayas al final"></td>
    <td><img src="docs/screenshots/r18-viaducto.png" width="100%" alt="En el Viaducto del Barranco, Rumbo acaba de tender rieles nuevos sobre el tramo caído, con los caballetes de madera debajo y los picos nevados al fondo"></td>
  </tr>
  <tr><td colspan="2" align="center"><b>R-18 Rieles del Expreso</b> · corre en vagoneta, tiende tus propios rieles sobre los barrancos y salta de aguja en aguja hasta la cima</td></tr>
</table>

### Guardianes y desafíos

<table>
  <tr>
    <td width="25%" align="center"><img src="docs/screenshots/jefe-topo.png" width="100%" alt="Topo Rey Taladro"><br><sub>Topo Rey Taladro</sub></td>
    <td width="25%" align="center"><img src="docs/screenshots/jefe-kraken.png" width="100%" alt="Kraken Cromático"><br><sub>Kraken Cromático</sub></td>
    <td width="25%" align="center"><img src="docs/screenshots/jefe-leviatan.png" width="100%" alt="Núcleo Leviatán"><br><sub>Núcleo Leviatán</sub></td>
    <td width="25%" align="center"><img src="docs/screenshots/jefe-titan.png" width="100%" alt="Titán del Trueno"><br><sub>Titán del Trueno</sub></td>
  </tr>
  <tr>
    <td align="center"><img src="docs/screenshots/jefe-relojero.png" width="100%" alt="Gran Relojero con el tiempo detenido"><br><sub>Gran Relojero</sub></td>
    <td align="center"><img src="docs/screenshots/jefe-sinfonico.png" width="100%" alt="Maestro Sinfónico"><br><sub>Maestro Sinfónico</sub></td>
    <td align="center"><img src="docs/screenshots/jefe-yeti.png" width="100%" alt="Yeti Glacial"><br><sub>Yeti Glacial</sub></td>
    <td align="center"><img src="docs/screenshots/jefe-coloso.png" width="100%" alt="Coloso de Magma lanzando bolas de magma en la Fragua del Titán"><br><sub>Coloso de Magma</sub></td>
  </tr>
  <tr>
    <td align="center"><img src="docs/screenshots/jefe-arlequin.png" width="100%" alt="Arlequín de Cristal bailando en el aire sobre la Sala del Trono"><br><sub>Arlequín de Cristal</sub></td>
    <td align="center"><img src="docs/screenshots/r9-galeria.png" width="100%" alt="Galería del palacio: la mira del espejo atraviesa el muro de vidrio, con un Mímico y un cangrejo"><br><sub>La mira atraviesa el vidrio (R-9)</sub></td>
    <td align="center"><img src="docs/screenshots/jefe-ballena.png" width="100%" alt="La Ballena de Espuma baja en picada sobre la Isla del Trono; una flecha amarilla marca su lomo"><br><sub>Ballena de Espuma</sub></td>
    <td align="center"><img src="docs/screenshots/r10-fabrica.png" width="100%" alt="Fábrica de Jabón: piso de jabón rosado, un burbujero, una tina de espuma, un erizo y el soplador de nácar en la repisa"><br><sub>La Fábrica de Jabón (R-10)</sub></td>
  </tr>
  <tr>
    <td align="center"><img src="docs/screenshots/jefe-buho.png" width="100%" alt="El Búho Eclipse, encandilado por un farol, cae al suelo del claro con los ojos en espiral"><br><sub>Búho Eclipse, encandilado</sub></td>
    <td align="center"><img src="docs/screenshots/r11-destello.png" width="100%" alt="Destello (Y): un anillo de luz se abre alrededor de Rumbo en la Cueva de las Sombras"><br><sub>El destello (R-11)</sub></td>
    <td align="center"><img src="docs/screenshots/r11-faro.png" width="100%" alt="Dentro de la Torre del Faro: un farol lanzado hacia arriba enciende el primer escalón de luz"><br><sub>La Torre del Faro (R-11)</sub></td>
    <td align="center"><img src="docs/screenshots/r11-nido.png" width="100%" alt="Un Sombrío de ojos amarillos acecha junto al tronco del Nido de las Polillas"><br><sub>Un Sombrío acecha (R-11)</sub></td>
  </tr>
  <tr>
    <td align="center"><img src="docs/screenshots/jefe-escarabajo.png" width="100%" alt="¡VOLTEADO! Rumbo, gigante, frena la embestida del Escarabajo Acorazado y lo deja panza arriba"><br><sub>Escarabajo Acorazado, volteado</sub></td>
    <td align="center"><img src="docs/screenshots/r12-hormiguero.png" width="100%" alt="Rumbo, diminuto, en la Cámara de la Reina del Hormiguero, entre hormigas y una regadera"><br><sub>El Hormiguero (R-12)</sub></td>
    <td align="center"><img src="docs/screenshots/r12-maceta.png" width="100%" alt="Rumbo, diminuto, sube por las hojas pegadas al tallo de la Maceta Gigante"><br><sub>La Maceta Gigante (R-12)</sub></td>
    <td align="center"><img src="docs/screenshots/r12-charco.png" width="100%" alt="Rumbo, diminuto, sobre un nenúfar del Charco de la Rana; bajo la orilla, la ratonera sumergida de la gruta"><br><sub>El Charco de la Rana (R-12)</sub></td>
  </tr>
  <tr>
    <td align="center"><img src="docs/screenshots/revancha-gong.png" width="100%" alt="Rumbo junto al gong de bronce de la revancha en la Fragua del Titán, con el aviso ▲: GONG DE LA REVANCHA"><br><sub>El gong de la revancha (3.16)</sub></td>
    <td align="center"><img src="docs/screenshots/revancha-coloso.png" width="100%" alt="¡REVANCHA! El gong vibra y el Coloso de Magma vuelve furioso, envuelto en un aura roja; arriba, la barra roja con el trofeo y el cronómetro"><br><sub>Revancha: Coloso de Magma</sub></td>
    <td align="center"><img src="docs/screenshots/revancha-yeti.png" width="100%" alt="El Yeti Glacial vuelve furioso junto al gong, con la barra de la revancha y el cronómetro en 0:00"><br><sub>Revancha: Yeti Glacial</sub></td>
    <td align="center"><img src="docs/screenshots/revancha-topo.png" width="100%" alt="El Topo Rey Taladro furioso, con su aura roja, persigue a Rumbo en la Fosa del Rey"><br><sub>Revancha: Topo Rey Taladro</sub></td>
  </tr>
  <tr>
    <td align="center"><img src="docs/screenshots/jefe-cometa.png" width="100%" alt="¡ESTRELLADO! Una estrella fugaz derriba al Cometa Errante, que queda aturdido y apagado en el suelo"><br><sub>Cometa Errante, estrellado</sub></td>
    <td align="center"><img src="docs/screenshots/r13-torre.png" width="100%" alt="Rumbo, cabeza abajo bajo una plataforma de la Torre del Telescopio"><br><sub>La Torre del Telescopio (R-13)</sub></td>
    <td align="center"><img src="docs/screenshots/r13-crater.png" width="100%" alt="Colgado bajo el arco de roca del Cráter de Meteoritos, Rumbo lanza una estrella fugaz"><br><sub>El Cráter de Meteoritos (R-13)</sub></td>
    <td align="center"><img src="docs/screenshots/r13-cupula.png" width="100%" alt="Rumbo, cabeza abajo bajo el vidrio de la Cúpula Estelar, junto a un orbitón dorado"><br><sub>La Cúpula Estelar (R-13)</sub></td>
  </tr>
  <tr>
    <td align="center"><img src="docs/screenshots/jefe-grulla.png" width="100%" alt="¡SE ARRUGÓ! La Grulla Monarca se estrelló contra la hoja de papel que pegó Rumbo y quedó arrugada en el suelo"><br><sub>Grulla Monarca, arrugada</sub></td>
    <td align="center"><img src="docs/screenshots/r14-torre.png" width="100%" alt="En la Torre de Cartón, Rumbo recortó el techo de papel y apunta dónde pegar la hoja; el cartón no se deja cortar"><br><sub>La Torre de Cartón (R-14)</sub></td>
    <td align="center"><img src="docs/screenshots/r14-bosque.png" width="100%" alt="Rumbo sobre una columna de cartón del Bosque de Grullas, junto a una reliquia y una grulla de papel"><br><sub>El Bosque de Grullas (R-14)</sub></td>
    <td align="center"><img src="docs/screenshots/r14-biblioteca.png" width="100%" alt="Rumbo en el piso alto de la Biblioteca de Papel, entre estantes de papel y un techo con un hueco de papel"><br><sub>La Biblioteca de Papel (R-14)</sub></td>
  </tr>
  <tr>
    <td align="center"><img src="docs/screenshots/jefe-escorpion.png" width="100%" alt="¡ATASCADO! El Escorpión del Reloj pasó bajo la arena que vertió Rumbo y salió aturdido, panza arriba"><br><sub>Escorpión del Reloj, atascado</sub></td>
    <td align="center"><img src="docs/screenshots/r15-monticulo.png" width="100%" alt="Bajo la arena de su guarida, el Escorpión del Reloj avanza como un montículo: sólo asoma el reloj de arena de su cola"><br><sub>El montículo que te sigue (R-15)</sub></td>
    <td align="center"><img src="docs/screenshots/r15-tumba.png" width="100%" alt="La Tumba de la Caravana, escondida bajo el Mar de Dunas, con una reliquia, un cofre y una enredadera para salir"><br><sub>La Tumba de la Caravana (R-15)</sub></td>
    <td align="center"><img src="docs/screenshots/r15-templo.png" width="100%" alt="El piso alto del Templo del Reloj, con un reloj de arena gigante, un escarabajo rodador dorado y una reliquia"><br><sub>El Templo del Reloj (R-15)</sub></td>
  </tr>
  <tr>
    <td align="center"><img src="docs/screenshots/jefe-insomne.png" width="100%" alt="El Insomne, una luna con gorro de dormir y ojeras, flota sobre su alcoba y lanza orbes de pesadilla"><br><sub>El Insomne, desvelado</sub></td>
    <td align="center"><img src="docs/screenshots/r16-insomne-dormido.png" width="100%" alt="¡SE DURMIÓ! El Insomne bostezó, Rumbo le cantó una canción de cuna y quedó dormido en el suelo, con «Zzz» encima"><br><sub>El Insomne, dormido</sub></td>
    <td align="center"><img src="docs/screenshots/r16-castillo.png" width="100%" alt="Dentro del Castillo de Almohadas, con un techo de almohadas, bloques de juguete, un despertador dorado y el osito de peluche que perdió Pijamín"><br><sub>El Castillo de Almohadas (R-16)</sub></td>
    <td align="center"><img src="docs/screenshots/r16-valle.png" width="100%" alt="La Aldea de la Almohada, con camas, faroles de luna, el Abuelo Sopor, la Mercadera Lunita y Pijamín"><br><sub>La Aldea de la Almohada (R-16)</sub></td>
  </tr>
  <tr>
    <td align="center"><img src="docs/screenshots/jefe-fenix.png" width="100%" alt="El Fénix de Pólvora, posado sobre el mortero de una torre de lona a rayas, en la Arena del Fénix"><br><sub>Fénix de Pólvora, en su torre</sub></td>
    <td align="center"><img src="docs/screenshots/r17-canon.png" width="100%" alt="¡Bala de cañón humana! El mortero lanzó a Rumbo por los aires hacia el Mirador"><br><sub>El Cañón Humano (R-17)</sub></td>
    <td align="center"><img src="docs/screenshots/r17-polvora.png" width="100%" alt="Una chispa revienta las cajas de pólvora del Almacén, que estallan en cadena"><br><sub>El Almacén de Pólvora (R-17)</sub></td>
    <td align="center"><img src="docs/screenshots/r17-carpa.png" width="100%" alt="Dentro de la Carpa Mayor, Rumbo sobre un mortero, junto a un petardito encendido y un molinete"><br><sub>La Carpa Mayor (R-17)</sub></td>
  </tr>
  <tr>
    <td align="center"><img src="docs/screenshots/jefe-expreso.png" width="100%" alt="El Expreso de Hierro, volcado con las ruedas al aire junto a la aguja de la Cochera, mientras Rumbo se prepara para pisarle la caldera"><br><sub>Expreso de Hierro, descarrilado</sub></td>
    <td align="center"><img src="docs/screenshots/r18-cremallera.png" width="100%" alt="¡Aguja en subida! La vagoneta salta de la vía del suelo a la vía alta de la Cremallera"><br><sub>La Cremallera (R-18)</sub></td>
    <td align="center"><img src="docs/screenshots/r18-mina.png" width="100%" alt="Dentro de la Mina de Carbón: la vagoneta corre hacia un muro de carbón, con un vagón y una Carbonilla en la vía"><br><sub>La Mina de Carbón (R-18)</sub></td>
    <td align="center"><img src="docs/screenshots/r18-estacion.png" width="100%" alt="La Estación del Valle, con la Jefa de Estación Andenia, el Maquinista Bielo y Tuerquita"><br><sub>La Estación del Valle (R-18)</sub></td>
  </tr>
</table>

### 📖 Bestiario (3.19)

<table>
  <tr>
    <td colspan="2" align="center"><img src="docs/screenshots/bestiario-especies.png" width="100%" alt="Lámina del Bestiario: las 42 especies de enemigos de los 14 reinos, cada una con su nombre y su reino, y abajo los 14 guardianes"><br><sub>Las 42 especies y los 14 guardianes</sub></td>
  </tr>
  <tr>
    <td width="50%" align="center"><img src="docs/screenshots/bestiario-topo.png" width="100%" alt="Aviso BESTIARIO: Topo al ver el primer topo de Raíces Hondas"><br><sub>Aviso de especie nueva (R-1)</sub></td>
    <td width="50%" align="center"><img src="docs/screenshots/bestiario-pinguino.png" width="100%" alt="Aviso BESTIARIO: Pingüino junto a un pingüino del Glaciar Aurora"><br><sub>Aviso de especie nueva (R-7)</sub></td>
  </tr>
</table>

### 👕 Vestuario

<table>
  <tr>
    <td colspan="2" align="center"><img src="docs/screenshots/vestuario-trajes.png" width="100%" alt="Los 23 trajes del Vestuario: el Explorador Clásico, uno por cada reino de R-1 a R-18 y los especiales Traje Dorado, Furia, Naturalista y Leyenda de los Reinos"><br><sub>Los 23 trajes: uno por reino y 4 especiales</sub></td>
  </tr>
  <tr>
    <td width="50%" align="center"><img src="docs/screenshots/vestuario-minero.png" width="100%" alt="Aviso VESTUARIO: Minero de Raíces, con Rumbo de casco amarillo y chaqueta café en la Aldea Raíz"><br><sub>Aviso de traje nuevo (R-1)</sub></td>
    <td width="50%" align="center"><img src="docs/screenshots/vestuario-glaciar.png" width="100%" alt="Rumbo con el Abrigo Glaciar, gorro blanco y chaqueta celeste, en la Aldea Iglú"><br><sub>Abrigo Glaciar en el Glaciar Aurora (R-7)</sub></td>
  </tr>
</table>

### Poderes y secretos

<table>
  <tr>
    <td width="33%" align="center"><img src="docs/screenshots/taladro-arriba.png" width="100%" alt="Super Taladro perforando la piedra hacia arriba"><br><sub>Super Taladro hacia arriba</sub></td>
    <td width="33%" align="center"><img src="docs/screenshots/taladro-lado.png" width="100%" alt="Dash perforador abriendo un túnel en la roca"><br><sub>Túnel en la roca con el Taladro de Diamante</sub></td>
    <td width="33%" align="center"><img src="docs/screenshots/estrella-prisma.png" width="100%" alt="Estrella Prisma: invencible con aura de arcoíris"><br><sub>Estrella Prisma</sub></td>
  </tr>
  <tr>
    <td align="center"><img src="docs/screenshots/dorado.png" width="100%" alt="Enemigo dorado con corona"><br><sub>Enemigos dorados</sub></td>
    <td align="center"><img src="docs/screenshots/pesca.png" width="100%" alt="Pescando en el Puerto Tinta"><br><sub>Pesca en los 18 reinos</sub></td>
    <td align="center"><img src="docs/screenshots/pausa.png" width="100%" alt="Menú de pausa con la medalla del reino y el viaje entre reinos"><br><sub>Pausa: medallas y viaje entre reinos</sub></td>
  </tr>
  <tr>
    <td align="center"><img src="docs/screenshots/combate.png" width="100%" alt="Desafío de Combate: oleadas en la Arena del Acantilado"><br><sub>Desafío de Combate</sub></td>
    <td align="center"><img src="docs/screenshots/r8-erupcion.png" width="100%" alt="Erupción: Rumbo sale disparado hacia arriba sobre la lava"><br><sub>Erupción (R-8)</sub></td>
    <td align="center"><img src="docs/screenshots/enredadera.png" width="100%" alt="Enredadera Relámpago: tres enredaderas brotan de una sola semilla"><br><sub>Enredadera Relámpago (R-1)</sub></td>
  </tr>
  <tr>
    <td align="center"><img src="docs/screenshots/vetas-minera.png" width="100%" alt="La Minera Greda en la Aldea Raíz vende el Detector de Vetas"><br><sub>La Minera y su tienda de vetas</sub></td>
    <td align="center"><img src="docs/screenshots/vetas-glaciar.png" width="100%" alt="Tapón de vetas de hielo sobre la Cueva de Vetas del Glaciar"><br><sub>Vetas en el Glaciar Aurora (R-7)</sub></td>
    <td align="center"><img src="docs/screenshots/vetas-cueva.png" width="100%" alt="Dentro de la Cueva de Vetas de la Forja: el dash rompe la pared de gemas"><br><sub>Cueva de Vetas y su pared de gemas (R-8)</sub></td>
  </tr>
</table>

---

## El motor

Toda la simulación vive en un **único motor escrito en Rust** que corre en todas partes; el juego está pensado para **Expo (SDK 58)** en horizontal (iPhone 12):

- **Expo Go:** el motor Rust se compila a `wasm32` y luego a JavaScript puro con `wasm2js` (`src/engine/generated/reinosEngine.js`). Simula ~0,3 ms por frame sin JIT.
- **Build nativo (EAS / dev build):** el mismo crate se enlaza como `staticlib` vía el módulo Expo `ReinosRust`.

Ya no existe un motor “espejo” en TypeScript: lo que se prueba con `cargo test` es exactamente lo que se juega.

---

## Cómo jugar en tu iPhone (Expo Go)

```bash
npm install
npx expo start          # o: npx expo start --tunnel
```

Escanea el QR con la cámara del iPhone y ábrelo en **Expo Go**. El juego se bloquea en horizontal.

## Controles

| Botón | Acción |
|---|---|
| ◀ ▶ | Moverse |
| ▲ | Trepar enredaderas/cadenas, **hablar con aldeanos**, **comprar** en la tienda, **empezar el Desafío de Combate** junto a su tótem, apuntar hacia arriba |
| ▼ | Agacharse / bajar; **en el aire: Pisotón Sísmico** (rompe grietas, suelos agrietados y **vetas**, en cadena) |
| A | Saltar, nadar, doble salto, **planear** (R-2, mantener) |
| B | **Dash = Super Taladro lateral**: atraviesa enemigos y perfora un túnel de 2 casillas de alto (3 con la **Broca Ancha**) |
| B&nbsp;+&nbsp;▲ | **Super Taladro hacia arriba**: sales disparado perforando el techo (3 casillas de ancho, 5 con la **Broca Ancha**). Una vez por salto (dos con el **Turbotaladro**) |
| X | Herramienta del reino: Taladro / Tinta / Pulso EMP / **Gancho** (R-4) / **Detener el tiempo** (R-5) / **Nota musical** (R-6) / **Esquirla de hielo** (R-7) / **Lanza de Magma** (R-8) / **Espejo Sol** (R-9) / **Pompa** (R-10) / **Farol** (R-11) / **Encoger** (R-12) / **Gravedad** (R-13) / **Tijeras** (R-14) / **Pala** (R-15) / **Canción de cuna** (R-16) / **Chispa** (R-17) / **Riel** (R-18) — junto a un cartel de pesca: **pescar** |
| Y | Secundaria: Semilla (con la **Enredadera Relámpago**, 3 enredaderas de golpe) / Cambiar color / Invertir polo / **Ráfaga de viento** (R-4) / **Eco del pasado** (R-5) / **Metrónomo: cambia el compás** (R-6) / **Llamarada** (R-7) / **Erupción** (R-8) / **Espejo Luna** (R-9) / **Burbuja** (R-10) / **Destello** (R-11) / **Gigante** (R-12) / **Estrella fugaz** (R-13) / **Pegar papel** (R-14) / **Verter arena** (R-15) / **Despertador** (R-16) / **Cohete** (R-17) / **Vagoneta** (R-18) — **mantener: volver al santuario** |
| 🧱 | **Construir**: en el aire o nadando pone un bloque bajo tus pies; en el suelo alarga un puente hacia delante. Con ▲: escalón/muro |

La cruceta es grande y prioriza las direcciones puras: si empujas hacia arriba, un leve desvío del pulgar no suma izquierda/derecha (ideal para trepar), y en la enredadera el personaje se centra solo. En **Ajustes → 🎮 Controles** puedes elegir tamaño NORMAL, GRANDES o ENORMES.

Botones de acción: cada dedo pulsa **un solo botón** (el más cercano), salvo **A + B**, que se pueden pulsar juntos con el pulgar entre ambos para correr y saltar. El botón **Y** (semilla, enredadera, eco…) está bien separado arriba a la izquierda de **B**, y 🧱 tiene aire a la izquierda de B, para no pulsarlos sin querer al hacer el dash o el Super Taladro. Los botones **PAUSA** y **MAPA** de la esquina superior izquierda son grandes y siempre responden. El menú de pausa se adapta a la pantalla: en horizontal se reparte en dos columnas y, si no cabe, se desplaza.

### Construcción

- **R-1:** la tierra que taladras se guarda como bloques de tierra.
- **R-2:** cajas de madera para cruzar el mar de tinta (también salvan una caída). Píntalas de azul para rebotar; el Dash las recupera.
- **R-3:** bloques imán de polaridad opuesta: pon uno bajo tus pies y pulsa Y para salir disparado del océano.
- **R-4:** cajas de madera sobre el mar de nubes para tender puentes entre islas.
- Cajas naranjas en el mundo dan +6 bloques, la tienda vende la *Caja de 20 bloques* y en R-2 a R-18 se recargan solos hasta 6.

## Los dieciocho Reinos

| Reino | Tamaño | Qué hay |
|---|---|---|
| **R-1 Raíces Hondas** | 384×112 | Aldea con aldeanos y el Búho mercader, bosque de hongos rebotadores, árbol gigante de tres pisos (con la **Enredadera Relámpago** escondida en su copa), ruinas con sala secreta, estanque, acantilado, cuevas, Caverna de Cristal, lago subterráneo, laberinto de raíces de piedra, bóveda sellada (Taladro de Diamante), ciclo día/noche con lluvia y luciérnagas. Jefe: **Topo Rey Taladro** (salta y provoca sismos). |
| **R-2 Archipiélago Tinta** | 400×96 | Puerto con faro, cadena de islas sobre un mar de tinta, torre de tinta verde, barco naufragado con bodega secreta, islas del cielo y senderos de nubes con corrientes de aire. Tinta azul rebota, naranja acelera, verde pega. Jefe: **Kraken Cromático** (sólo le duele el color de su aura). |
| **R-3 Fosa Magnética** | 352×128 | Muelles industriales, bóveda magnética en el cielo, fábrica con pisos y sala secreta en el techo, mar abisal con arrecifes, bosques de algas, laboratorio hundido con bolsa de aire y la fosa más profunda. Jefe: **Núcleo Leviatán** (cambia de polaridad y dispara anillos). |
| **R-4 Cumbres del Trueno** | 360×110 | Puerto Celeste, Puentes del Viento con anillos para el gancho, Mirador del Viento, Torre Central de mármol, Nido del Halcón sobre el mar de nubes, Jardín Colgante y la Ciudadela. **Nubes frágiles** que se deshacen al pisarlas, **tormentas** cuyos rayos te persiguen al aire libre (refúgiate bajo techo) y **6 pararrayos** que se cargan atrayendo un rayo hasta ellos. Jefe: **Titán del Trueno** — tiene escudo; haz que su propio rayo caiga en un pararrayos de la arena para aturdirlo y golpéalo. |
| **R-5 Relojería Eterna** | 360×100 | Plaza del Reloj, Taller de Engranajes con cintas transportadoras sobre un foso de púas y un pasillo de **péndulos-cuchilla**, Torre del Péndulo, Salón de los Ecos subterráneo, Jardín de Arena y el Campanario. **Placas de presión** que abren compuertas (algunas necesitan dos placas a la vez: tú y tu eco). Jefe: **Gran Relojero** — el tiempo lo protege; detenlo para que caiga al suelo y golpéalo antes de que vuelva a correr. |
| **R-6 Sinfonía Celeste** | 360×100 | Plaza del Teatro con un tambor gigante, **Teclado Gigante** cuyas teclas suenan al pisarlas, Torre de Tambores que te lanzan hacia las nubes, Puente del Compás sobre un foso de púas, Órgano Subterráneo con esclusas rojas y azules, y el Escenario. **Bloques del compás**: los rojos y los azules se turnan solos cada compás (2 s, al ritmo de la música, con aviso parpadeante) y nunca te encierran. **Campanas** escondidas por el reino que suenan con tus notas. Jefe: **Maestro Sinfónico** — lo protege la música; haz sonar a la vez las **3 campanas del escenario** para un *acorde perfecto* que lo aturde y lo hace bajar. |
| **R-7 Glaciar Aurora** | 360×100 | Aldea Iglú bajo la aurora boreal, una **cascada congelada** que sólo el fuego abre, el **Lago Helado** (sus témpanos están separados por agua helada que duele: congélala para cruzar), la Gruta de Cristal con **carámbanos** que caen y un muro de hielo, el **Tobogán** (escalones de nieve y una bajada de hielo para deslizarse) y los Picos de la Aurora con un cristal congelado dentro de un bloque. **El hielo resbala**: cuesta arrancar y frenar. Jefe: **Yeti Glacial** — salta, hace temblar el suelo y lanza bolas de nieve; su armadura de escarcha sólo se derrite con los **3 braseros de su cueva encendidos a la vez**. |
| **R-8 Forja de Magma** | 360×100 | Diseñado por **Gemini** y terminado por Claude. Aldea de la Forja con yunques y hornos (y un **pozo de lava** donde se pesca el pez de lava), el **Puente de Basalto**: columnas de roca sobre un **río de lava** con géiseres que te elevan, la Galería Obsidiana bajo tierra con vetas de mena, la Escalinata y el **Mirador del Cráter**, los Picos de la Caldera hasta la Cumbre de Magma y la Fragua del Titán. **La lava quema** y te devuelve al último suelo seguro: crúzala saltando, con cajas o con la Erupción. **Salamandras** que se detienen, se inflaman y escupen bolas de magma. Jefe: **Coloso de Magma** — camina, escupe magma y da grandes saltos que hacen temblar el suelo; su coraza no se rompe... salvo si lo **derribas con una Erupción mientras está en el aire**: cae aturdido y entonces sí puedes pisotearlo o lanzarle magma. |
| **R-9 Palacio de los Espejos** | 360×100 | Un palacio de mármol bajo una noche violeta, con paneles de **azogue** (espejos plateados con marco dorado) por todas partes. La **Plaza del Caleidoscopio** con la Reina Luneta, el Vidriero Cuarzo y Destello; la **Torre del Primer Reflejo** (el tutorial: se sube entrando por un espejo); el **Lago Espejo** con su isla y una gruta secreta; el **Abismo de Cristal**, que se cruza de un paso con un espejo a cada lado; la **Torre del Caleidoscopio**, que se escala repisa por repisa; el **Pozo del Rebote**, que te lanza hasta lo alto del acantilado si caes con fuerza; la **Galería** subterránea, donde la luz atraviesa el muro de vidrio hasta la Lupa de Cuarzo; y la **Sala del Trono**. **Mímicos**: tu reflejo de cristal, que corre al revés que tú y salta cuando saltas. **Prismas** flotantes que se encienden y disparan rayos de luz. Jefe: **Arlequín de Cristal** — baila en el aire, baja a un costado y dispara un rayo de luz a tu altura. Ningún golpe lo raya... salvo **su propia luz**: abre un espejo donde va a pegar el rayo y otro que mire hacia él; el rayo sale dorado, lo busca y lo derriba aturdido. Entonces sí puedes golpearlo. |
| **R-10 Laguna de Pompas** | 360×100 | Una laguna turquesa bajo un cielo pastel, con islotes de coral y palmeras. La **Aldea Jabonera** con la Abuela Espuma, el Burbujero Nácar y Pompi, y el **Mirador** al que se sube en la pompa de un burbujero; la **Laguna Espumosa** con sus islas, un nido de tablones y una gruta secreta; el **Cañón de las Pompas**, un foso con piso de **jabón** (resbala como el hielo) y tres burbujeros que te llevan a la otra orilla; la **Torre de Espuma**, que se sube de repisa en repisa montado en las pompas; el **Peñón del Erizo**, sin burbujero: se sube encerrando a un erizo en una pompa y montándose encima (o, más lento, por la enredadera de atrás); la **Fábrica de Jabón** subterránea con el soplador de nácar de Pompi; y la **Isla del Trono**. **Burbujeros**: bocas de piedra que sueltan una pompa cada dos segundos; súbete y te eleva unas 12 casillas. **Erizos de Espuma**, que erizan las púas cuando te acercas (no los pises sin más), y **Peces Pomperos**, que te soplan pompas violetas que te encierran y te elevan (A para salir). Jefe: **Ballena de Espuma** — nada en lo alto, lejos de tu salto, y suelta gotas de espuma. Ningún golpe le hace daño... salvo **un pisotón en el lomo**: cuando se sacude y baja en picada, su corona de espuma brilla y una flecha marca dónde pisar. Súbete a una pompa (de un burbujero o con un enemigo adentro) para llegar más alto. |
| **R-11 Bosque de Faroles** | 360×100 | Un bosque de noche cerrada bajo una luna con un mordisco de eclipse: la oscuridad tapa el camino y sólo la rompen tu resplandor, los faroles de la aldea y los que tú lanzas. La **Aldea de los Faroleros** con la Abuela Candela, el Farolero Tilo (tienda) y Chispa, una **bodega** bajo una trampilla de sombra y la Minera Pabilo; el **Puente de Luz**, un foso de púas que sólo se cruza encendiendo sus bloques; el **Gran Árbol**, con un túnel tapado por un muro de sombra y una pluma en la copa; la **Hondonada**, que baja por otra trampilla de sombra a la **Cueva de las Sombras** (otro puente de luz sobre púas y un muro de sombra con un tesoro detrás); la **Torre del Faro**, que se sube por escalones de luz lanzando faroles hacia arriba hasta la sala del farol; el **Lago de la Luna**, con una isla a la que se llega por plataformas de luz; el **Nido de las Polillas**, un tronco con escalones de luz y un cofre de corazón; y el **Claro del Eclipse**. **Polillas**, que van tras tus faroles y los apagan (y si no hay faroles, tras de ti); **Sombríos**, a los que ningún golpe les hace nada a oscuras: alúmbralos y se ponen pálidos, lentos y vulnerables. Jefe: **Búho Eclipse** — planea fuera de tu alcance, clava la mirada y se lanza en picada a ras de suelo (y en su furia suelta plumas de sombra). A oscuras no le duele nada: deja un farol en el suelo (▼ + X) o usa el destello cuando baje y queda **encandilado**, cae al suelo y ahí sí puedes pisarlo. Al despertar apaga de un aletazo los faroles cercanos. |
| **R-12 Jardín del Gigante** | 360×100 | Un jardín donde todo es enorme: flores más altas que una casa, una cerca de madera al fondo y briznas de pasto como árboles. La **Aldea Semilla** con la Abuela Margarita, el Jardinero Trébol (tienda) y Brote, y un **sótano** bajo una ratonera del suelo; la **Pradera de Zarzas**, 28 casillas de espinas con un camino de hojas por encima que sólo aguanta al diminuto; el **Muro de Galletas**, de 12 casillas de alto, que sólo un gigante atraviesa, y tras él la **Despensa**, bajo un suelo de galleta que se rompe con un pisotón de gigante; el **Hormiguero**, al que se entra por una ratonera, con dos cámaras separadas por otra ratonera y la **Cámara de la Reina**; la **Mesa del Picnic**, con escalones de cajas de fósforos, un mantel de tablones y una caja de galletas que sólo el gigante abre; la **Maceta Gigante**, que el diminuto sube por las hojas hasta la flor; el **Charco de la Rana**, con nenúfares y una gruta tras una ratonera sumergida; y el **Claro del Escarabajo**. **Hormigas Obreras**, que aceleran cuando te ven; **Mariquitas**, que revolotean sobre su casa y se lanzan en picada si pasas por debajo; y **Caracoles**, cuya concha aguanta pisotones y golpes: se meten en ella y sólo el pie de un gigante los aplasta. Jefe: **Escarabajo Acorazado** — camina hacia ti, escarba y embiste de lado a lado (en su furia también salta y hace temblar el suelo). Su caparazón aguanta todo: hazte **gigante** y plántate delante; su embestida choca contra ti y queda **panza arriba**, y ahí sí puedes pisarlo. |
| **R-13 Observatorio Invertido** | 360×100 | Colinas lunares de noche, con cúpulas de observatorio, telescopios y un planeta con anillo en el cielo. La **Aldea Lunar** con la Astrónoma Nébula, el Óptico Lupa (tienda) y Cometina; la **Galería de Cuarzo**, un pasillo techado con el piso sembrado de **cuarzo estelar** que se cruza caminando por el techo, entre una **placa de gravedad** en el suelo y otra en el techo, y la **Bóveda** escondida sobre un techo de meteorito; la **Torre del Telescopio**, que se sube cayendo hacia arriba y hacia abajo entre sus plataformas, con el **Cuarto del Astrónomo** sobre la cúpula de vidrio; el **Cráter de Meteoritos**, con un arco de roca y un piso de meteorito sobre la **Gruta del Meteorito**; la **Cúpula Estelar**, con placas en el piso y en el techo, el mapa estelar de Cometina pegado al vidrio y un astrolabio en el tejado; el **Estanque de la Luna** con la **Roca Flotante**; el **Ruedo Orbital**; y la **Cúpula del Cometa**. **Selenitas**, bichos de cristal que viven en el techo; **Orbitones**, planetitas que giran alrededor de su casa y se enojan (y aceleran) si te acercas; y **Meteorines**, rocas con patas que cada cuatro segundos se encienden y se dan vuelta hacia el techo o el suelo. Una estrella fugaz voltea la gravedad de selenitas y meteorines: caen contra el otro lado y se rompen. Jefe: **Cometa Errante** — vuela por la cúpula, suelta lluvias de esquirlas y te embiste. Encendido no le duele nada: **derríbalo con una estrella fugaz**, cae aturdido y ahí sí puedes pisarlo. En su furia se pega al vidrio del techo y su cola lo protege de las estrellas que suben desde abajo: invierte la gravedad, cuélgate del techo y lánzale la estrella desde ahí (y písalo hacia arriba). |
| **R-14 Taller de Papel** | 360×100 | Un taller pastel con lápices gigantes, molinillos de papel y casitas de cartulina bajo un sol de cartón, con grullas que vuelan a lo lejos. La **Aldea de Papel** con la Maestra Pliegue, el Papelero Recorte (tienda) y Tijerita; el **Muro de Papel**, bajo un techo de cartón, con un hueco escondido y un foso de púas detrás; el **Barranco del Pliegue**, un puente de pliegues entre postes de cartón, con el **Sótano de Recortes** escondido tras una pared de papel; la **Torre de Cartón**, que se sube recortando sus techos de papel y pegando las hojas como escalones, con el **Cuarto de Origami** escondido; el **Bosque de Grullas**, columnas de cartón cada vez más altas junto a resmas que se reponen solas (arriba de una quedó el molde de Tijerita); el **Estanque de Origami** con su islote de cartón; la **Biblioteca de Papel**, con estantes de papel, un piso alto y la **Sala de Lectura** escondida sobre el techo; el **Ruedo de Recortes**; y el **Nido de la Monarca**. **Grullas de papel** que planean y se lanzan en picada; **Ranas de papel** que saltan hacia ti; y **Aviones de papel** que planean y aceleran cuando te tienen adelante. Las tijeras les hacen el doble de daño a los origamis. Jefe: **Grulla Monarca** — patrulla su nido, se agita y barre el suelo en picada. En el aire no le duele nada: **pega una hoja de papel en su camino**, se estrella contra ella, cae arrugada y ahí puedes pisarla o recortarla antes de que se alise. En su furia te lanza dardos de papel y se alisa más rápido. |
| **R-15 Dunas del Reloj de Arena** | 360×100 | Un desierto dorado bajo un sol enorme, con mesetas de arenisca, una caravana de camellos en la cresta y un reloj de arena gigante semienterrado. El **Oasis de la Caravana** con la Abuela Duna, el Mercader Siroco (tienda) y Arenita, que perdió su brújula; el **Mar de Dunas**, colinas de arena suelta que se desmoronan si cavas, con **arenas movedizas** y la **Tumba de la Caravana** escondida debajo; el **Cañón Seco**, con una meseta de arenisca y una cueva tapada con arena; el **Templo del Reloj**, de dos pisos, con una cantera de arena y la **Cámara del Reloj** escondida tras un tapón de arena; el **Oasis** para pescar; las **Ruinas de la Caravana**, con columnas, un arco y más arenas movedizas; la **Pista de la Caravana**; y la **Guarida del Escorpión**. **Peces de arena** que nadan bajo la arena suelta (sólo asoma la aleta) y saltan si pasas cerca: cávales encima y salen de golpe; **Escarabajos rodadores** que se hacen bola y ruedan hacia ti (después quedan mareados); y **Buitres de las dunas** que vuelan en círculos y sueltan terrones que se vuelven arena. Jefe: **Escorpión del Reloj** — camina hacia ti, se entierra y avanza bajo la arena como un montículo hasta salir de un salto bajo tus pies. **Échale arena encima al montículo**: se atasca y sale aturdido, panza arriba; písalo o dale con la pala antes de que se suelte. En su furia lanza aguijones de vidrio y se suelta antes. |
| **R-16 Valle de los Sueños** | 360×100 | Un valle de noche bajo una luna creciente, con colinas de almohadas, escaleras de nubes, un castillo de almohadas al fondo y ovejas que saltan una cerca en el cielo. La **Aldea de la Almohada** con el Abuelo Sopor, la Mercadera Lunita (tienda) y Pijamín, que perdió su **osito de peluche**; el **Prado de las Ovejas**, con almohadas que rebotan, un pilar y la **Madriguera** escondida; el **Bosque de las Pesadillas**, con un muro y un foso de **espinas de pesadilla** y la **Gruta del Mal Sueño** debajo; las **Escaleras de Nubes**; el **Castillo de Almohadas**, de dos pisos, con techo de almohadas y el **Cuarto de los Juguetes** tras un tapón de espinas; el **Lago de la Luna** para pescar; el **Jardín Dormido**; la **Cuna del Combate**; y la **Alcoba del Insomne**. **Ovejas soñadoras** que dan saltitos hacia ti, **Pesadillos** que se lanzan en picada y **Despertadores andantes** que suenan cada tanto y despiertan a todos los dormidos de alrededor. Jefe: **El Insomne** — una luna desvelada que flota y te lanza orbes de pesadilla; de vez en cuando baja a **bostezar**: cántale una canción de cuna justo entonces y se queda dormido en el suelo. Písalo o dale un **susto** con el despertador antes de que despierte. En su furia lanza tres orbes a la vez y bosteza más rápido. |
| **R-17 Feria de Fuegos** | 360×100 | Una feria nocturna bajo un cielo que no para de estallar en fuegos artificiales, con norias, una montaña rusa, carpas a rayas y guirnaldas de luces. La **Aldea de la Feria** con la Pirotécnica Centella, el Feriante Confeti (tienda) y Chispita, que perdió su bengala dorada; el **Callejón de las Mechas**, con un **Puente de Mecha** sobre un foso de púas y la **Jaula de Pólvora** colgando debajo; el **Cañón Humano**, una mecha larga que termina en un mortero que te lanza hasta el Mirador; el **Almacén de Pólvora**, con un tabique de cajas que estallan en cadena y el **Polvorín Secreto** sobre el techo; **La Noria**, cuyas góndolas se suben con las brasas de los cohetes; el **Túnel del Feriante**, tapado con pólvora; la **Carpa Mayor**, con dos morteros en cadena hasta el trapecio y la cima; el **Lago de las Luces** para pescar; la **Pista de los Petardos**; y la **Arena del Fénix**, con tres torres de lona. **Petarditos** que, si te ven, encienden su mecha y corren hacia ti hasta explotar (después quedan tiznados); **Chispas bailarinas** que revolotean y encienden las mechas que tocan; y **Molinetes** que ruedan echando chispas (girando no se pisan; al parar se marean). Jefe: **Fénix de Pólvora** — se posa sobre los morteros de sus torres y ningún golpe lo toca. **Enciende la mecha de la torre donde está posado**: cuando el fuego llega arriba, el mortero dispara, lo derriba y cae aturdido al suelo; písalo antes de que vuelva a volar. Entre torre y torre se lanza en picada, y en su furia escupe brasas. |
| **R-18 Rieles del Expreso** | 360×100 | Un ferrocarril de montaña en una tarde clara, con picos nevados, lomas de pinos y un tren lejano que cruza su propio viaducto. La **Estación del Valle** con la Jefa de Estación Andenia, el Maquinista Bielo (tienda) y Tuerquita, que perdió el silbato de plata; el **Patio de Maniobras**, con una **aguja** que lanza la vagoneta a la vía alta; el **Viaducto del Barranco**, sobre caballetes de madera y con un **tramo caído** que cruzas tendiendo tus propios rieles (debajo, la **Cueva del Barranco**); la **Mina de Carbón**, tapada con muros de carbón que sólo rompe la vagoneta lanzada, y la **Galería del Minero** encima; **La Cremallera**, tres vías en escalera unidas por agujas en subida hasta el **Depósito de Agua**, con su puerta de carbón; el **Lago del Andén** para pescar; la **Playa de Vías**; y la **Cochera del Expreso**, con una aguja en el medio. **Correvías** que van y vienen por los rieles; **Carbonillas** que saltan hacia ti; y **Humitos** que flotan sobre las vías (si los pisas, te lanzan muy alto). Jefe: **Expreso de Hierro** — embiste de tope a tope por su cochera y ningún golpe lo frena. **Pon la aguja en subida (X) justo antes de que pase**: sale volando, cae volcado con las ruedas al aire y le pisas la caldera antes de que vuelva a la vía. En su furia va más rápido y lanza carbón encendido por la chimenea. |

### Cosas para hacer en cada reino

- **6 objetivos** (fragmentos, faros o pararrayos) que despiertan al guardián.
- **Gancho (X) y Ráfaga (Y) en R-4:** engánchate a los anillos dorados y balancéate (◀ ▶ impulsan, ▲ ▼ recogen o sueltan cuerda, A te suelta con impulso); la ráfaga te da un salto extra en el aire y aparta enemigos. Mejoras: *Gancho Largo* y *Ráfaga Doble*.
- **Detener el tiempo (X) y Eco (Y) en R-5:** X congela todo unos segundos (enemigos, péndulos, disparos, cintas y el jefe; lo congelado no hace daño). Y te devuelve a donde estabas hace 2 s y deja ahí un **eco** violeta que sigue pisando las placas: ¡trabaja en equipo con tu yo del pasado para abrir las compuertas dobles!
- **Nota (X) y Metrónomo (Y) en R-6:** X lanza notas musicales (con ▲ en diagonal hacia arriba, con ▼ en el aire hacia abajo) que dañan enemigos y hacen sonar campanas (+5 orbes la primera vez). Y adelanta el cambio de compás cuando tú quieras: úsalo para cruzar los puentes rojo/azul a tu ritmo.
- **Hielo (X) y Fuego (Y) en R-7:** X lanza una esquirla en arco (▲ más lejos, ▼ más cerca) que **congela el agua** donde cae y tiende un puente resbaladizo. Y lanza una **llamarada** corta que derrite muros de hielo (y el hielo que hiciste), enciende **braseros** (+5 orbes y vida llena la primera vez) y derrite a los muñecos de nieve.
- **🌋 Magma (X) y Erupción (Y) en R-8 (nuevo en 3.10):** X lanza una **Lanza de Magma** de 4 casillas frente a ti que daña a los enemigos, golpea al guardián y rompe las grietas. Y desata una **Erupción**: una columna de fuego que te impulsa muy alto (una vez por salto; se recarga al tocar el suelo o una enredadera), rompe el suelo agrietado bajo tus pies y lanza una onda que daña a los enemigos cercanos. En el HUD, **ERUP** se enciende cuando está lista.
- **🪞 Espejos Sol (X) y Luna (Y) en R-9 (nuevo en 3.12):** apunta con ◀ ▶ ▲ ▼ (también en diagonal) y pulsa X para abrir el **espejo Sol** (dorado) o Y para el **espejo Luna** (cian) en el primer panel de **azogue** que toque el rayo. Sólo se abren en azogue; el rayo **atraviesa el vidrio** y, en una pared, el espejo baja hasta el último panel libre. Con los dos abiertos, **entras por uno y sales por el otro conservando tu velocidad**: sales de una pared con impulso hacia el costado, de un piso con un buen salto y, si caes rápido en un espejo del suelo, sales disparado. Mientras apuntas, una **línea de puntos** marca dónde se abriría. Los rayos de luz enemigos que entran por un espejo **salen dorados y pasan a ser tuyos**: buscan al Arlequín. En el HUD, los círculos de **ESPEJO** muestran qué espejos tienes abiertos. La flecha que mantienes manda al apuntar (◀ + Y apunta a la izquierda aunque estuvieras mirando a la derecha) y los aldeanos nunca se paran junto a un espejo, para que ▲ apunte en vez de abrir una conversación.
- **🫧 Pompa (X) y Burbuja (Y) en R-10 (nuevo en 3.13):** X sopla una **pompa** que sale hacia adelante y sube despacio (hasta 3 a la vez; con la cuarta revienta la más vieja). Si toca a un enemigo, lo **encierra** («¡ATRAPADO!»): la pompa sube con él adentro durante 7 segundos y no te hace daño. **Súbete encima** y te lleva hacia arriba; pisa una pompa vacía y **rebotas muy alto** (más si mantienes A). Con un **pisotón** (▼ en el aire) o el dash revientas la pompa y el enemigo de adentro queda derrotado («¡PLOP!»). Y te envuelve en tu **burbuja**: subes despacio durante casi 2 segundos, te mueves de lado con ◀ ▶ y el primer enemigo que te toque sólo la revienta (una por salto; se recarga al tocar el suelo, una enredadera o una pompa). A la revienta antes. En el HUD, los tres círculos muestran las pompas que te quedan y el círculo rosado, si la burbuja está lista.
- **🏮 Farol (X) y Destello (Y) en R-11 (nuevo en 3.14):** X lanza un **farol** en arco (con ▲ más alto y más cerca, con ▼ a tus pies) que cae encendido en el suelo o **se queda colgado** si choca con una pared; puedes tener **dos a la vez** (el tercero apaga el más antiguo). Su luz alcanza unas **3 casillas y media**: los **bloques de luz** apagados (un contorno punteado) se encienden y se vuelven plataformas que puedes pisar, y los **muros de sombra** se disuelven y dejan pasar (nunca se cierran encima de ti). El farol también golpea al enemigo que toca en vuelo y se apaga si cae al agua o a las púas. Y lanza un **destello**: un anillo de luz a tu alrededor durante casi un segundo que enciende la luz, deslumbra a los Sombríos y daña a las polillas (enfriamiento de 2,5 s y uno por salto). En el HUD, los dos farolitos muestran los faroles que te quedan y el círculo de **LUZ**, si el destello está listo.
- **🌱 Encoger (X) y Gigante (Y) en R-12 (nuevo en 3.15):** X te **encoge** (y otra X te devuelve a tu tamaño): diminuto pasas por las **ratoneras** (rejillas de madera que a tu tamaño son suelo firme) y te paras sobre las **hojas**, que se doblan con cualquier otro peso; eso sí, saltas un poco menos. Y te hace **GIGANTE** durante 8 segundos: el doble de grande, rompes las **galletas gigantes** que tocas (y las que pisas al caer con fuerza), aplastas las **zarzas** y arrollas a los bichos con sólo tocarlos, incluidos los caracoles. Al terminar (o si vuelves antes a tu tamaño con Y) tienes que esperar 3 segundos para crecer otra vez; el aura del gigante parpadea en rojo cuando está por acabarse. Para crecer hace falta espacio: si no cabes, aparece «¡NO CABES!» (los pasajes de diminuto siempre tienen salida sin crecer). Los pies se quedan donde estaban al cambiar de tamaño. En el HUD, los tres puntos muestran tu talla (MINI, TALLA o GIGA).
- **🔭 Gravedad (X) y Estrella fugaz (Y) en R-13 (nuevo en 3.17):** X **invierte tu gravedad**: caes hacia el techo y caminas por él cabeza abajo (saltas hacia abajo, y con otra X vuelves al suelo). Es **un giro por apoyo**: se recarga al tocar el suelo o el techo; en el agua o trepando la gravedad vuelve a la normalidad. Si caes hacia arriba sin nada encima, la gravedad vuelve sola. Las **placas de gravedad** (metal con flechas violetas) te dan vuelta al pisarlas, estés en el suelo o en el techo. Las **rocas de meteorito** se rompen si caes sobre ellas con mucha fuerza (unas 4 casillas de caída, hacia abajo o hacia arriba) y el **cuarzo estelar** corta: crúzalo por el techo. Y lanza una **estrella fugaz** hacia adelante (con ▲ o ▼ en diagonal): a las selenitas y a los meteorines les da vuelta la gravedad, a los demás les hace daño y al Cometa lo derriba. Con la gravedad invertida, subir contra un enemigo desde abajo es un pisotón. El **Pisotón Sísmico** (▼ en el aire) también funciona de cabeza (desde 3.19.1): va hacia tus pies, es decir hacia el techo, y rompe la roca de meteorito, las grietas y las vetas que pisas allá arriba. En el HUD, la flecha muestra hacia dónde caes (gris si ya usaste el giro) y la estrella, si está lista.
- **✂️ Tijeras (X) y Pegar (Y) en R-14 (nuevo en 3.18):** X **recorta** la primera hoja de papel que tengas delante (hasta 3 casillas; con ▲ hacia arriba y con ▼ bajo tus pies) y te la llevas: cargas hasta **3 hojas**. Y **pega** una hoja delante de ti; con ▼ en el suelo la pega en el hueco de adelante, y si saltas con ▼ te la pone bajo los pies, para subir como por una escalera. Así abres muros y techos, tiendes puentes y armas escalones. El **cartón** es demasiado grueso para las tijeras. Los **pliegues** aguantan si pasas corriendo, pero si te quedas parado medio segundo encima se dobla todo el tramo y caes; vuelven a su lugar a los dos segundos y medio. Las **resmas** se reponen solas cada cuatro segundos. Las tijeras también cortan enemigos, y a los origamis les hacen doble daño («¡RECORTADO!»). En el HUD, tres casillas muestran las hojas que llevas y un recuadro punteado, dónde se pegará la próxima.
- **🏜️ Pala (X) y Verter (Y) en R-15 (nuevo en 3.20):** X **cava** la primera casilla de **arena suelta** (la dorada, con ondas de viento) que tengas delante; con ▲ hacia arriba y con ▼ bajo tus pies. Te llevas el puñado: cargas hasta **5**. Y **vierte** un puñado delante de ti (con ▼, en el hueco de adelante). La arena suelta **cae**, se **desliza** por los costados y se apila en montones, así que con ella armas rampas, tapas fosos y púas, y **rellenas las arenas movedizas**. Si le cae arena encima a un bicho, queda **¡ENTERRADO!**. La **arena firme** (la clara) y la **arenisca** no se cavan. En las **arenas movedizas** te hundes despacio: salta (A) varias veces para salir; si te tapan la cabeza un rato, te tragan y vuelves a tierra firme con un corazón menos. La pala también golpea a los bichos. En el HUD, cinco montoncitos muestran la arena que llevas y un recuadro punteado, dónde caerá el próximo puñado.
- **🌙 Canción de cuna (X) y Despertador (Y) en R-16 (nuevo en 3.21):** X canta una **nota de canción de cuna** que flota hacia adelante (hasta 3; con ▲ en diagonal hacia arriba y con ▼ en el aire hacia abajo). El bicho que toca **se duerme** y se vuelve una **nube mullida y sólida** justo donde estaba, aunque esté volando: súbete encima para llegar alto. Duerme unos 7 segundos (los despertadores, menos). Y hace sonar el **despertador**: despierta a todos los dormidos a 5 casillas y empuja a los bichos despiertos; si estás parado sobre uno dormido, **¡DESPEGUE!**: te lanza mucho más alto que un salto. Las notas también **calman las espinas de pesadilla**, que florecen en **flores de sueño** que se cruzan desde abajo. Las **almohadas** rebotan, y más cuanto más alto caigas. En el HUD, una nota y un reloj muestran las dos herramientas y «Zzz» cuántos bichos duermen.
- **🎆 Chispa (X) y Cohete (Y) en R-17 (nuevo en 3.22):** X lanza una **chispa** en arco (con ▲ más alta, con ▼ rasante) que **enciende las mechas** y revienta las **cajas de pólvora**. El **fuego corre por la mecha** casilla a casilla: no te quedes en su camino, porque quema; al rato la mecha se consume y, más tarde, vuelve a crecer. Las cajas de pólvora **estallan en cadena** y hacen daño a quien esté cerca (también a ti). Si el fuego llega a un **mortero**, dispara: si estás parado encima, sales volando como **bala de cañón humana** (usa ◀ ▶ en el aire para elegir dónde caer). Y lanza un **cohete** que sube y abre una **palmera de brasas** (con ▲, más alta): las brasas **se pisan** como plataformas durante unos segundos antes de apagarse, encienden mechas y hacen daño a los bichos. En el HUD ves la chispa, el cohete y cuándo están listos.
- **🚂 Riel (X) y Vagoneta (Y) en R-18 (nuevo en 3.23):** párate sobre una vía y pulsa Y: subes a una **vagoneta** que **corre sola** por los rieles (◀ ▶ cambia el sentido, A salta con ella y otra Y te baja). Rebota en los **topes** y en las paredes, **arrolla** a los bichos y, si va lanzada, **rompe los muros de carbón**; si cae fuera de la vía, descarrila. X **tiende 3 tramos de riel** desde el final de la vía que tienes bajo los pies, hacia donde miras, para cruzar huecos y barrancos (hay 12 a la vez: el más viejo parpadea y se recoge solo cuando tiendes otro). Junto a una **aguja**, X la cambia: **recta** (bandera verde) o **en subida** (bandera roja); en subida, la vagoneta que pasa por encima **sale lanzada** hacia la vía de arriba. En el HUD ves el riel, la vagoneta y cuántos rieles te quedan.
- **🎥 Cámara con jefes que vuelan (3.12):** con el Titán del Trueno o el Arlequín de Cristal en el aire, la cámara sube un poco más para que el HUD y la barra de vida del jefe no lo tapen, sin perderte de vista.
- **🌈 Estrella Prisma (nuevo en 3.6, en todos los reinos):** un cristal de cuatro puntas con facetas de arcoíris flota sobre dos santuarios de cada reino (se ven en el MAPA como punto lila). Al tomarla eres **invencible 10 segundos**: arrollas a cualquier enemigo que toques (aunque tenga púas), suena el tema *Carrera Prisma* y una barra arcoíris en el HUD marca el tiempo que queda (el aura parpadea cuando está por acabarse). Reaparece al minuto.
- **⚔️ Desafío de Combate (nuevo en 3.7, uno por reino):** busca el **tótem con estandarte rojo y espadas cruzadas** (punto rojo en el MAPA) y pulsa ▲. Llegan **3 oleadas** de enemigos del reino (3, 4 y 5, la última con un dorado) y tienes **75 segundos** para vencerlas sin salir de la arena. Suena la música de jefe y arriba ves la oleada, el tiempo y cuántos quedan. La primera victoria da **+30 orbes, vida llena y 5000 puntos** (el estandarte se vuelve dorado); puedes repetirlo por +10 orbes. Arenas: Acantilado (R-1), Islote del Duelo rodeado de tinta (R-2), Muelle de Combate (R-3), Columnata del Trueno (R-4), Ring de Engranajes (R-5), Escenario del Duelo (R-6), Campo de Batalla Nevado (R-7), Crisol de Combate (R-8), Salón de los Ecos (R-9), Ring de Espuma (R-10), Círculo de los Faroles (R-11), Ruedo del Jardín (R-12), Ruedo Orbital (R-13), Ruedo de Recortes (R-14), Pista de la Caravana (R-15), Cuna del Combate (R-16), Pista de los Petardos (R-17) y Playa de Vías (R-18).
- **👕 Vestuario (nuevo, en todos los reinos):** el botón **👕** de la portada abre el Vestuario con **23 trajes** para Rumbo. Cada traje cambia su gorra, su bufanda, su chaqueta, su pantalón y sus botas. Empiezas con el **Explorador Clásico** y ganas uno nuevo al vencer al guardián de cada reino (Minero de Raíces, Marinero de Tinta, Imantado, Cazatormentas, Relojero, Director de Orquesta, Abrigo Glaciar, Forjador de Magma, Reflejo, Pompero, Farolero, Jardinero, Astrónomo, Origamista, Nómada de las Dunas, Pijama de Estrellas, Artificiero y Maquinista). Hay 4 especiales: **Traje Dorado** (5 medallas de oro), **Furia** (gana una revancha), **Naturalista** (30 especies del Bestiario) y **Leyenda de los Reinos** (vence a los 18 guardianes). Al ganar uno sale el aviso «VESTUARIO» con Rumbo ya vestido y suena un acorde. Los que aún no tienes se ven apagados, con un 🔒 y lo que piden. El traje que eliges se guarda y lo llevas en todos los reinos. No ocupa más memoria: el juego repinta los cuadros de Rumbo dentro del mismo atlas.
- **📖 Bestiario (nuevo en 3.19, en todos los reinos):** el botón **📖** de la portada abre una enciclopedia con las **54 especies** de enemigos de los 18 reinos y los **18 guardianes**. Una especie se descubre la primera vez que aparece en tu pantalla: arriba sale el aviso «BESTIARIO» con su dibujo y suena una melodía corta. Su ficha muestra el dibujo, un consejo para vencerla, cuántas has derrotado (y cuántas doradas) y en qué otros reinos vive; las que aún no ves salen como silueta con «???». Hay una pestaña por reino (con cuántas especies llevas en cada uno) y otra de **guardianes**, que se descubren al vencerlos y muestran 🔥 si ganaste su revancha. Logros nuevos: **Naturalista** (20 especies), **Enciclopedia viviente** (las 54) y **Gran cazador** (500 enemigos derrotados).
- **🔥 Revancha de guardianes (nuevo en 3.16, en todos los reinos):** después de vencer al guardián aparece un **gong de bronce** en su arena, a unas casillas de donde pelea. Párate junto a él y pulsa ▲: el gong retumba y el guardián vuelve **FURIOSO**, con **50% más de vida**, un aura roja y sus peores ataques (los de su fase 2) desde el primer momento. Arriba ves su barra roja con el trofeo 🔥 y un **cronómetro**; el portal del santuario se cierra mientras dura. Si caes o te alejas de la arena, la furia se calma y puedes volver a tocar el gong. La primera victoria da **+50 orbes, vida llena, 10000 puntos** y el **trofeo de furia** del reino (🔥 en su ficha de la portada); repetirla da +15 orbes y guarda tu mejor tiempo («RÉCORD» bajo el gong). El Escarabajo furioso también salta y embiste más seguido: hazte gigante y espéralo de pie, aunque estés contra el borde de su claro.
- **🔩 Super Taladro (nuevo en 3.8, en todos los reinos):** lo mismo que el Pisotón Sísmico, pero hacia arriba y hacia los lados. **B + ▲** te lanza unas 5 casillas hacia arriba perforando el techo en 3 casillas de ancho (una vez por salto; se recarga al tocar el suelo o una enredadera) y el **dash (B)** perfora un túnel de 2 casillas de alto. Rompe lo mismo que el pisotón: **grietas, vetas y tus propios bloques** en todos los reinos y, en **Raíces Hondas**, también la **tierra, el pasto, las raíces y la arena**; con el **Taladro de Diamante**, además la **piedra, el ladrillo, la mena y el cristal** (la mena y el cristal sueltan orbes). La tierra perforada se guarda como bloques para construir. El metal, el lecho de roca, los hongos saltarines, los mecanismos y el suelo de los santuarios no se rompen. Mientras perforas no recibes daño y derrotas a los enemigos que toques; si chocas contra un techo que no se rompe, el golpe aturde a los enemigos cercanos. Desde abajo también golpea fuerte a los guardianes.
- **💎 Taladro de Diamante rápido (3.8.1):** con el Taladro de Diamante, la piedra, el ladrillo, la mena y el cristal caen **de un solo golpe**, igual que la tierra y la arena, tanto con el taladro de mano (X) como con el Super Taladro y el pisotón. Sin diamante la piedra sigue sin ceder.
- **🌿 Enredadera Relámpago (nuevo en 3.9, R-1):** una mejora escondida en el corazón de la copa del Árbol Gigante, justo sobre el tronco. Con ella, la semilla (Y) hace brotar **3 enredaderas en abanico** (en tu columna y a 2 casillas a cada lado) por **una sola semilla**, y los brotes salen con tanta fuerza que **golpean y lanzan por los aires** a los enemigos que tocan.
- **⛏️ Vetas en los 8 reinos (nuevo en 3.11):** cada reino tiene **vetas**: bloques de roca blanda con estratos diagonales, con los colores del reino (ocre en Raíces Hondas, arenisca en el Puerto Tinta, coral en la Fosa, nube en las Cumbres, latón en la Relojería, violeta en la Sinfonía, hielo en el Glaciar, piedra pómez en la Forja, vidrio molido en el Palacio y sal rosada en la Laguna). El **Super Taladro** (B + ▲), el **dash** y el **Pisotón Sísmico** las rompen en todos los reinos, y en Raíces Hondas también el taladro de mano. El pisotón las atraviesa **en cadena**: si debajo queda un hueco, sigues cayendo con fuerza hasta tocar algo firme. Las **vetas de gemas** (con dos gemas facetadas que destellan) sueltan **+2 orbes** cada una. El generador las coloca en bolsillos dentro de la roca común (en el suelo, el techo y las paredes), lejos de santuarios, arenas, compuertas, salas secretas y el guardián, y un test comprueba en todos los reinos que romperlas **nunca abre un camino nuevo** que se salte un puzle.
- **🕳️ Cueva de Vetas (nuevo en 3.11, una por reino):** en cada reino hay un **tapón de vetas** de 3 de ancho en el suelo. Ábrelo con un pisotón o con el taladro y cae a una **cueva secreta** con un cofre, paredes de gemas y el **Turbotaladro**. Al romper el tapón, la enredadera de la cueva **crece por el hueco** hasta la superficie para que siempre puedas salir trepando (o perforando hacia arriba).
- **👷 La Minera (nueva en 3.11, una por reino):** Greda, Salina, Limadura, Céfira, Bisagra, Corchea, Escarcha, Ceniza, Azogue y Espumilla viven cerca del inicio de cada reino, dan consejos sobre las vetas y venden dos mejoras del taladro: **Detector de Vetas** (30 orbes: las vetas brillan, se ven en el minimapa y en el MAPA aunque no hayas explorado la zona, el MAPA marca dónde espera el Turbotaladro y las vetas de gemas dan **el doble**) y **Broca Ancha** (60 orbes: el Super Taladro y el pisotón abren **5 de ancho** y el dash un túnel de **3 de alto**). Cuando ya le compraste todo, ▲ pasa sus consejos.
- **⚡ Turbotaladro (nuevo en 3.11):** la mejora escondida en cada Cueva de Vetas. Con ella puedes usar el **Super Taladro dos veces en el mismo salto** (el segundo sale con un anillo cian y «¡TURBO!») y se recarga más rápido. En el HUD, junto al puntaje, se ven **ANCHA**, **DETEC** y **TURBO** cuando tienes cada mejora.
- **🛠️ Correcciones en los 8 reinos (3.11.1):** R-5 a R-8 recuperan el **borde de roca** del mapa (antes se podía caer por el costado o por el fondo). Ningún enemigo puede pararse junto a un **santuario**, así que al viajar o revivir ya no te golpean apenas apareces (además tienes 1,5 s de invencibilidad). En la Cueva de Vetas de R-2, el pisotón que rompe el tapón **ya no pinta el piso** ni te hace rebotar. Las **salas secretas, los pozos con enredadera y los tapones abiertos** muestran la pared de la cueva en vez del cielo (y en R-8 desaparece la línea recta del fondo). Las **burbujas de diálogo** se dibujan encima de la lluvia, la nieve y las notas, los signos **¡** y **¿** se ven bien en la letra pixelada, y R-8 tiene **brasas** propias. La Minera va en mayúsculas como los demás aldeanos y busca un lugar despejado, ya no hay objetos encimados y las vetas dentro de tierra con pasto toman el color de la tierra.
- **🎲 Vetas más variadas (3.11.2):** las bolsas de vetas ya no quedan siempre en el mismo lugar de cada isla o pared: el generador anota todos los sitios posibles y elige columnas al azar (siempre las mismas en cada reino), alterna suelos, techos y paredes, y a veces hace bolsas de suelo **de 2 de ancho** con el doble de gemas. En R-3, el piso de la Cueva de Vetas ahora es una **viga entre los pilares del muelle**, así que ya no queda una placa suelta bajo la losa que delate dónde está la cueva.
- **🌿 Saltar desde una enredadera (mejorado en 3.11):** mientras tocas una enredadera o estás parado en su punta, el salto tiene un margen extra (*coyote time*), así que saltar desde la parte de arriba de una enredadera ya no falla.
- **🌱 Onda Raíz (nuevo en 3.9, R-1, diseñada por Gemini):** si el Super Taladro choca contra un techo que no se rompe en Raíces Hondas, el golpe se vuelve una onda más grande que aturde a los enemigos en un radio mayor, te recarga el doble salto y el Super Taladro en el aire y, si te quedaste sin semillas, te regala una. Además, cada 4 bloques que perforas con el Super Taladro, la tierra, el pasto o la raíz hacen brotar una semilla.
- **🥇 Medallas de reino (nuevo en 3.7):** 🥉 **Bronce** al vencer al guardián; 🥈 **Plata** si además juntas todas las reliquias y abres todos los cofres; 🥇 **Oro** si también descubres todos los secretos, cumples la misión del aldeano y superas el Desafío de Combate. En **PAUSA** ves la lista de lo que falta y la portada muestra la medalla de cada reino.
- **👑 Enemigos dorados (nuevo en 3.6):** uno de cada seis enemigos brilla en oro y lleva corona. Aguanta un golpe más, pero al caer suelta **+10 orbes** y 1000 puntos. Reaparecen dorados: ¡vuelve a cazarlos!
- **Pesca en los 18 reinos:** busca los carteles junto al agua, pulsa X para lanzar y A cuando pique. Cada reino tiene su pez, más peces plateados, botellas con mapas, alguna bota vieja, corazones extra y el **pez dorado** (orbes y logros).
- **Lluvias de estrellas:** de vez en cuando caen estrellas fugaces; atrápalas para ganar orbes.
- **5 reliquias**: 3 escondidas + 2 de los **Desafíos de anillos** (tótem → cruza todos los anillos antes de que se acabe el tiempo).
- **8 cofres** (orbes, semillas o **corazón extra**) y **3–4 salas secretas** tras grietas.
- **Misión de un aldeano** en cada reino (la pelota de Pipa, el catalejo de la Capitana, el engranaje dorado de R-0B) con orbes y corazón extra de recompensa.
- **Océanos con cosas que hacer:** Ruta de los Islotes y géiseres de viento sobre la tinta; en la fosa, barco hundido, elevadores de burbujas (mantén ▲ o A), salto fuera del agua y cardúmenes de peces.
- **Aldeanos** con pistas y una **tienda** para gastar orbes: Mapa del Tesoro, Imán de Orbes, Dash Turbo, Corazón Extra, Bolsa de Semillas, Tinta Rápida, Pulso Amplificado. La **Minera** de cada reino vende el Detector de Vetas y la Broca Ancha.
- **Santuarios** con viaje rápido (botón MAPA) y regeneración de vida.
- **30 tipos de enemigos** (topos, escarabajos acorazados, murciélagos que se lanzan, sombras nocturnas, gaviotas, borradores de tinta, saltarines, cangrejos que embisten, drones, medusas, peces globo con púas y, nuevos: **plantas mordisco** que escupen semillas, **tiburones de tinta** que saltan del mar, **anguilas eléctricas**, **torretas**, **gárgolas** que se lanzan en picada, **nubes de tormenta** que sueltan rayos, **halcones**, **péndulos-cuchilla**, **relojes cucú** que lanzan engranajes, **soldaditos de cuerda** que se paran a darse cuerda, **corcheas saltarinas** que brincan al ritmo, **platillos** que chocan con una onda expansiva, **pingüinos** que se lanzan de panza, **muñecos de nieve** que tiran bolas, **carámbanos** que caen del techo, **mímicos** de cristal que copian tus pasos al revés, **prismas** que disparan luz, **erizos de espuma** que erizan las púas y **peces pomperos** que te encierran en pompas) que reaparecen con el tiempo, y **combos** al encadenar pisotones.

## Partidas guardadas y logros

- **Guardado automático** de cada reino: al activar un santuario, al cumplir una misión, al pausar, al salir de la app y cada 20 s. En la portada, cada reino muestra **▶ CONTINUAR** y la opción **↺ NUEVA PARTIDA**. El motor sólo guarda lo que cambió respecto del mapa original (tierra excavada, bloques, pintura, cofres, mejoras...), así que el guardado ocupa pocos KB.
- **91 logros** (🏆 en la portada) con aviso en pantalla: primer cofre, cazatesoros, arquitecto, misiones, reliquias, secretos, combos, guardianes, la fosa abisal, de noche bajo las estrellas, pescador, pez dorado, Tarzán del gancho, cazaestrellas, pararrayos, señor del tiempo, equipo con mi eco, el Gran Relojero, pianista, campanero, el Maestro Sinfónico, constructor de hielo, fogatero, el Yeti Glacial, **Corazón volcánico** (30 Erupciones), **Derribo de altura** (derribar al Coloso en pleno salto), **Forjador de leyendas** (el Coloso de Magma), **Al otro lado** (cruzar un espejo), **Viajero del azogue** (50 espejos), **Luz devuelta** (10 rayos reflejados), **Cristal trizado** (el Arlequín de Cristal), **Pasajero de espuma** (viajar en una pompa), **Atrapapompas** (30 enemigos encerrados), **¡Plop, plop!** (10 pompas con enemigo reventadas), **Lomo de espuma** (la Ballena de Espuma), **Farolero** (40 faroles), **Sin sombras** (15 Sombríos alumbrados), **Camino de luz** (caminar sobre un puente de luz), **Fin del eclipse** (el Búho Eclipse), **Del tamaño de un ratón** (cruzar una ratonera siendo diminuto), **Sólo quedan migas** (40 galletas gigantes), **Pisadas de gigante** (30 zarzas o bichos aplastados), **Caparazón boca arriba** (el Escarabajo Acorazado), **El mundo al revés** (caminar por el techo), **Volteretas estelares** (25 enemigos volteados con estrellas fugaces), **Lluvia de meteoritos** (15 rocas de meteorito rotas), **Cometa apagado** (el Cometa Errante), **Bolsillos de papel** (llevar 3 hojas a la vez), **Tijeretazo** (30 hojas recortadas), **Cazador de origamis** (15 origamis recortados), **Origami desdoblado** (la Grulla Monarca), **Saco lleno** (llevar 5 puñados de arena), **Excavador de dunas** (60 puñados cavados), **Bajo la arena** (10 bichos enterrados), **Reloj detenido** (el Escorpión del Reloj), **Cuenta ovejas** (25 bichos dormidos), **Despegue onírico** (salir volando 10 veces desde un bicho dormido), **Jardín de sueños** (40 espinas vueltas flores), **Dulces sueños** (El Insomne), **Bala de cañón humana** (volar 5 veces en un mortero), **Polvorín** (40 cajas de pólvora), **Cielo de palmeras** (30 cohetes), **Fénix apagado** (el Fénix de Pólvora), **Cambio de vía** (15 saltos de aguja), **Carbonero** (4 muros de carbón), **¡Paso, paso!** (10 bichos arrollados con la vagoneta), **Fin de trayecto** (el Expreso de Hierro), **Furia domada**, **Domador de furias** y **Sin miedo a nada** (ganar la revancha furiosa en 1, 6 y los 18 reinos), **Naturalista**, **Enciclopedia viviente** y **Gran cazador** (el Bestiario), **Arcoíris imparable** (10 enemigos arrollados con la Estrella Prisma), **Fiebre del oro** (10 enemigos dorados), **Gladiador** y **Veterano de la arena** (Desafíos de Combate), **Topo imparable** (150 bloques con el Super Taladro), **Buscavetas** (40 vetas), **Joyero** (20 vetas de gemas), **Doble perforación** (el Turbotaladro), **Perfeccionista** (oro en un reino), **Leyenda dorada** (oro en los 18) y más.
- **Compañera luciérnaga**: al comprar el Imán de Orbes te sigue una luciérnaga que ilumina las cuevas.
- Cartel con el nombre del reino y fundido al entrar.

## Arte y sonido

- **🌍 El juego, en inglés (nuevo en 3.25):** todos los textos que ve el jugador están en inglés: la portada (**OPEN REALMS**), el HUD, los diálogos de los aldeanos, las pistas, la tienda, los nombres de los reinos, de los guardianes y de los bichos, los logros, las medallas, el Bestiario, el Vestuario y la Sala de Música. Las partidas no cambian: las claves de guardado y los ids de trajes, logros y especies siguen iguales, y `npm run verify` carga partidas reales de 3.24 para comprobarlo.
- **🧭 Rumbo (nuevo en 3.24):** el protagonista es **Rumbo**, un explorador original con gorra de aviador verde azulado, gafas en la frente, bufanda coral al viento, chaqueta mostaza con cinturón y botas de cuero. Los trajes del Vestuario cambian los colores de su gorra, su bufanda, su chaqueta, su pantalón y sus botas. El ícono de la app lo muestra saltando frente a un portal de reino, con su brújula (`npx tsx scripts/build-icons.ts`).
- **Pixel-art real**: atlas de 512×256 generado al iniciar (personaje con 18 animaciones, enemigos, jefes, aldeanos, objetos, íconos) + texturas de tiles procedurales (piedra tipo Voronoi, vetas de madera, agua y tinta animadas) y decoración (casas, faro, grúa, mástil, árboles, estatuas). Todo se dibuja por lotes con `drawAtlas` a 2x con filtrado Nearest.
- **Fondos parallax** por reino, iluminación con linterna en cuevas/noche/abismo, lluvia, luciérnagas, aurora, volcanes con ríos de lava, ceniza, chispas, un palacio de cristal reflejado de cabeza en su lago, polvo prismático, una laguna turquesa con islotes de coral y pompas gigantes que suben por el cielo, un bosque de noche cerrada donde sólo ves lo que alumbran tus faroles, y partículas.
- **Banda sonora chiptune original**: secuenciador tipo *tracker* de 4 canales (2 pulsos con vibrato, triángulo, ruido) con 25 temas — título, pradera de día, noche, cuevas, calipso de tinta, cielo, fosa industrial, abismo, tormenta, caja de música de la relojería, la **Sinfonía Celeste** (marcha en re mayor a 120 bpm: cada compás dura exactamente lo que tardan los bloques en cambiar), el **Vals de la Aurora** (mi menor, cristalino, con campanitas en eco), **Yunque de Magma** (galope en re menor a 132 bpm, con un bajo que martilla como un herrero), **Reflejos de Azogue** (mi menor a 104 bpm: la segunda mitad es la primera tocada al revés, como vista en un espejo), **Pompas al Sol** (fa mayor a 120 bpm: una melodía de notas sueltas que saltan y revientan como pompas), **Faroles en la Niebla** (re dórico a 96 bpm: notas largas con eco que se encienden y se apagan entre los árboles), **Caravana de Arena** (re menor armónica a 104 bpm: una melodía que se mece al paso de los camellos, con cascabeles de caravana), **Canción de Cuna Estelar** (fa mayor a 76 bpm: acordes de séptima mayor y un arpegio de caja de música que se mece como una cuna), **Noche de Pólvora** (fa mayor a 144 bpm: el gancho es un cohete, una escalera rápida que sube y estalla en una nota larga, y la melodía cae después como las chispas de una palmera), **Vapor de las Cumbres** (sol mayor a 132 bpm: el silbato del tren abre cada frase, la batería traquetea como las ruedas y el bajo va y viene como las bielas), **Carrera Prisma** (la menor a 168 bpm, suena mientras dura la Estrella Prisma) y jefe. La música cambia sola según la zona donde estés. Se sintetiza una vez y queda en caché.
- **🎵 Sala de Música** en la portada: escucha cualquiera de los 25 temas cuando quieras.

## Arquitectura

```
rust/reinos-engine/         Motor Rust (fuente de verdad)
  src/gen/                  Generadores de los 18 reinos (+ veins.rs: vetas, Minera y Cueva de Vetas)
  examples/dump.rs          Vuelca un trozo del mapa en ASCII (depuración)
  src/sim/                  Física, herramientas, actores, interacción
  src/json.rs               Serializador JSON manual (rápido también en JS)
  src/tests.rs              Tests: alcanzabilidad de objetivos, fuzzing, mecánicas
src/engine/                 Backends: nativo (ReinosRust) o JS (wasm2js)
src/game/realmBridge.ts     Aplica los deltas del motor a la vista
src/game/render/            Renderer Skia (atlas, fondos, HUD, minimapa)
src/game/sprites/           Arte pixel (ASCII + procedural)
src/audio/                  Tracker chiptune, canciones y efectos
scripts/preview/            Capturas y clips reales del juego (Skia headless)
docs/screenshots/, docs/media/   Galería y GIF de este README
```

## Scripts

```bash
npm run typecheck        # TypeScript estricto
npm run verify           # Juega los 18 reinos con el motor Rust compilado a JS
npm run rust:test        # cargo test (alcanzabilidad, fuzzing, mecánicas)
npm run engine:build     # Recompila Rust -> wasm -> JS (requiere rustup target wasm32-unknown-unknown)
npm run preview:frames   # Capturas reales del juego en preview/*.png (Skia headless)
npm run preview:clips    # Graba clips del juego y arma docs/media/trailer.gif (requiere ffmpeg)
npm run preview:atlas    # Exporta el atlas de sprites a preview/atlas.png
```

Después de cambiar código Rust en local, ejecuta `npm run engine:build` y versiona `src/engine/generated/reinosEngine.js`. Si no tienes Rust instalado (por ejemplo, editando desde el navegador o con otra IA), no pasa nada: GitHub Actions lo compila por ti (ver abajo).

Las fotos de la galería salen de `npm run preview:frames` (el mismo motor y renderer del juego, sin emulador) y se guardan en `docs/screenshots/` reducidas a 256 colores, sin perder el pixel-art.

## En la nube (GitHub Actions)

No necesitas una máquina con Rust para trabajar: todo se compila y se prueba en GitHub Actions con dos workflows separados.

**1. Motor Rust** (`.github/workflows/engine.yml`): corre en cada PR y en cada push a `main`. Las reglas para trabajar con agentes de IA (Gemini, Claude) están en [`AGENTS.md`](AGENTS.md).

1. Instala Rust 1.97.0 con el target `wasm32-unknown-unknown` (la misma versión que en local, para que el JS salga idéntico byte a byte) y Node 22. `wasm-opt` y `wasm2js` vienen con `binaryen` desde npm, así que no hace falta `wasm-pack`.
2. `cargo test` del motor.
3. Recompila `src/engine/generated/reinosEngine.js` con `node scripts/build-engine-js.mjs`.
4. `npm run typecheck` y `npm run verify` (juega los 18 reinos con ese build recién hecho).
5. **En un PR** sólo comprueba: si el JS del PR no está al día, lo avisa y deja el JS compilado como artefacto, pero no toca la rama.
6. **En `main`**, si el JS (o `Cargo.lock`) cambió, lo sube en un commit automático de `github-actions[bot]` («chore(motor): regenerar reinosEngine.js desde Rust»).

**2. EAS Update** (`.github/workflows/eas-update.yml`): espera a que **Motor Rust** termine bien en `main` y solo entonces publica la OTA con `eas update`, partiendo de lo último de `main` (incluido el commit automático del motor). Si los tests o la verificación fallan, no se publica nada. También se puede lanzar a mano desde la pestaña Actions.

Así puedes editar el código Rust en un PR (desde cualquier app), hacer merge y la nube se encarga de compilar, probar y publicar.
