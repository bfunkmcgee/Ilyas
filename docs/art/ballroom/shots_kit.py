# shots_kit.py: for a look from any other side than the page's the room is not to lean
import bpy, kit
def unshear():
    # for a look from any other side the room is not to lean
    for o in bpy.context.scene.objects:
        if o.type == 'MESH': o.matrix_parent_inverse = kit.SHEAR.inverted() @ o.matrix_parent_inverse
        elif o.type == 'LIGHT': o.location.x -= .2 * o.location.y
    bpy.context.view_layer.update()
