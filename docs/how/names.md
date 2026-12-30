# Names and money

**Names (since V47).** The names and the spoken lines through the roof follow the user's Veil synopsis (Oct 21): Kael is Ilyas on
screen, Vargo Qadir, Vosk Ixet, Mara Amri, the lobby's Varn Doran, Halloran Hallowell (the executive is `'Mr. Hallowell'`, the tower
Hallowell Tower). The code keeps Kael as its own word for the hero (`hero()`, KaelLook, STORY_KAEL, the design keys `sig:Kael` and
`house:Kael:`, and Kael in HOUSE and SIGKEY), so comments still say Kael. Whatever is shown, or compared with a fighter's name, uses
`HERO_NAME` (sk_core.js), FOE_NAMES, FOE3_NAMES, ALLY_NAME, EXEC.name. Tables keyed by the shown name: sk_cast.js's bodies and stands (STANDS, where the hero's entry is `Kael`),
ARMS.sig (sk_arms.js), CAST (sk_castui.js), HOUSE and SIGKEY (sk_armsui.js). The guns carry Veil makes: the Veskar VS-8 Scour, the
Hallowell Guardian Nine, the Hallowell Skyline PDX, and the Maben Register pistol on the roof. The lines are the `speak()` calls in
sk_story.js and FIN_LINES in sk_finale.js, and the fall's thoughts are FALL_LINES (the synopsis's twelve, since V48; the bar he lands
on is the Sump, its sign THE SUMP). The lines in play order: `node uiwork/names_lines.js <outdir> [w h] [regex]` (shots of the box for lines matching the regex). The checks compare
against shown names too (logs, popups, hooks that record `f.name`, the Fighters panel, sorted name lists): a rename touches
sk_react_test.js, sk_teamtest_body.js, sk_cast_page.js, sk_arms_page.js, sk_v12finale_test.js and others; grep them all.

**Iyla and Brask (since V127).** They had been each other until 24 December 2026, when the user put it right: Iyla is the tall woman in
the violet coat with the spear Reservation, Qadir's second; Brask the small man with the dagger Corkscrew. Their lines and voices stayed
with their names. Each named fighter in the story carries `color`, the accent of their own clothes (sk_castui.js, `elfCol`), so a name
on a plate, in the turn order or over a line is in the colour its owner wears; a fighter without one takes FOE_COLORS by his place.

**Steeliea (since V150)** is Steeliea Razorgrove: `Steeliea` in the code and wherever her name is shown. **Tuiolet (since V152)** is Tuiolet Hallowell, Mr. Hallowell's granddaughter, a main character and an antagonist (he named her on 29 December 2026; until then the woman in violet): `Tuiolet` in the code.

**Dozo and Domo** (`claude/ballroom`, no version yet) are Tuiolet's two machines, her bodyguards and enforcers: Dozo has the long blade, Domo the glaive. `Dozo` and `Domo` in the code and on
screen; the files that make them are still `chaperone*.js`. The names are Japanese for please and thank you, and the game never says so (his word, 30 December 2026).

**Non Cado (since V151)** is Steeliea's knife, the author's own (figures-3d.md). Cut into one face of it is Non Cado (I do not fall), into the
other Gratiam Teneo (I hold grace). `crew:noncado` in the code, Non Cado on her card.

**Money (since V96).** The Pit's prices, the purse and Nim's line are in copper bits, the Crown's small money (the lore's coins are
chimes gold, rings silver, bits copper, Book XI.6; the user's lore repo filed this game as rulings LN1 to LN11 on Nov 6). The code
keeps coin as its word for them (STALLS' `coin:`, PURSE.coin, the errand's `E.coin`, the shop's pay `'coin'`), so a save goes on
working; only the words shown say bits: the shop's buttons ("3 bits", "1 bit"), the purse ("Bits 12 · Chits 3") in the shop and
the menu, "Not enough bits", and Nim's "Valve’s two bits. For you, three." `act1page` checks the purse and the line. Coin as plain
money (a coin dropped in a tin cup) is the lore's own word and stays.
