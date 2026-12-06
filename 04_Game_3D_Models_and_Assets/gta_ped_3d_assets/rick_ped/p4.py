import bpy
bpy.ops.wm.open_mainfile(filepath=r'C:\Users\ricky\projects\gta-empire\assets\rick_ped\fit3.blend')
for o in bpy.data.objects: print('O', o.name, o.type, getattr(o,'sollum_type',''), 'parent=', o.parent.name if o.parent else None)
