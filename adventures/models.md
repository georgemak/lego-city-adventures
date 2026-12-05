# Model sheets: vehicles, figures and items

**WP-D** builds all of these (vehicles in `src/vehicles/models/<id>.js`, figures/costumes in `src/npc/costumes.js`,
items in `src/items/`). Style: same as today's car and citizens — chunky toy-brick look from primitives (`box`, `cyl`,
`sphere` …), dark outline via `addOutline`, studs on top surfaces where it reads well, bright flat colours.
Vehicles face +Z with wheels on y = 0, sized so a figure (≈ 2 m tall) looks right next to them.

Photos in [`reference/`](reference/) show the shapes and colours to aim for. They are **reference only**: no logos,
box art or set names in the game. Where a photo shows a brand logo, use a plain red 2×2 brick instead.

| Photo | Used for |
| --- | --- |
| `reference/taxi.webp` | `taxi`, tourist passenger |
| `reference/ambulance.webp` | `ambulance`, medic, skater patient, stretcher, first-aid case |
| `reference/police-prisoner-van.webp` | `policeVan`, `motorbike` with chain and hook, Rusty, Raven, officer, WANTED poster |
| `reference/police-station-helicopter-garbage-truck.png` | police station, `policeCar`, `helicopter`, `garbageTruck` |
| `reference/car-wash.webp` | car wash building, `muscleCar`, `sportsCar`, attendant, mascot |
| `reference/delivery-van.webp` *(add the photo)* | `deliveryVan`, `handTruck`, courier figures, picture boxes |
| `reference/fire-truck.webp` *(add the photo)* | `fireTruck`, firefighter, extinguisher, flames |

## Vehicles

Every model returns `{ root, wheels, parts, lights, dims }`. `parts` lists named groups missions animate.
Colours are hex (approximate brick colours).

| id | Look | Size w × l × h (m) | `parts` (animatable) |
| --- | --- | --- | --- |
| `learner` | Small rounded white hatchback, red side stripe, red **L** plates front and back, roof box sign "DRIVING SCHOOL" with a red L. Room for the instructor in the passenger seat. | 1.9 × 4.2 × 1.6 | `roofSign`, `passengerSeat` |
| `taxi` | Low sports coupé. Bright yellow `#F2CD37` body, black `#1B2A34` roof canopy and pillars, black grille, clear round headlights, yellow studs on the rear deck. Doors: black city-skyline silhouette along the bottom with **TAXI** lettering. White wedge roof sign with a blue "Welcome to BRICK CITY ✈" banner; a small lamp on it shows green (free) / red (busy). Black wheels. | 2.0 × 4.6 × 1.5 | `roofSign`, `busyLamp`, `doorR` (swings for boarding), `boot` |
| `ambulance` | Tall boxy van. White cab and box, dark-turquoise `#069D9F` lower body and bumper, yellow/black check stripe along both sides at mid height, turquoise star-of-life on the side and back, black roof rack, light bar with blue `#0055BF` flashers on the cab and the box corners. Rear double doors. | 2.3 × 5.2 × 2.8 | `rearDoorL`, `rearDoorR`, `stretcherSlot`, `lights.blue[]` |
| `policeVan` | Chunky prisoner transport. Dark blue `#0A3463` box with white lower cab and front, lime-yellow `#BBE90B` stripe along the side, police shield on the bonnet, black push-bumper, big off-road wheels with grey hubs. Prisoner box with three **barred windows**, rear door with a barred window. Red + blue roof lights, antenna. | 2.4 × 5.4 × 2.9 | `rearDoor` (can **detach** and fly off), `bars`, `lights.blue[]`, `lights.red[]` |
| `motorbike` | Dark red `#720E0F` sport bike with a fairing, black two-up seat (pillion for Rusty), chrome exhaust, black wheels. A coiled grey chain with a big hook hangs at the back. | 0.7 × 2.3 × 1.2 | `chain`, `hook`, `pillion`, `frontFork` |
| `policeCar` | Blue `#0055BF` and white sedan: white doors with **POLICE** lettering and a shield, white roof, blue + red light bar, black push bar, clear windscreen. | 2.0 × 4.6 × 1.7 | `lights.blue[]`, `lights.red[]` |
| `helicopter` | Blue and white police helicopter: rounded cabin with a light-blue clear bubble canopy, blue tail boom with a white fin and small tail rotor, grey skids, searchlight under the nose, black two-blade main rotor (9 m across). | 2.4 × 8.0 × 2.6 | `rotor`, `tailRotor`, `searchlight`, `door` |
| `helicopter` (`medic` look) | The air ambulance (M11): the same helicopter in white with a teal `#069D9F` belly, fin and stripes, a teal star of life on both sides of the cabin, **AIR AMBULANCE** along the tail boom. Rescue **winch** over the right-hand door: steel arm, dark pulley, thin cable, orange rescue basket with railings. | 2.4 × 8.0 × 2.6 | as above + `winch` (`set(len)`, `basket`) |
| `speedboat`, `policeBoat` | M10: a small orange (Burt's) or blue-and-white (police, **POLICE** on the side, red + blue lights) motorboat with a windscreen. | 2.3 × 4.5 × 1.5 | `lights.blue[]`, `lights.red[]` (police) |
| `sailboat` | M11 call 2: white hull, blue stripe, wooden deck, a mast with one cream sail. | 2.2 × 6.5 × 7.5 | — |
| `garbageTruck` | Dark red `#720E0F` cab and chassis, black grille and bumper, big black wheels, amber roof beacon. Green `#237841` container on the back with "CITY CLEAN" and a recycling arrow, hinged at the rear so it tips to dump. Grey **bin-lifter arm** on the right side: two arms and a fork that grab a bin, lift it over the container and tip it. | 2.5 × 6.0 × 3.0 | `binArm` (pivot), `binFork`, `container` (tilt), `beacon` |
| `deliveryVan` | Bright yellow `#F2CD37` van, black lower body, bumper and wheel arches, light-blue round headlights, big clear windscreen, yellow studs along the roof edge, red 2×2-brick logo on the side. The whole right-side panel is a **gate hinged at the roof line** that lifts up like a wing: yellow outside, white underside with a mosaic of orange, yellow, green, blue and red brick tiles. Inside: light wooden shelves with picture boxes. A red hand truck clips to the back. | 2.3 × 5.0 × 2.6 | `sideGate` (0° shut → 110° open), `shelfSlots[6]`, `handTruckMount` |
| `fireTruck` | Red `#C91A09` body, dark grey `#6C6E68` lower chassis and front bumper, a yellow stripe along the middle, white shield with a red flame on each side, small shield on the grille, clear side locker showing blue bottles, two blue flashers on the roof, chunky black wheels. Grey turntable at the back carrying a black **two-section ladder** with a nozzle at the tip; a firefighter can ride the tip. | 2.4 × 5.6 × 2.8 | `turntable` (yaw), `ladderPivot` (pitch 0–70°), `ladderExt` (0–7 m extra), `nozzle`, `tip` (rider spot), `lights.blue[]` |
| `tourBus` | Bright red `#d63a26` open-top double-decker, cream-yellow `#f2c12e` band, **BRICK CITY TOURS** lettering, "CITY TOUR" destination sign, yellow studded railing round the open top deck with 12 blue seats, 8 seats below behind windows, staircase at the back, two folding doors on the right, mirrors on stalks, two axles. | 2.6 × 10.5 × 4.3 | `doorFront`, `doorMid`, `body` (kneels), `seatsTop[12]`, `seatsLow[8]`, `sign` |
| `iceCreamVan` | "Scoops": pastel pink and white van with a giant ice-cream cone on the roof, serving hatch with a striped awning on the right side, menu board. | 2.2 × 5.0 × 2.8 | `hatch`, `awning`, `roofCone` |
| `muscleCar` | Dark grey `#6C6E68` muscle car, black bonnet with two yellow racing stripes, yellow side stripes, black wheels (from the car-wash photo). | 2.0 × 4.6 × 1.4 | — |
| `sportsCar` | Red `#C91A09` convertible, black interior, black wheels (the car-wash customer). | 2.0 × 4.4 × 1.2 | — |

Triangle budget: < 6k per vehicle. Lights are `MeshBasicMaterial` so missions can flash them (swap colours on a timer).

## Figures and costumes

`dress(figure, id)` adds accessories to a `buildCitizen(colA, colB, skin)` figure. Costume ids:

| id | Who | Look |
| --- | --- | --- |
| `learner` | the hero in M1 | the player's own colours + white cap with a red L badge |
| `instructor` | Instructor Ivy (M1) | mint cardigan, glasses, hair bun, clipboard |
| `cabbie` | the hero in M2 | yellow cap, black waistcoat over a white shirt, sunglasses on the cap |
| `tourist` | M2 passenger | white shirt with green leaves, light-blue trousers, sunglasses, curly black hair, brown suitcase (taxi photo) |
| `business`, `grandma`, `chef`, `musician`, `footballKid`, `astronautKid` | M2 passengers | suit + briefcase; purple cardigan + grey bun + handbag; white hat + apron; guitar case; football; party space suit |
| `medic` | the hero in M3 | dark-turquoise jacket, lime-yellow hi-vis vest with silver stripes, white cap with the star of life |
| `nurse`, `partner` | M3 | turquoise scrubs; medic partner Sam (same uniform, different hair) |
| `skater` | M3 patient | purple top, orange hair, skateboard (ambulance photo) |
| `police` | the hero in M4/M6 | dark-blue jacket, white shirt and tie, police cap with a gold badge; M6 adds a lime hi-vis vest |
| `chief`, `guard` | Chief Marlow, prison guards | navy suit + white peaked cap + grey moustache; grey uniform + cap |
| `rusty` | Rusty Rivers | orange `#FE8A18` prison jumpsuit with "1279", auburn hair (prisoner-van photo) |
| `raven` | Raven, the hero in M5 | black jacket and trousers, red tie, long black hair, black sunglasses; black helmet with a dark visor while riding |
| `burt`, `flo`, `max` | M6 villains | big, black-and-white stripes, beanie; green beanie, striped shirt, sack with a "$"; muddy overalls, backwards cap |
| `sid` | Sly Sid (M10) | black-and-white striped jumpsuit, orange beanie, dark glasses |
| `courier` | the hero in M7 | turquoise jacket under a dark-blue vest, sand trousers, glasses (+ optional beard) (delivery-van photo) |
| `firefighter` | the hero in M8 | black suit with lime and silver reflective stripes, yellow helmet with a visor (fire-truck photo) |
| `garbage` | Gus / the hero in SQ garbage | orange hi-vis overalls and cap; `gusSick`: striped pyjamas, scarf, thermometer |
| `frank`, `scoops`, `bella` | vendors | white apron + paper hat; pink striped apron; rainbow outfit + flower hat |
| `attendant`, `mascot` | car wash | blue cap + overalls with a bucket and sponge; blue "bubble" mascot costume (car-wash photo) |
| `pip`, `partyKid` | balloons / M7 | party hat, bright T-shirt |
| `pilot` | Captain Kite (SQ heli) | brown flight jacket, aviator helmet and goggles |
| `medic` (M11 registry) | Dr. Ada, flight doctor | teal scrubs, a white coat, a stethoscope, long dark hair |
| `nurse` (M11 registry) | Nurse Noor on the hospital roof | white with a teal cap |
| `kid`, `parent`, `sailor`, `driver` | M11 patients and family | Lily: pink top, long ginger hair (scaled 0.68); her mum: green top; Captain Sal: white with a navy cap; Dev: yellow top |

Triangle budget: < 2k per dressed figure. NPCs share materials by colour.

## Items

| id | Look | Used by |
| --- | --- | --- |
| `cone` | orange traffic cone with a white band (instanced) | M1, M8 |
| `box({ picture, size })` | cardboard box, tan, with a picture label: `excavator`, `raceCar`, `spaceship`, `sponge`, `fireTruck`, `teddy`; sizes S/M/L | M7 |
| `handTruck` | red sack truck: two black wheels, red frame, curved handle (delivery-van photo) | M7 |
| `stretcher` | white bed on a turquoise wheeled frame (ambulance photo); `firstAidCase` white with a turquoise star | M3 |
| `extinguisher` | yellow bottle with a black hose (fire-truck photo) | M8 |
| `bin({ stinky })` | green city wheelie bin; stinky: lid propped open by trash, banana peel, buzzing flies, green stink-cloud sprites | SQ garbage, M8 call 1 |
| `trashBag` | black tied bag (instanced) | SQ garbage |
| `balloon(color)`, `balloonBunch(colors)` | shiny balloons on strings | SQ balloons |
| `hotDog({ toppings })` | bun, sausage, ketchup / mustard zig-zag, onions, pickles | SQ hot dog |
| `iceCream({ holder, scoops, sprinkles })` | cone or cup with up to 3 coloured scoops | SQ ice cream |
| `hoop` | 15 m ring with chequered flags, glowing | SQ heli |
| `barrier` | red-and-white road barrier | M5, M6 |
| `chainHook` | chain links ending in a big hook | M5 |
| `poster` | WANTED poster | M4 |
| `flame` | toy flame (transparent orange spikes, as in the fire-truck photo) for set dressing; M8 animates real fires | M8 |
| `party` | table, cake with candles, HAPPY BIRTHDAY banner, gift | SQ balloons, M7 |
| `cuffs` | silver handcuffs | M4, M6 |
