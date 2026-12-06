import bpy, mathutils, math
W = r"C:\Users\ricky\projects\gta-empire\assets\rick_ped"
bpy.ops.wm.open_mainfile(filepath=W + r"\base_business.blend")
arm = bpy.data.objects["a_m_y_business_01"]; b = arm.data.bones
for n in ["SKEL_L_Foot","SKEL_L_Toe0","SKEL_Head","SKEL_L_Clavicle","SKEL_L_UpperArm","SKEL_L_Forearm","SKEL_L_Hand","SKEL_L_Thigh","SKEL_L_Calf","SKEL_Neck_1","SKEL_Spine3"]:
    if n in b: print("B", n, tuple(round(v,3) for v in (arm.matrix_world @ b[n].head_local)))
head = [o for o in bpy.data.objects if o.type=="MESH" and o.parent and o.parent.name=="head_000_r"][0]
vs = [head.matrix_world @ v.co for v in head.data.vertices]
top = max(vs, key=lambda v: v.z); nose = [v for v in vs if 0.55 < v.z < 0.68]
print("HEADTOP", round(top.z,3), "nose y range", round(min(v.y for v in nose),3), round(max(v.y for v in nose),3))
allz = [ (o.matrix_world @ v.co).z for o in bpy.data.objects if o.type=="MESH" and o.name.startswith("SKEL_ROOT") for v in o.data.vertices]
print("PED z", round(min(allz),3), round(max(allz),3))
