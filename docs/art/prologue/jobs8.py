# the surfaces the filmed (3D) scenes are made of: flat pictures, seen square on, evenly lit, each to be made to run on from itself (pack3.py)
import json
F='A flat photograph taken square on, filling the whole frame edge to edge: %s. Even soft light with no shadows falling across it, sharp fine detail, the same all over. Surface texture reference. No text, no objects, no people.'
A='A photograph taken from straight above, looking down at the ground, filling the whole frame edge to edge: %s. Even soft light, sharp fine detail, the same all over. Surface texture reference. No text, no objects, no people.'
T=[('s_cream',F%'an old underground station wall of cream glazed ceramic tiles, small oblong tiles in running bond, about twelve across, crackled yellowed glaze, dark dirty joints, brown water stains, a few chipped'),
('s_green',F%'an old underground station wall of deep emerald green glazed ceramic tiles, small oblong tiles in running bond, about twelve across, worn glaze with soft shine, black dirty joints, grime'),
('s_hex',A%'an old station floor of small six-sided mosaic tiles, dark grey with a few black ones, wet and dirty, black joints, scuffed'),
('s_stone',F%'dark grey cast stone, old, stained and pitted, soot and damp in it'),
('s_iron',F%'a steel plate with old black-green paint, scratched and worn to bare metal in places, small rust blooms, greasy'),
('s_wood',F%'old dark timber boards laid side by side running from left to right, eight boards, split worn grain, nail heads, dirt in the gaps'),
('s_ballast',A%'dark railway ballast, crushed grey stone, oily and damp'),
('s_tread',A%'a steel floor plate with a raised diamond tread, dark, wet, worn bright on the ridges, scratched, a little rust'),
('s_brass',F%'an old brass sheet, tarnished brown and gold, fine brushed scratches, worn'),
('s_enamel',F%'dark green enamelled steel panel of an old locomotive, glossy, oily, fine scratches, small chips to rust'),
('c_road',A%'a dry farm track of packed pale earth, two smooth worn wheel ruts running from left to right across the frame, a thin rib of dry grass between them, small stones and dust, crumbled edges'),
('c_grass',A%'rough dry wild grass at the end of summer, straw gold and brown, matted, some earth showing'),
('c_wheat',A%'a field of ripe wheat, dense golden ears in fine rows running from left to right'),
('c_plough',A%'freshly ploughed dark brown soil in straight furrows running from left to right, about eight furrows, clods'),
('c_stubble',A%'a harvested field of cut wheat stubble in straight rows running from left to right, about twelve rows, pale straw on brown earth'),
('l_nero',F%'a polished slab of black portoro marble with fine branching veins of gold and white'),
('l_floor',F%'a polished slab of dark warm grey marble with faint paler clouds and thin veins'),
('l_walnut',F%'a lacquered panel of dark walnut veneer with fine upright figured grain'),
('l_velvet',F%'mustard gold velvet upholstery cloth, soft worn nap'),
('l_onyx',F%'a slab of golden honey onyx lit from behind, glowing, with cloudy bands and thin dark veins'),
('r_deck',A%'a flat roof paved with large dark slate slabs in running bond, wet with rain, thin joints, small puddles'),
('p_tin',F%'a wall of rusted corrugated iron sheets patched together, brown and dark grey, streaked'),
('f_sand',A%'fine desert sand with small wind ripples running across the frame, ochre'),
]
J=[{'out':f'gen/{n}.png','prompt':p,'w':704,'h':704,'seed':41+i} for i,(n,p) in enumerate(T)]
json.dump(J,open('gen/j8.json','w'),indent=1);print(len(J))
