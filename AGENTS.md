# Guía para agentes de IA (Gemini, Claude y otros)

Cómo trabajar en este repositorio **sin una máquina local**: tú editas el código y GitHub Actions compila, prueba y publica.

## ¿Eres un agente sin terminal? (por ejemplo, Gemini con el conector de GitHub)

**No necesitas compilar nada, ni instalar Rust, ni `wasm-pack` (este proyecto no lo usa), ni correr `eas update`.** Solo editas archivos y abres un PR; la nube hace el resto. Así se publica un cambio completo, por ejemplo un poder nuevo:

1. Crea una rama desde el último `main` (por ejemplo, `gemini/super-salto`).
2. Edita el código Rust y/o TypeScript siguiendo la [receta](#receta-agregar-algo-al-motor). **No toques `src/engine/generated/reinosEngine.js`**: aunque cambies Rust, ese archivo lo regenera la nube.
3. Si cambiaste algo en Rust, **sube la versión del motor** (paso 6 de la receta). Es obligatorio, mira la regla de oro 3.
4. Abre un PR hacia `main`. El check **Motor Rust** corre solo: `cargo test`, compila el motor, revisa los tipos y juega los 20 reinos.
5. Si el check falla, lee el log del job en *Actions* (si tus herramientas no lo muestran, pídele al dueño que te copie el error), corrige en la misma rama y vuelve a subir.
6. Con el check en verde, haz merge del PR si el dueño te lo pidió (o pídele que lo haga).
7. Listo: al llegar a `main`, la nube recompila `reinosEngine.js`, lo sube con un commit del bot y publica la actualización con **EAS Update**. No hay que hacer nada más.

## El proyecto en 30 segundos

- **Reinos Abiertos (Open Realms)**: plataformas 2D de mundo abierto en pixel-art para iPhone (Expo SDK 58, React Native, Skia), en horizontal. El protagonista es **Rumbo**, un explorador original con gorra de aviador, gafas y bufanda (arte en `game/sprites/art.ts`, colores en `PLAYER_PAL` de `game/sprites/palette.ts`).
- **Toda la lógica del juego vive en un motor Rust** (`rust/reinos-engine`). Se compila a JavaScript para Expo Go (`src/engine/generated/reinosEngine.js`) y como librería nativa en los builds de EAS.
- El cliente TypeScript (`src/`) solo dibuja, hace sonar la música y lee los controles.
- Es un juego **original**: no uses nombres, personajes, música ni arte de juegos existentes.

## Reglas de oro

1. **Nunca edites `src/engine/generated/reinosEngine.js`.** Es un archivo generado (1,7 MB); la nube lo regenera sola. Si aparece en un conflicto, quédate con la versión de `main`.
2. **Trabaja en tu propia rama y abre un PR hacia `main`.** Crea la rama desde el último `main` (sugerencia: `gemini/<tema>`). No hagas commits directos a `main`.
3. **Si cambias el motor Rust, sube siempre su versión** (`VERSION` y `VERSION_CSTR` en `src/lib.rs`, y `version` en `Cargo.toml`). La app instalada solo usa su motor nativo si tiene exactamente la misma versión que el motor JS que llega por EAS Update; si no, usa el JS. Con la versión subida, los teléfonos siempre corren la lógica nueva.
4. **Antes del merge, el check «Motor Rust» del PR tiene que estar en verde.** Si falla, abre el log del job en la pestaña *Actions* (el paso que falló dice qué test o qué reino), corrige en la misma rama y vuelve a subir.
5. **Textos del juego, comentarios y mensajes de commit en español neutro**: usa «tú», nunca voseo («tenés», «vos», «acá»).
6. **No agregues dependencias al crate Rust.** El motor no usa ninguna en ejecución y todo tiene que compilar a `wasm32` y luego a JavaScript con `wasm2js`.
7. **No toques `.github/workflows/` ni los secretos** salvo que el dueño del repositorio lo pida.
8. **Las partidas de los jugadores no se pierden nunca.** No cambies las claves de AsyncStorage (`src/storage/saveStorage.ts`) ni los ids que se guardan (trajes, logros, estadísticas, especies del Bestiario), y `save.rs` tiene que seguir leyendo los guardados viejos. `npm run verify` carga las partidas reales de `scripts/fixtures/saves-3.24.json` y falla si algo se pierde. Ese archivo no se regenera.

## Qué hace la nube

- **Motor Rust** (`.github/workflows/engine.yml`), en cada PR y en cada push a `main`: `cargo test` → recompila `reinosEngine.js` → `npm run typecheck` → `npm run verify` (juega los 20 reinos con el motor recién compilado). En `main`, si el JS cambió, lo sube en un commit automático de `github-actions[bot]`.
- **EAS Update** (`.github/workflows/eas-update.yml`): cuando Motor Rust termina bien en `main`, publica la actualización OTA del juego. Si algo falla, no se publica nada.

## Mapa del código

**Motor Rust** (`rust/reinos-engine/src/`):

| Archivo | Qué contiene |
|---|---|
| `lib.rs` | API FFI `pe_*` (crear, avanzar un frame, snapshot, guardar/cargar, viajar, depurar) y `VERSION` |
| `types.rs` | Mundo, jugador, enemigos, casillas (`tile::*`), dureza (`tile_hardness`), mejoras |
| `gen/` | Un generador por reino: `roots.rs` R-1, `ink.rs` R-2, `magnet.rs` R-3, `storm.rs` R-4, `clock.rs` R-5, `music.rs` R-6, `ice.rs` R-7, `volcano.rs` R-8, `mirror.rs` R-9, `bubble.rs` R-10, `lantern.rs` R-11, `garden.rs` R-12, `observatory.rs` R-13, `workshop.rs` R-14, `dunes.rs` R-15, `dreams.rs` R-16, `fireworks.rs` R-17, `railway.rs` R-18, `tides.rs` R-19, `seasons.rs` R-20. `veins.rs` agrega a todos las vetas, la Minera y la Cueva de Vetas (3.11). `mod.rs` inicializa el mundo |
| `sim/mod.rs` | Bucle de 60 Hz: entrada, física, colisiones |
| `sim/tools.rs`, `sim/drill.rs` | Herramientas X/Y, taladro, pisotón y Super Taladro |
| `sim/actors.rs` | Enemigos y guardianes |
| `sim/interact.rs` | Cofres, aldeanos, tienda, santuarios y pistas en pantalla |
| `sim/build.rs`, `power.rs`, `brawl.rs`, `fishing.rs`, `rematch.rs` | Construcción, Estrella Prisma y dorados, Desafío de Combate, pesca, revancha de guardianes (gong y modo furia, 3.16) |
| `sim/storm.rs`, `clock.rs`, `music.rs`, `ice.rs`, `volcano.rs`, `mirror.rs`, `bubble.rs`, `lantern.rs`, `garden.rs`, `observatory.rs`, `workshop.rs`, `dunes.rs`, `dreams.rs`, `fireworks.rs`, `railway.rs`, `tides.rs`, `seasons.rs` | Mecánicas propias de R-4 a R-20 (`mirror.rs`: espejos Sol y Luna, cruce y luz reflejada; `bubble.rs`: pompas, burbujeros y burbuja; `lantern.rs`: faroles, destello, bloques de luz y muros de sombra; `garden.rs`: encogerse y crecer, ratoneras, hojas, galletas, zarzas y el Escarabajo; `observatory.rs`: gravedad invertida, placas, meteoritos, cuarzo, estrellas fugaces y el Cometa; `workshop.rs`: tijeras y pegamento de papel, pliegues que se doblan, resmas, origamis y la Grulla Monarca; `dunes.rs`: pala y verter, arena suelta que cae y se desliza, arenas movedizas, peces de arena, escarabajos rodadores, buitres y el Escorpión del Reloj; `dreams.rs`: canción de cuna y despertador, bichos dormidos que son nubes sólidas, despegue, espinas de pesadilla que florecen, almohadas que rebotan, despertadores andantes y El Insomne; `fireworks.rs`: chispa y cohete, mechas por donde corre el fuego, pólvora que estalla en cadena, morteros que te lanzan, brasas que se pisan, petarditos, chispas bailarinas, molinetes y el Fénix de Pólvora; `railway.rs`: vagoneta que corre sola por los rieles, rieles que se tienden, agujas que lanzan la vagoneta, muros de carbón, correvías, carbonillas, humitos y el Expreso de Hierro; `tides.rs`: la marea que sube y baja en tres niveles, balsas que flotan con el agua, almejas gigantes que sólo se abren sumergidas, saltarines del fango, estrellas de marea, peces sierra y el Rey Campanacha; `seasons.rs`: la rueda del año que cambia la estación, flores que se abren en primavera, copas que se pisan en verano, hojarasca que rebota en otoño, nieve y hielo en invierno, abejorros, erizos, escarchines y el Ciervo Anciano) |
| `json.rs` | Snapshot y cambios por frame en JSON hacia TypeScript (claves en camelCase) |
| `save.rs` | Guardado compacto. Los campos nuevos deben ser opcionales al leer, para no romper partidas viejas |
| `tests.rs` | Tests de `cargo test` |

**Cliente TypeScript** (`src/`):

| Archivo | Qué contiene |
|---|---|
| `game/types.ts` | Tipos de la vista: deben coincidir con lo que emite `json.rs` |
| `game/realmBridge.ts` | Aplica el snapshot y los cambios del motor |
| `game/render/renderer.ts` | Dibuja el mundo y el HUD con Skia (`minimap.ts`: minimapa) |
| `game/sprites/` | Pixel-art en ASCII y procedural, un archivo por reino. Los íconos de la app (`assets/`) salen de `scripts/build-icons.ts` |
| `audio/` | Tracker chiptune (`songs.ts`) y efectos de sonido |
| `ui/` | Portada, pausa, mapa, logros, Bestiario, Vestuario y sala de música |
| `controls/ArcadeTouchControls.tsx` | Controles táctiles |
| `game/achievements.ts`, `game/medals.ts`, `game/bestiary.ts` | Logros, medallas y fichas del Bestiario (cada especie de enemigo nueva necesita su ficha: `npm run verify` lo revisa) |
| `game/outfits.ts` | Trajes del Vestuario: uno por reino (se gana al vencer a su guardián) y 4 especiales. Si agregas un reino, agrégale su traje: `npm run verify` lo revisa. Un traje sólo cambia las letras `r R w y Y b B u` del arte de Rumbo y se repinta dentro del atlas (`setPlayerOutfit` en `render/assets.ts`) |

**Scripts**: `scripts/verify-reinos.ts` (la verificación de `npm run verify`), `scripts/build-engine-js.mjs` (Rust → JS) y `scripts/preview/` (capturas y clips del README).

## Receta: agregar algo al motor

1. Campo nuevo en `types.rs` e inicialízalo en `gen/mod.rs`.
2. La lógica, en el archivo de `sim/` que corresponda.
3. Si el cliente debe verlo: `json.rs` → `src/game/types.ts` → `realmBridge.ts` → `renderer.ts`.
4. Si debe guardarse: `save.rs` (opcional al leer).
5. Un test en `tests.rs` y, si es una mecánica de un reino, un chequeo en `scripts/verify-reinos.ts`.
6. Sube la versión: `VERSION` y `VERSION_CSTR` en `src/lib.rs`, `version` en `Cargo.toml` (la nube actualiza `Cargo.lock` sola) y el título del `README.md`.
7. Cuenta la novedad en el `README.md`.

## Depuración

- `pe_debug(handle, cmd, arg)` en `lib.rs`: 1 activa los santuarios, 2 fija el reloj día/noche, 3 despierta al guardián, 4 fija los orbes, 5 coloca al jugador (`col << 16 | fila del pie`), 6 da imán y mapa, 7 da el Taladro de Diamante, 8 da la Enredadera Relámpago, 9 fija las mejoras del taladro (bits: 1 Broca Ancha, 2 Detector de Vetas, 4 Turbotaladro), 10 vence al guardián al instante (para probar el gong de la revancha), 11 fija las hojas de papel que llevas en R-14 (0 a 3), 12 fija los puñados de arena que llevas en R-15 (0 a 5), 13 fija la marea al instante en R-19 (0 baja, 1 media, 2 alta), 14 fija la estación al instante en R-20 (0 primavera, 1 verano, 2 otoño, 3 invierno). Útil en tests y en `verify-reinos.ts`.
- Con una máquina: `cargo run -q --example dump -- <reino> c0 r0 c1 r1` imprime un trozo del mapa en ASCII.

## Si tienes una máquina

```bash
npm ci
npm run rust:test      # cargo test
npm run engine:build   # Rust -> reinosEngine.js (Rust 1.97.0 + target wasm32-unknown-unknown)
npm run typecheck
npm run verify
```

## Trabajo en paralelo

Cada agente trabaja en su propia rama (Claude usa ramas `fmv/…`). Antes de empezar una tarea, crea la rama desde el último `main`. Un PR por tema, con una descripción de qué cambia y cómo se probó.

## Planes a futuro

[`FUTURE.md`](FUTURE.md) (en inglés) guarda dos tareas pendientes: renombrar el proyecto de Expo a `open-realms` en el próximo build nativo y pasar todo el proyecto a inglés. Mientras no se hagan, siguen valiendo las reglas de arriba (textos, comentarios y commits en español neutro).
