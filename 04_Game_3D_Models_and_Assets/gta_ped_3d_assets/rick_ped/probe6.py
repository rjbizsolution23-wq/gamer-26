import bpy, addon_utils
addon_utils.enable("bl_ext.user_default.sollumz", default_set=True)
bpy.ops.wm.open_mainfile(filepath=r"C:\Users\ricky\projects\gta-empire\assets\rick_ped\base_business.blend")
o = bpy.data.objects["SKEL_ROOT.001"]
L = o.sz_lods
print("LODPROPS", [p.identifier for p in L.bl_rna.properties])
for p in L.bl_rna.properties:
    v = getattr(L, p.identifier, None)
    print("P", p.identifier, type(v).__name__, getattr(v, "name", v) if not isinstance(v,(int,float,str,bool)) else v)
    if hasattr(v, "__len__") and not isinstance(v, str):
        for it in v: print("   item", [ (q.identifier, getattr(it, q.identifier, None)) for q in it.bl_rna.properties if q.identifier != "rna_type"])
