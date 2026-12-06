import bpy, mathutils, math
W = r"C:\Users\ricky\projects\gta-empire\assets\rick_ped"
bpy.ops.wm.open_mainfile(filepath=W + r"\base_business.blend")
before = set(bpy.data.objects)
bpy.ops.import_scene.gltf(filepath=W + r"\rick_v4.glb")
new = [o for o in bpy.data.objects if o not in before and o.type == "MESH"]
for o in new: o.select_set(True)
bpy.context.view_layer.objects.active = new[0]
bpy.ops.object.parent_clear(type="CLEAR_KEEP_TRANSFORM")
bpy.ops.object.join(); rick = bpy.context.view_layer.objects.active; rick.name = "rick"
bpy.ops.object.transform_apply(location=True, rotation=True, scale=True)
bpy.ops.object.mode_set(mode='EDIT'); bpy.ops.mesh.select_all(action='SELECT'); bpy.ops.mesh.remove_doubles(threshold=0.00001); bpy.ops.mesh.normals_make_consistent(inside=False); bpy.ops.object.mode_set(mode='OBJECT'); bpy.ops.object.shade_smooth()
vs = [v.co for v in rick.data.vertices]
zmin = min(v.z for v in vs); zmax = max(v.z for v in vs)
s = 1.866 / (zmax - zmin)
cx = (min(v.x for v in vs) + max(v.x for v in vs)) / 2
for v in rick.data.vertices:
    v.co.x = (v.co.x - cx) * s; v.co.y = v.co.y * s; v.co.z = (v.co.z - zmin) * s - 1.004
# centre torso depth on the pelvis bone
arm = bpy.data.objects["a_m_y_business_01"]
pel = arm.matrix_world @ arm.data.bones["SKEL_Pelvis"].head_local
band = [v.co for v in rick.data.vertices if abs(v.co.z - pel.z) < 0.04]
cy = (min(c.y for c in band) + max(c.y for c in band)) / 2
for v in rick.data.vertices: v.co.y += (pel.y - cy)
print("RICK dims", tuple(round(x,3) for x in rick.dimensions))
# report widths at joint heights for rick vs ped meshes
ped = [o for o in bpy.data.objects if o.type=="MESH" and o.name.startswith("SKEL_ROOT") and o.parent and o.parent.name in ("hash_7CEAC270","hash_90C29132","head_000_r")]
def xr(obj_list, z, mine):
    pts = []
    for o in obj_list:
        for v in o.data.vertices:
            w = o.matrix_world @ v.co
            if abs(w.z - z) < 0.01: pts.append(w.x)
    return (round(min(pts),3), round(max(pts),3)) if pts else None
for nm in ["SKEL_L_UpperArm","SKEL_L_Forearm","SKEL_L_Hand","SKEL_Pelvis","SKEL_L_Calf","SKEL_Head"]:
    z = (arm.matrix_world @ arm.data.bones[nm].head_local).z
    print("Z", nm, round(z,3), "rick x", xr([rick], z, 1), "ped x", xr(ped, z, 0))
bpy.ops.wm.save_as_mainfile(filepath=W + r"\fit.blend")

