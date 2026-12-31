# The service hallway, the security office and the Aria Duet

On `claude/ballroom-guests`, with the masked ball itself not on main yet. Made from his nine pictures and passed on 31 December 2026 ("Looks good, this should all be merged into the ballroom branch"). What was taken from each picture: [the art notes](../art/README.md), "The service hallway", "The security office", "The Aria Duet". How the pictures are rendered: [their own page](../art/hallway/README.md). Who stands where, and the state: [the ballroom's contract](../briefs/ballroom-contract.md), "The service wing".

## The two rooms

- **They are pictures** (`envx/art_service.js`, 11 of them), drawn by `pictured` in `envx/env_service.js`. The hallway is one, the office another laid over its left end and cut along the wall between them. The desk, the rune charge and each slab of cover are pictures of their own, since people go before and behind them, or they are taken.
- **What moves is drawn by the page**: the monitors' flicker, the couples behind the glass, the door, the cover out of the walls, the light in the case's lock, its lid.
- **The case and the desk each have a finer picture**, for the close shot that opens their scenes. A shot may come that close only with `near` (`S.camCut`, sk_storyui.js), and only on a thing, never on people.
- **He stands beside what he looks at**, to its left at the case and to its right at the desk (`WING.at`). In front of it he hides it.
- **The guard sits at d 130, not in his chair at 142**: his arms are drawn behind the desk's picture, and that is where they come to rest on its edge.

## The pistols

- `aria(0)` is the one for his right hand, `aria(1)` for his left (`spike/three/ariaduet.js`): the same gun in a mirror, but for the note on the staff. Nothing else in the game makes them. In his hands, and in the holsters, they are `duo.js`'s; on the floor `fallen.js`'s; in the case `THREED.pistol`.
- **The slide is a part of its own** (`slide: true` in the parts guns.js takes). `slideAt(seconds since that gun fired)` says how far back it stands: all the way in .028 s, held to .07, home by .20.
- **Each gun has its own time**, `F.duetAt` (0 the right, 1 the left), set by `fireShot` in sk_ballfight.js. The left fires first and they take turns. A jam moves nothing.
- **Empty, the slides stay shut.** A real one locks open, and that would give away the scene where both run dry before he knows it.
- **Drawn large and turned**, give `THREED.pistol` a `gap` of about 6, or the lines between its parts run into blots.

## What the checks hold

`threepage`, "the security office and the Aria Duet": all the pictures load; the case has both pistols in it in 3D till he takes them, and then none; a double tap goes left and then right, each slide runs back and comes home, and nobody in the hallway is painted. The look review does not cover the two rooms.

## Still open

- No phone has timed either room, nor the case, which draws two 3D pistols more while it is in view.
- Where the 3D cannot be had, he is painted with the Guardian Nine, and the pistols in the case are two plain shapes.
- The monitors show the ball as it was before the band and the bodyguards were made (`docs/art/hallway/feeds/`; `tex.py` puts them in).
- The rifle rack is empty on purpose. Who took the rifles is not said.
