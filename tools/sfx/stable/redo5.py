"""Round 2: the twelve he sent back, two readings of each, twelve takes a reading (ids from 101 and 121)."""
import json, zlib, math
N = {   # key: seconds, [two prompts], what it must sound like, what he heard that it must not
 "finish_through": (1, ["Knife stabbed deep into a watermelon, soft wet squelching thud, close-up", "Blade thrust into flesh, short heavy wet stab, gore sound effect, close-up"], "a blade stabbing into wet flesh, soft squelch", "a creaky wooden door hinge squeaking"),
 "thud_dirt": (1, ["Heavy body slammed onto packed earth, deep powerful bass thump, close-up", "Heavy sandbag dropped hard onto dirt ground, big deep thud with dust and grit, close-up"], "a heavy body hitting the ground hard, deep thud", "soft rustling of dry leaves"),
 "elf_dash": (1, ["Superhero super speed burst, explosive whoosh with a deep bass boom, cinematic", "Magical teleport dash, powerful fast air blast tearing past with a shimmering tail, fantasy game sound effect"], "a supernatural burst of speed, powerful fast whoosh with a bass boom", "cloth rustling"),
 "hit_bullet": (1, ["Bullet hitting flesh, single sharp wet punchy smack, close-up", "Raw slab of meat struck hard once, short sharp wet slap with a deep thump, close-up"], "a bullet impact into flesh, sharp punchy wet smack", "fabric rustling"),
 "bullet_metal": (1, ["Single bullet stopped dead by a steel plate, one short hard punchy metal clank, close-up", "Bullet deflected by a magic shield, one short hard metallic impact with a faint crystal chime, fantasy game sound effect"], "one short hard metallic impact with a faint magical chime", "chains rattling and jingling"),
 "man_hurt": (1, ["One man grunting in pain once, single short 'ugh', solo male voice, dry studio recording", "Single male hurt grunt, one man punched in the stomach, video game voice, dry"], "one man giving a single short grunt of pain", "a crowd of people groaning together"),
 "man_die": (1, ["One man's dying breath, single long falling exhale, solo male voice, dry studio recording", "Single male death cry, one man, short falling 'aagh', video game voice, dry"], "one man giving a single short dying cry", "a man stuttering and groaning repeatedly"),
 "scuff": (1, ["Single soft shoe pivot on a smooth stone floor, light quick brush and tap, close-up", "One quick leather shoe step and turn on stone, soft tap, close-up"], "a soft quick shoe step and pivot on stone", "harsh scraping and scratching"),
 "bike_rival_loop": (6, ["Motorcycle engine running at a constant high speed, smooth continuous loud roar", "Sport bike engine held at steady high rpm on a highway, continuous even drone"], "a motorcycle engine running smoothly at constant high speed", "an engine sputtering and idling roughly"),
 "debris_rattle": (2, ["Broken wooden planks and chunks of plaster falling and tumbling onto a stone floor, heavy thuds and clatter", "Splintered wood and rubble raining down after an explosion, large pieces thudding onto the floor"], "broken wood and rubble falling onto a floor", "loose coins jingling and falling"),
 "hex_shot": (2, ["Arcane energy cannon fired once, huge deep boom with a shimmering crystalline discharge and a long eerie magical tail", "Dark magic spell blast, heavy thunderous shot with crackling energy and a falling supernatural howl"], "a powerful dark magic energy blast with an eerie magical tail", "an ordinary dry gunshot"),
 "arm_tear": (2, ["Flesh slowly stretching and ripping apart, wet sinew tearing and snapping, gore sound effect, close-up", "Thick wet leather stretched tight and torn slowly, long wet rip with stretching creaks, close-up"], "wet flesh and sinew stretching and ripping apart slowly", "a short dry click"),
}
if __name__ == "__main__":
    rows = []
    for k, (s, ps, *_ ) in N.items():
        for i, p in enumerate(ps):
            loop = k.endswith("loop"); rows.append(dict(key=k, prompt=f"{p}. Length: {s + 3 if loop else s} seconds", secs=s + 3 if loop else s + 1, n=12, seed=zlib.crc32(f"ilyas5:{k}:{i}".encode()) % 2 ** 31, base=100 + 20 * i))
    json.dump(rows, open("rows5.json", "w"), indent=1); print(len(rows), sum(r["n"] for r in rows))
