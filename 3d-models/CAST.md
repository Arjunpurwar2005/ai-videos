# Botza 3D cast

Stylised 3D characters for the `/3d` reels. Every character has its own face shape (skull, jaw, cheeks, chin, nose, eyes, brows) and body type (height, build, belly, shoulders), not just different clothes. Every model uses the same rig format as Riya, so `/3d` can use it directly.
Previews: `male/_faces.png` and `female/_faces.png` (faces side by side), and `male/_lineup.png` and `female/_lineup.png` (full bodies). Each folder also has a `preview.png` showing the body and all 14 faces.

## How to use in /3d
- Copy the character's folder into `reel/web/models/`.
- In the template, replace `Riya_` with the character's prefix (for example `Secretary_`).
- Every character has 15 files:
  - `<Prefix>_mouth_{rest,AI,E,O,U,MBP,FV}.glb` (lip-sync)
  - `<Prefix>_expr_{stressed,eyeroll,pleading,surprised,confused,relieved,smirk}.glb` (expressions)
  - `<Prefix>_Apose_neutral.glb`
- Node names match Riya's: `Face`, `Brow_L/R`, `Eye_L/R`, `Mouth`, `Head`, `Head_Pivot`, `Spine`, `Tee`, `Shoulder_L/R`, `Sleeve_Top_L/R`, `Elbow_L/R`, `Wrist_L/R`, `Hip_L/R`, `Knee_L/R`. The template's `repivot` steps and face swaps were tested on all 20 characters.
- Size is in metres, with the feet at y=0 and the character facing +z.
- `mouth_rest` and `Apose_neutral` hold the full character. The other 13 files hold only the face parts (`Face` with brows, eyes and mouth), because that is all the template takes from them. This keeps each character at about 3 MB.
- **Smooth shading:** the models carry smooth normals, so they look like the reference reels. The `/3d` template's `shade()` sets `flatShading = true`, which makes them faceted. For these models, drop that line, or set it to `false`.

## Male cast

| # | Prefix | Look | Use for |
|---|---|---|---|
| 01 | `Secretary` | Sharma ji: older, bald with grey sides, thick moustache, gold glasses, kurta + Nehru jacket | Day 01 (society), Day 20 (PG/hostel) |
| 02 | `Founder` | Kabir: quiff, trimmed beard, black hoodie, jeans | Day 04 (agency), 12 (startup HR), 22 (SaaS), 33 (co-working), 48 (young dad), 50 (founder) |
| 03 | `Explainer` | Rohan: curly hair, round glasses, Botza-orange tee, open denim shirt | GENERAL reels: Day 07, 14, 21, 28, 35, 42, 49 |
| 04 | `Homestay` | Vikram: full beard, beanie, mustard sweater, maroon muffler, boots | Day 06 (homestay), 18 (travel agency) |
| 05 | `Salon` | Aman: undercut with brown tips, stubble + goatee, earring, black tee, grey apron with comb | Day 11 (salon) |
| 06 | `Photographer` | Dev: backward red cap, goatee, olive bomber, camera | Day 13 (photographer), 19 (course creator) |
| 07 | `Agent` | Mehta: side part, light-blue shirt, navy blazer, maroon tie | Day 26 (real estate), 30 (insurance) |
| 08 | `Supervisor` | Raju: yellow hard hat, thick moustache, hi-vis orange vest | Day 27 (factory), 39 (car service) |
| 09 | `Chef` | Sameer: chef hat, trimmed beard, white chef coat, red neckerchief | Day 36 (restaurant), 44 (café franchise) |
| 10 | `Lawyer` | Iyer: salt-and-pepper hair and beard, glasses, black coat, advocate bands | Day 43 (law firm) |

## Female cast

| # | Prefix | Look | Use for |
|---|---|---|---|
| 01 | `Designer` | Auburn bob, round green glasses, green eyes, freckles, rust top, beige open shirt-jacket | Day 02 (interior designer), 46 (web designer) |
| 02 | `ExplainerF` | High ponytail, Botza-orange tee, white open shirt, jeans | GENERAL reels: Day 03, 10, 17, 24, 31, 38, 45 |
| 03 | `Student` | Long open hair, pink headband, lilac sweatshirt, backpack | Day 05 (daughter at lab), 08 (daughter), 09 (store customer), 16 (college), 23 (puppy owner) |
| 04 | `Doctor` | Bun, glasses, white coat over teal scrubs, stethoscope | Day 40 (nurse); the doctor/vet/lab staff in Day 05, 23 |
| 05 | `Planner` | Red silk saree with gold border, bun with gajra, bindi, jhumkas, bangles | Day 37 (wedding planner), the mummy in Day 08 |
| 06 | `CA` | Low bun, cat-eye glasses, white shirt, grey blazer | Day 25 (CA firm) |
| 07 | `Teacher` | Long braid, teal kurta, mustard dupatta, bindi, jhumkas, shoulder bag | Day 32 (school staff), 29 (music academy) |
| 08 | `Yoga` | Ponytail, mint crop tank, leggings, yoga mat on her back | Day 41 (yoga studio) |
| 09 | `Support` | Ponytail, headset with mic, navy polo, beige cardigan, ID lanyard | Day 15 (D2C support), store staff in Day 09 |
| 10 | `HomestayF` | Long hair, cream long kurta, maroon shawl with gold border, boots | Day 47 (hill homestay), 34 (NGO) |

## Botza (mascot)
Folder `botza/`, preview `botza/preview.png`. Styled on the Botza logo: a white rounded face with two antennae, navy eyes, glowing orange antenna tips, orange ear knobs, an orange body with a white chat bubble (• • •) on the belly, white hands and navy feet.
- 6 files, the names the template expects: `Botza_{neutral,deadpan,happy,surprised,thinking,wink}.glb`. Copy them into `reel/web/models/` in place of the old Botza files. No code change is needed.
- `Botza_neutral.glb` holds the full mascot. The other 5 hold only `Head_Pivot` with that expression's head, because the template swaps only the `Head_Pivot` children.
- Rig nodes: `Head_Pivot` (neck pivot at the bottom of the head), `Arm_L_Pivot` and `Arm_R_Pivot` (shoulder at the top of each arm). The template's own setup code (variant swap, `repivot`, `setBotza`) was tested on it, along with the head nod and arm sway.
- Size: about 0.21 m tall, feet at y=0, facing +z. With the template's `scale 1.75` on the desk (y 0.752), it stands about 0.37 m, roughly chest height next to a standing person.
- Expressions:
  - neutral: tall pill eyes, small smile
  - deadpan: half-lidded eyes, flat mouth
  - happy: ^ ^ eyes, open grin
  - surprised: big round eyes, O mouth, straight antennae
  - thinking: eyes look up-right, typing dots above the head
  - wink: left eye closed, smirk
- It also looks fine with the template's `flatShading = true` (checked).

## Rebuild or change a character
The models are generated from code in `_build/`:
- `males.mjs` and `females.mjs` hold the looks: colours, hair, clothes.
- `character.mjs` is the builder.
- `botza.mjs` builds the Botza mascot.

To rebuild after a change:
```
cd 3d-models/_build
node build.mjs male            # or: female; one character: node build.mjs female 05
node preview.mjs male          # previews + lineup
node botza.mjs                 # Botza (6 files), then: node botza-preview.mjs
```
