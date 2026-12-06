import bpy, bmesh, os
import addon_utils; addon_utils.enable("bl_ext.user_default.sollumz", default_set=True)
W = r"C:\Users\ricky\projects\gta-empire\assets\rick_ped"
bpy.ops.wm.open_mainfile(filepath=W + r"\fit3.blend")
arm = bpy.data.objects["a_m_y_business_01"]; rick = bpy.data.objects["rick"]
dwd = [o for o in bpy.data.objects if getattr(o, "sollum_type", "") == "sollumz_drawable_dictionary"][0]
tmpl_draw = bpy.data.objects["hash_7CEAC270"]; tmpl_model = bpy.data.objects["SKEL_ROOT.001"]
tmpl_mat = tmpl_model.data.materials[0]
def img(name, path=None, size=None, color=None):
    if path:
        im = bpy.data.images.load(path); im.name = name + ".dds"
    else:
        im = bpy.data.images.new(name + ".dds", size, size, alpha=True); im.pixels = list(color) * (size * size)
        im.filepath_raw = W + "\\tex\\" + name + ".png"; im.file_format = "PNG"; im.save()
    return im
flat_n = img("rick_normal_000", size=4, color=(0.5, 0.5, 1.0, 1.0))
spec = img("rick_spec_000", size=4, color=(0.08, 0.08, 0.08, 1.0))
body_im = bpy.data.images["rick_body"]; head_im = [n.image for n in rick.data.materials[1].node_tree.nodes if n.type == "TEX_IMAGE"][0]
# split rick: head material -> head; body -> uppr (z>=-0.03) / lowr
def part(name, pred):
    o = rick.copy(); o.data = rick.data.copy(); o.name = name + "_src"; bpy.context.collection.objects.link(o)
    bm = bmesh.new(); bm.from_mesh(o.data)
    bmesh.ops.delete(bm, geom=[f for f in bm.faces if not pred(f)], context="FACES")
    bm.to_mesh(o.data); bm.free(); return o
parts = {
  "head": part("head", lambda f: f.material_index == 1),
  "uppr": part("uppr", lambda f: f.material_index == 0 and f.calc_center_median().z >= -0.03),
  "lowr": part("lowr", lambda f: f.material_index == 0 and f.calc_center_median().z < -0.03),
}
texmap = {"head": head_im, "uppr": body_im, "lowr": body_im}
for comp, src in parts.items():
    dname = f"{comp}_000_u"
    d = tmpl_draw.copy(); d.name = dname; bpy.context.collection.objects.link(d); d.parent = dwd
    m = tmpl_model.copy(); m.name = dname + ".model"; bpy.context.collection.objects.link(m); m.parent = d
    m.vertex_groups.clear()          # clear on the TEMPLATE mesh first (clearing after would wipe Rick's weights)
    m.data = src.data
    for g in sorted(src.vertex_groups, key=lambda g: g.index): m.vertex_groups.new(name=g.name)
    for lvl in ("very_high", "medium", "low", "very_low"):
        try: getattr(m.sz_lods, lvl).mesh = None
        except Exception as e: print("lod clear", lvl, e)
    try: m.sz_lods.high.mesh = src.data
    except Exception as e: print("lod high", e)
    for mod in list(m.modifiers): m.modifiers.remove(mod)
    am = m.modifiers.new("Armature", "ARMATURE"); am.object = arm
    mat = tmpl_mat.copy(); mat.name = f"{comp}_diff_000_a_uni"
    for n in mat.node_tree.nodes:
        if n.type != "TEX_IMAGE": continue
        if n.name == "DiffuseSampler":
            im = texmap[comp].copy(); im.name = f"{comp}_diff_000_a_uni.dds"; n.image = im
        elif n.name == "BumpSampler": n.image = flat_n
        elif n.name == "SpecSampler": n.image = spec
    m.data.materials.clear(); m.data.materials.append(mat)
    bpy.data.objects.remove(src)
    if len(m.data.vertices) > 20000:
        bpy.context.view_layer.objects.active = m
        dm = m.modifiers.new("dec", "DECIMATE"); dm.ratio = 18000 / len(m.data.vertices)
        m.modifiers.move(len(m.modifiers) - 1, 0)
        with bpy.context.temp_override(object=m, active_object=m, selected_objects=[m]): bpy.ops.object.modifier_apply(modifier="dec")
    me = m.data
    uvl = me.uv_layers.active; uvl.name = "UVMap 0"
    if "UVMap 1" not in me.uv_layers:
        u1 = me.uv_layers.new(name="UVMap 1")
        for i, l in enumerate(uvl.data): u1.data[i].uv = l.uv
    me.uv_layers.active = me.uv_layers["UVMap 0"]
    tm = tmpl_model.data
    for cname in ("Color 1", "Color 2"):
        val = (1.0, 1.0, 1.0, 1.0)
        if cname in tm.color_attributes:
            ca = tm.color_attributes[cname]; vals = {}
            for d_ in ca.data: k = tuple(round(c, 2) for c in d_.color); vals[k] = vals.get(k, 0) + 1
            val = max(vals, key=vals.get)
        if cname in me.color_attributes: me.color_attributes.remove(me.color_attributes[cname])
        ca2 = me.color_attributes.new(name=cname, type="BYTE_COLOR", domain="CORNER")
        for d_ in ca2.data: d_.color = val
        print("COLOR", dname, cname, val)
    # merge duplicate groups ("SKEL_X.001" -> "SKEL_X") and drop groups that aren't bones
    vg = m.vertex_groups; bones = set(b.name for b in arm.data.bones)
    base_of = {}
    for g in vg:
        bn = g.name.split(".")[0] if g.name.split(".")[0] in bones else (g.name if g.name in bones else None)
        base_of[g.index] = bn
    for bn in set(v for v in base_of.values() if v):
        if bn not in vg: vg.new(name=bn)
    acc = {}
    for v in m.data.vertices:
        w = {}
        for ge in v.groups:
            bn = base_of.get(ge.group)
            if bn and ge.weight > 0: w[bn] = w.get(bn, 0) + ge.weight
        acc[v.index] = w
    for g in list(vg):
        if g.name not in bones or "." in g.name: vg.remove(g)
    for g in list(vg): g.remove(range(len(m.data.vertices)))
    for vi, w in acc.items():
        top = sorted(w.items(), key=lambda kv: -kv[1])[:4]; s = sum(x for _, x in top) or 1
        for bn, x in top: vg[bn].add([vi], x / s, "REPLACE")
    print("GROUPS", dname, sorted(g.name for g in vg)[:30], "unweighted", sum(1 for v in m.data.vertices if not len(v.groups)))
    print("COMP", dname, len(m.data.vertices), "verts", "vg", len(m.vertex_groups), "weighted", sum(1 for v in m.data.vertices if len(v.groups)))
# drop the business ped's own drawables
dead = set()
for o in list(bpy.data.objects):
    if o.parent == dwd and o.name not in ("head_000_u", "uppr_000_u", "lowr_000_u"):
        dead.add(o); dead.update(o.children_recursive)
for o in dead: bpy.data.objects.remove(o)
if bpy.data.objects.get('rick'): bpy.data.objects.remove(bpy.data.objects['rick'])
dwd.name = "rj_rick"
bpy.ops.wm.save_as_mainfile(filepath=W + r"\rj_rick.blend")
print("REMAIN", sorted(o.name for o in bpy.data.objects))




out = W + r"\export"; os.makedirs(out, exist_ok=True)
for o in bpy.context.selected_objects: o.select_set(False)
dwd.select_set(True); bpy.context.view_layer.objects.active = dwd
r = bpy.ops.sollumz.export_assets(directory=out, use_custom_settings=True, target_formats={"NATIVE", "CWXML"}, target_versions={"GEN8"}, limit_to_selected=True, exclude_skeleton=True, export_ytds=True, export_ytds_include="SELECTED")
print("EXPORT", r)
for root, ds, fs in os.walk(out):
    for f in fs: print("OUT", os.path.join(root, f), os.path.getsize(os.path.join(root, f)))



