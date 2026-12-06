import bpy, sys, mathutils
d = r"C:\Users\ricky\projects\gta-empire\assets\gta_base\a_m_y_business_01"
bpy.ops.wm.read_factory_settings(use_empty=True)
import addon_utils; addon_utils.enable("bl_ext.user_default.sollumz", default_set=True)



r = bpy.ops.sollumz.import_assets(directory=d, files=[{"name": "a_m_y_business_01.ydd.xml"}], use_custom_settings=True, dwd_import_external_skeleton="FROM_DIR")
for o in bpy.data.objects:
    if o.type != "MESH": continue
    bb = [o.matrix_world @ mathutils.Vector(c) for c in o.bound_box]
    zs = [v.z for v in bb]
    mods = [m.type + ":" + (m.object.name if getattr(m, "object", None) else "") for m in o.modifiers]
    print("MESH", o.name, "drawable=", o.parent.name if o.parent else None, "verts", len(o.data.vertices), "groups", len(o.vertex_groups), "z", round(min(zs),3), round(max(zs),3), mods, [m.name for m in o.data.materials][:3])
arm = [o for o in bpy.data.objects if o.type=="ARMATURE"][0]; print("ARM", arm.name); b = arm.data.bones
print("BONES", len(b), [x.name for x in b][:40])
for n in ["SKEL_L_UpperArm","SKEL_L_Forearm","SKEL_L_Hand","SKEL_Head","SKEL_L_Foot","SKEL_Pelvis"]:
    if n in b: print("B", n, tuple(round(v,3) for v in (arm.matrix_world @ b[n].head_local)), tuple(round(v,3) for v in (arm.matrix_world @ b[n].tail_local)))
bpy.ops.wm.save_as_mainfile(filepath=w + r"\base_business.blend") if False else bpy.ops.wm.save_as_mainfile(filepath=r"C:\Users\ricky\projects\gta-empire\assets\rick_ped\base_business.blend")

