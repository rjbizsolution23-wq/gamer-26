import bpy, addon_utils
addon_utils.enable('bl_ext.user_default.sollumz', default_set=True)
p=bpy.ops.sollumz.import_assets.get_rna_type().properties['dwd_import_external_skeleton']
print('ENUM', [(i.identifier,i.description) for i in p.enum_items])
