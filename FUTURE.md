# Open Realms — plans for later

> **Status:** planned, not started. Written on 2026-12-08, engine 3.24.0.
> Until this is done, the rules in [`AGENTS.md`](AGENTS.md) still apply (game texts, comments and commits in neutral Spanish).

Two jobs are left for later:

1. [Rename the Expo project](#1-rename-the-expo-project) to `open-realms`, at the next native build.
2. [Move the whole project to English](#2-move-the-project-to-english): app name, game texts, docs and identifiers.

The GitHub repository is already renamed: **`fabianimv/open-realms`**.

---

## 1. Rename the Expo project

### Where things stand

| Setting | Current value | Where |
|---|---|---|
| Display name | `Reinos Abiertos` | `app.json` → `expo.name` |
| Slug | `super-plomero-bros` | `app.json` → `expo.slug` |
| EAS project id | `1c173fbb-2457-45dd-aed2-33e47a35d155` | `app.json` → `extra.eas.projectId` and `updates.url` |
| iOS bundle id | `com.fabianimv.superplomerobros` | `app.json` → `ios.bundleIdentifier` |
| Android package | not set | `app.json` → `android.package` |

### Why it waits

The `slug` must match the EAS project that `projectId` points to. Changing only the slug in `app.json` makes `eas update` fail (and the **EAS Update** workflow with it). And the phone that has the app installed only receives OTA updates from the project it was built with. So the rename goes together with a new native build.

### Steps

1. **First check expo.dev.** Open the project on expo.dev → *Settings*. If it offers renaming the project, rename it to `open-realms` and set `"slug": "open-realms"` in `app.json`. The `projectId` stays the same, so the installed app keeps receiving updates. Done; skip step 2.
2. **If renaming isn't offered, create a new project:**
   1. In `app.json`, set `"slug": "open-realms"` and remove `extra.eas.projectId` and `updates.url`.
   2. Run `eas init`. It creates the `open-realms` project and writes the new `projectId`.
   3. Run `eas update:configure`. It writes the new `updates.url`.
   4. Run `eas build -p ios --profile production` (or `preview`) and install the new build.
   5. The old installed app stays on the old project and stops getting updates. Delete it once the new one works.
3. **Display name:** set `"name": "Open Realms"` in `app.json`. It's the name under the icon. It only changes with a new build.
4. **Bundle id (optional):** `com.fabianimv.openrealms` looks nicer, but it is a *different app* for iOS: a new App Store Connect / TestFlight record, and the saved games (AsyncStorage) of the old app don't carry over. Players never see the bundle id. **Recommendation: keep `com.fabianimv.superplomerobros`** unless the game goes to the App Store under the new name.
5. **CI:** the `EXPO_TOKEN` secret belongs to the account, not the project, so `.github/workflows/eas-update.yml` keeps working without changes.

If the native module gets renamed (see step 5 of part 2), do it in the same release as this build, so only one new install is needed.

---

## 2. Move the project to English

### Size of the job (rough count on 2026-12-08)

| Area | Amount | Where |
|---|---|---|
| Engine texts (Rust) | ~1,500 string literals | `rust/reinos-engine/src/gen/*.rs`, `sim/*.rs`: NPC dialogue, signs, chests, hints, toasts, guardian names |
| Client texts (TypeScript) | ~1,000 string literals | `src/ui/*`, `src/game/achievements.ts`, `bestiary.ts`, `medals.ts`, `outfits.ts`, realm names in `src/game/types.ts`, song titles in `src/audio/songs.ts`, HUD in `src/game/render/` |
| Verification messages | ~370 check labels | `scripts/verify-reinos.ts` (labels only; almost no check compares game text). One test in `rust/reinos-engine/src/tests.rs` compares a hint (`"Llévasela"`) |
| Code comments | most files | Rust and TypeScript |
| Docs | 3 files + workflow comments | `README.md`, `AGENTS.md`, `GEMINI.md`, `.github/workflows/*.yml` |

Saved games are not affected: `save.rs` stores numbers and flags, not text. And they are guarded: `npm run verify` loads real saves from engine 3.24 (`scripts/fixtures/saves-3.24.json`, all 18 realms plus progress and settings) and fails if anything is lost, if a storage key changes, or if a saved id (outfit, achievement, stat, Bestiary species) disappears. Never regenerate that file.

### Suggested order

One PR per step, each one with the **Motor Rust** check green before merging.

1. **Docs.** Translate `README.md`, `AGENTS.md` and `GEMINI.md`. In `AGENTS.md`, change golden rule 5 to "game texts, comments and commit messages in English". Workflow comments only with the owner's OK (golden rule 7).
2. **Client texts (TypeScript).** Title screen, pause, map, achievements, Bestiary, Wardrobe, music room, realm names, song titles, HUD. Translate the check labels in `scripts/verify-reinos.ts` whenever it's convenient.
3. **Engine texts (Rust).** Split it by realms to keep PRs readable (for example R-1 to R-6, R-7 to R-12, R-13 to R-18, then `sim/`). Each PR **bumps the engine version** (golden rule 3). The PR that translates the `"Llévasela"` hint also updates its test in `tests.rs`.
4. **Code comments.** Can be done little by little, in any order.
5. **Identifiers (last, riskiest):**
   - Crate `rust/reinos-engine` (`reinos_engine`) → `open-realms-engine` (`open_realms_engine`). Also `libreinos_engine.a` in `scripts/build-rust-ios.sh`.
   - Generated `src/engine/generated/reinosEngine.js` → `openRealmsEngine.js`: `scripts/build-engine-js.mjs`, `src/engine/jsEngine.ts`, and `ENGINE_JS` in `.github/workflows/engine.yml` (owner's OK needed).
   - Engine version prefix `reinos-abiertos-rust` → `open-realms-rust` (`VERSION` and `VERSION_CSTR` in `lib.rs`; `verify-reinos.ts` checks the engine name). It's safe at any time: like with every version bump, the installed app runs the JS engine until the next native build brings a native engine with the same version.
   - Native module `modules/reinos-rust` (`ReinosRust`, `ReinosRustModule.swift`, `ReinosRust.podspec`) → `open-realms-rust` / `OpenRealmsRust`. Needs a new native build: do it together with part 1.
   - `package.json` name `reinos-abiertos` → `open-realms`; `scripts/verify-reinos.ts` → `scripts/verify-realms.ts` (and the `verify` npm script).
   - FFI function prefixes (`pe_*`, `reinos_*`) can stay; nobody sees them.
   - ⚠️ **Do not rename the AsyncStorage keys** (`@reinos_abiertos_*` in `src/storage/saveStorage.ts`): players would lose their progress and saved games. If new names are really wanted, add a one-time migration (read the old key → write the new one → delete the old one).

### Things to watch

- **Screenshots and trailer** in `docs/` show Spanish text. Regenerate them at the end with `bash scripts/preview/build.sh` and `bash scripts/preview/clips.sh`.
- **Text length:** English is usually shorter, but still check the title screen cards and HUD boxes on small screens (667×375).
- **Both languages?** Keeping Spanish *and* English would need a language setting, and the engine would have to send message ids instead of finished text. That is a much bigger refactor; English only is the simple path.

### Done when

- [ ] Expo project is `open-realms`, the app shows **Open Realms** under the icon, and OTA updates arrive.
- [ ] No Spanish text left in the game, and `npm run verify` passes.
- [ ] README, AGENTS and GEMINI in English, and golden rule 5 says English.
- [ ] Identifiers renamed (optional), with saved games still loading.
- [ ] Screenshots and trailer regenerated.
