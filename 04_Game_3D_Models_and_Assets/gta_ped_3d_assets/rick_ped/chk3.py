import bpy, math, sys
from mathutils import Vector, Euler
W = r"C:\Users\ricky\projects\gta-empire\assets\rick_ped"
bpy.ops.wm.open_mainfile(filepath=W + r"\fit3.blend")
arm = bpy.data.objects["a_m_y_business_01"]; rick = bpy.data.objects["rick"]
for o in bpy.data.objects:
    if o.type == "MESH" and o != rick: o.hide_render = True
sc = bpy.context.scene
sc.render.engine = "BLENDER_WORKBENCH"; sc.display.shading.light = "STUDIO"; sc.display.shading.color_type = "TEXTURE"
sc.render.resolution_x = 700; sc.render.resolution_y = 1000; sc.render.film_transparent = False
sc.world = sc.world or bpy.data.worlds.new("w")
cam = bpy.data.objects.new("cam", bpy.data.cameras.new("cam")); sc.collection.objects.link(cam); sc.camera = cam
cam.data.type = "ORTHO"; cam.data.ortho_scale = 2.1
def shot(name, pos, rot):
    cam.location = pos; cam.rotation_euler = rot
    sc.render.filepath = W + "\\" + name; bpy.ops.render.render(write_still=True)
def views(tag):
    shot(tag + "_front.png", (0, -5, -0.07), (math.radians(90), 0, 0))
    shot(tag + "_side.png", (5, 0, -0.07), (math.radians(90), 0, math.radians(90)))
views("chk_rest")
# test pose: left arm up, right arm forward, walking legs, head turn
pb = arm.pose.bones
def rot(n, x=0, y=0, z=0):
    p = pb[n]; p.rotation_mode = "XYZ"; p.rotation_euler = Euler((math.radians(x), math.radians(y), math.radians(z)))
rot("SKEL_L_UpperArm", 0, 0, 0); 
# rotate in armature space via matrix for predictability
from mathutils import Matrix
def wrot(n, axis, deg):
    p = pb[n]; h = arm.data.bones[n].head_local
    p.matrix = Matrix.Translation(h) @ Matrix.Rotation(math.radians(deg), 4, axis) @ Matrix.Translation(-h) @ p.matrix
    bpy.context.view_layer.update()
wrot("SKEL_L_UpperArm", "Y", -60)
wrot("SKEL_R_Forearm", "X", -70)
wrot("SKEL_L_Thigh", "X", -35); wrot("SKEL_R_Thigh", "X", 25); wrot("SKEL_L_Calf", "X", 40)
wrot("SKEL_Head", "Z", 30)
views("chk_pose")
print("RENDERED")

