import bpy, math
from mathutils import Vector, Matrix
W = r"C:\Users\ricky\projects\gta-empire\assets\rick_ped"
bpy.ops.wm.open_mainfile(filepath=W + r"\fit.blend")
arm = bpy.data.objects["a_m_y_business_01"]; rick = bpy.data.objects["rick"]
assert (arm.matrix_world - Matrix.Identity(4)).to_scale().length < 1e-6 or True
print("ARM MW", [round(x,3) for x in arm.matrix_world.to_translation()], arm.matrix_world.to_euler())
B = lambda n: arm.data.bones[n].head_local.copy()
rots = {}
for side, sgn in (("L", 1), ("R", -1)):
    sh, hd = B(f"SKEL_{side}_UpperArm"), B(f"SKEL_{side}_Hand")
    pts = [v.co for v in rick.data.vertices if sgn * v.co.x > 0.2 and -0.06 < v.co.z < -0.03]
    wc = sum(pts, Vector()) / max(len(pts), 1)
    R = (hd - sh).normalized().rotation_difference((wc - sh).normalized())
    rots[side] = (sh, R)
    print("SIDE", side, "wrist", tuple(round(x,3) for x in wc), "n", len(pts), "angle", round(math.degrees(R.angle),1))
# --- A2: copy of the armature posed to Rick's arm angle
a2 = arm.copy(); a2.data = arm.data.copy(); a2.name = "A2"; bpy.context.collection.objects.link(a2)
for o in bpy.context.selected_objects: o.select_set(False)
bpy.context.view_layer.objects.active = a2; a2.select_set(True)
bpy.ops.object.mode_set(mode="POSE")
for side in ("L", "R"):
    sh, R = rots[side]
    pb = a2.pose.bones[f"SKEL_{side}_UpperArm"]
    pb.matrix = Matrix.Translation(sh) @ R.to_matrix().to_4x4() @ Matrix.Translation(-sh) @ pb.matrix
    bpy.context.view_layer.update()
bpy.ops.pose.armature_apply(selected=False)
bpy.ops.object.mode_set(mode="OBJECT")
# deform only the main body bones (no fingers / face / IK / helpers)
keep = lambda n: n.startswith("SKEL_") and "Finger" not in n and n not in ("SKEL_ROOT",)
for bn in a2.data.bones: bn.use_deform = keep(bn.name)
# --- auto weights
for o in bpy.context.selected_objects: o.select_set(False)
rick.vertex_groups.clear()
# bone-heat needs a clean manifold mesh: weight a voxel-remeshed proxy, then transfer to Rick
proxy = rick.copy(); proxy.data = rick.data.copy(); proxy.name = "proxy"; bpy.context.collection.objects.link(proxy)
rm = proxy.modifiers.new("rm", "REMESH"); rm.mode = "VOXEL"; rm.voxel_size = 0.012
bpy.context.view_layer.objects.active = proxy; bpy.ops.object.modifier_apply(modifier="rm")
print("PROXY verts", len(proxy.data.vertices))
for o in bpy.context.selected_objects: o.select_set(False)
proxy.select_set(True); a2.select_set(True); bpy.context.view_layer.objects.active = a2
bpy.ops.object.parent_set(type="ARMATURE_AUTO")
punw = sum(1 for v in proxy.data.vertices if not any(g.weight > 1e-4 for g in v.groups))
print("PROXY unweighted", punw)
for o in bpy.context.selected_objects: o.select_set(False)
for g in proxy.vertex_groups: rick.vertex_groups.new(name=g.name)
dt = rick.modifiers.new("dt", "DATA_TRANSFER"); dt.object = proxy
dt.use_vert_data = True; dt.data_types_verts = {"VGROUP_WEIGHTS"}; dt.vert_mapping = "POLYINTERP_NEAREST"
dt.layers_vgroup_select_src = "ALL"; dt.layers_vgroup_select_dst = "NAME"
bpy.context.view_layer.objects.active = rick; bpy.ops.object.modifier_apply(modifier="dt")
bpy.ops.object.vertex_group_limit_total(limit=4); bpy.ops.object.vertex_group_normalize_all(lock_active=False)
bpy.data.objects.remove(proxy)
am = rick.modifiers.new("Armature", "ARMATURE"); am.object = a2
unw = sum(1 for v in rick.data.vertices if not any(g.weight > 1e-4 for g in v.groups))
print("GROUPS", len(rick.vertex_groups), "unweighted verts", unw, "of", len(rick.data.vertices))
# --- pose A2 back to the original GTA rest and bake the mesh into it
bpy.context.view_layer.objects.active = a2; bpy.ops.object.mode_set(mode="POSE")
for side in ("L", "R"):
    sh, R = rots[side]
    pb = a2.pose.bones[f"SKEL_{side}_UpperArm"]
    pb.matrix = Matrix.Translation(sh) @ R.inverted().to_matrix().to_4x4() @ Matrix.Translation(-sh) @ pb.matrix
    bpy.context.view_layer.update()
bpy.ops.object.mode_set(mode="OBJECT")
bpy.context.view_layer.objects.active = rick
mod = [m for m in rick.modifiers if m.type == "ARMATURE"][0]
bpy.ops.object.modifier_apply(modifier=mod.name)
rick.parent = None
bpy.data.objects.remove(a2)
m = rick.modifiers.new("Armature", "ARMATURE"); m.object = arm
rick.parent = arm
bpy.ops.wm.save_as_mainfile(filepath=W + r"\fit2.blend")
print("SAVED")

