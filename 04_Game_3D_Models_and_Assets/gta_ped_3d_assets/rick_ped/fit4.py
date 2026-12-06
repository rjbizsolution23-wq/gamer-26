import bpy, bmesh, math, os
from mathutils import Vector
import addon_utils; addon_utils.enable("bl_ext.user_default.sollumz", default_set=True)
W = r"C:\Users\ricky\projects\gta-empire\assets\rick_ped"
bpy.ops.wm.open_mainfile(filepath=W + r"\fit2.blend")
arm = bpy.data.objects["a_m_y_business_01"]; rick = bpy.data.objects["rick"]
# 1. floor plate removal
bm = bmesh.new(); bm.from_mesh(rick.data)
feet = [Vector((0.16, -0.03)), Vector((-0.16, -0.03))]
kill = [f for f in bm.faces if f.calc_center_median().z < -0.975 and min((Vector((f.calc_center_median().x, f.calc_center_median().y)) - c).length for c in feet) > 0.16]
kill += [f for f in bm.faces if f not in kill and f.calc_center_median().z < -0.80 and (abs(f.calc_center_median().x) < 0.07 or (min(v.co.x for v in f.verts) < -0.02 and max(v.co.x for v in f.verts) > 0.02))]
kill = list(set(kill))
print("PLATE faces", len(kill), "zmin", min(v.co.z for v in bm.verts))
bmesh.ops.delete(bm, geom=kill, context="FACES")
# drop tiny loose islands
bm.verts.ensure_lookup_table()
seen = set(); islands = []
for v in bm.verts:
    if v in seen: continue
    st = [v]; isl = []; seen.add(v)
    while st:
        x = st.pop(); isl.append(x)
        for e in x.link_edges:
            o = e.other_vert(x)
            if o not in seen: seen.add(o); st.append(o)
    islands.append(isl)
small = []
print("ISLANDS", len(islands), "small verts", len(small))
bmesh.ops.delete(bm, geom=small, context="VERTS")
bm.to_mesh(rick.data); bm.free()
# 2. body texture: crop atlas left half, remap UVs
mats = rick.data.materials
img_body = [n.image for n in mats[0].node_tree.nodes if n.type == "TEX_IMAGE"][0]
img_head = [n.image for n in mats[1].node_tree.nodes if n.type == "TEX_IMAGE"][0]
import numpy as np
w_, h_ = img_body.size
px = np.array(img_body.pixels[:], dtype=np.float32).reshape(h_, w_, 4)[:, : w_ // 2, :]
body_img = bpy.data.images.new("rick_body", w_ // 2, h_, alpha=True); body_img.pixels = px.ravel()
body_img.filepath_raw = W + r"\tex\rick_body.png"; body_img.file_format = "PNG"; os.makedirs(W + r"\tex", exist_ok=True); body_img.save()
img_head.filepath_raw = W + r"\tex\rick_head.png"; img_head.file_format = "PNG"; img_head.save()
uv = rick.data.uv_layers.active.data
for poly in rick.data.polygons:
    if poly.material_index == 0:
        for li in poly.loop_indices: uv[li].uv.x *= 2.0
for n in mats[0].node_tree.nodes:
    if n.type == "TEX_IMAGE": n.image = body_img
print("TEX saved", body_img.size[:], img_head.size[:])
# 3. weight hygiene: no cross-side limb weights, feet rigid to their own foot
vg = rick.vertex_groups; idx = {g.name: g.index for g in vg}
legs = ("Thigh", "Calf", "Foot", "Toe0"); arms = ("Clavicle", "UpperArm", "Forearm", "Hand")
fixed = 0
for v in rick.data.vertices:
    x, z = v.co.x, v.co.z
    for g in list(v.groups):
        n = vg[g.group].name
        if not n.startswith("SKEL_"): continue
        side = "L" if "_L_" in n else ("R" if "_R_" in n else None)
        if side is None: continue
        part = n.split("_")[-1]
        bad = False
        if part in legs and abs(x) > 0.015 and ((side == "L") != (x > 0)): bad = True
        if part in arms and abs(x) > 0.08 and ((side == "L") != (x > 0)): bad = True
        if bad: vg[g.group].remove([v.index]); fixed += 1
    if z < -0.86:
        s_ = "L" if x > 0 else "R"
        for g in list(v.groups): vg[g.group].remove([v.index])
        vg[f"SKEL_{s_}_Foot"].add([v.index], 1.0, "REPLACE")
print("WEIGHTS fixed", fixed)
bpy.context.view_layer.objects.active = rick
bpy.ops.object.vertex_group_normalize_all(lock_active=False)
bpy.ops.wm.save_as_mainfile(filepath=W + r"\fit3.blend")




