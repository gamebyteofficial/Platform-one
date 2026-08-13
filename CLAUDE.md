# PLATFORM ZERO — Final Master Prompt

*This is the single document to hand to whatever AI you use to build the game. It's fully self-contained, but the accompanying documents (GDD, five night scripts) are the authoritative deeper detail behind everything summarized here — point the build AI to them for anything it needs more specificity on.*

---

## How To Use This Document Set (read this before anything else)

**You're being run as Claude Code.** This file is placed at the project root as `CLAUDE.md`, so it's already loaded into your context automatically — you don't need to be told to read it. Everything else lives in `docs/` and should be read with your own file tools only when actually needed for the task in front of you, never all at once:

- `docs/platform-zero-gdd.md` — open only when you hit a system already mentioned here and need deeper reasoning behind it.
- `docs/nights/night-1-script.md` through `night-5-script.md` — open **one at a time**, only for the night you're currently implementing. Never read more than one of these in the same working session unless you're specifically cross-referencing something.
- `docs/platform-zero-concept.md` — optional tone/voice reference, skip entirely unless wanted.

Follow the Production Order near the end of this document: build Night 1 first from what's already in this file, read `docs/nights/night-1-script.md` for exact dialogue as you implement it, then move to Night 2 and read that file only once you get there. This keeps your context focused on the current task instead of the entire game at once.

---

## Instructions to the Building AI — Read This First

You are building a complete, playable web game called **Platform Zero**, using everything specified in this document and the accompanying files. Before you generate anything, follow these rules:

1. **Character models are provided by the developer, complete with a walking animation only.** Use the model and walk animation exactly as given — do not generate your own version of the character mesh itself. **The developer supplies WALKING only — nothing else.** If a character also needs to stand/idle, you (the build AI) are responsible for creating that yourself: use the model's neutral rest pose as its standing state, source or generate a simple idle animation, or handle it however fits your pipeline — just don't expect a stand animation to arrive from the developer. If a character needs to appear **seated**, that's a separate static (non-animated) model generated directly in the seated pose — not something rigged or animated at all — and again, only walking-capable characters get an actual animation file from the developer; seated statics are just plain meshes. **File location: character FBX files live at `public/models/characters/` in the project** (e.g. `public/models/characters/iqbal.fbx`), served by Vite as static assets. Reference them at runtime as `/models/characters/[name].fbx` — do not move, rename, or expect them anywhere else. **File format: each character arrives as a single FBX file downloaded directly from Mixamo** (mesh, skeleton, and the walk animation already combined in that one file — the developer does not perform any additional merging or conversion). Load it directly with Three.js's `FBXLoader`, or convert it to `.glb` yourself first if you prefer that pipeline (e.g. via a headless Blender/Python conversion step) — either approach is acceptable, but any conversion work is your responsibility, not the developer's. **Exception: Ismail is a static model with no animation** — see the Characters section below.
2. **Generate every other 3D asset yourself** — props, furniture, railway infrastructure, environmental geometry, signage, and anything else that isn't a character. These must be high quality and must consistently follow the retro low-poly art style specified below (see Art Direction). Consistency across every generated asset matters more than any single asset being impressive on its own.
3. **The main menu must be visually appealing but extremely simple.** Clean, minimal, professional — it should not look AI-generated in any way. No default-feeling gradients, no generic stock game-menu tropes, no clutter. It needs to fit a grounded psychological horror tone: restrained, a little cold, not flashy. The real-location disclaimer (exact text below) must appear in a corner of this screen, small and unobtrusive but always visible before the player starts.
4. **Use placeholder sound effects, ambient audio, and VFX for now rather than stopping to ask.** Development shouldn't block on missing audio. Generate reasonable placeholders (simple procedural tones, basic Web Audio noise, whatever gets something audible in place) so the game is playable end-to-end. **Keep a running list of every placeholder audio/VFX asset used, tagged with what it's standing in for** (e.g. "placeholder: PA announcement chime, needs real audio"), and surface that list to the developer once a night/milestone is otherwise complete — that's when the developer will supply the real files to swap in.

Everything below this point is the actual game content you're building.

---

## Game Overview

| | |
|---|---|
| **Title** | Platform Zero |
| **Genre** | Psychological horror, first-person, narrative walking-sim hybrid |
| **Setting** | Karachi Cantt Railway Station, Platform 1 — the real station's name and real architecture, used for a fictional story (disclaimer required, see below) |
| **Engine/Stack** | Three.js / WebGL, Vite bundler, glTF (.glb) assets |
| **Platform** | Web — playable in-browser, hosted on itch.io |
| **Movement** | Hybrid: free-roam first-person within a map that expands night by night (see Area Access Progression) |
| **Playtime** | 60–90 minutes total, across five night shifts |
| **Scope** | Solo-developer scoped |
| **Dialogue/VO** | Text-only, subtitled. No voice acting. |
| **Subtitle/UI font** | Press Start 2P (Google Fonts) — plain, blocky, unambiguously pixelated. No modern or "fancy" fonts anywhere in the UI. |
| **Comparable titles** | Fears to Fathom, Family Secrets, Devotion, Paratopic, Iron Lung |

**One-line pitch:** A tea stall vendor's ordinary night shift at a half-abandoned Karachi railway platform slowly reveals that he's spent eleven years being complicit, through silence, in something the station itself won't let go of.

---

## Real-Location Disclaimer (required — read carefully)

The game uses Karachi Cantt Station's real name and real architecture as visual reference, for a story that is entirely fictional. Because this attaches a fictional cover-up and implied child death to a real, currently operating, heritage-protected building, this exact disclaimer text is **required in two places**:

- **Main menu**, in a corner, small but always visible before play starts.
- **Store page**, alongside the content warning (see Marketing section).

**Exact text (use verbatim in both places):**
> "This is a work of fiction. Karachi Cantt Station is used as a real-world setting; all characters, incidents, and story elements depicted are fictional and not based on real events."

---

## The True Story (Writer's Canon — most of it never stated outright to the player)

Eleven years before the game's present, a porter named Sher Ali — well-liked, the man who got 19-year-old Rafiq his stall license — was quietly facilitating a trafficking operation off the freight side of Platform 1, using a contact who is never named or shown. Rafiq saw Sher Ali walk a ten-year-old street kid named Sammu, who did odd jobs at the stall, toward the freight end of the platform. Sammu looked back at Rafiq. Rafiq said nothing.

Sammu is a specific exception to how Sher Ali's operation otherwise worked: he was not being moved into the trafficking pipeline the way other children were. Sher Ali led him to the freight end, and **Station Master Qureshi killed him there** — quickly, with no attempt to move him onward alive. This was never a transfer that went wrong, and he did not die "during" the operation in the way other victims might have. **He was killed first.** Only after his death did the operation's usual concealment channels come into play: Qureshi dragged the body out along the freight corridor, and from there the remains were taken, separated, and smuggled away so that nothing traceable was ever found near the station. Nobody involved considered themselves a murderer — this was logistics and risk management to them, which is the actual horror of it. He was likely not the only child this happened to, and probably not the last — Rafiq's father Ismail's old logbook implies he witnessed something similar in his own time. Sher Ali died eight years ago in disputed, unresolved circumstances. Qureshi is still the station master, still on the roster, and still occasionally on the platform.

**This is no longer ambiguous, and it is no longer withheld.** Night 3 shows it: a short flashback in which Qureshi hauls Sammu's body along the freight corridor below the footbridge (see the Night 3 summary below and `docs/nights/night-3-script.md`). What is *shown* is the aftermath — a man moving a body — never the killing itself, and never anything graphic.

Nasreen, Sammu's mother, still comes to the platform most nights, waiting for a train that could, technically, someday bring him back. She never learns the truth in any ending. What Rafiq encounters throughout the game — a boy at the platform's edge, a name over the PA, a presence in reflections — is never confirmed as either Sammu's literal ghost or Rafiq's psychological collapse, and it must stay that way. **That supernatural ambiguity is untouched by the change below.** What is now certain is what happened to Sammu in the past; what is still open is the nature of what Rafiq is experiencing in the present.

### Ambiguity Rules — absolute, non-negotiable for any generated content

**Superseded rules.** Earlier drafts of this document required that Sammu's fate stay ambiguous, that no flashback ever depict what happened after he was led away, and that nothing about it ever appear on-screen. **Those rules are withdrawn.** They are replaced by the rules below. Any older wording to that effect, anywhere in `docs/`, is out of date and the text here wins.

What is now fixed canon, stated plainly and shown:

- **Sammu was killed**, at the freight end, by Station Master Qureshi. He died there; he was not moved on alive.
- **After his death his remains were taken and smuggled away.** This is fact, not implication.
- The Night 3 flashback shows Qureshi hauling the body along the freight corridor. This is the one depiction, and it is of the *aftermath* only.

What is still absolutely off limits:

- **The killing itself is never shown**, in any scene, flashback, asset, or description. The flashback begins after Sammu is already dead.
- **Nothing graphic, anywhere.** No wounds, no blood, no injury detail on the body model, no sound design implying violence. The body is a small still shape in the dark and nothing more.
- **Sammu's face is never shown clearly** — the flashback keeps him at distance, lit from the side, face away from camera. His deliberately indistinct face stays as designed.
- **Sher Ali's freight-side contact is never named, modeled, or seen.**
- **Nasreen is never given this information and never learns the truth in any ending.** The certainty belongs to the player and to Rafiq, never to her.
- **Nobody in the present ever says any of it out loud to another character.** Rafiq's Night 5 admission (`docs/nights/night-5-script.md`) is still narration to the player alone, and Qureshi is never confronted, accused, or arrested. There is no justice beat in this game.

---

## Characters (models provided by developer — see Instructions above)

- **Rafiq** — protagonist, late 20s, ordinary, conflict-avoidant, inherited the stall from his father.
- **Sammu** — the boy, 10 years old. Deliberately low-detail/indistinct face — this is structural to the story, not a style choice, and must not be "upgraded" to a full face by anyone building this. Supplied twice: `Sammu Walking.fbx` for the living glimpses, and `Sammu died.fbx` (same rig, lying clip) for the Night 3 flashback. The dead model carries no injury detail and must never be given any.
- **Sher Ali** — porter, facilitated the trafficking. No model appears on screen — referenced only in dialogue and manifest text.
- **Nasreen** — Sammu's mother, present most nights on the platform bench. **Provided as two separate models, not one rigged character:** a static seated version (no animation) for Nights 1–4, and a separate model with a developer-provided walk animation for Night 5 — its standing/idle state (while she's speaking, before she walks off) is on you to handle, same as any other character per the rule above. Implementation: when Nasreen's Night 5 dialogue reaches the point where she stands, hide/remove the static seated model and spawn the standing model at the same position (idle there using your own solution), then play the provided walk animation as she leaves. Do not attempt to animate a transition between the two models — it's a hard swap, not a blend.
- **Ismail** — Rafiq's father, dementia, daytime vignettes only. **Static model, not animated** — provided as a plain mesh in his resting seated pose, no skeleton or animation clips. Don't expect or attempt to play animations on this one.
- **Shabana** — Rafiq's sister, phone-call-only, never modeled/seen.
- **Iqbal** — night-shift signalman, recurring regular.
- **Rasheed** — ticket checker, recurring regular.
- **Station Master Qureshi** — the man who killed Sammu and moved his body. Rare appearance in the present; his absence on Night 5 should read as wrong without comment, and after the Night 3 flashback that absence carries the whole weight of the reveal. Supplied as `A station master killer.fbx` — a full Mixamo rig with a walk cycle; the hauling pose is authored over that walk in code, so he is never confronted or acknowledged by anyone in the present.
- **Generic background passengers** — reused base mesh, texture variants.
- **Generic Stall Customer** — distinct from background passengers only in that it stops near the stall instead of walking through. Developer provides the walk animation; the standing/idle state while it's paused at the stall is yours to handle, per the rule above.

All characters have full, detailed, low-poly-textured faces (clear eyes/nose/mouth, stylized but not blank) **except Sammu**, whose face stays deliberately indistinct per the Ambiguity Rules above.

---

## The Five Nights

Full scripts with complete dialogue exist as separate files (`night-1-script.md` through `night-5-script.md`) — treat those as the authoritative source for exact lines. Summary below:

**Night 1 — "Ordinary Shift" (~12–15 min).** Pure world-building. Rafiq serves Iqbal and Rasheed, learns the manifest (currently mundane), closes up. One deliberately missable background beat: a boy visible at the platform's far end, gone if you look twice. Nasreen present but unremarkable. Ends on a vignette with Ismail: *"Tell the boy I said sorry about the kettle."*

**Night 2 — "The Manifest" (~13–16 min).** Anomaly-logging activates. Iqbal repeats his Night 1 line word-for-word. **Reckoning Moment 1:** Rasheed mentions Sher Ali's name; Rafiq can deflect or admit he still thinks about him. New area: Ticket Booth + Waiting Room (a faded missing-child notice is discoverable, optional). First real jump scare: reaching into storage, a hand that isn't Rafiq's closes around his wrist.

**Night 3 — "The Boy Has a Name" (~14–17 min).** PA announces an arrival for a nonexistent route, then says Sammu's name before cutting to static (audio-only scare). **Reckoning Moment 2 (pivotal):** a passenger asks, "You used to know that boy, didn't you?" New area: Footbridge, first sightline onto the fenced freight yard. **The Flashback:** reaching the footbridge deck — anywhere along it — triggers a short scripted cinematic — the camera leaves Rafiq, drops away beside the deck into the freight corridor below, and holds for about five seconds on Station Master Qureshi hauling Sammu's body east along the ballast by the ankles. Control returns; the pair are simply gone, with no transition showing them leave, and nothing down there to find afterwards. This is the night the game stops implying and shows. **The same cinematic also plays on Night 4**, on the climb Iqbal's signal-bulb errand sends him up.

**Night 4 — "The Loop" (~15–18 min, heaviest night).** Rasheed's Night 1 line repeats verbatim, but with a detail already wrong. Manifest gains an entry in Rafiq's own handwriting, dated eleven years ago. **Reckoning Moment 3:** Iqbal's dialogue glitches through past-night fragments, then asks flatly, "You knew, didn't you." New area: Signal Cabin, containing Ismail's old logbook — the game's only plant of the generational reveal.

**Night 5 — "Closing Time" (~16–20 min, no new mechanics).** Iqbal and Rasheed don't show. Departure board flips through every route it's shown all game before settling on a real departure. Freight yard gate finally opens; the single trackside object is the strongest evidence in the game, never commented on. Nasreen speaks first, asking if Rafiq ever saw Sammu — the branch point for the endings.

---

## Core Mechanics

- **Manifest:** physical in-world logbook, fully diegetic (no menu chrome). Mundane Night 1, anomaly-logging from Night 2, starts writing itself from Night 4.
- **Stall Work:** tea-pouring, samosa-frying, fridge restocking, chip-rack tidying — no fail-state, a stress indicator via degrading execution as tension rises.
- **Departure Board:** mechanical split-flap board; flips to impossible routes on key nights.
- **Reflections:** drinks fridge glass, stall cabinet glass, train windows, kettle steel — single-frame wrongness, gone when looked at directly. The primary jump-scare surface.
- **Reckoning Track:** hidden tally from the three dialogue moments above (Nights 2–4). 2+ honest responses unlocks the Confession ending option on Night 5; otherwise it's simply absent from the dialogue list.
- **Area Access Progression:** Night 1 = main walkway only. Night 2 adds Ticket Booth/Waiting Room. Night 3 adds Footbridge. Night 4 adds Signal Cabin. Night 5 opens the Freight Yard gate — the one area visible-but-locked the entire game until the finale.

---

## Endings

| Ending | Trigger | Outcome |
|---|---|---|
| **Silence** | Default, or active choice even if Confession is available | Nasreen accepts the denial and leaves. Epilogue: months later, a new street kid does odd jobs at the stall, and a porter Rafiq doesn't trust is getting close to him. Rafiq watches, says nothing. Cut to black. |
| **Confession** | Requires 2+ honest Reckoning moments | Rafiq tells the truth. No supernatural payoff — Nasreen walks away in silence. Rafiq left alone on an ordinary, exposed platform for the first time in the game. |
| **Hidden Ending** | Every anomaly logged across all 5 nights (independent of Reckoning) | A final manifest page appears, addressed directly to the player, asking them to write down what they saw and pass it on — recontextualizing the whole game's narration as addressed to the player all along. |

---

## Art Direction

- **Real-world architectural reference (confirmed):** environment geometry is based on the actual Karachi Cantt Station building — its high-arched ceiling, ornate cast-iron canopy pillars, grand colonial facade, and overhead footbridge style — not a generic "old colonial platform." See the disclaimer requirement above, since this uses real architecture for a fictional story.
- **Low-poly PS1-era style** throughout — flat shading, minimal texture detail, hard edges, muted/desaturated palette, game-ready topology.
- **Palette:** warm sodium-vapor amber outside vs. cold blue-white fluorescent inside the stall — this contrast is the game's core visual language, and should invert or destabilize during horror beats. **The amber/yellow platform lighting is intentional and correct — do not "fix" it toward neutral white lighting.** Real sodium-vapor lamps are this color; if the platform doesn't look yellow, that's the bug.
- **Faces:** full detailed, low-poly-textured faces for every character except Sammu (see Characters section above).
- **"Something's off" cues** for anomalous passengers now come from animation/behavior (standing too long, an unnatural head turn) rather than blank-face uniformity, since faces are no longer blank by default.

## Audio Direction

- Ambience-led sound design over score: distant off-schedule train horns, the PA system, the kettle's hiss, long near-silences.
- Signature motif: a specific PA chime that recurs before anomalous announcements.
- Sparse ambient drones reserved only for horror beats — no continuous score.
- **Use placeholders for now and flag them for later replacement** rather than blocking on missing audio (see Instructions at the top of this document).

## UI / Typography

- Font: **Press Start 2P** (Google Fonts) across every text surface — dialogue, manifest, prompts, main menu. Plain and blocky on purpose; do not substitute a more "refined" pixel font.
- No HUD, no minimap, no health/stress meter. The manifest and departure board are the only "UI," and both are fully diegetic, in-world objects.
- **Main menu:** visually appealing but extremely simple — clean, minimal, professional, must not look AI-generated. Fits the grounded psychological horror tone. Disclaimer text (above) in a corner, small, always visible.

---

## Technical Stack

- Three.js/WebGL rendering, glTF (.glb) assets exported from Blender.
- Pointer Lock API for first-person mouse-look, WASD movement, single context-sensitive interact key.
- Web Audio API (or a thin wrapper like Howler.js) for positional ambient sound.
- Browser-local save checkpoints (localStorage/IndexedDB) at the start/end of each night.
- Vite for bundling; itch.io HTML5 page for distribution.

### Controls (exact bindings — implement precisely, don't substitute)

| Key/Input | Action |
|---|---|
| **W / A / S / D** | Move forward / left / back / right |
| **Mouse movement** | Look around (first-person camera, via Pointer Lock) |
| **E** | Context-sensitive interact (talk to an NPC, open the manifest, perform a stall task) |
| **Esc** | Release the pointer lock / pause |

Click to lock the pointer and begin play, matching standard first-person browser game convention. Movement must work immediately and correctly from the first playable build — this isn't something to leave "mostly working" and fix later.

## Quality Bar (non-negotiable, check before calling any milestone done)

- **Movement and controls must actually work** — test by moving in all four directions and looking around, not just by confirming the code compiles without errors.
- **Every character model must actually render on screen.** No invisible meshes, no console errors on load, no models silently failing to appear. If a model file is missing, use the placeholder-geometry fallback (see Instructions above) rather than letting the scene load with a gap in it.
- **A model's animation state must match what it's supposed to be.** A character that's meant to be static (Ismail, Nasreen's seated version) should never show unexpected movement — if one does, that's a strong sign the wrong file got linked (e.g. a walking file mislabeled as static) and should be flagged to the developer, not silently played anyway.
- **The game must never crash, hard-freeze, or show a blank/broken screen.** Any missing asset — model, audio, texture — falls back to a placeholder per the rules above; it never breaks the build.
- **Test each milestone by actually playing through it** before reporting it as complete — walk the space, trigger the dialogue, open the manifest — not just by checking that the code looks right.

---

## Marketing / Store Page

**Content warning (place above the fold):**
> "Contains themes of child endangerment and trafficking, psychological distress, and moderate jump scares. Nothing graphic is depicted on screen."

**Real-location disclaimer (place alongside the content warning — same exact text as the main menu):**
> "This is a work of fiction. Karachi Cantt Station is used as a real-world setting; all characters, incidents, and story elements depicted are fictional and not based on real events."

---

## Production Order

1. **Vertical slice:** Night 1 fully playable — movement, stall-work tasks, dialogue, main walkway environment.
2. **Alpha:** Nights 1–3 playable start to finish, manifest and area-unlock systems working.
3. **Beta:** All five nights and all three endings implemented.
4. **Polish:** audio pass, lighting pass, accessibility options, sensitivity read on the trafficking/death content before any marketing push.

---

## Accompanying Documents (authoritative detail — read on demand per the section above, not up front)

- `docs/platform-zero-gdd.md` — full technical/design breakdown of every system above
- `docs/nights/night-1-script.md` through `night-5-script.md` — complete, exact dialogue and scene direction, one file per night
- `docs/platform-zero-concept.md` — the original creative pitch, useful for tone/voice reference
