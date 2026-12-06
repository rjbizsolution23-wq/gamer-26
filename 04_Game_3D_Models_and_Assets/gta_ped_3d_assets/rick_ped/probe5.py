import bpy, addon_utils
addon_utils.enable("bl_ext.user_default.sollumz", default_set=True)
bpy.ops.wm.open_mainfile(filepath=r"C:\Users\ricky\projects\gta-empire\assets\rick_ped\rj_rick.blend")
for o in bpy.data.objects:
    if o.type != "MESH": continue
    lods = getattr(o, "sz_lods", None)
    info = []
    if lods:
        for p in lods.bl_rna.properties:
            if p.identifier.endswith("_mesh") or "lod" in p.identifier.lower():
                try: info.append((p.identifier, getattr(lods, p.identifier).name if getattr(lods, p.identifier) else None))
                except Exception: pass
    nw = sum(1 for v in o.data.vertices if len(v.groups))
    print("OBJ", o.name, "mesh", o.data.name, "vg", len(o.vertex_groups), "weighted", nw, "/", len(o.data.vertices), "mods", [(m.type, m.object.name if getattr(m,'object',None) else None) for m in o.modifiers], "parent", o.parent.name if o.parent else None, "lods", info[:6])
