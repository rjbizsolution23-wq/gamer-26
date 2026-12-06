"""
RJ Master Game Engineering & Binary Intelligence System
Module 3: Neural Decompiler & Struct Synthesizer
Author: Rick Jefferson | RJ Business Solutions
"""

import re
from typing import Dict, List, Any


class StructSynthesizer:
    """Parses raw assembly memory dereferences or decompiled pseudocode offsets
    and synthesizes compilable C++ struct definitions with proper memory layout and padding.
    """

    @staticmethod
    def parse_memory_offsets(pseudocode: str) -> List[Dict[str, Any]]:
        """Finds patterns like: *(int*)(ptr + 0x20) or *(float*)(rcx + 32)"""
        # Pattern matching: *(type*)(base + offset)
        pattern = r"\*\s*\(\s*([a-zA-Z0-9_]+)\s*\*\s*\)\s*\(\s*([a-zA-Z0-9_]+)\s*\+\s*(0x[0-9a-fA-F]+|[0-9]+)\s*\)"
        matches = re.findall(pattern, pseudocode)
        
        extracted_fields = []
        for match in matches:
            type_str, base_reg, offset_raw = match
            offset = int(offset_raw, 16) if offset_raw.startswith("0x") else int(offset_raw)
            extracted_fields.append({
                "type": type_str,
                "base": base_reg,
                "offset": offset,
                "raw_offset": offset_raw
            })
        
        # Sort fields by offset
        extracted_fields.sort(key=lambda x: x["offset"])
        return extracted_fields

    @classmethod
    def synthesize_cpp_struct(cls, struct_name: str, pseudocode: str) -> str:
        """Transforms pseudocode with raw pointers into a typed C++ struct with padding."""
        fields = cls.parse_memory_offsets(pseudocode)
        if not fields:
            # Fallback if no specific offsets matched: generate structured skeleton
            return f"// No raw pointer offsets matched. Provide expressions like *(float*)(ptr + 0x20)\nstruct {struct_name} {{\n    // Insert recovered members\n}};\n"

        type_sizes = {
            "char": 1, "uint8_t": 1, "int8_t": 1, "bool": 1,
            "short": 2, "uint16_t": 2, "int16_t": 2,
            "int": 4, "uint32_t": 4, "int32_t": 4, "float": 4,
            "long": 8, "uint64_t": 8, "int64_t": 8, "double": 8, "void*": 8, "uintptr_t": 8
        }

        output = [f"// Synthesized by RJ Neural Decompiler & Struct Synthesizer", f"#pragma pack(push, 1)", f"struct {struct_name} {{"]
        current_offset = 0
        pad_idx = 0
        field_idx = 0

        for f in fields:
            target_offset = f["offset"]
            if target_offset > current_offset:
                pad_size = target_offset - current_offset
                output.append(f"    char pad_{pad_idx:04X}[0x{pad_size:X}]; // 0x{current_offset:04X}")
                pad_idx += 1
                current_offset = target_offset

            f_type = f["type"]
            f_size = type_sizes.get(f_type, 4)
            output.append(f"    {f_type} member_{target_offset:04X}; // Offset 0x{target_offset:04X} ({target_offset} bytes)")
            current_offset += f_size
            field_idx += 1

        output.append("};")
        output.append("#pragma pack(pop)")
        return "\n".join(output)


if __name__ == "__main__":
    sample_code = """
        *(float*)(this + 0x10) = 100.0f; // health
        *(float*)(this + 0x14) = 50.0f;  // armor
        *(int*)(this + 0x28) = 1;        // team_id
        *(void**)(this + 0x40) = pWeapon; // weapon_ptr
    """
    synth = StructSynthesizer()
    print(synth.synthesize_cpp_struct("PlayerEntity", sample_code))
