import bpy, sys
d = r"C:\Users\ricky\projects\gta-empire\assets\gta_base\a_m_y_business_01"
bpy.ops.wm.read_factory_settings(use_empty=True)
import addon_utils; addon_utils.enable("bl_ext.user_default.sollumz", default_set=True)
op = bpy.ops.sollumz.import_assets
print("PROPS", [p.identifier for p in op.get_rna_type().properties])
prefs = bpy.context.preferences.addons["bl_ext.user_default.sollumz"].preferences
print("PREFS", [p.identifier for p in prefs.bl_rna.properties][:60])
