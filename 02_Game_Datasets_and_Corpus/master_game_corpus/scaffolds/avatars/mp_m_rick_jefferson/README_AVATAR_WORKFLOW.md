# Photorealistic Avatar Ingestion Guide: mp_m_rick_jefferson
**Engineered by Rick Jefferson | RJ Business Solutions**

## 1. Creating the 3D Face & Body Scan
1. **Photogrammetry / LiDAR Scan**:
   * Use high-resolution photogrammetry (e.g. Polycam, RealityCapture, or Epic Games MetaHuman / Mesh to MetaHuman).
   * Ensure neutral facial expression, 360-degree even lighting, 4K/8K diffuse, normal, and roughness texture maps.
2. **Topology & Sizing**:
   * Scale mesh to real-world meters (e.g. 1.80m).
   * Align head pivot to (0, 0, 0) relative to neck bone.

## 2. Rigging & Bone Weighting (Blender + Sollumz Plugin)
1. Import base GTA V male skeleton (`SKEL_ROOT`).
2. Parent mesh with Automatic Weights to key vertex groups:
   * `SKEL_Head` (Head scan & face)
   * `SKEL_Neck_1`
   * `SKEL_Spine3` / `SKEL_Spine2`
   * `SKEL_L_UpperArm` / `SKEL_R_UpperArm`
   * `SKEL_L_Thigh` / `SKEL_R_Thigh`
3. Convert materials to GTA V shaders (`default.sps` or `ped.sps`) in Sollumz.

## 3. Export & Placement
Export the following 4 files into the `stream/` folder:
- `mp_m_rick_jefferson.ydd` (Drawable dictionary - 3D mesh geometry)
- `mp_m_rick_jefferson.ytd` (Texture dictionary - Diffuse/Normal/Spec DDS textures)
- `mp_m_rick_jefferson.yft` (Fragment geometry)
- `mp_m_rick_jefferson.ymt` (Ped variation metadata)

## 4. In-Game Testing
1. Add `ensure mp_m_rick_jefferson` to your `server.cfg`.
2. Type `/spawnme` in-game to switch directly to your identical avatar.
