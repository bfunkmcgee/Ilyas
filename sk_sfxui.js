// ===== SAMPLED SOUND (since V69) =====
// The prologue's sounds as recordings: most of them takes he kept from a listening page, made with Stable Audio (tools/sfx/stable), the rest
// The Long Night Sound List made in code (tools/sfx). One file a sound in sfx/ with its takes one after another, and SFX_MAN below says
// where each take sits (or a loop's window). The page loads them beside itself by a relative path, a stage's worth at a time, so the published page needs the
// files published with it (see GUIDE.md, "Publishing"); a page opened as a file, or one a file will not load for, plays the synthesized
// sounds as before.
// The game calls S.hooks.sound(key, v, c) as it always has; this hook is the last one wrapped, so it hears every call first. It picks
// the recording for the moment (by the key, the value, what the call's c says about it, and where the story is) and plays one of its
// takes; a call it has no recording for, or one whose file is not loaded yet, goes on down to the synthesized sound. c may name the
// recording outright ({s:'desk_slam'}), say that another recording carries the moment ({skip:'desk_slam'}: silent only while that one
// is loaded), and carry take, delay, from, dur, rate, g (gain). Sounds never change the game: nothing here writes what the game reads.
// The held sounds follow the scene each frame (the stage's background, the bike, the rails, the carrier, the fire, the helicopter, the
// lift, the fall's wind), and footsteps come from the game's own steps. Everything goes out through one gain the sound switch closes.
const SFX_MAN=/*SFX_MAN*/{"swing_light":{"t":[[0.0,0.18235,-15.1],[0.28235,0.23052,-14.4],[0.61287,0.17515,-15.6],[0.88802,0.21923,-14.9]]},"swing_mid":{"t":[[0.0,0.3829,-17.2],[0.4829,0.25442,-18.7],[0.83731,0.43569,-15.3],[1.373,0.27454,-13.8]]},"swing_heavy":{"t":[[0.0,0.40683,-13.2],[0.50683,0.51181,-13.2],[1.11864,0.4668,-13.2]]},"hit_cut":{"t":[[0.0,0.98202,-16.2],[1.08202,0.98882,-16.2],[2.17084,1.05381,-16.2],[3.32465,1.00882,-16.2]]},"hit_blunt":{"t":[[0.0,1.02882,-19.2],[1.12882,0.16381,-19.1],[1.39263,0.16381,-19.1],[1.65644,0.13882,-19.2]]},"hit_bullet":{"t":[[0.0,1.14202,-20.0],[1.24202,0.57882,-20.0],[1.92084,0.88701,-20.1]]},"crit_cut":{"t":[[0.0,1.66701,-20.0],[1.76701,1.68202,-20.0],[3.54902,1.65381,-20.0]]},"crit_blunt":{"t":[[0.0,0.49882,-20.0],[0.59882,0.58882,-20.0],[1.28764,0.33882,-20.1]]},"finish_through":{"t":[[0.0,1.32701,-17.9],[1.42701,1.08882,-17.9]]},"finish_neck":{"t":[[0.0,0.39117,-20.5],[0.49117,0.38692,-21.0]]},"clang":{"t":[[0.0,0.55,-17.7],[0.65,0.66,-17.7],[1.41,0.54,-17.7],[2.05,0.65,-17.7]]},"clang_light":{"t":[[0.0,0.77701,-16.0],[0.87701,0.47701,-16.0],[1.45401,0.75,-16.0]]},"shing":{"t":[[0.0,0.89181,-14.4],[0.99181,0.9268,-14.4],[2.01862,1.01683,-14.4]]},"crack":{"t":[[0.0,0.38701,-20.0],[0.48701,0.50202,-20.0],[1.08902,0.35381,-20.1]]},"bottle_smash":{"t":[[0.0,1.24,-20.0],[1.34,1.44381,-20.0],[2.88381,1.24,-20.0]]},"drop_blade":{"t":[[0.0,0.89,-14.8],[0.99,0.87,-14.8],[1.96,0.92,-14.8]]},"drop_gun":{"t":[[0.0,0.63381,-20.1],[0.73381,0.88,-20.0],[1.71381,1.02,-20.1]]},"thud_light":{"t":[[0.0,0.26882,-18.5],[0.36882,1.02381,-18.5],[1.49263,0.30882,-18.5],[1.90145,0.30882,-18.5]]},"thud":{"t":[[0.0,0.83701,-19.6],[0.93701,0.87701,-19.6],[1.91401,0.61701,-19.7],[2.63102,0.82202,-19.6]]},"thud_heavy":{"t":[[0.0,1.76,-17.4],[1.86,1.22,-17.4],[3.18,1.22202,-17.4]]},"thud_dirt":{"t":[[0.0,0.74381,-19.1],[0.84381,1.22882,-19.1],[2.17263,1.21381,-19.1]]},"thud_metal":{"t":[[0.0,1.13882,-15.2],[1.23882,1.44882,-15.2],[2.78764,1.11882,-15.2]]},"arc_unroll":{"t":[[0.0,1.42932,-19.1],[1.52932,1.66,-19.1]]},"arc_lock":{"t":[[0.0,0.93,-16.4]]},"arc_reroll":{"t":[[0.0,0.97,-19.2],[1.07,1.02,-19.2]]},"arc_lash":{"t":[[0.0,0.84181,-17.9],[0.94181,0.80683,-17.9],[1.84864,0.82181,-17.9]]},"bolt":{"t":[[0.0,1.29202,-16.8],[1.39202,0.93381,-16.8],[2.42583,1.01882,-16.8]]},"bolt_hit":{"t":[[0.0,1.23701,-17.5],[1.33701,1.10701,-17.5],[2.54401,1.11,-17.5]]},"gale":{"t":[[0.0,1.08181,-16.7],[1.18181,1.0168,-16.7]]},"blink":{"t":[[0.0,1.55002,-12.9],[1.65002,1.33,-12.9],[3.08002,1.48501,-12.9]]},"vault":{"t":[[0.0,1.6168,-19.5],[1.7168,0.98181,-19.6],[2.79862,1.7768,-19.5]]},"wow":{"t":[[0.0,1.56377,-18.7],[1.66377,1.55902,-16.7]]},"shot_pistol":{"t":[[0.0,0.86381,-20.0],[0.96381,1.07882,-20.0],[2.14263,0.95381,-20.0],[3.19644,0.95,-20.0]]},"shot_rifle":{"t":[[0.0,1.76,-18.8],[1.86,1.72,-18.8],[3.68,1.77,-18.8]]},"shot_smg":{"t":[[0.0,0.9,-19.8],[1.0,1.08,-19.8],[2.18,0.93,-19.8],[3.21,1.28,-19.8]]},"shot_mg":{"t":[[0.0,1.38,-19.0],[1.48,1.51,-19.0],[3.09,1.52,-19.0]]},"gun_dryfire":{"t":[[0.0,0.09882,-20.1],[0.19882,0.10882,-20.1],[0.40764,0.09882,-20.0]]},"ricochet":{"t":[[0.0,1.35,-17.5],[1.45,1.58,-17.5],[3.13,1.71,-17.5],[4.94,1.72,-17.5]]},"bullet_ground":{"t":[[0.0,1.12701,-20.1],[1.22701,1.12202,-20.0],[2.44902,1.13701,-20.6]]},"bullet_metal":{"t":[[0.0,1.11381,-14.1],[1.21381,1.04,-14.1]]},"casing":{"t":[[0.0,1.27,-17.4],[1.37,1.24,-17.4],[2.71,1.26,-17.4],[4.07,1.22,-17.4]]},"bullet_whiz":{"t":[[0.0,0.95202,-14.2],[1.05202,0.78701,-14.2],[1.93902,0.69381,-14.2]]},"glass_small":{"t":[[0.0,1.09,-18.7],[1.19,1.01,-18.7],[2.3,1.11,-18.7],[3.51,0.89,-18.7]]},"glass_large":{"t":[[0.0,1.58202,-12.9],[1.68202,1.63202,-12.9],[3.41404,1.64701,-12.9]]},"glass_crunch":{"t":[[0.0,0.94002,-18.4],[1.04002,1.0468,-18.4],[2.18683,0.88181,-18.4]]},"china":{"t":[[0.0,1.52,-14.0],[1.62,1.53,-14.0],[3.25,1.64,-14.0],[4.99,1.55,-14.0]]},"paper":{"t":[[0.0,1.19882,-20.0],[1.29882,0.96882,-20.0],[2.36764,1.45882,-20.1]]},"plaster":{"t":[[0.0,1.48882,-16.0],[1.58882,1.75882,-16.1],[3.44764,1.73882,-16.1]]},"door_swing":{"t":[[0.0,1.79501,-19.4],[1.89501,1.49501,-19.4]]},"table_topple":{"t":[[0.0,1.01701,-14.3],[1.11701,0.95381,-14.3]]},"table_break":{"t":[[0.0,1.43381,-18.4],[1.53381,1.13882,-18.5]]},"prop_tumble":{"t":[[0.0,1.01,-16.0],[1.11,1.16701,-16.1],[2.37701,1.21381,-16.0]]},"prop_break":{"t":[[0.0,1.18381,-17.7],[1.28381,0.71381,-17.7],[2.09762,0.84381,-17.7]]},"lamp_knock":{"t":[[0.0,1.35,-18.4],[1.45,1.34,-18.4]]},"lamp_fall":{"t":[[0.0,1.18202,-13.6],[1.28202,1.77202,-13.6]]},"range_slam":{"t":[[0.0,1.13202,-14.1],[1.23202,1.27,-14.1]]},"sizzle":{"t":[[0.0,1.15,-11.8],[1.25,1.16,-11.8]]},"amb_sundown_loop":{"l":[0.25,20.25]},"bike_start":{"t":[[0.0,1.41,-15.6]]},"bike_loop_low":{"l":[0.25,6.25]},"bike_loop_high":{"l":[0.25,6.25]},"bike_rev_dirt":{"t":[[0.0,1.9,-13.2],[2.0,1.91501,-13.2]]},"amb_field_loop":{"l":[0.25,20.25]},"maize_push":{"t":[[0.0,1.03,-19.1],[1.13,0.99181,-19.1],[2.22181,1.0,-19.1]]},"amb_avenue_loop":{"l":[0.25,20.25]},"bike_rival_loop":{"l":[0.25,6.25]},"bike_rev":{"t":[[0.0,1.1368,-12.8],[1.2368,0.95181,-12.8]]},"bike_crash":{"t":[[0.0,1.12701,-17.7],[1.22701,1.16202,-17.7],[2.48902,1.15701,-17.7]]},"road_tumble":{"t":[[0.0,1.66501,-17.5],[1.76501,1.67,-17.5]]},"amb_checkpoint_loop":{"l":[0.25,20.25]},"apc_idle_loop":{"l":[0.25,6.25]},"rifle_draw":{"t":[[0.0,0.6868,-20.1]]},"bike_into_apc":{"t":[[0.0,1.33202,-15.4]]},"boom_fuel":{"t":[[0.0,4.14882,-12.5]]},"fire_loop":{"l":[0.25,20.25]},"concrete_slam":{"t":[[0.0,0.49202,-16.0],[0.59202,0.54381,-16.0],[1.23583,1.10882,-16.0]]},"grenade_unclip":{"t":[[0.0,0.68,-20.1]]},"amb_street_loop":{"l":[0.25,20.25]},"grenade_pin":{"t":[[0.0,0.44967,-14.0]]},"grenade_bounce":{"t":[[0.0,1.03,-18.4],[1.13,1.01,-18.4]]},"boom_grenade":{"t":[[0.0,2.03381,-13.0]]},"amb_dining_loop":{"l":[0.25,20.25]},"amb_kitchen_loop":{"l":[0.25,20.25]},"wall_latch":{"t":[[0.0,1.0168,-16.1]]},"wall_slide":{"t":[[0.0,1.3168,-16.1]]},"lift_bell":{"t":[[0.0,1.87,-13.2]]},"lift_doors":{"t":[[0.0,1.58,-14.6],[1.68,1.71501,-14.6]]},"amb_station_loop":{"l":[0.25,20.25]},"train_idle_loop":{"l":[0.25,6.25]},"train_depart":{"t":[[0.0,6.0968,-13.9]]},"rail_loop":{"l":[0.25,12.25]},"rail_clack":{"t":[[0.0,1.47,-17.6],[1.57,1.55,-17.6],[3.22,1.43,-17.6],[4.75,1.87,-17.6]]},"goblin_chitter":{"t":[[0.0,6.13007,-18.6]]},"goblin_drop":{"t":[[0.0,0.53381,-17.2],[0.63381,0.81882,-17.2],[1.55263,0.56882,-17.2]]},"goblin_squeal":{"t":[[0.0,1.32202,-12.6],[1.42202,1.33202,-12.6],[2.85404,1.30882,-12.6],[4.26286,1.36202,-12.6]]},"goblin_snarl":{"t":[[0.0,0.88882,-15.5],[0.98882,1.34381,-15.5]]},"goblin_death":{"t":[[0.0,0.96381,-14.2],[1.06381,0.97882,-14.2],[2.14263,1.02882,-14.2]]},"splat":{"t":[[0.0,1.24381,-16.1],[1.34381,1.28381,-16.1],[2.72762,1.23381,-16.1]]},"brake":{"t":[[0.0,4.08671,-12.2],[4.18671,4.08671,-12.2]]},"ixet_roar":{"t":[[0.0,1.32181,-12.1],[1.42181,1.4168,-12.1]]},"ixet_hiss":{"t":[[0.0,0.7968,-14.1],[0.8968,0.80181,-14.1],[1.79862,0.8168,-14.1]]},"tail_swing":{"t":[[0.0,0.73181,-15.5],[0.83181,0.59181,-15.5]]},"tail_writhe":{"t":[[0.0,1.9168,-20.3],[2.0168,1.8768,-20.0]]},"cage_gate":{"t":[[0.0,0.9768,-15.4],[1.0768,1.0068,-15.4]]},"freight_start":{"t":[[0.0,1.64,-17.2]]},"freight_loop":{"l":[0.25,6.25]},"amb_lobby_loop":{"l":[0.25,20.25]},"coat_sweep":{"t":[[0.0,1.08683,-12.7]]},"coat_throw":{"t":[[0.0,0.9568,-14.7]]},"charge_plant":{"t":[[0.0,1.0268,-17.4]]},"charge_beep":{"t":[[0.0,0.1,-1.7]]},"boom_breach":{"t":[[0.0,3.79381,-12.2]]},"debris_rattle":{"t":[[0.0,1.46,-17.0],[1.56,1.42,-17.0]]},"wood_clack":{"t":[[0.0,1.35,-19.9],[1.45,1.37,-19.9],[2.92,1.25,-20.0],[4.27,1.36,-19.9]]},"amb_office_loop":{"l":[0.25,20.25]},"chair_topple":{"t":[[0.0,1.27381,-14.4]]},"desk_slam":{"t":[[0.0,0.31381,-15.3]]},"over_desk":{"t":[[0.0,1.46701,-15.5]]},"window_crash":{"t":[[0.0,1.83,-12.5]]},"wind_in":{"t":[[0.0,3.19979,-14.6]]},"amb_roof_loop":{"l":[0.25,20.25]},"heli_approach":{"t":[[0.0,6.58,-15.6]]},"heli_loop":{"l":[0.25,8.25]},"heli_door":{"t":[[0.0,1.24015,-17.3]]},"hex_charge":{"t":[[0.0,1.2168,-11.7]]},"hex_shot":{"t":[[0.0,1.73,-14.7]]},"hex_wound":{"t":[[0.0,0.83381,-18.1]]},"aether_drain":{"t":[[0.0,1.46,-10.8]]},"over_edge":{"t":[[0.0,1.1068,-14.3]]},"fall_wind_loop":{"l":[0.25,20.25]},"pit_steel":{"t":[[0.0,1.62882,-13.8],[1.72882,1.74882,-13.8]]},"pit_wood":{"t":[[0.0,1.04882,-13.6],[1.14882,1.06882,-13.7]]},"pit_wood_break":{"t":[[0.0,1.24701,-17.8]]},"pit_car":{"t":[[0.0,1.37882,-15.0],[1.47882,1.31381,-15.0]]},"pit_pipe":{"t":[[0.0,1.33381,-17.7],[1.43381,1.60882,-17.7]]},"pit_neon":{"t":[[0.0,1.42717,-22.3],[1.52717,1.40308,-20.7]]},"pit_rock":{"t":[[0.0,1.32701,-16.6],[1.42701,1.33701,-16.6],[2.86401,1.33,-16.6]]},"gravel":{"t":[[0.0,1.3368,-20.2],[1.4368,1.3068,-20.0]]},"spike_impale":{"t":[[0.0,0.65381,-20.1]]},"arm_tear":{"t":[[0.0,1.1368,-16.0]]},"sleeve_tear":{"t":[[0.0,0.76181,-18.7],[0.86181,0.98181,-18.7],[1.94363,0.76181,-18.7],[2.80544,1.01,-18.7],[3.91544,1.1868,-18.7]]},"arm_rip":{"t":[[0.0,0.85701,-18.1]]},"hay_land":{"t":[[0.0,1.5374,-26.5]]},"birds_up":{"t":[[0.0,3.95351,-20.2]]},"eye_light":{"t":[[0.0,2.02656,-13.5]]},"step_dirt":{"t":[[0.0,0.20454,-20.0],[0.30454,0.19456,-20.0],[0.59909,0.20454,-20.1],[0.90363,0.19456,-20.4],[1.19819,0.25442,-20.1],[1.55261,0.19955,-21.8],[1.85215,0.23946,-20.1],[2.19161,0.19456,-20.1]]},"step_wet_stone":{"t":[[0.0,0.45896,-20.1],[0.55896,0.45896,-20.0],[1.11791,0.45896,-20.2],[1.67687,0.45896,-20.0],[2.23583,0.45896,-20.1],[2.79478,0.45896,-20.6],[3.35374,0.2644,-20.0],[3.71814,0.23946,-20.3]]},"step_wood":{"t":[[0.0,0.41905,-19.9],[0.51905,0.45896,-19.9],[1.078,0.45896,-19.9],[1.63696,0.45896,-19.9],[2.19592,0.45896,-19.9],[2.75488,0.45896,-19.9],[3.31383,0.45896,-19.9],[3.87279,0.45896,-19.9]]},"step_tile":{"t":[[0.0,0.45896,-20.0],[0.55896,0.45896,-20.0],[1.11791,0.45896,-20.0],[1.67687,0.45896,-20.0],[2.23583,0.45896,-20.0],[2.79478,0.45896,-20.5]]},"step_iron":{"t":[[0.0,0.45896,-20.0],[0.55896,0.45896,-20.1],[1.11791,0.45896,-20.1],[1.67687,0.45896,-20.7],[2.23583,0.45896,-20.0],[2.79478,0.45896,-20.0],[3.35374,0.45896,-20.0],[3.9127,0.45896,-20.0]]},"step_marble":{"t":[[0.0,0.45896,-20.0],[0.55896,0.23447,-20.0],[0.89342,0.45896,-20.5],[1.45238,0.26939,-20.0],[1.82177,0.19955,-20.0],[2.12132,0.19456,-20.0],[2.41587,0.25442,-20.0],[2.77029,0.24943,-20.0]]},"scuff":{"t":[[0.0,0.11,-20.2],[0.21,0.06882,-20.0],[0.37882,0.20882,-20.0],[0.68764,0.37202,-20.0],[1.15966,0.27701,-20.0],[1.53667,0.60202,-20.0]]},"step_goblin":{"t":[[0.0,0.20454,-20.2],[0.30454,0.29932,-20.2],[0.70385,0.19456,-20.4],[0.99841,0.2644,-20.1],[1.36281,0.26939,-20.1],[1.7322,0.19456,-20.2],[2.02676,0.439,-20.3]]},"glare":{"t":[[0.0,0.62,-15.5],[0.72,0.62,-14.5],[1.44,0.62,-13.7]]},"lance_charge":{"t":[[0.0,1.13875,-15.4]]},"whip_crack":{"t":[[0.0,0.38202,-20.0],[0.48202,0.31,-20.0],[0.89202,0.43202,-20.0],[1.42404,0.29,-20.0]]},"whip_reel":{"t":[[0.0,0.52181,-20.1],[0.62181,1.1668,-20.0]]},"elf_dash":{"t":[[0.0,1.4368,-18.6],[1.5368,1.3,-18.6],[2.9368,1.5568,-18.6]]},"gilt_line":{"t":[[0.0,1.14202,-13.6],[1.24202,1.01202,-13.6]]},"gilt_edge":{"t":[[0.0,1.67683,-13.7],[1.77683,1.28,-13.7]]},"ward_up":{"t":[[0.0,1.29701,-15.7],[1.39701,1.19,-15.7],[2.68701,1.23,-15.7]]},"man_effort":{"t":[[0.0,0.37381,-13.0],[0.47381,0.37882,-13.0],[0.95263,0.36381,-13.0],[1.41644,0.38882,-13.0],[1.90526,0.72882,-13.0]]},"man_hurt":{"t":[[0.0,0.65882,-12.0],[0.75882,0.40381,-12.0],[1.26263,0.40381,-12.0]]},"man_die":{"t":[[0.0,1.18381,-11.4],[1.28381,1.08381,-11.4],[2.46762,1.11381,-11.4],[3.68143,1.19381,-11.4]]},"woman_effort":{"t":[[0.0,0.43381,-13.6],[0.53381,0.47882,-13.6],[1.11263,0.41381,-13.6]]},"woman_hurt":{"t":[[0.0,0.65381,-11.4],[0.75381,0.59882,-11.4],[1.45263,0.72882,-11.4]]},"bike_pass":{"t":[[0.0,2.45,-13.4]]},"bike_land_dirt":{"t":[[0.0,1.20381,-15.3]]},"bike_mount":{"t":[[0.0,1.6368,-16.9]]},"flare_strike":{"t":[[0.0,1.23,-17.0]]},"lorry_horn":{"t":[[0.0,4.0368,-11.8]]},"lorry_skid":{"t":[[0.0,2.85,-12.7]]},"bike_slide":{"t":[[0.0,4.07,-13.7]]},"pages_flutter":{"t":[[0.0,1.31501,-20.2]]},"rail_burst":{"t":[[0.0,1.64,-13.0],[1.74,1.60181,-13.0],[3.44181,1.63,-13.0]]},"bike_land_road":{"t":[[0.0,1.55,-15.7],[1.65,1.65,-15.7],[3.4,1.54,-15.7]]},"sword_drag":{"t":[[0.0,2.1668,-15.0]]},"truck_bang":{"t":[[0.0,1.31,-14.5],[1.41,1.32,-14.5]]},"drum_land":{"t":[[0.0,1.19,-14.8],[1.29,1.14,-14.8],[2.53,1.14,-14.8]]},"lance_fire":{"t":[[0.0,1.62202,-18.3]]},"lance_hit":{"t":[[0.0,1.78701,-16.5],[1.88701,1.75701,-16.5]]},"truck_wreck":{"t":[[0.0,5.6468,-15.4]]},"heli_away":{"t":[[0.0,7.00567,-14.2]]},"turret_turn":{"t":[[0.0,1.33,-14.9]]},"blade_lock":{"t":[[0.0,1.2568,-19.1],[1.3568,1.18,-19.1],[2.6368,1.2,-19.1]]},"axe_in_post":{"t":[[0.0,1.16,-16.5]]},"post_fall":{"t":[[0.0,2.34,-12.9]]},"grenade_catch":{"t":[[0.0,0.1768,-19.6]]},"tank_crack":{"t":[[0.0,1.22381,-20.0]]},"tank_burst":{"t":[[0.0,2.23882,-17.6]]},"slip_splash":{"t":[[0.0,1.5668,-17.3],[1.6668,1.2468,-17.2],[3.01361,1.03683,-17.2]]},"step_water":{"t":[[0.0,0.45896,-17.0],[0.55896,0.45896,-17.0],[1.11791,0.25442,-17.0],[1.47234,0.45896,-17.0]]},"fish_flop":{"t":[[0.0,1.22,-20.1],[1.32,1.7768,-20.0]]},"cleaver_pull":{"t":[[0.0,1.0768,-19.6]]},"cleaver_chop":{"t":[[0.0,0.44381,-19.5]]},"pipe_cut":{"t":[[0.0,1.09,-14.8]]},"gas_hiss":{"t":[[0.0,6.13007,-12.2]]},"arc_spark":{"t":[[0.0,1.43,-20.1]]},"gas_ignite":{"t":[[0.0,2.50381,-12.4]]},"house_rumble":{"t":[[0.0,1.63,-18.1]]},"boom_lantern":{"t":[[0.0,5.07,-12.3]]},"fire_down":{"t":[[0.0,5.1568,-18.6]]},"pan_drop":{"t":[[0.0,1.18,-15.4],[1.28,1.32,-15.4],[2.7,1.15,-15.4]]},"lift_brake":{"t":[[0.0,1.02501,-12.9]]},"trolley_run":{"t":[[0.0,6.13007,-15.8]]},"trolley_crash":{"t":[[0.0,1.63701,-12.7]]},"trestle_break":{"t":[[0.0,1.40882,-18.8],[1.50882,1.36381,-18.8],[2.97263,1.34882,-18.8],[4.42145,1.42381,-18.8]]},"trestle_splash":{"t":[[0.0,1.65882,-19.9],[1.75882,1.70381,-19.9],[3.56263,1.79882,-19.9]]},"cistern_open":{"t":[[0.0,4.93,-14.7]]},"hose_cut":{"t":[[0.0,1.13501,-13.5]]},"train_runaway":{"t":[[0.0,5.24,-12.3]]},"train_crash":{"t":[[0.0,5.07381,-12.6]]},"cradle_land":{"t":[[0.0,1.54701,-13.9]]},"cradle_creak":{"t":[[0.0,1.73,-16.8],[1.83,1.91,-16.8],[3.84,1.77,-16.8]]},"wire_ping":{"t":[[0.0,0.91,-19.8]]},"cable_snap":{"t":[[0.0,0.47882,-18.2]]},"cradle_slam":{"t":[[0.0,1.25,-14.0]]},"hand_grab":{"t":[[0.0,1.16701,-16.8],[1.26701,1.10701,-16.8],[2.47401,1.17701,-16.8]]},"hand_slip":{"t":[[0.0,1.06,-14.3],[1.16,1.22002,-14.3]]},"plate_stab":{"t":[[0.0,0.87381,-13.5],[0.97381,0.87202,-13.5]]},"fall_away":{"t":[[0.0,3.85351,-16.1]]},"rope_climb":{"t":[[0.0,1.25181,-20.5],[1.35181,1.1268,-20.0]]},"glass_kick":{"t":[[0.0,1.84202,-18.7]]},"hex_cock":{"t":[[0.0,1.51,-20.2]]},"chest_burn":{"t":[[0.0,2.82,-17.6]]},"amb_desert_loop":{"l":[0.25,20.25]}}/*SFX_MAN_END*/;
const SFX={bufs:{},loading:{},bad:{},queue:[],busy:0,want:new Set(),last:{},voices:[],loops:{},bus:null,setKey:null,rev:null,tumble:new WeakMap(),body:new WeakMap(),feet:new WeakMap(),
  scuffT:new WeakMap(),scuffAll:-9,said:new WeakMap(),saidAll:-9,dying:[],diedT:-9,boltHit:null,arena:null,arenaT:-9,bed:null,clackD:0,clackT:0,heliT:-9,liftT:-9,startT:-9,gainK:1};
// how loud each recording plays (a gain on its takes, which are made to peak at -1 dBTP), before the master
const SFX_GAIN={swing_light:.32,swing_mid:.42,swing_heavy:.401,hit_cut:.745,hit_blunt:1.431,hit_bullet:1.259,crit_cut:1.56,crit_blunt:1.721,finish_through:1.043,finish_neck:.9,
  clang:.654,clang_light:.327,shing:.442,crack:.676,bottle_smash:1.509,drop_blade:.296,drop_gun:.337,thud_light:.5,thud:1.362,thud_heavy:1.185,thud_dirt:1.274,thud_metal:.558,
  arc_unroll:.486,arc_lock:.374,arc_reroll:.396,arc_lash:.341,bolt:.863,bolt_hit:.376,gale:1.059,blink:.461,vault:.701,wow:.45,
  shot_pistol:1.239,shot_rifle:1.466,shot_smg:.857,shot_mg:1.013,gun_dryfire:.204,ricochet:.64,bullet_ground:.364,bullet_metal:.27,casing:.18,bullet_whiz:.343,
  glass_small:1.002,glass_large:.676,glass_crunch:.486,china:.478,paper:.828,plaster:.752,door_swing:1.318,table_topple:.551,table_break:1.009,prop_tumble:.573,prop_break:.775,
  lamp_knock:.643,lamp_fall:.596,range_slam:.582,sizzle:.245,bike_start:.451,bike_rev_dirt:.592,maize_push:.718,bike_rev:.421,bike_crash:.966,road_tumble:.763,rifle_draw:.569,
  bike_into_apc:.933,boom_fuel:.75,concrete_slam:.752,grenade_unclip:.359,grenade_pin:.45,grenade_bounce:.404,boom_grenade:.891,wall_latch:.527,wall_slide:.865,lift_bell:.516,
  lift_doors:.499,train_depart:.524,rail_clack:.2,goblin_chitter:.583,goblin_drop:.503,goblin_squeal:.34,goblin_snarl:.4,goblin_death:.372,splat:.9,brake:.597,
  ixet_roar:.809,ixet_hiss:.491,tail_swing:.437,tail_writhe:.879,cage_gate:.542,freight_start:.778,coat_sweep:.54,coat_throw:.66,charge_plant:.239,charge_beep:.3,
  boom_breach:.813,debris_rattle:.786,wood_clack:.385,chair_topple:.423,desk_slam:.94,over_desk:.663,window_crash:.695,wind_in:.6,heli_approach:.568,heli_door:.55,
  hex_charge:.688,hex_shot:.89,hex_wound:1.268,aether_drain:.478,over_edge:.314,pit_steel:.597,pit_wood:.633,pit_wood_break:1.061,pit_car:.74,pit_pipe:1.119,pit_neon:.85,
  pit_rock:.669,gravel:.766,spike_impale:1.662,arm_tear:.631,sleeve_tear:.581,arm_rip:1.217,hay_land:.9,birds_up:.783,eye_light:.35,
  step_dirt:.226,step_wet_stone:.202,step_wood:.279,step_tile:.2,step_iron:.224,step_marble:.178,scuff:.288,step_goblin:.145,
  // (since the takes he kept from the listening page, 29 December 2026: tools/sfx/stable)
  glare:.5,lance_charge:.55,whip_crack:1.259,whip_reel:.449,gilt_line:.38,gilt_edge:.305,ward_up:.61,man_effort:.2,woman_effort:.24,woman_hurt:.234,bike_pass:.589,bike_land_dirt:.582,
  bike_mount:.313,flare_strike:.562,lorry_horn:.55,lorry_skid:.543,bike_slide:.61,pages_flutter:.724,rail_burst:.501,bike_land_road:.61,sword_drag:.398,truck_bang:.531,drum_land:.617,lance_fire:1.161,
  lance_hit:.668,truck_wreck:.741,heli_away:.457,turret_turn:.351,blade_lock:.638,axe_in_post:.944,post_fall:.442,grenade_catch:.339,tank_crack:1.122,tank_burst:1.349,slip_splash:.575,step_water:.224,
  fish_flop:.4,cleaver_pull:.603,cleaver_chop:1.496,pipe_cut:.617,gas_hiss:.257,arc_spark:1.012,gas_ignite:.589,house_rumble:.902,boom_lantern:.923,fire_down:1.072,pan_drop:.468,lift_brake:.556,
  trolley_run:.49,trolley_crash:.684,trestle_break:1.096,trestle_splash:.881,cistern_open:.343,hose_cut:.531,train_runaway:.462,train_crash:.955,cradle_land:.556,cradle_creak:.437,wire_ping:.871,cable_snap:1.288,
  cradle_slam:.794,hand_grab:.617,hand_slip:.292,plate_stab:.473,fall_away:.569,rope_climb:.516,glass_kick:.966,hex_cock:1.023,chest_burn:.339,
  elf_dash:.955,man_hurt:.251,man_die:.263};
// the loops' loudness where they are heard at their fullest (LUFS before the master; the files hold -20)
const SFX_LOOP={amb_sundown_loop:-28,amb_field_loop:-28,amb_avenue_loop:-26,amb_checkpoint_loop:-28,amb_street_loop:-29,amb_dining_loop:-31,amb_kitchen_loop:-29,
  amb_station_loop:-29,amb_lobby_loop:-31,amb_office_loop:-31,amb_roof_loop:-27,fire_loop:-29,fall_wind_loop:-25,bike_loop_low:-25,bike_loop_high:-24,
  bike_rival_loop:-27,amb_desert_loop:-27,apc_idle_loop:-30,train_idle_loop:-30,rail_loop:-27,freight_loop:-28,heli_loop:-24};
const SFX_BED={sundown:'amb_sundown_loop',field:'amb_field_loop',chase:'amb_avenue_loop',highway:'amb_avenue_loop',roadblock:'amb_checkpoint_loop',vargo:'amb_street_loop',
  dining:'amb_dining_loop',kitchen:'amb_kitchen_loop',lanternup:'amb_street_loop',platform:'amb_station_loop',deep:'amb_station_loop',lobby:'amb_lobby_loop',office:'amb_office_loop',gondola:'amb_roof_loop',officeback:'amb_office_loop',
  roof:'amb_roof_loop'};
// what each stage plays, loaded with it (and the next stage's, while this one plays); the fights' own are always kept
const SFX_FIGHT=['swing_light','swing_mid','swing_heavy','hit_cut','hit_blunt','crit_cut','crit_blunt','finish_through','finish_neck','clang','clang_light',
  'shing','crack','thud_light','thud','thud_heavy','arc_unroll','arc_lock','arc_reroll','arc_lash','bolt','bolt_hit','gale','blink','vault','wow','scuff',
  'drop_blade','bottle_smash','whip_crack','whip_reel','gilt_line','gilt_edge','glare','ward_up','man_effort','man_hurt','man_die'];
// the bistro's rooms: what breaks, tips and falls in any of them
const SFX_ROOMKIT=['glass_small','glass_large','glass_crunch','china','paper','plaster','door_swing','table_topple','table_break','prop_tumble','prop_break',
  'lamp_knock','lamp_fall','wood_clack'];
// the window cleaners' cradle and the climb off it
const SFX_CRADLE=['cradle_land','cradle_creak','cradle_slam','wire_ping','cable_snap','hand_grab','hand_slip','plate_stab','fall_away','rope_climb','glass_kick','glass_crunch'];
const SFX_STAGE={
  sundown:['amb_sundown_loop','bike_start','bike_loop_low','bike_loop_high','bike_rev_dirt','birds_up','thud_dirt','bike_pass','bike_land_dirt'],
  field:['amb_field_loop','maize_push','thud_dirt','step_dirt','bike_start','bike_loop_low','bike_loop_high','bike_rev_dirt','bike_mount','elf_dash'],
  chase:['flare_strike','swing_mid','amb_avenue_loop','bike_loop_low','bike_loop_high','bike_rival_loop','bike_rev','bike_crash','road_tumble'],
  highway:['amb_avenue_loop','bike_loop_low','bike_loop_high','bike_rival_loop','bike_rev','bike_crash','road_tumble','thud_metal','swing_heavy',
    'boom_fuel','fire_loop','heli_approach','heli_loop','heli_door','bullet_metal','bike_into_apc','lorry_horn','lorry_skid','bike_slide','pages_flutter','rail_burst','bike_land_road',
    'sword_drag','truck_bang','drum_land','lance_charge','lance_fire','lance_hit','truck_wreck','heli_away'],
  roadblock:['amb_checkpoint_loop','apc_idle_loop','shot_mg','bullet_ground','rifle_draw','bike_into_apc','shot_rifle','boom_fuel','fire_loop','shot_pistol','ricochet',
    'hit_bullet','casing','bullet_whiz','gun_dryfire','concrete_slam','drop_gun','grenade_unclip','coat_sweep','step_wet_stone','bike_rev','bike_loop_low','bike_loop_high','turret_turn','elf_dash'],
  vargo:['amb_street_loop','grenade_unclip','grenade_pin','grenade_bounce','boom_grenade','step_wet_stone','coat_sweep','glass_large','debris_rattle',
    'lamp_knock','lamp_fall','glass_small','blade_lock','axe_in_post','post_fall','grenade_catch'],
  dining:['amb_dining_loop',...SFX_ROOMKIT,'step_wood','step_water','tank_crack','tank_burst','slip_splash','fish_flop','woman_effort','woman_hurt'],
  kitchen:['amb_kitchen_loop','range_slam','sizzle',...SFX_ROOMKIT,'wall_latch','wall_slide','lift_bell','lift_doors','step_tile','cleaver_pull','cleaver_chop','pipe_cut','gas_hiss'],
  shaft:['freight_start','freight_loop','arc_spark','gas_ignite'],
  lanternup:['amb_street_loop','house_rumble','boom_lantern','glass_large','debris_rattle','fire_loop'],
  shaftfire:['freight_loop','fire_loop','fire_down','pan_drop','lift_brake'],
  platform:['amb_station_loop','lift_bell','lift_doors','train_idle_loop','train_depart','rail_loop','rail_clack','step_tile','boom_fuel','fire_loop','debris_rattle'],
  line:['rail_loop','rail_clack','goblin_chitter','goblin_drop','goblin_squeal','goblin_snarl','goblin_death','splat','brake','thud_metal','step_iron','step_goblin',
    'trolley_run','trolley_crash','trestle_break','trestle_splash','cistern_open','hose_cut','train_runaway'],
  deep:['amb_station_loop','brake','rail_loop','rail_clack','ixet_roar','ixet_hiss','tail_swing','tail_writhe','goblin_drop','goblin_squeal','goblin_snarl','goblin_death',
    'splat','cage_gate','freight_start','freight_loop','step_tile','step_goblin','train_runaway','train_crash','boom_breach','boom_fuel','glass_large','fire_loop'],
  lobby:['amb_lobby_loop','lift_bell','lift_doors','coat_sweep','coat_throw','shot_smg','bullet_metal','gun_dryfire','drop_gun','casing','charge_plant',
    'charge_beep','boom_breach','debris_rattle',...SFX_ROOMKIT,'step_marble','woman_effort','woman_hurt'],
  office:['amb_office_loop','chair_topple','desk_slam','over_desk','window_crash','wind_in','swing_heavy','crit_blunt',...SFX_ROOMKIT,'step_wood'],
  gondola:['amb_roof_loop','wind_in','thud_metal','step_iron','over_edge',...SFX_CRADLE],
  officeback:['amb_office_loop',...SFX_CRADLE,'chair_topple','desk_slam','over_desk','window_crash','wind_in',...SFX_ROOMKIT,'step_wood'],
  roof:['amb_roof_loop','heli_approach','heli_loop','heli_door','hex_charge','hex_shot','hex_wound','aether_drain','over_edge','step_marble','hex_cock','chest_burn'],
  fall:['fall_wind_loop','amb_desert_loop','pit_steel','pit_wood','pit_wood_break','pit_car','pit_pipe','pit_neon','pit_rock','gravel','spike_impale','arm_tear','sleeve_tear',
    'arm_rip','hay_land','birds_up','eye_light']};
// the floor under a man's feet, by ground (and room)
const SFX_FLOOR={outskirts:'dirt',crops:'dirt',field:'dirt',hill:'dirt',wall:'dirt',yard:'dirt',roadblock:'wet_stone',street:'wet_stone',ledge:'wet_stone',
  stairs:'wet_stone',shelf:'wood',station:'tile',tunnel:'iron',gondola:'iron',roof:'marble',sumproof:'wood',sumpkitchen:'wood',backroom:'wood'};
const SFX_ROOMFLOOR={dining:'wood',kitchen:'tile',lobby:'marble',office:'wood'};

// ---------- loading ----------
function sfxCan(){return typeof AC!=='undefined'&&!!AC&&typeof fetch==='function'&&typeof location!=='undefined'&&/^https?:$/.test(location.protocol);}
function sfxReady(k){return !!SFX.bufs[k];}
// every recording goes out through one gain, which the sound switch closes at once
function sfxBus(){if(!SFX.bus){SFX.bus=AC.createGain();SFX.bus.connect(master);}return SFX.bus;}
function sfxPump(){while(SFX.busy<4&&SFX.queue.length){const k=SFX.queue.shift();if(SFX.bufs[k]||SFX.loading[k]||SFX.bad[k]||!SFX.want.has(k))continue;sfxFetch(k);}}
function sfxFetch(k){if(!SFX_MAN[k]||!sfxCan())return;SFX.loading[k]=true;SFX.busy++;const a=AC;
  const done=b=>{SFX.busy--;delete SFX.loading[k];if(b&&SFX.want.has(k))SFX.bufs[k]=b;else if(!b)SFX.bad[k]=true;sfxPump();};
  fetch('sfx/'+k+'.mp3').then(r=>{if(!r.ok)throw new Error(r.status);return r.arrayBuffer();})
    .then(ab=>new Promise((ok,no)=>{try{const p=a.decodeAudioData(ab,ok,no);if(p&&p.catch)p.catch(no);}catch(e){no(e);}}))
    .then(b=>done(b),()=>done(null));}
// these and the fights' own are wanted now; anything else loaded is let go
function sfxWant(keys){const W=new Set([...SFX_FIGHT,...keys].filter(k=>SFX_MAN[k]));SFX.want=W;
  for(const k of Object.keys(SFX.bufs))if(!W.has(k)&&!SFX.voices.some(v=>v.key===k)&&!Object.values(SFX.loops).some(L=>L.key===k))delete SFX.bufs[k];
  SFX.queue=[...keys,...SFX_FIGHT].filter((k,i,a)=>SFX_MAN[k]&&a.indexOf(k)===i&&!SFX.bufs[k]);sfxPump();}
// what the page is showing wants: the stage and the one after it, or a lab bout's ground
function sfxSetFor(){const SV=S.story;
  if(SV&&SV.key){const st=STAGES[stageIx(SV.key)],nx=st&&st.next;return[...(SFX_STAGE[SV.key]||[]),'step_'+sfxFloor(),...(nx&&SFX_STAGE[nx]||[])];}
  const f=sfxFloor(),r=S.arenaKey==='restaurant'?S.room||'dining':'';const room=r==='dining'?SFX_STAGE.dining:r==='kitchen'?SFX_STAGE.kitchen:r==='lobby'?SFX_STAGE.lobby:r==='office'?SFX_STAGE.office:[];
  const guns=S.F.some(f=>f.wp&&f.wp.gun)?['shot_pistol','shot_rifle','shot_smg','hit_bullet','gun_dryfire','bullet_ground','bullet_whiz','casing']:[];
  return['step_'+f,...room,...guns];}

// ---------- playing ----------
function sfxPick(k,n){const L=SFX.last[k];let i=Math.floor(uiRand()*n);if(n>1&&i===L)i=(i+1+Math.floor(uiRand()*(n-1)))%n;SFX.last[k]=i;return i;}
// the takes of a sound played at one loudness: each brought toward the middle one's, by no more than a few dB
function sfxTakeGain(m,i){if(!m.tg){const ls=m.t.map(t=>t[2]).sort((a,b)=>a-b),mid=ls[ls.length>>1];m.tg=m.t.map(t=>clamp(Math.pow(10,(mid-t[2])/20),.7,1.4));}return m.tg[i];}
const SFX_CAP={shot_smg:6,shot_mg:5,casing:2,bullet_metal:4,bullet_ground:4,rail_clack:3,step_goblin:4};
function sfxShot(k,o){o=o||{};const b=SFX.bufs[k],m=SFX_MAN[k];if(!b||!m||!m.t)return false;if(!S.soundOn||AC.state!=='running')return true;
  const a=AC,n=m.t.length,i=o.take!=null?clamp(o.take|0,0,n-1):sfxPick(k,n),[off,dur]=m.t[i],from=Math.min(o.from||0,dur-.02),len=Math.min(dur-from,o.dur||1e9);
  const rate=clamp((o.rate||1)*(o.tone===false?1:1+(uiRand()-.5)*.05),.4,3),t0=a.currentTime+(o.delay||0),lv=(SFX_GAIN[k]??.5)*sfxTakeGain(m,i)*(o.g??1)*SFX.gainK;
  const src=a.createBufferSource(),g=a.createGain();src.buffer=b;src.playbackRate.value=rate;g.gain.value=lv;
  if(o.dur){const e=t0+len/rate;g.gain.setValueAtTime(lv,Math.max(t0,e-.04));g.gain.linearRampToValueAtTime(0,e);}
  src.connect(g);g.connect(sfxBus());src.start(t0,off+from,len);
  const V={src,g,key:k,t0};SFX.voices.push(V);src.onended=()=>{const j=SFX.voices.indexOf(V);if(j>=0)SFX.voices.splice(j,1);try{g.disconnect();}catch(e){}};
  // too many of one sound, or of all of them: the oldest goes
  const cap=SFX_CAP[k]||4,mine=SFX.voices.filter(v=>v.key===k);if(mine.length>cap)sfxCut(mine[0]);if(SFX.voices.length>40)sfxCut(SFX.voices[0]);
  return true;}
function sfxCut(V){const j=SFX.voices.indexOf(V);if(j>=0)SFX.voices.splice(j,1);try{const t=AC.currentTime;V.g.gain.setTargetAtTime(0,t,.01);V.src.stop(t+.06);}catch(e){}}
// a held loop: one voice looping inside the file's window, its level and pitch set every frame; quiet a while, it is let go
function sfxLoop(id,k,lv,rate,tc){let L=SFX.loops[id];const on=lv>.0005&&S.soundOn&&!(typeof document!=='undefined'&&document.hidden);
  if(L&&L.key!==k){sfxLoopEnd(id,.4);L=null;}
  if(!L){if(!on||!SFX.bufs[k]||!AC||AC.state!=='running')return false;const m=SFX_MAN[k],a=AC,src=a.createBufferSource(),g=a.createGain();src.buffer=SFX.bufs[k];
    src.loop=true;src.loopStart=m.l[0];src.loopEnd=m.l[1];g.gain.value=0;src.connect(g);g.connect(sfxBus());
    src.start(a.currentTime,m.l[0]+uiRand()*(m.l[1]-m.l[0]));L=SFX.loops[id]={key:k,src,g,quiet:null};}
  const t=AC.currentTime;L.g.gain.setTargetAtTime(on?lv:0,t,tc||.15);if(rate)L.src.playbackRate.setTargetAtTime(rate,t,.12);
  if(on)L.quiet=null;else if(L.quiet==null)L.quiet=t;else if(t-L.quiet>2.5)sfxLoopEnd(id,0);
  return true;}
function sfxLoopEnd(id,fade){const L=SFX.loops[id];if(!L)return;delete SFX.loops[id];try{const t=AC.currentTime;if(fade)L.g.gain.setTargetAtTime(0,t,fade/3);L.src.stop(t+(fade||0)+.05);}catch(e){}}
function sfxLoopLv(k){return Math.pow(10,((SFX_LOOP[k]??-30)+20)/20)*SFX.gainK;}

// ---------- which recording a call is ----------
function sfxFloor(){if(S.arenaKey==='restaurant')return S.flood&&S.room==='dining'&&sfxReady('step_water')?'water':SFX_ROOMFLOOR[S.room]||'wood';return SFX_FLOOR[S.arenaKey]||'wet_stone';}
function sfxClass(A){const w=A&&A.wp;if(!w)return'blunt';if(w.gun)return'gun';return w.edge?'cut':'blunt';}
function sfxBody(v){return v<170?'thud_light':v<360?'thud':'thud_heavy';}
// a person's own voice as he strikes or is struck: the family's women and the hired men (the goblins and Ixet have theirs in the table below; the named elves
// say nothing). Not every time, never two at once, and each hired man a little higher or lower than the next
const SFX_WOMEN={Iyla:1,Sable:1,Kessa:1};
function sfxVoice(f,what){if(!f||f.beast||f.dead||S.warming||f===hero())return;const s=SFX_WOMEN[f.name]?'woman_'+what:isElf(f)||f.team!==1?null:'man_'+what;if(!s||!sfxReady(s))return;
  if(what==='hurt'&&SFX.voices.some(v=>v.key==='finish_neck'&&AC.currentTime-v.t0<.6))return;
  if(S.t-(SFX.said.get(f)??-9)<1.7||(S.t>=SFX.saidAll&&S.t-SFX.saidAll<.5)||uiRand()>(what==='hurt'?.7:.4))return;SFX.said.set(f,S.t);SFX.saidAll=S.t;sfxShot(s,{delay:.03,rate:.94+.03*((f.idx||0)%5),g:.9});}
function sfxRoute(k,v,c){c=c||{};const SK=S.story&&S.story.key,A=c.A||null;
  if(S.arenaKey!==SFX.arena){SFX.arena=S.arenaKey;SFX.arenaT=S.t;}
  if('s' in c)return c.s?{s:c.s,o:c}:false;
  if(c.skip)return sfxReady(c.skip)?false:null;
  switch(k){
    case'swoosh':{const m=typeof v==='number'?v:1;
      if(A&&A.beast==='goblin'&&uiRand()<.4)sfxShot('goblin_snarl',{g:.8,delay:.02});
      if(A&&A.beast==='lizard'&&uiRand()<.35)sfxShot('ixet_hiss',{g:.7});
      if(m>=.9)sfxVoice(A,'effort');
      return{s:m<.9?'swing_light':m<2.2?'swing_mid':'swing_heavy',o:{g:clamp(.75+m*.12,.7,1.15)}};}
    case'hit':case'crit':{const crit=k==='crit',ex=S.game&&S.game.ex,bh=SFX.boltHit;
      // (an elven bolt's own burst carries the blow it lands: the first one after it, that frame)
      if(bh&&bh.t===S.t&&(!c.D||!bh.D||c.D===bh.D)){SFX.boltHit=null;if(sfxReady('bolt_hit'))return false;}
      const cl=c.pit?'blunt':sfxClass(A||(ex&&ex.A)),d=typeof v==='number'?v:10;sfxVoice(c.D||(ex&&ex.D),'hurt');
      const s=cl==='gun'?'hit_bullet':crit?(cl==='cut'?'crit_cut':'crit_blunt'):(cl==='cut'?'hit_cut':'hit_blunt');
      return{s,o:{g:clamp(.65+d/40,.7,1.15)*(crit&&cl==='gun'?1.15:1)}};}
    // (stopped on the ward: the light rings, not a blade)
    case'clang':{const ex=S.game&&S.game.ex;if(v>=.6&&ex&&ex.D&&ex.D.react==='ward'&&sfxReady('ward_up'))return{s:'ward_up'};}return{s:v>=.6?'clang':'clang_light',o:{g:clamp(.6+v*.45,.65,1.1)}};
    case'thud':{const w=typeof v==='number'?v:200,fl=sfxFloor();
      if(c.tumble){const t=SFX.tumble.get(c.tumble);if(t!=null&&S.t-t<1.6)return sfxReady('road_tumble')?false:null;if(sfxReady('road_tumble')){SFX.tumble.set(c.tumble,S.t);return{s:'road_tumble'};}return null;}
      const s=w>=170&&fl==='dirt'?'thud_dirt':w>=170&&fl==='iron'?'thud_metal':sfxBody(w);
      // a body coming down: one sound for the whole of it, and none for the jolt of a scene put in place
      if(c.body&&sfxReady(s)){const t=SFX.body.get(c.body);if(S.t-SFX.arenaT<.3||(t!=null&&S.t-t<.22))return false;SFX.body.set(c.body,S.t);}
      return{s,o:{g:clamp(.55+w/700,.6,1.15)}};}
    case'crack':return{s:'crack',o:{g:clamp(.5+v*.5,.6,1.2)}};
    case'glass':return{s:v>=1.2?'glass_large':v<=.3?'glass_crunch':'glass_small',o:{g:clamp(.5+v*.4,.6,1.2)}};
    case'china':return{s:'china'};
    case'paper':return{s:'paper',o:{g:clamp(.4+v*.5,.5,1.2)}};
    case'plaster':return{s:SK==='roadblock'||S.arenaKey==='roadblock'?'concrete_slam':'plaster',o:{g:clamp(.45+v*.5,.6,1.2)}};
    case'wood':{if(c.door)return{s:c.door==='lobby'?'lift_bell':'door_swing'};if(c.clack)return{s:'wood_clack',o:{g:clamp(v*1.6,.5,1.1)}};
      return{s:v>=1.2?'prop_break':'wood_clack',o:{g:clamp(.5+v*.4,.6,1.2)}};}
    case'shing':return{s:'shing',o:{g:clamp(v,.5,1)}};
    case'unroll':return{s:'arc_unroll'};
    case'lock':return{s:'arc_lock',o:{g:clamp(v,.5,1)}};
    case'reroll':return{s:'arc_reroll'};
    case'sizzle':return{s:'sizzle',o:{g:clamp(v,.6,1.3)}};
    case'vault':return{s:'vault',o:{g:clamp(v,.5,1.1)}};
    case'bolt':case'gale':case'blink':case'wow':return{s:k};
    case'bolt_hit':SFX.boltHit={t:S.t,D:c.D||null};return{s:'bolt_hit'};
    case'roar':return{s:SK==='shaftfire'?'fire_down':'ixet_roar'};
    case'whipcrack':return{s:'whip_crack',o:{g:clamp(.6+v*.45,.7,1.1)}};
    case'reel':return{s:'whip_reel'};
    case'lorryhorn':return{s:'lorry_horn'};
    case'scrape':return{s:'bike_slide'};
    case'hiss':return{s:'gas_hiss'};
    case'crackle':return{s:'arc_spark'};
    case'whump':return{s:'gas_ignite'};
    case'rumble':return{s:'house_rumble'};
    case'trolley':return{s:'trolley_run'};
    // (over it goes: its wheels stop with it)
    case'trolley_crash':for(const V of SFX.voices.filter(q=>q.key==='trolley_run'))sfxCut(V);return{s:'trolley_crash'};
    case'timber':return{s:'trestle_break',o:{...c,g:clamp(v,.6,1.1)}};
    case'splash':return{s:'trestle_splash',o:c};
    case'cistern':return{s:'cistern_open'};
    case'hose':return{s:'hose_cut'};
    case'rail_fast':return{s:'train_runaway'};
    case'crash_train':return{s:'train_crash'};
    case'creak':return{s:'cradle_creak',o:{g:clamp(v*.8,.7,1.15)}};
    case'hand_rail':return{s:'hand_grab',o:{g:clamp(.45+v*.5,.7,1.1)}};
    case'rope_creak':return{s:'rope_climb'};
    case'glass_step':return{s:'glass_crunch'};
    case'wire_ping':return{s:'wire_ping',o:{rate:.82+uiRand()*.45}};
    case'tail':return{s:'tail_swing'};
    case'squeal':return{s:'goblin_squeal',o:{g:clamp(v,.6,1)}};
    case'splat':return{s:'splat'};
    case'shot':{const kd=v;if(kd==='hex')return sfxReady('hex_shot')?false:null;
      const s=kd==='rifle'?'shot_rifle':kd==='smg'?'shot_smg':kd==='mg'?'shot_mg':'shot_pistol';
      if((kd==='pistol'||kd==='smg')&&uiRand()<(kd==='smg'?.3:.8))sfxShot('casing',{delay:.45+uiRand()*.3,g:.8});
      return{s};}
    case'click':return{s:'gun_dryfire'};
    case'beep':return{s:'charge_beep',o:{rate:clamp(v||1,.8,1.8),tone:false}};
    case'boom':return{s:c.kind==='grenade'?'boom_grenade':c.kind==='fuel'?'boom_fuel':'boom_breach'};
    case'rattle':return{s:'debris_rattle'};
    case'engine':return{s:'bike_start'};
    case'rev':return{s:S.arenaKey==='outskirts'||S.arenaKey==='crops'?'bike_rev_dirt':'bike_rev',o:{g:clamp(v,.6,1)}};
    case'gravel':return{s:'gravel'};
    case'brake':return{s:'brake'};
    case'gate':return SK==='deep'?{s:'cage_gate',o:c}:null;
    case'lift':return{s:'freight_start'};
    case'heli':return{s:'heli_approach'};
    case'charge':return{s:'hex_charge'};
    case'hex':return{s:'hex_shot'};
    case'clink':return{s:'grenade_bounce'};
    case'ping':return{s:'ricochet'};
    case'ding':case'chime':case'arrive':return{s:'lift_bell'};
    case'grind':return{s:'wall_slide'};
    case'crash':return{s:'bike_crash'};
    case'impale':return{s:'spike_impale'};
    // (one long tear: each time the arm gives, more of it, louder and lower)
    case'tear':{const i=clamp(c.take||0,0,4);return{s:'arm_tear',o:{dur:i<4?.68+.13*i:undefined,g:.7+.09*i,rate:1.08-.03*i,tone:false}};}
    case'cloth':return{s:'sleeve_tear',o:{take:c.take??4}};
    case'rip':return{s:'arm_rip'};
    case'hay':return{s:'hay_land'};
    case'birds':return{s:'birds_up'};
  }
  // a new moment's own recording, by its name
  return SFX_MAN[k]?{s:k,o:c}:null;}
// (the main UI and the features have set their hooks: this wraps them last, so it hears every call first)
V11UI.init.push(()=>{const sd=S.hooks.sound;S.hooks.sound=(k,v,c)=>{
  if(k==='engine')SFX.startT=S.t;else if(k==='heli')SFX.heliT=S.t;else if(k==='lift')SFX.liftT=S.t;
  if(!S.soundOn)return;
  let r=null;try{r=sfxCan()?sfxRoute(k,v,c):null;}catch(e){r=null;}
  if(r===false)return;
  if(r&&sfxShot(r.s,r.o))return;
  if(r&&SFX_MAN[r.s]&&!sfxReady(r.s)&&sfxCan()&&!SFX.bad[r.s]){SFX.want.add(r.s);if(!SFX.queue.includes(r.s))SFX.queue.push(r.s);sfxPump();}
  sd(k,v);};
  // a hired man killed: his voice goes, a moment after the blow (not with his throat or his neck cut, and not the cry of a blow with it)
  V11.kill.push(D=>{if(D&&!D.beast&&D.team===1&&!isElf(D)&&!SFX_WOMEN[D.name]&&!S.warming&&S.soundOn&&sfxReady('man_die'))SFX.dying.push({D,t:S.t+.07});});
  // a goblin killed screeches as it goes (one cut in half splats instead)
  V11.kill.push(D=>{if(D&&D.beast==='goblin'&&!S.warming&&S.soundOn&&!(SFX.voices.some(v=>v.key==='splat'&&AC&&AC.currentTime-v.t0<.15)))sfxShot('goblin_death',{delay:.04});});});

// ---------- the held sounds ----------
// The synthesized engine, rails and wind stand down while their recordings are loaded (their voices are kept at nothing).
{const ef=engineFrame;engineFrame=function(){if(!(sfxReady('bike_loop_low')&&sfxReady('bike_loop_high')&&sfxCan())){sfxBikes(false);return ef();}engineStop();sfxBikes(true);};}
{const rf=railFrame;railFrame=function(){if(!(sfxReady('rail_loop')&&sfxCan())){sfxLoop('rail','rail_loop',0);return rf();}if(RAIL)RAIL.g.gain.setTargetAtTime(0,RAIL.a.currentTime,.2);sfxRails();};}
{const df=dreamFrame;dreamFrame=function(){df();if(DREAMV&&sfxReady('amb_desert_loop')&&sfxCan())DREAMV.g.gain.setTargetAtTime(0,DREAMV.a.currentTime,.05);};}
{const wf=windFrame;windFrame=function(){if(!(sfxReady('amb_sundown_loop')&&sfxCan()))return wf();if(WIND)WIND.g.gain.setTargetAtTime(0,WIND.a.currentTime,.3);};}
// the bikes: his own on the low and high loops by its speed (the road's too, in the chase), the riders' on theirs
function sfxBikes(on){const bikes=on&&S.soundOn?S.veh.filter(v=>v.kind==='bike'&&v.run>0&&v.x>-400&&v.x<W+400):[],K=hero(),mine=bikes.find(B=>K&&K.mount===B)||bikes.find(B=>S.story&&B===S.story.bike)||null;
  if(mine){const road=mine.near!=null||S.arena&&S.arena.scroll?Math.max(Math.abs(S.scrollV||0),mine.spd||0)*.35:0,sp=clamp((Math.abs(mine.vx||0)+road)/360,0,1),rv=mine.rev||0,far=mine.near??(mine.x>W+60||mine.x<-160?.25:1),
      lv=mine.run*far,wake=clamp((S.t-SFX.startT-.45)/.6,0,1);
    sfxLoop('bikeLo','bike_loop_low',sfxLoopLv('bike_loop_low')*Math.cos(sp*Math.PI/2)*lv*wake,.8+.9*sp+.25*rv);
    sfxLoop('bikeHi','bike_loop_high',sfxLoopLv('bike_loop_high')*Math.sin(sp*Math.PI/2)*lv*wake,.78+.3*sp+.12*rv);}
  else{sfxLoop('bikeLo','bike_loop_low',0);sfxLoop('bikeHi','bike_loop_high',0);}
  const riders=bikes.filter(B=>B!==mine);let near=null,nd=1e9;for(const B of riders){const d=Math.abs(B.x-cam.x);if(d<nd){nd=d;near=B;}}
  if(near&&sfxReady('bike_rival_loop')){const road=S.arena&&S.arena.scroll?Math.max(Math.abs(S.scrollV||0),near.spd||0)*.35:0,sp=clamp((Math.abs(near.vx||0)+road)/360,0,1),far=near.x>W+60||near.x<-160?.3:1;
    sfxLoop('rival','bike_rival_loop',sfxLoopLv('bike_rival_loop')*near.run*far*(.6+.4*sp)*(riders.length>1?1.15:1),.85+.3*sp);}
  else sfxLoop('rival','bike_rival_loop',0);}
// the rails: the rumble opening up with the speed, the joints going under the wheels; the engine ticking over at the platform
function sfxRails(){const T=S.veh.find(v=>v.kind==='train'),sp=T?Math.abs(T.v||0):S.arenaKey==='tunnel'&&S.story?Math.abs(S.scrollV||0):0,k=clamp(sp/900,0,1);
  const dt=clamp(S.t-SFX.clackT,0,.1);SFX.clackT=S.t;
  sfxLoop('rail','rail_loop',sp<1?0:sfxLoopLv('rail_loop')*(.25+.75*k)*(1-.7*clamp(S.fade,0,1)),.78+.35*k,.25);
  SFX.clackD+=sp*dt;if(SFX.clackD>316){SFX.clackD-=316;if(S.soundOn&&sp>40)sfxShot('rail_clack',{g:.45+.55*k,rate:.9+.25*k});}}
function sfxHeld(){const SV=S.story,SK=SV&&SV.key,K=hero(),fadeK=1-.85*clamp(S.fade,0,1);
  // the stage's background, crossfaded from the last
  const bed=SV&&SFX_BED[SK]||null;
  if(bed!==SFX.bed&&SFX.bed)sfxLoop('bed:'+SFX.bed,SFX.bed,0,null,.6);
  SFX.bed=bed;if(bed)sfxLoop('bed:'+bed,bed,sfxLoopLv(bed)*fadeK,null,.8);
  for(const id of Object.keys(SFX.loops))if(id.startsWith('bed:')&&id!=='bed:'+bed)sfxLoop(id,SFX.loops[id].key,0,null,.6);
  // the carrier idling until the blast, then its fire
  const apc=SK==='roadblock'&&S.veh.find(v=>v.kind==='apc');
  sfxLoop('apc','apc_idle_loop',apc&&!apc.wreck?sfxLoopLv('apc_idle_loop')*(apc.x>W+200?.4:1):0,null,.2);
  const fires=SV&&S.fires&&S.fires.length?S.fires.length:0;sfxLoop('fire','fire_loop',fires?sfxLoopLv('fire_loop')*Math.min(1,.6+.25*fires)*fadeK:0,null,.6);
  // the engine of the family's train at the platform, waiting
  const T=S.veh.find(v=>v.kind==='train');sfxLoop('train','train_idle_loop',T&&SK==='platform'&&Math.abs(T.v||0)<1?sfxLoopLv('train_idle_loop')*(.35+.65*clamp(T.lamp||0,0,1))*fadeK:0,null,.4);
  // the freight lift going up out of the deep; the family's lift going down its shaft from the kitchen (S.shaft: its speed)
  const down=(SK==='shaft'||SK==='shaftfire')&&S.shaft?clamp(S.shaft.v/200,0,1):0;
  sfxLoop('freight','freight_loop',SK==='deep'&&K&&K.rideLift&&S.t-SFX.liftT>.5?sfxLoopLv('freight_loop')*fadeK:down>0?sfxLoopLv('freight_loop')*down*fadeK:0,down>0?.9+.25*down:null,.3);
  // the helicopter in its hover over the pad (after its approach), or over the Tower Road while the man in white fires, fading as it goes
  const H=(SK==='roof'||SK==='highway')&&S.veh.find(v=>v.kind==='heli'),hk=H?clamp(1-(Math.max(0,-H.x-100,H.x-W-100))/600,0,1):0;
  sfxLoop('heli','heli_loop',H&&hk>0&&S.t-SFX.heliT>4.4?sfxLoopLv('heli_loop')*fadeK*hk:0,null,.6);
  // the fall: the wind of it until he is in the hay (down the face it goes with the speed of the fall: quieter and lower as the memory
  // slows it, back to all of it before the Pit)
  const P=S.pit,th=SK==='fall'&&!!P&&!P.on,fk=th?clamp(Math.abs(S.scrollYV||0)/1800,0,1):1;
  sfxLoop('fall','fall_wind_loop',SK==='fall'&&(!P||P.stage!=='landed')?sfxLoopLv('fall_wind_loop')*(1-clamp(S.fade,0,1)*.6)*(.4+.6*fk):0,th?.78+.22*fk:1,P&&P.stage==='landed'?.25:.5);
  // and the desert in his head, as deep as the dream is; the first blow in the Pit cuts it dead
  const D=th&&P.woke==null&&typeof fallDream==='function'?fallDream():0;if(P&&P.woke!=null)sfxLoopEnd('desert',.04);else sfxLoop('desert','amb_desert_loop',D>0?sfxLoopLv('amb_desert_loop')*D:0,null,.5);}
// the arc-blade rolling back up after a fight (the scene's roll-up: f.arcRev)
function sfxRoll(){const K=hero();if(!K||!K.arcRev||K.arcRev===SFX.rev)return;if(S.t<K.arcRev.t0-.02)return;SFX.rev=K.arcRev;if(S.soundOn)sfxShot('arc_reroll');}
// footsteps: each step a man takes (f.steps, the game's own: a step put down when it finishes), by what the floor is and how long
// the stride; fight footwork scuffs
function sfxSteps(){if(!S.soundOn||!sfxCan())return;const fl=sfxFloor(),ok=sfxReady('step_'+fl),gob=sfxReady('step_goblin');if(!ok&&!gob)return;
  const vx0=cam.x-cam.viewW/2-60,vx1=cam.x+cam.viewW/2+60,quiet=S.arenaKey==='chase'||S.arenaKey==='highway'||S.arenaKey==='fall';
  for(const f of S.F){if(!f.steps)continue;let st=SFX.feet.get(f);if(!st){st={s:[null,null],a:[false,false],t:-9};SFX.feet.set(f,st);}
    const off=quiet||f.hidden||f.dead||f.downed||f.mount||f.inHeli||f.perch||f.gone||f.crashed||f.bed||(f.motor??1)<.45,g=f.beast==='goblin';
    for(let j=0;j<2;j++){const s=f.steps[j];if(!s)continue;
      if(!off&&s===st.s[j]&&st.a[j]&&!s.active&&s.to&&s.from&&S.t-st.t>.08&&(g?gob:ok)){const x=prjX(s.to.x,f.dep);
        if(x>vx0&&x<vx1){st.t=S.t;const d=Math.abs(s.to.x-s.from.x);
          sfxShot(g?'step_goblin':'step_'+fl,{g:clamp(.45+d/110,.45,1.05)*(f.beast==='lizard'?1.4:1),rate:f.beast==='lizard'?.82:1});}}
      st.s[j]=s;st.a[j]=!!s.active;}
    // a quick shuffle on the floor in a fight: a scuff now and then
    if(off||!S.game||S.game.phase!=='exchange'||S.t-(SFX.scuffT.get(f)??-9)<.9||S.t-SFX.scuffAll<.25||!sfxReady('scuff'))continue;
    for(const ix of [FTF,FTB]){const q=f.p[ix];if(q&&q.y>=f.gr(q.x)-(q.r||0)-1.5&&Math.abs((q.x-q.px)/DT)>150){SFX.scuffT.set(f,S.t);SFX.scuffAll=S.t;sfxShot('scuff',{g:.7});break;}}}}
function sfxDying(){if(!SFX.dying.length)return;const now=[];SFX.dying=SFX.dying.filter(q=>{if(S.t<q.t&&q.t-S.t<1)return true;now.push(q);return false;});
  for(const q of now){const cut=q.D.severed||SFX.voices.some(v=>v.key==='finish_neck'&&AC.currentTime-v.t0<.6);if(cut||(S.t>=SFX.diedT&&S.t-SFX.diedT<.35))continue;SFX.diedT=S.t;SFX.saidAll=S.t;SFX.said.set(q.D,S.t);
    for(const v of SFX.voices.filter(v=>v.key==='man_hurt'&&AC.currentTime-v.t0<.3))sfxCut(v);sfxShot('man_die',{rate:.94+.03*((q.D.idx||0)%5)});}}
// what the page shows decides what is loaded
function sfxSets(){const SV=S.story,key=(SV&&SV.key?'st:'+SV.key:'lab:'+S.arenaKey+':'+(S.arenaKey==='restaurant'?S.room:''))+':'+(S.F.some(f=>f.wp&&f.wp.gun)?'g':'');
  if(key===SFX.setKey)return;SFX.setKey=key;sfxWant(sfxSetFor());}
V11UI.tick.push(()=>{if(!sfxCan())return;sfxSets();sfxPump();if(SFX.bus)SFX.bus.gain.setTargetAtTime(S.soundOn?1:0,AC.currentTime,.02);
  try{sfxHeld();sfxRoll();sfxSteps();sfxDying();}catch(e){}});
// the story's moments the held sounds count from; leaving the story lets every one of them go
{const sh=S.hooks.story;S.hooks.story=(k,a)=>{sh(k,a);if(k==='quit'||k==='end'){for(const id of Object.keys(SFX.loops))sfxLoopEnd(id,.5);SFX.bed=null;}};}
// ===== SAMPLED SOUND END =====
