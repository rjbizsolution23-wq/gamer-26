import io, os, struct, sys
from PIL import Image
W = r"C:\Users\ricky\projects\gta-empire\assets\rick_ped"
out = os.path.join(W, "export", "rj_rick"); os.makedirs(out, exist_ok=True)
def dds(img, path, fmt="DXT1"):
    img = img.convert("RGBA"); w, h = img.size; levels = []; header = None
    while True:
        b = io.BytesIO(); img.resize((w, h), Image.LANCZOS).save(b, "DDS", pixel_format=fmt); raw = b.getvalue()
        if header is None: header = bytearray(raw[:128])
        levels.append(raw[128:])
        if w <= 4 or h <= 4: break
        w //= 2; h //= 2
    struct.pack_into("<I", header, 8, struct.unpack_from("<I", header, 8)[0] | 0x20000)
    struct.pack_into("<I", header, 28, len(levels))
    struct.pack_into("<I", header, 108, struct.unpack_from("<I", header, 108)[0] | 0x400008)
    open(path, "wb").write(bytes(header) + b"".join(levels)); return len(levels)
body = Image.open(os.path.join(W, "tex", "rick_body.png")); head = Image.open(os.path.join(W, "tex", "rick_head.png"))
if body.size[0] > 2048: body = body.convert("RGB").resize((2048, 2048), Image.LANCZOS) #bodysize
items = []
def add(name, img, usage, fmt="DXT1"):
    n = dds(img, os.path.join(out, name + ".dds"), fmt); items.append((name, img.size, n, usage, fmt)); print("DDS", name, img.size, n)
add("head_diff_000_a_uni", head, "DIFFUSE"); add("uppr_diff_000_a_uni", body, "DIFFUSE"); add("lowr_diff_000_a_uni", body, "DIFFUSE")
add("rick_body", body, "DIFFUSE"); add("rick_head", head, "DIFFUSE")
flat = Image.new("RGB", (16, 16), (128, 128, 255)); dark = Image.new("RGB", (16, 16), (20, 20, 20))
for c in ("head", "uppr", "lowr"):
    add(f"{c}_normal_000", flat, "BUMP"); add(f"{c}_spec_000", dark, "SPECULAR")
add("rick_normal_000", flat, "BUMP"); add("rick_spec_000", dark, "SPECULAR")
x = ['<?xml version="1.0" encoding="UTF-8"?>', "<TextureDictionary>"]
for name, (w, h), n, usage, fmt in items:
    x += [" <Item>", f"  <Name>{name}</Name>", '  <Unk32 value="128" />', f"  <Usage>{usage}</Usage>", "  <UsageFlags>UNK24</UsageFlags>",
          '  <ExtraFlags value="0" />', f'  <Width value="{w}" />', f'  <Height value="{h}" />', f'  <MipLevels value="{n}" />',
          f"  <Format>D3DFMT_{fmt}</Format>", f"  <FileName>{name}.dds</FileName>", " </Item>"]
x.append("</TextureDictionary>")
open(os.path.join(W, "export", "rj_rick.ytd.xml"), "w").write("\n".join(x)); print("YTD XML ok")


