"""The prologue's sound list for a Stable Audio pass: what the game plays now, what it lacks, and a prompt for each.
Writes rows.json (for gen.py) and list.json (for the audition page)."""
import json, re, zlib

ILY = "/home/claude/ilyas"
OLD = {e["key"]: e for e in json.load(open(f"{ILY}/tools/sfx/list.json"))}
MAN = json.loads(re.search(r"/\*SFX_MAN\*/(.*?)/\*SFX_MAN_END\*/", open(f"{ILY}/sk_sfxui.js").read(), re.S).group(1))

# ---- the 153 the game has: group, name on the page, first to hear (1) or not (2), and a better prompt where the old one will not do
B, A, G, V, F, R = "Blows", "Blade and magic", "Guns", "Voices", "Footsteps", "Rooms"
S1, S2, S3, S4, S5, S6, S7, S8, S9 = "Sundown and Field", "Avenue and Tower Road", "Checkpoint", "Lamplight Street", "The Lantern", "Line and Deep Station", "Lobby", "Office and cradle", "Roof and fall"
OLDINFO = {
 "swing_light": (B, "Light swing", 1), "swing_mid": (B, "Sword swing", 1), "swing_heavy": (B, "Heavy swing", 1),
 "hit_cut": (B, "Cut lands", 1), "hit_blunt": (B, "Blunt blow lands", 1), "hit_bullet": (G, "Bullet into a man", 1),
 "crit_cut": (B, "Critical cut", 1), "crit_blunt": (B, "Critical blunt blow", 1), "finish_through": (B, "Thrust through the body", 1), "finish_neck": (B, "Beheading cut", 1),
 "clang": (B, "Blades clash", 1), "clang_light": (B, "Small metal knock", 2), "shing": (B, "Sword drawn", 1), "crack": (B, "Wood snaps", 2), "bottle_smash": (B, "Bottle broken on a man", 2),
 "drop_blade": (B, "Sword dropped", 2), "drop_gun": (G, "Gun dropped", 2),
 "thud_light": (B, "Landing on his feet", 1), "thud": (B, "Body falls", 1), "thud_heavy": (B, "Body slammed down", 1), "thud_dirt": (B, "Body falls on dirt", 2), "thud_metal": (B, "Body falls on iron", 2),
 "arc_unroll": (A, "Arc-blade unrolls", 1), "arc_lock": (A, "Arc-blade locks", 1), "arc_reroll": (A, "Arc-blade rolls up", 1), "arc_lash": (A, "Arc-blade thrown out as a whip", 1),
 "bolt": (A, "Gilt Bolt fired", 1), "bolt_hit": (A, "Gilt Bolt hits", 1), "gale": (A, "Gale", 2), "blink": (A, "Glimmer Step", 1), "vault": (A, "Elven leap", 1), "wow": (A, "Slow-motion swell", 2),
 "shot_pistol": (G, "Police pistol", 1), "shot_rifle": (G, "Ilyas's rifle", 1), "shot_smg": (G, "Guard's submachine gun, one round", 1), "shot_mg": (G, "Carrier's machine gun, one round", 1),
 "gun_dryfire": (G, "Empty gun clicks", 2), "ricochet": (G, "Ricochet off concrete", 2), "bullet_ground": (G, "Bullet into the road", 2), "bullet_metal": (G, "Bullet on the mithril coat", 1), "casing": (G, "Brass on the floor", 2), "bullet_whiz": (G, "Near miss", 2),
 "glass_small": (R, "Glass breaks", 1), "glass_large": (R, "Glass panel shatters", 1), "glass_crunch": (R, "Broken glass underfoot", 2), "china": (R, "Plate breaks", 2), "paper": (R, "Through the paper screen", 2), "plaster": (R, "Into the wall", 2),
 "door_swing": (R, "Kitchen swing door", 2), "table_topple": (R, "Table goes over", 2), "table_break": (R, "Table smashed", 1), "prop_tumble": (R, "Chair knocked over", 2), "prop_break": (R, "Chair smashed", 1),
 "lamp_knock": (R, "Hanging lamp knocked", 2), "lamp_fall": (R, "Lamp crashes down", 2), "range_slam": (S5, "Thrown against the range", 2), "sizzle": (S5, "Burned on the range", 2),
 "amb_sundown_loop": (S1, "Background: the hill at sunset", 2), "bike_start": (S1, "Bike starts", 2), "bike_loop_low": (S1, "Bike idling (loop)", 1), "bike_loop_high": (S1, "Bike at speed (loop)", 1), "bike_rev_dirt": (S1, "Bike pulls away on dirt", 2),
 "amb_field_loop": (S1, "Background: the field at night", 2), "maize_push": (S1, "Men push out of the maize", 2),
 "amb_avenue_loop": (S2, "Background: riding the avenue", 2), "bike_rival_loop": (S2, "Riders' bikes (loop)", 2), "bike_rev": (S2, "Bike revs on wet road", 1), "bike_crash": (S2, "Bike goes down", 1), "road_tumble": (S2, "Rider tumbles down the road", 2),
 "amb_checkpoint_loop": (S3, "Background: the checkpoint", 2), "apc_idle_loop": (S3, "Armoured carrier idling (loop)", 2), "rifle_draw": (S3, "Rifle pulled from its saddle holster", 2), "bike_into_apc": (S3, "Bike hits the carrier", 1),
 "boom_fuel": (S3, "Fuel tank explodes", 1), "fire_loop": (S3, "Wreck burning (loop)", 2), "concrete_slam": (S3, "Thrown against concrete", 2), "grenade_unclip": (S3, "Grenade off the belt", 2),
 "amb_street_loop": (S4, "Background: the street after rain", 2), "grenade_pin": (S4, "Grenade pin", 2), "grenade_bounce": (S4, "Grenade lands on the step", 2), "boom_grenade": (S4, "Grenade blows the door in", 1),
 "amb_dining_loop": (S5, "Background: the dining room", 2), "amb_kitchen_loop": (S5, "Background: the kitchen", 2), "wall_latch": (S5, "Hidden latch", 2), "wall_slide": (S5, "Wall slides aside", 2), "lift_bell": (S5, "Lift bell", 2), "lift_doors": (S5, "Lift doors", 2),
 "amb_station_loop": (S6, "Background: the stations", 2), "train_idle_loop": (S6, "Train waiting (loop)", 2), "train_depart": (S6, "Train pulls out", 2), "rail_loop": (S6, "Riding the flatcar (loop)", 2), "rail_clack": (S6, "Rail joint", 2),
 "goblin_chitter": (S6, "Goblins in the dark", 1), "goblin_drop": (S6, "Goblin drops onto the deck", 2), "goblin_squeal": (S6, "Goblin squeals", 1), "goblin_snarl": (S6, "Goblin lunges", 1), "goblin_death": (S6, "Goblin dies", 1), "splat": (S6, "Goblin cut in half", 2),
 "brake": (S6, "Train brakes", 2), "ixet_roar": (S6, "Ixet roars", 1), "ixet_hiss": (S6, "Ixet attacks", 1), "tail_swing": (S6, "Ixet's tail swings", 2), "tail_writhe": (S6, "Cut tail writhes", 2), "cage_gate": (S6, "Freight lift gate", 2), "freight_start": (S6, "Freight lift starts", 2), "freight_loop": (S6, "Freight lift rising (loop)", 2),
 "amb_lobby_loop": (S7, "Background: the lobby", 2), "coat_sweep": (S7, "Coat swept up", 2), "coat_throw": (S7, "Coat thrown off", 2), "charge_plant": (S7, "Charge set on the door", 2), "charge_beep": None,
 "boom_breach": (S7, "Doors blown open", 1), "debris_rattle": (S7, "Debris comes down", 2), "wood_clack": (S7, "Wood chunk bounces", 2),
 "amb_office_loop": (S8, "Background: the office", 2), "chair_topple": (S8, "Hallowell's chair goes over", 2), "desk_slam": (S8, "Face into the desk", 1), "over_desk": (S8, "Dragged over the desk", 2), "window_crash": (S8, "Through the window", 1), "wind_in": (S8, "Night wind comes in", 2),
 "amb_roof_loop": (S9, "Background: the roof", 2), "heli_approach": (S9, "Helicopter arrives", 2), "heli_loop": (S9, "Helicopter hovering (loop)", 1), "heli_door": (S9, "Helicopter door", 2), "hex_charge": (S9, "Pistol charges", 1), "hex_shot": (S9, "The shot at Ilyas", 1), "hex_wound": (S9, "It goes through his chest", 1),
 "aether_drain": (S9, "Magic drains out of him", 2), "over_edge": (S9, "He goes over the edge", 2), "fall_wind_loop": (S9, "Falling wind (loop)", 1),
 "pit_steel": (S9, "Hits the girder", 2), "pit_wood": (S9, "Hits the hut floor", 2), "pit_wood_break": (S9, "Hut floor gives way", 2), "pit_car": (S9, "Hits the wedged car", 2), "pit_pipe": (S9, "Hits the pipes", 2), "pit_neon": (S9, "Through the neon sign", 2), "pit_rock": (S9, "Hits the rubble", 2), "gravel": (S9, "Grit goes down after him", 2),
 "spike_impale": (S9, "The spike", 1), "arm_tear": (S9, "Arm giving at the shoulder", 2), "sleeve_tear": (S9, "Sleeve tearing (blood off)", 2), "arm_rip": (S9, "Arm comes away", 1), "hay_land": (S9, "Into the hay", 2), "birds_up": (S9, "Birds go up", 2), "eye_light": (S9, "Light comes back in his eye", 2),
 "step_dirt": (F, "Steps on dirt", 2), "step_wet_stone": (F, "Steps on wet stone", 1), "step_wood": (F, "Steps on boards", 1), "step_tile": (F, "Steps on tile", 2), "step_iron": (F, "Steps on iron", 2), "step_marble": (F, "Steps on marble", 2), "scuff": (F, "Boot scuffs in a fight", 2), "step_goblin": (F, "Goblin's feet", 2),
}
# prompts written again: single clear events, and nothing said about what should not be heard (the model tends to add what it is told to leave out)
PROMPT = {
 "swing_light": ("Short knife slashing fast through the air, quick thin whoosh, close-up, dry", 1),
 "swing_mid": ("Sword swung fast through the air, clean sharp whoosh with a faint blade hum, close-up, dry", 1),
 "swing_heavy": ("Heavy two-handed axe swung hard, deep rushing whoosh of a big blade, close-up, dry", 1),
 "hit_cut": ("Sword blade slicing into a body through thick clothing, quick wet slice and meaty thud, close-up, dry", 1),
 "hit_blunt": ("Heavy wooden club hitting a man's body, dull deep meaty thump through cloth, close-up, dry", 1),
 "crit_cut": ("Brutal sword chop into a body, heavy impact with a bone crunch and wet slice, punchy, close-up", 1),
 "crit_blunt": ("Crushing club blow, deep heavy thud with a sharp crack of bone, punchy, close-up", 1),
 "finish_through": ("Sword driven all the way through a body, wet piercing stab with a crunch, then steel sliding out, close-up", 2),
 "finish_neck": ("One clean heavy sword chop through flesh and bone, fast wet crunch, close-up", 1),
 "clang": ("Two steel swords clashing hard, bright ringing impact with a short scrape, close-up, dry", 1),
 "thud": ("Man's body falling flat onto a hard wooden floor, heavy thud with a cloth rustle, close-up", 1),
 "thud_heavy": ("Body slammed very hard onto a floor, deep heavy impact with a low boom and rattle, close-up", 1),
 "thud_light": ("Man landing on his feet from a jump, soft boot thump with a coat rustle, close-up, dry", 1),
 "thud_metal": ("Body falling onto a hollow iron deck, booming metal thud with a ringing plate, close-up", 1),
 "arc_unroll": ("Segmented steel blade unfolding fast, rapid run of tiny precise metal clicks rising in pitch, close-up, dry", 1),
 "arc_lock": ("Steel blade segments snapping rigid, one solid metal clack then a soft bright bell-like ring fading, close-up", 1),
 "arc_reroll": ("Segmented metal blade folding back into its hilt, quick run of tiny metal clicks falling in pitch, ending in one seated click, close-up", 1),
 "arc_lash": ("Whip made of steel links thrown out, fast rattling chain whir ending in a sharp whip crack, close-up, dry", 1),
 "bolt": ("Bolt of golden magic light fired from a hand, bright crystalline shimmer rushing away in an airy whoosh, fantasy spell", 1),
 "bolt_hit": ("Small burst of magic light on impact, bright glassy pop with a soft sizzle and tiny chime, fantasy spell", 1),
 "gale": ("Sudden blast of magic wind pushed from a palm, deep rushing gust with swirling leaves and dust and a low thump, fantasy spell", 2),
 "blink": ("Magical teleport, soft glassy whoosh sucked inward then a bright shimmering pop, airy and crystalline, fantasy spell", 1),
 "vault": ("Fast acrobatic leap, quick rush of air with a long coat fluttering, close-up, dry", 1),
 "wow": ("Cinematic slow motion swell, deep soft boom with a warm shimmering tail", 2),
 "shot_smg": ("Single submachine gun shot inside a marble hall, snappy compact crack with a hard bright echo", 1),
 "shot_mg": ("Single heavy machine gun shot outdoors on a city street, deep powerful thump and crack", 1),
 "bullet_metal": ("Bullet striking chain mail armor, sharp metallic spang and zing, close-up", 1),
 "gun_dryfire": ("Pistol dry fire, small hollow metallic click of a hammer on an empty chamber, close-up, dry", 1),
 "casing": ("Spent brass shell casing dropping and bouncing on a marble floor, small bright tinkles, close-up", 1),
 "bike_loop_low": ("Cafe racer motorcycle idling, deep throaty rumble with a soft crystalline turbine hum under it, steady continuous engine", 9),
 "bike_loop_high": ("Motorcycle engine at a constant high speed, smooth hard roar with a high crystalline turbine whine, steady continuous engine", 9),
 "bike_rival_loop": ("Street motorcycle engine at a constant speed, rough aggressive four-stroke growl, steady continuous engine", 9),
 "goblin_squeal": ("Small wiry goblin creature shrieking, thin raspy high-pitched squeal, close-up", 1),
 "goblin_snarl": ("Small goblin creature snarling as it lunges, quick raspy hiss and snarl, close-up", 1),
 "goblin_death": ("Small goblin creature's dying screech, raspy and cut short, close-up", 1),
 "goblin_chitter": ("Pack of feral goblin creatures chittering and hissing in a dark tunnel, small raspy throats and clicking teeth, near and far, echo", 4),
 "ixet_roar": ("Huge lizard creature roaring in pain, deep ragged guttural bellow with a reptilian hiss, echoing in a tiled underground vault", 2),
 "ixet_hiss": ("Huge reptile attacking, deep threatening hiss and growl, close-up", 1),
 "desk_slam": ("Head slammed down onto a heavy wooden desk, brutal thud with a crack, glass and pens on the desk jumping", 1),
 "spike_impale": ("Iron spike punching through a forearm, sudden wet puncture with a crunch of bone, close-up", 1),
 "arm_tear": ("Flesh and sinew tearing under strain, short wet rip, close-up", 1),
 "arm_rip": ("Limb torn off a body, violent wet tearing rip with a bone crunch, close-up", 1),
 "sleeve_tear": ("Strong fabric tearing under strain, short coarse cloth rip, close-up", 1),
 "eye_light": ("One faint magical spark of light returning, soft high glassy shimmer swelling gently, quiet", 2),
 "step_dirt": ("Man walking on dry dirt and stubble in leather boots, slow even footsteps, close-up", 5),
 "step_wet_stone": ("Man walking on wet stone pavement in hard leather-soled shoes, slow even footsteps, close-up", 5),
 "step_wood": ("Man walking on a wooden floor in hard leather-soled shoes, slow even footsteps, close-up, indoors", 5),
 "step_tile": ("Man walking on ceramic tile in hard leather-soled shoes, slow even footsteps, close-up, indoors", 5),
 "step_iron": ("Man walking on an iron deck in hard boots, slow even hollow metal footsteps, close-up", 5),
 "step_marble": ("Man walking on polished marble in hard leather-soled shoes, slow even footsteps, close-up, large hall", 5),
 "step_goblin": ("Small barefoot creature with claws scampering on stone, quick light pattering clawed steps, close-up", 3),
 "scuff": ("Leather shoe scuffing across a stone floor, short gritty slide, close-up, dry", 1),
 "charge_plant": ("Magnetic explosive charge pressed onto a door, solid clack then a small arming click, close-up", 1),
}

# ---- what is missing: key, group, name, first to hear, takes the game needs, seconds, what plays there now, the recording that stands in (to compare), where, prompt
NEW = [
 ("whip_crack", A, "Whip crack at full stretch", 1, 4, 1, "Made live by the page", None, "Every whip blow of the arc-blade, the most used sound in the newer fights that has no recording.", "Single sharp whip crack with a fine steel ring on its tail, very fast hard transient, close-up, dry"),
 ("whip_reel", A, "Whip reeled in", 2, 3, 1, "Made live by the page", None, "The blade's plates drawn back in along their thread after a lash.", "Thin steel links reeled in quickly along a taut wire, fast fine metallic ticking and slither, close-up, dry"),
 ("elf_dash", A, "Elven dash", 1, 3, 1, "Silent", None, "He crosses the ground in a blur: to his bike in the field, twice at the checkpoint.", "Superhuman sprint rushing past, fast low whoosh with a coat snapping in the wind and light quick footfalls, close-up"),
 ("glare", A, "Glare", 2, 2, 1, "Borrowed: Glimmer Step", "blink", "The flash of gilt off his palm that blinds a man.", "Sudden flash of magic light from a palm, bright sharp glassy burst with a high ringing afterglow, fantasy spell"),
 ("gilt_line", A, "Gilt line", 2, 2, 1, "Borrowed: Gilt Bolt", "bolt", "A thread of light to a man's chest, and the yank that pulls him in.", "Magical thread of light shot out and snapped taut, bright singing string twang and a hard airy yank, fantasy spell"),
 ("gilt_edge", A, "Gilt edge lit", 2, 2, 1, "Borrowed: Glimmer Step", "blink", "The gilt runs down the blade for a turn.", "Magic light igniting along a sword blade, rising warm crystalline shimmer with a faint fiery hum, fantasy spell"),
 ("ward_up", A, "Gilt ward takes a blow", 2, 3, 1, "Borrowed: blades clash", "clang", "The disc of light on his forearm stopping a blow.", "Sword striking a shield of magic light, glassy resonant gong with a bright crystalline ripple, fantasy spell"),

 ("man_effort", V, "Man attacks", 2, 5, 1, "Silent", None, "The hired men, riders, police and guards as they swing. There are no human voices in any fight now.", "Man grunting with effort as he swings a weapon, short forceful exertion grunt, close-up, dry"),
 ("man_hurt", V, "Man hurt", 1, 6, 1, "Silent", None, "Any human enemy taking a blow.", "Man grunting in pain from a heavy blow, short breathy pained grunt, close-up, dry"),
 ("man_die", V, "Man dies", 1, 5, 1, "Silent", None, "Any human enemy killed.", "Man's last pained groan as he is struck down, short choking exhale fading out, close-up, dry"),
 ("ily_effort", V, "Ilyas strikes", 2, 4, 1, "Silent", None, "His bigger blows and leaps. Controlled and quiet: he is a master.", "Athletic man's short controlled exhale as he strikes, quiet sharp breath through the teeth, martial artist, close-up, dry"),
 ("ily_hurt", V, "Ilyas hurt", 1, 4, 1, "Silent", None, "A blow that gets through to him.", "Man's restrained grunt of pain through clenched teeth, low and short, close-up, dry"),
 ("woman_effort", V, "Woman attacks", 2, 3, 1, "Silent", None, "Sable, Iyla and Kessa as they strike.", "Woman's short sharp effort shout as she strikes with a weapon, controlled and fierce, close-up, dry"),
 ("woman_hurt", V, "Woman hurt", 2, 3, 1, "Silent", None, "Sable, Iyla and Kessa taking a blow.", "Woman grunting in pain from a blow, short sharp gasp, close-up, dry"),

 ("bike_pass", S1, "Bike passes the lens", 2, 1, 4, "Borrowed: bike revs on dirt", "bike_rev_dirt", "The opening's second shot: he goes by us in the grass and away down the road.", "Motorcycle approaching fast on a dirt country road, roaring past very close and fading into the distance, gravel under its tires"),
 ("bike_land_dirt", S1, "Bike lands over the crest", 2, 1, 1, "Borrowed: a man falling on dirt", "thud_dirt", "The opening: both wheels off the ground across the sun, and down.", "Motorcycle landing hard on a dirt road after a jump, suspension compressing with a heavy thump, tires biting gravel"),
 ("bike_mount", S1, "He swings onto the bike", 2, 1, 1, "Silent", None, "The field's end, before the engine starts.", "Man swinging onto a motorcycle, leather seat creak, suspension settling and a kickstand knocked up with a metal clack, close-up"),

 ("flare_strike", S2, "Road flare struck", 2, 1, 2, "Borrowed: a man burned on the kitchen range", "sizzle", "The pack leader lights a flare and throws it up.", "Road flare being struck and igniting, scratch then a fierce burst of hissing sputtering flame, close-up, outdoors"),
 ("lorry_horn", S2, "Lorry's horn", 1, 1, 3, "Made live by the page", None, "The newspaper lorry coming across the road under the viaduct.", "Large truck air horn blaring as it bears down fast and passes, loud and urgent, echoing under a concrete bridge"),
 ("lorry_skid", S2, "Lorry skids", 1, 1, 3, "Borrowed: the train's brakes", "brake", "It brakes hard with him in front of it.", "Heavy truck skidding on wet asphalt, locked tires screeching and trailer groaning, under a concrete bridge"),
 ("bike_slide", S2, "Bike laid down under the lorry", 1, 1, 3, "Made live by the page, with the lobby's door debris", "debris_rattle", "He slides the bike flat under the trailer in slow motion, sparks the whole way.", "Motorcycle sliding on its side along wet asphalt, long loud metal scrape with showering sparks, close-up"),
 ("pages_flutter", S2, "Newspapers burst loose", 2, 1, 2, "Borrowed: a body through the paper screen", "paper", "The morning edition blown off the lorry over him.", "Hundreds of loose newspaper pages blown into the air, big flapping flurry of paper in the wind, outdoors"),
 ("rail_burst", S2, "Bike bursts through the garage rail", 2, 3, 1, "Borrowed: the lobby's door debris", "debris_rattle", "Each rider leaping off the parking garage.", "Motorcycle smashing through a steel guard rail, sharp metal crash with bars twisting and clattering, outdoors"),
 ("bike_land_road", S2, "Bike lands on the ramp", 2, 3, 1, "Borrowed: a man falling on an iron deck", "thud_metal", "The same riders coming down on the ramp.", "Motorcycle landing hard on asphalt from a jump, heavy thump, suspension bottoming out and the frame scraping sparks"),
 ("sword_drag", S2, "Sword dragged along the barrier", 2, 1, 3, "Silent", None, "The pack leader's blade throwing sparks off the ramp's wall.", "Sword tip dragged along a concrete barrier at high speed, long gritty metal scrape with crackling sparks"),
 ("truck_bang", S2, "Sword beats on the truck", 2, 2, 1, "Borrowed: a man falling on an iron deck", "thud_metal", "He bangs on its side to call for the drums.", "Flat of a sword banged on the side of a hollow steel truck bed, loud booming clang, outdoors"),
 ("drum_land", S2, "Fuel drum hits the road", 1, 3, 1, "Borrowed: a man falling on an iron deck", "thud_metal", "Every drum thrown off the truck.", "Full steel oil drum dropped onto asphalt, heavy hollow metal boom with a bounce and liquid sloshing inside"),
 ("lance_charge", S2, "Beam-lance recharges", 2, 1, 3, "Borrowed: the man in white's pistol", "hex_charge", "The wait on the Tower Road with its sight on his chest.", "Large magical energy weapon recharging, deep hum climbing slowly to a tense high whine, crystal cells filling, science fantasy"),
 ("lance_fire", S2, "Beam-lance fires", 1, 2, 2, "Borrowed: Ilyas's Gilt Bolt", "bolt", "One stroke of light along the road through the riders, then the truck.", "Huge beam weapon firing a continuous ray of searing light, thunderous crack then a roaring sizzling beam sweeping past, science fantasy"),
 ("lance_hit", S2, "Beam-lance cuts a rider down", 2, 2, 1, "Borrowed: Gilt Bolt hits", "bolt_hit", "Each rider it passes through.", "Searing energy beam cutting through a body and metal, violent sizzling burst and a hot crackle, science fantasy"),
 ("truck_wreck", S2, "Truck slews off burning", 2, 1, 4, "Silent", None, "After its drums go up it falls away behind him.", "Burning truck skidding out of control, grinding metal and shredding tires fading away into the distance, roaring flames"),
 ("heli_away", S2, "Helicopter leaves", 2, 1, 5, "Borrowed: the helicopter arriving", "heli_approach", "It lifts away over the city after two shots.", "Helicopter lifting away and flying off into the distance over a city at night, rotor thump fading out"),
 ("amb_highway_loop", S2, "Background: the Tower Road", 2, 0, 20, "Borrowed: the avenue's background", "amb_avenue_loop", "An open elevated highway over black water, where the avenue is a street between buildings.", "Riding a motorcycle fast on an elevated open highway at night, strong rushing wind and tires humming on concrete, wide open space"),

 ("turret_turn", S3, "Roof gun swings round", 2, 1, 1, "Silent", None, "The carrier's gun coming onto him before it opens up.", "Heavy armored vehicle roof gun turret rotating, geared metal grinding whir ending in a solid clunk, close-up"),

 ("blade_lock", S4, "Blades locked", 1, 3, 1, "Borrowed: a sword being drawn", "shing", "Ilyas and Qadir face to face, leaning on the steel while they talk.", "Two steel blades locked together grinding under pressure, slow tense metal scrape and creak, close-up, dry"),
 ("axe_in_post", S4, "Axe bites the lamp post", 2, 1, 1, "Borrowed: a man falling on an iron deck, with a blade clash", "thud_metal", "Qadir's axe goes into the iron post and sticks.", "Heavy axe chopping into a cast iron lamp post, massive ringing metal bite with a deep resonant hum, outdoors"),
 ("post_fall", S4, "Lamp post goes over", 1, 1, 3, "Silent until it lands", "lamp_fall", "It groans, leans, and comes down across the street.", "Tall cast iron street lamp groaning and toppling over, metal creaking and bending then a huge clanging crash on stone with breaking glass"),
 ("grenade_catch", S4, "Grenade tossed and caught", 2, 1, 1, "Silent", None, "Once off his palm before he sends it over his shoulder.", "Small heavy metal object tossed and caught in a leather glove, soft solid slap, close-up, dry"),

 ("tank_crack", S5, "Fish tank cracks", 1, 2, 1, "Borrowed: a wine glass and snapping wood", "glass_small", "The man kicked into it: the glass stars, and the cracks run.", "Thick aquarium glass cracking under impact, deep dull glass thunk with sharp cracks spreading and creaking, close-up"),
 ("tank_burst", S5, "Fish tank bursts", 1, 1, 3, "Borrowed: a glass panel and a breaking table", "glass_large", "It goes, and the water takes everyone's feet.", "Huge aquarium bursting open, thick glass shattering and a massive rush of water flooding across a wooden floor, indoors"),
 ("slip_splash", S5, "Man taken off his feet by the water", 2, 3, 1, "Silent", None, "Each of them as the wave comes past.", "Man slipping and splashing down in shallow water on a wooden floor, close-up, indoors"),
 ("step_water", S5, "Steps on the flooded floor", 2, 2, 5, "Borrowed: steps on boards", "step_wood", "The rest of the dining room's fight after the tank breaks.", "Man walking through shallow water on a wooden floor in leather shoes, slow even splashing footsteps, close-up, indoors"),
 ("fish_flop", S5, "Fish on the boards", 2, 2, 2, "Silent", None, "Flopping among their feet.", "Live fish flopping on a wet wooden floor, quick wet slaps, close-up"),
 ("cleaver_pull", S5, "Cleaver pulled from the block", 2, 1, 1, "Borrowed: a small metal knock", "clang_light", "Orrin pins his wrist and reaches for it.", "Meat cleaver wrenched out of a wooden butcher block, wood creak then a bright scraping steel ring, close-up, dry"),
 ("cleaver_chop", S5, "Cleaver bites the block", 1, 1, 1, "Borrowed: a body slammed down", "thud_heavy", "Where his arm was a moment before.", "Meat cleaver slammed deep into a thick wooden butcher block, hard wooden chop with a steel ring, close-up, dry"),
 ("pipe_cut", S5, "Gas pipe cut", 2, 1, 1, "Borrowed: a sword being drawn", "shing", "The arc-blade through the iron pipe behind the range.", "Sword slicing clean through an iron pipe, sharp metallic shear and clank, sparks, close-up, indoors"),
 ("gas_hiss", S5, "Gas pours out", 1, 1, 4, "Made live by the page", None, "Loose in the kitchen, following him to the lift.", "High pressure gas hissing out of a broken pipe, strong steady jet of gas, indoors"),
 ("arc_spark", S5, "Blade arcs into the lift's roof", 2, 1, 1, "Made live by the page", None, "The spark that sets the gas off.", "Electric arc snapping between metal surfaces, sharp crackling zap with sputtering sparks, close-up"),
 ("gas_ignite", S5, "Gas catches", 1, 1, 3, "Made live by the page", None, "It goes away up the shaft in a sheet of flame.", "Gas igniting in an elevator shaft, sudden deep whoomp of flame racing upward, echoing"),
 ("house_rumble", S5, "Knock in the house", 2, 1, 2, "Made live by the page", None, "The street, half a second before the Lantern goes up.", "Deep muffled explosion inside a building, low rumble with windows and slates rattling, heard from the street"),
 ("boom_lantern", S5, "The Lantern explodes", 1, 1, 5, "Borrowed: the bike's fuel tank", "boom_fuel", "The whole restaurant. It has the same blast as a motorcycle now.", "Enormous gas explosion destroying a building, colossal fiery blast, windows blown out, masonry and timbers raining down on a street, long rolling echo"),
 ("fire_down", S5, "Fireball comes down the shaft", 1, 1, 4, "Made live by the page", None, "Chasing the lift.", "Fireball roaring down an elevator shaft toward the listener, growing rush of flame building to a deafening roar"),
 ("pan_drop", S5, "Pan lands on the lift's roof", 2, 1, 1, "Borrowed: a small metal knock", "clang_light", "Off the range, ahead of the fire.", "Heavy iron frying pan dropped from high up onto a steel elevator roof, loud clanging bang and wobble, echoing shaft"),
 ("lift_brake", S5, "Lift brakes at the foot", 2, 1, 2, "Borrowed: the train's brakes", "brake", "With the fire a few feet above it.", "Elevator emergency brakes clamping on steel rails, shrieking metal grind slowing to a heavy stop, inside a shaft"),

 ("trolley_run", S6, "Pump trolley chases", 1, 1, 4, "Made live by the page", None, "The goblins pumping up the line behind him.", "Old railway handcar pumped furiously along rails in a tunnel, rhythmic squeaking lever and clanking iron wheels, getting closer"),
 ("trolley_crash", S6, "Trolley flips", 1, 1, 2, "Stacked from the fall's sounds", "pit_steel", "A goblin thrown into its lever, and over it goes.", "Railway handcar derailing and tumbling end over end in a tunnel, iron and timber smashing and clattering"),
 ("trestle_break", S6, "Trestle section collapses", 1, 4, 2, "Made live by the page, or the fall's hut floor", "pit_wood_break", "One after another right behind the last car, all the way across.", "Large wooden trestle section snapping and collapsing, heavy timbers cracking and falling, cavernous echo"),
 ("trestle_splash", S6, "Timbers hit the water", 2, 3, 2, "Made live by the page", None, "Far below, after each section goes.", "Heavy timbers falling into deep water far below, big deep splash echoing in a huge cistern"),
 ("cistern_open", S6, "Tunnel opens on the cistern", 2, 1, 4, "Made live by the page", None, "Out over the black water.", "Vast flooded underground cistern opening out, huge hollow echoing space, slow deep water drips and a low airy drone"),
 ("hose_cut", S6, "Brake hose cut", 1, 1, 2, "Made live by the page", None, "The goblin at the bogie: the train cannot stop.", "Pressurized air brake hose severed, sharp snap then a violent shriek of escaping air dying away, train underneath"),
 ("train_runaway", S6, "Train runs away", 2, 1, 4, "Made live by the page", None, "Downhill into the dark with nothing to stop it, and out of the bore.", "Runaway train accelerating down a tunnel, wheels hammering faster and faster, rising roar of rails and rushing air"),
 ("train_crash", S6, "Train wrecks in the station", 1, 1, 5, "Stacked from the bike's crash and the fall", "bike_into_apc", "Through the buffer stop into Ixet's camp. The biggest crash in the prologue.", "Train smashing through a buffer stop into an underground station, colossal metal crash, iron buckling and grinding, wreckage tumbling, long echo in a tiled vault"),

 ("cradle_land", S8, "They land on the cradle", 2, 1, 1, "Borrowed: a man falling on an iron deck", "thud_metal", "It bucks on its ropes as they come down.", "Two bodies crashing onto a suspended metal window cleaning platform, hollow boom with steel cables twanging and rattling, high wind"),
 ("cradle_creak", S8, "Cradle creaks", 1, 3, 2, "Made live by the page", None, "Under the whole of the fight with Kade.", "Metal platform hanging from steel cables creaking and groaning as it sways, high wind"),
 ("wire_ping", S8, "Rope strand parts", 1, 4, 1, "Made live by the page", None, "One strand after another, both of them looking up.", "Single strand of a taut steel cable snapping, high sharp metallic ping with a ringing twang, close-up"),
 ("cable_snap", S8, "Rope goes", 1, 2, 2, "Made live by the page", None, "The left rope, later the right one.", "Thick steel cable under huge tension snapping, explosive metallic crack and a whipping twang through the air"),
 ("cradle_slam", S8, "Cradle slams into the tower", 2, 1, 2, "Borrowed: a man falling on an iron deck", "thud_metal", "It drops at one end and swings down until it hangs.", "Heavy metal platform swinging and slamming into the side of a glass skyscraper, deep booming clang with rattling rails"),
 ("hand_grab", S8, "Hand catches the rail", 2, 3, 1, "Made live by the page", None, "His, and Kade's as he climbs.", "Hand slapping and gripping a wet metal rail hard, solid ringing smack, close-up"),
 ("hand_slip", S8, "Hand slips", 2, 2, 1, "Made live by the page", None, "On the wet steel.", "Wet hand slipping and squeaking down a metal rail, short sliding squeal, close-up"),
 ("plate_stab", S8, "Sword driven through the deck", 1, 2, 1, "Made live by the page", None, "Kade climbing with his blade for a hold.", "Sword punched through a thin steel plate, hard metallic stab with a rasping squeal, close-up"),
 ("fall_away", S8, "Kade falls away", 2, 1, 3, "Made live by the page", None, "Down the face of the tower.", "Body falling away down a skyscraper, rush of wind and flapping clothes fading quickly into the distance below"),
 ("rope_climb", S8, "Climbing the rope", 2, 2, 2, "Made live by the page", None, "Hand over hand, two floors.", "Man climbing a rope hand over hand, rope creaking and stretching under his weight, gloves gripping, close-up"),
 ("glass_kick", S8, "Boots off the glass", 2, 1, 1, "Made live by the page", None, "He kicks off the tower to swing back in.", "Two boots kicking off a thick window pane, deep dull glass thump that shudders, outdoors, high wind"),

 ("hex_cock", S9, "Pistol cocked", 2, 1, 1, "Borrowed: an empty gun's click", "gun_dryfire", "Looking down its bore.", "Antique ornate pistol hammer cocked slowly, two heavy precise metal clicks, close-up, dry"),
 ("chest_burn", S9, "The wound burns", 1, 1, 3, "Silent", None, "The hole in his chest, glowing with the magic of the shot.", "Embers and dark magic smoldering in a wound, low crackling sizzle with an eerie glowing hum, close-up"),
 ("amb_desert_loop", S9, "Background: the desert in his head", 2, 0, 20, "Silent", None, "Under the three memories in the fall: the inking, the wire, the well.", "Dry desert wind over sand dunes at noon, fine blowing sand hissing, a loose wire humming faintly, vast and lonely ambience"),
 ("well_pour", S9, "Water from the well", 2, 1, 3, "Silent", None, "The people with their jars.", "Water poured slowly from a bucket into clay jars at a desert well, gentle and echoing, close-up"),
]

STEPS = {"step_dirt", "step_wet_stone", "step_wood", "step_tile", "step_iron", "step_marble", "step_goblin", "step_water"}


def clean(p):
    p = re.sub(r",? ?\b(no|not|without)\b [^,.;]+", "", p)            # what is told to be left out
    p = p.replace("seamless loop", "steady continuous sound").replace("subtle", "soft").replace("steady, steady", "steady").strip(" ,.")
    return re.sub(r"\s+,", ",", re.sub(r"\s+", " ", p))


def desc(d):
    d = re.sub(r"\([^)]*\b(now|there now|today)\b[^)]*\)", "", d.replace("New. ", "").replace("Optional. ", ""))
    d = d.replace("One hit sound serves every weapon now; this splits it.", "").replace(" A synth wind plays now.", "").replace("Kael", "Ilyas")
    return re.sub(r"\s+([.,;:])", r"\1", re.sub(r"\s+", " ", d)).strip()


rows, out = [], []
seed = lambda k: zlib.crc32(("ilyas:" + k).encode()) % 2 ** 31
for k, e in OLD.items():
    info = OLDINFO.get(k)
    if not info:
        continue
    g, name, pri = info
    loop = "l" in MAN[k]
    need = 0 if loop else len(MAN[k]["t"])
    if k in PROMPT:
        p, secs = PROMPT[k]
        if loop: secs = MAN[k]["l"][1] - MAN[k]["l"][0]
    else:
        p = clean(e["prompt"])
        m = re.match(r"([\d.]+) s", e["spec"])
        secs = float(m.group(1)) if m else 1
        if loop: secs = MAN[k]["l"][1] - MAN[k]["l"][0]
    out.append(dict(key=k, group=g, name=name, pri=pri, need=need, secs=secs, loop=loop, now="Made in code", cur=k, where=desc(e["desc"]), prompt=p, isnew=False, steps=k in STEPS))
for k, g, name, pri, need, secs, now, cur, where, p in NEW:
    out.append(dict(key=k, group=g, name=name, pri=pri, need=need, secs=secs, loop=need == 0, now=now, cur=cur, where=where, prompt=p, isnew=True, steps=k in STEPS))

import math
for o in out:
    n = 3 if o["loop"] else 5 if o["steps"] else {1: 6, 2: 7, 3: 8}.get(o["need"], 10)
    L = max(1, math.ceil(o["secs"]))
    # room past the length asked for (trimmed after); a loop's own length and a stretch more to fold its end into its start
    ask = L + 3 if o["loop"] else L + 1 if L < 4 else L + 2
    o["show"] = 2 if o["loop"] else 3 if o["steps"] else {1: 3, 2: 4, 3: 5}.get(o["need"], 6)
    rows.append(dict(key=o["key"], prompt=f"{o['prompt']}. Length: {L + 3 if o['loop'] else L} seconds", secs=max(2, ask), n=n, seed=seed(o["key"])))
rows.sort(key=lambda r: next(o["pri"] for o in out if o["key"] == r["key"]))
json.dump(rows, open("/home/claude/sa3/rows.json", "w"), indent=1)
json.dump(out, open("/home/claude/sa3/list.json", "w"), indent=1)
if __name__ == "__main__":
    from collections import Counter
    print(len(out), "sounds,", sum(o["isnew"] for o in out), "new;", sum(o["pri"] == 1 for o in out), "first;", sum(r["n"] for r in rows), "takes made;", sum(o["show"] for o in out), "shown")
    print(Counter(o["group"] for o in out)); print(Counter((o["now"].split(":")[0] if o["isnew"] else "code recording") for o in out))
    miss = [k for k in OLD if k not in OLDINFO]; print("unlisted", miss)
    for o in out[::17]: print(o["key"], "|", o["where"], "|", o["prompt"], "|", o["secs"], o["need"])
