import bpy, addon_utils
addon_utils.enable("bl_ext.user_default.sollumz", default_set=True)
bpy.ops.wm.open_mainfile(filepath=r"C:\Users\ricky\projects\gta-empire\assets\rick_ped\fit2.blend")
op = bpy.ops.sollumz.export_assets
print("EXPPROPS", [p.identifier for p in op.get_rna_type().properties])
prefs = bpy.context.preferences.addons["bl_ext.user_default.sollumz"].preferences
es = prefs.export_settings
print("EXPSET", {p.identifier: getattr(es, p.identifier) for p in es.bl_rna.properties if p.identifier != "rna_type"})
up = bpy.data.objects["SKEL_ROOT.001"]
print("UPPR mat", [(m.name, getattr(m, "shader_properties", None) and m.shader_properties.filename) for m in up.data.materials])
mat = up.data.materials[0]
for n in mat.node_tree.nodes:
    if n.type == "TEX_IMAGE": print("TEXNODE", n.name, n.image.name if n.image else None, getattr(n, "texture_properties", None) and n.texture_properties.embedded)
print("DRAWABLE props", [p.identifier for p in bpy.data.objects["hash_7CEAC270"].drawable_properties.bl_rna.properties][:30])
rick = bpy.data.objects["rick"]; print("RICK mats", [(m.name, [n.image.size[:] for n in m.node_tree.nodes if n.type=="TEX_IMAGE" and n.image]) for m in rick.data.materials])
import collections; print("RICK minz", min(v.co.z for v in rick.data.vertices))
