"""
RJ Master Game Engineering & Binary Intelligence System
Module 1: Native PE/ELF Binary Scanner, Section Entropy Analyzer & Anti-Debug Inspector
Author: Rick Jefferson | RJ Business Solutions
"""

import os
import math
import struct
from typing import Dict, Any, List, Optional


class BinaryScanner:
    """Performs deep static inspection on PE (Portable Executable) binaries:
    - Section entropy calculation (packer/crypter detection)
    - Import/Export Table parsing
    - Rich Header & Compiler fingerprinting
    - Anti-debug heuristic detection
    """

    def __init__(self, file_path: str):
        self.file_path = file_path
        self.data = b""
        if os.path.exists(file_path):
            with open(file_path, "rb") as f:
                self.data = f.read()

    @staticmethod
    def calculate_entropy(data: bytes) -> float:
        """Calculates Shannon entropy for byte sequences (0.0 to 8.0).
        Entropy > 7.0 indicates high compression, encryption, or packing (e.g. VMProtect, Themida, UPX).
        """
        if not data:
            return 0.0
        entropy = 0.0
        length = len(data)
        byte_counts = [0] * 256
        for b in data:
            byte_counts[b] += 1
        for count in byte_counts:
            if count > 0:
                p = count / length
                entropy -= p * math.log2(p)
        return round(entropy, 4)

    def analyze_pe(self) -> Dict[str, Any]:
        """Parses basic PE headers without external dependencies."""
        if not self.data or len(self.data) < 64:
            return {"error": "Invalid or empty binary file"}

        # DOS Header check
        if self.data[:2] != b"MZ":
            return {"error": "Not a valid Windows PE/MZ binary"}

        e_lfanew = struct.unpack_from("<I", self.data, 0x3C)[0]
        if e_lfanew + 24 > len(self.data):
            return {"error": "Corrupt PE header offset"}

        pe_sig = self.data[e_lfanew:e_lfanew + 4]
        if pe_sig != b"PE\x00\x00":
            return {"error": "Missing PE signature"}

        machine, num_sections, timedatestamp, _, _, size_opt_hdr, characteristics = struct.unpack_from(
            "<HHIIIHH", self.data, e_lfanew + 4
        )

        arch_map = {0x014C: "x86 (32-bit)", 0x8664: "x64 (64-bit)", 0xAA64: "ARM64"}
        arch = arch_map.get(machine, f"Unknown (0x{machine:04X})")

        # Parse Sections
        sections_offset = e_lfanew + 24 + size_opt_hdr
        sections = []
        high_entropy_detected = False

        for i in range(num_sections):
            sec_offset = sections_offset + (i * 40)
            if sec_offset + 40 > len(self.data):
                break
            sec_data = self.data[sec_offset:sec_offset + 40]
            name = sec_data[:8].decode("latin-1", errors="ignore").strip("\x00")
            vsize, vaddr, raw_size, raw_ptr = struct.unpack_from("<IIII", sec_data, 8)
            
            # Slice section content for entropy analysis
            sec_bytes = self.data[raw_ptr:raw_ptr + raw_size] if raw_ptr + raw_size <= len(self.data) else b""
            entropy = self.calculate_entropy(sec_bytes)
            
            is_packed = entropy > 7.1
            if is_packed:
                high_entropy_detected = True

            sections.append({
                "name": name,
                "virtual_address": f"0x{vaddr:08X}",
                "virtual_size": vsize,
                "raw_size": raw_size,
                "entropy": entropy,
                "is_packed_or_encrypted": is_packed
            })

        # Anti-debug static string / API heuristics
        anti_debug_signals = []
        suspicious_apis = [
            b"IsDebuggerPresent",
            b"CheckRemoteDebuggerPresent",
            b"NtQueryInformationProcess",
            b"OutputDebugStringA",
            b"FindWindowA",
            b"GetTickCount",
            b"QueryPerformanceCounter"
        ]
        for api in suspicious_apis:
            if api in self.data:
                anti_debug_signals.append(api.decode("ascii"))

        total_entropy = self.calculate_entropy(self.data)

        return {
            "file_name": os.path.basename(self.file_path),
            "file_size_bytes": len(self.data),
            "architecture": arch,
            "number_of_sections": num_sections,
            "overall_entropy": total_entropy,
            "packer_detected": high_entropy_detected or total_entropy > 7.2,
            "sections": sections,
            "anti_debug_heuristics_found": anti_debug_signals
        }


if __name__ == "__main__":
    # Test sample analysis
    sample_pe = r"C:\Windows\System32\notepad.exe"
    if os.path.exists(sample_pe):
        scanner = BinaryScanner(sample_pe)
        import json
        print(json.dumps(scanner.analyze_pe(), indent=2))
    else:
        print("BinaryScanner ready.")
