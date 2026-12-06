import bpy, mathutils, math
from mathutils import Vector, Matrix
W = r"C:\Users\ricky\projects\gta-empire\assets\rick_ped"
bpy.ops.wm.open_mainfile(filepath=W + r"\fit.blend")
arm = bpy.data.objects["a_m_y_business_01"]; rick = bpy.data.objects["rick"]
B = lambda n: arm.matrix_world @ arm.data.bones[n].head_local
res = {}
for side, sgn in (("L", 1), ("R", -1)):
    sh, hd = B(f"SKEL_{side}_UpperArm"), B(f"SKEL_{side}_Hand")
    # rick wrist: cuff-to-hand transition = topmost skin-coloured verts on that side
    pts = [v.co for v in rick.data.vertices if sgn * v.co.x > 0.2 and -0.12 < v.co.z < 0.05]
    zs = sorted(p.z for p in pts); ztop = zs[-1] if zs else 0
    wr = [p for p in pts if p.z > ztop - 0.04]
    wc = sum(wr, Vector()) / max(len(wr), 1)
    print("SIDE", side, "shoulder", tuple(round(x,3) for x in sh), "ped hand", tuple(round(x,3) for x in hd), "rick wrist~", tuple(round(x,3) for x in wc), "n", len(pts))
    res[side] = (sh, hd, wc)
# where does each arm hang? list x extent per z band for diagnosis
for z in (0.35, 0.25, 0.15, 0.05, -0.05, -0.15):
    xs = sorted(v.co.x for v in rick.data.vertices if abs(v.co.z - z) < 0.006)
    gaps = [(round(xs[i],3), round(xs[i+1],3)) for i in range(len(xs)-1) if xs[i+1]-xs[i] > 0.02]
    print("BAND", z, round(xs[0],3), round(xs[-1],3), gaps)
