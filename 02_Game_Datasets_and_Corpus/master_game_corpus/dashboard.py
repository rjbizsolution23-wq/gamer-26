"""
RJ Master Game Engineering & Binary Intelligence System
Module 6: Interactive Web Dashboard & Mission Control
Author: Rick Jefferson | RJ Business Solutions
"""

import os
import json
import urllib.parse
from http.server import HTTPServer, BaseHTTPRequestHandler
from binary_scanner import BinaryScanner
from mod_scaffolder import ModScaffolder
from neural_decompiler import StructSynthesizer
from packet_dissector import PacketDissectorGenerator
from rag_engine import AcademicRAGEngine
from avatar_pipeline import AvatarPedPipeline
from orchestrator import MasterOrchestrator

PORT = 8899
BASE_DIR = os.path.dirname(os.path.abspath(__file__))
rag = AcademicRAGEngine()
orchestrator = MasterOrchestrator()

HTML_PAGE = """<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <title>RJ Game Engineering & Binary Intelligence Mission Control</title>
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <script src="https://cdn.tailwindcss.com"></script>
    <style>
        body { background-color: #0b1120; color: #f8fbff; font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif; }
        .cyber-card { background: rgba(15, 23, 42, 0.85); border: 1px solid rgba(14, 165, 233, 0.3); box-shadow: 0 4px 20px rgba(0, 0, 0, 0.5); }
        .cyber-tab-active { border-bottom: 2px solid #0ea5e9; color: #38bdf8; }
        .code-box { background: #030712; border: 1px solid #1f2937; color: #38bdf8; font-family: monospace; }
    </style>
</head>
<body class="p-6">
    <div class="max-w-7xl mx-auto space-y-6">
        <!-- Header -->
        <div class="flex items-center justify-between cyber-card p-6 rounded-xl border border-sky-500/40">
            <div>
                <h1 class="text-3xl font-extrabold text-white tracking-wide flex items-center gap-3">
                    <span class="text-sky-400">⚡ RJ MASTER</span> Game & Binary Intelligence Engine
                </h1>
                <p class="text-slate-400 text-sm mt-1">Autonomous Multi-Agent Lifecycle Suite | Architected by Rick Jefferson (RJ Business Solutions)</p>
            </div>
            <div class="flex gap-2">
                <span class="px-3 py-1 bg-sky-500/10 border border-sky-500/30 text-sky-400 text-xs rounded-full font-mono">PORT 8899</span>
                <span class="px-3 py-1 bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs rounded-full font-mono">5 PILLARS ACTIVE</span>
            </div>
        </div>

        <!-- Navigation Tabs -->
        <div class="flex space-x-6 border-b border-slate-800 text-sm font-semibold">
            <button onclick="switchTab('scanner')" id="tab-scanner" class="pb-3 cyber-tab-active">PE Binary Scanner</button>
            <button onclick="switchTab('orchestrator')" id="tab-orchestrator" class="pb-3 text-slate-400">Code Generators</button>
            <button onclick="switchTab('scaffolder')" id="tab-scaffolder" class="pb-3 text-slate-400">Mod Scaffolders</button>
            <button onclick="switchTab('avatar')" id="tab-avatar" class="pb-3 text-slate-400">3D Avatar / Ped Studio</button>
            <button onclick="switchTab('structsynth')" id="tab-structsynth" class="pb-3 text-slate-400">Neural Struct Synth</button>
            <button onclick="switchTab('packets')" id="tab-packets" class="pb-3 text-slate-400">Wireshark Dissectors</button>
            <button onclick="switchTab('research')" id="tab-research" class="pb-3 text-slate-400">Academic RAG</button>
        </div>

        <!-- Tab 1: Binary Scanner -->
        <div id="view-scanner" class="cyber-card p-6 rounded-xl space-y-4">
            <h2 class="text-xl font-bold text-sky-400">Native PE Binary & Entropy Inspector</h2>
            <div class="flex gap-4">
                <input id="scan-path" type="text" value="C:\\Windows\\System32\\notepad.exe" class="flex-1 bg-slate-900 border border-slate-700 px-4 py-2 rounded text-white font-mono text-sm" placeholder="Enter absolute binary path (.exe / .dll)">
                <button onclick="runBinaryScan()" class="bg-sky-600 hover:bg-sky-500 px-6 py-2 rounded font-bold text-white transition">Inspect Binary</button>
            </div>
            <pre id="scan-results" class="code-box p-4 rounded-lg overflow-x-auto text-xs max-h-96">Ready to inspect binary.</pre>
        </div>

        <!-- Tab: 3D Avatar / Ped Studio -->
        <div id="view-avatar" class="cyber-card p-6 rounded-xl space-y-4 hidden">
            <h2 class="text-xl font-bold text-sky-400">Photorealistic Avatar & Custom Ped Studio</h2>
            <p class="text-xs text-slate-400">Package real-world 3D scans / photogrammetry into complete in-game ped addons with automatic rigging guides and /spawnme commands.</p>
            <div class="flex gap-4">
                <input id="avatar-name" type="text" value="mp_m_rick_jefferson" class="flex-1 bg-slate-900 border border-slate-700 px-4 py-2 rounded text-white font-mono text-sm" placeholder="Enter avatar model name (e.g. mp_m_rick_jefferson)">
                <button onclick="generateAvatarPackage()" class="bg-sky-600 hover:bg-sky-500 px-6 py-2 rounded font-bold text-white transition">Generate Ped Package</button>
            </div>
            <pre id="avatar-output" class="code-box p-4 rounded-lg overflow-x-auto text-xs max-h-96">Awaiting avatar name.</pre>
        </div>

        <!-- Tab 2: Code Generators -->
        <div id="view-orchestrator" class="cyber-card p-6 rounded-xl space-y-4 hidden">
            <h2 class="text-xl font-bold text-sky-400">Multi-Agent Code Generators</h2>
            <div class="grid grid-cols-2 md:grid-cols-4 gap-4">
                <button onclick="generateArtifact('binary')" class="p-4 bg-slate-900 border border-slate-800 hover:border-sky-500 rounded text-left">
                    <div class="font-bold text-sky-300">Ghidra Script</div>
                    <div class="text-xs text-slate-400 mt-1">Headless AST Decompiler</div>
                </button>
                <button onclick="generateArtifact('hook')" class="p-4 bg-slate-900 border border-slate-800 hover:border-sky-500 rounded text-left">
                    <div class="font-bold text-sky-300">SafetyHook C++20</div>
                    <div class="text-xs text-slate-400 mt-1">Thread-Safe Inline Detour</div>
                </button>
                <button onclick="generateArtifact('engine')" class="p-4 bg-slate-900 border border-slate-800 hover:border-sky-500 rounded text-left">
                    <div class="font-bold text-sky-300">Flecs ECS Loop</div>
                    <div class="text-xs text-slate-400 mt-1">High-Throughput ECS Loop</div>
                </button>
                <button onclick="generateArtifact('shader')" class="p-4 bg-slate-900 border border-slate-800 hover:border-sky-500 rounded text-left">
                    <div class="font-bold text-sky-300">SPIRV-Cross Transpile</div>
                    <div class="text-xs text-slate-400 mt-1">Cross-Platform Shader Transpile</div>
                </button>
            </div>
            <pre id="artifact-output" class="code-box p-4 rounded-lg overflow-x-auto text-xs max-h-96">Click a generator above to create code.</pre>
        </div>

        <!-- Tab 3: Mod Scaffolders -->
        <div id="view-scaffolder" class="cyber-card p-6 rounded-xl space-y-4 hidden">
            <h2 class="text-xl font-bold text-sky-400">Multi-Engine Mod Scaffolder Studio</h2>
            <div class="grid grid-cols-3 gap-4">
                <button onclick="scaffoldMod('fivem')" class="p-4 bg-slate-900 border border-slate-800 hover:border-emerald-500 rounded text-left">
                    <div class="font-bold text-emerald-400">FiveM Resource</div>
                    <div class="text-xs text-slate-400 mt-1">FXManifest + Client/Server Lua</div>
                </button>
                <button onclick="scaffoldMod('unreal')" class="p-4 bg-slate-900 border border-slate-800 hover:border-purple-500 rounded text-left">
                    <div class="font-bold text-purple-400">Unreal Engine Plugin</div>
                    <div class="text-xs text-slate-400 mt-1">UPlugin + Build.cs + C++ Interface</div>
                </button>
                <button onclick="scaffoldMod('bepinex')" class="p-4 bg-slate-900 border border-slate-800 hover:border-yellow-500 rounded text-left">
                    <div class="font-bold text-yellow-400">Unity BepInEx Harmony</div>
                    <div class="text-xs text-slate-400 mt-1">BaseUnityPlugin + Harmony Detours</div>
                </button>
            </div>
            <pre id="scaffold-output" class="code-box p-4 rounded-lg overflow-x-auto text-xs max-h-96">Select a target engine above.</pre>
        </div>

        <!-- Tab 4: Neural Struct Synth -->
        <div id="view-structsynth" class="cyber-card p-6 rounded-xl space-y-4 hidden">
            <h2 class="text-xl font-bold text-sky-400">Neural Struct & Offset Synthesizer</h2>
            <p class="text-xs text-slate-400">Paste raw assembly memory offsets (e.g. *(float*)(ptr + 0x10) = val;) to generate packed C++ structs.</p>
            <textarea id="struct-input" class="w-full h-32 bg-slate-900 border border-slate-800 rounded p-3 text-xs font-mono text-white">*(float*)(this + 0x10) = 100.0f; // health
*(float*)(this + 0x14) = 50.0f;  // armor
*(int*)(this + 0x28) = 1;        // team_id
*(void**)(this + 0x40) = pWeapon; // weapon_ptr</textarea>
            <button onclick="synthesizeStruct()" class="bg-sky-600 hover:bg-sky-500 px-6 py-2 rounded font-bold text-white transition">Synthesize C++ Struct</button>
            <pre id="struct-output" class="code-box p-4 rounded-lg overflow-x-auto text-xs max-h-96">Awaiting input.</pre>
        </div>

        <!-- Tab 5: Wireshark Dissector -->
        <div id="view-packets" class="cyber-card p-6 rounded-xl space-y-4 hidden">
            <h2 class="text-xl font-bold text-sky-400">Wireshark Network Protocol Dissector Generator</h2>
            <div class="flex gap-4">
                <input id="proto-name" type="text" value="CustomGameNet" class="bg-slate-900 border border-slate-700 px-4 py-2 rounded text-white font-mono text-sm" placeholder="Protocol Name">
                <input id="proto-port" type="number" value="30120" class="bg-slate-900 border border-slate-700 px-4 py-2 rounded text-white font-mono text-sm" placeholder="UDP Port">
                <button onclick="generateDissector()" class="bg-sky-600 hover:bg-sky-500 px-6 py-2 rounded font-bold text-white transition">Generate Lua Plugin</button>
            </div>
            <pre id="dissector-output" class="code-box p-4 rounded-lg overflow-x-auto text-xs max-h-96">Awaiting protocol configuration.</pre>
        </div>

        <!-- Tab 6: Academic RAG -->
        <div id="view-research" class="cyber-card p-6 rounded-xl space-y-4 hidden">
            <h2 class="text-xl font-bold text-sky-400">Academic RAG & Semantic Literature Search</h2>
            <div class="flex gap-4">
                <input id="rag-query" type="text" value="type inference" class="flex-1 bg-slate-900 border border-slate-700 px-4 py-2 rounded text-white font-mono text-sm" placeholder="Search 32+ peer-reviewed papers (e.g. AST recovery, decompilation)...">
                <button onclick="runRAGSearch()" class="bg-sky-600 hover:bg-sky-500 px-6 py-2 rounded font-bold text-white transition">Search Corpus</button>
            </div>
            <pre id="rag-output" class="code-box p-4 rounded-lg overflow-x-auto text-xs max-h-96">Ready to query academic database.</pre>
        </div>
    </div>

    <script>
        function switchTab(tab) {
            ['scanner', 'orchestrator', 'scaffolder', 'avatar', 'structsynth', 'packets', 'research'].forEach(t => {
                document.getElementById('view-' + t).classList.add('hidden');
                document.getElementById('tab-' + t).classList.remove('cyber-tab-active');
                document.getElementById('tab-' + t).classList.add('text-slate-400');
            });
            document.getElementById('view-' + tab).classList.remove('hidden');
            document.getElementById('tab-' + tab).classList.add('cyber-tab-active');
            document.getElementById('tab-' + tab).classList.remove('text-slate-400');
        }

        async function generateAvatarPackage() {
            const name = document.getElementById('avatar-name').value;
            const res = await fetch('/api/avatar?name=' + encodeURIComponent(name));
            const data = await res.json();
            document.getElementById('avatar-output').textContent = JSON.stringify(data, null, 2);
        }

        async function runBinaryScan() {
            const path = document.getElementById('scan-path').value;
            const res = await fetch('/api/scan?path=' + encodeURIComponent(path));
            const data = await res.json();
            document.getElementById('scan-results').textContent = JSON.stringify(data, null, 2);
        }

        async function generateArtifact(type) {
            const res = await fetch('/api/generate?type=' + encodeURIComponent(type));
            const data = await res.json();
            document.getElementById('artifact-output').textContent = data.content || JSON.stringify(data, null, 2);
        }

        async function scaffoldMod(engine) {
            const res = await fetch('/api/scaffold?engine=' + encodeURIComponent(engine));
            const data = await res.json();
            document.getElementById('scaffold-output').textContent = JSON.stringify(data, null, 2);
        }

        async function synthesizeStruct() {
            const code = document.getElementById('struct-input').value;
            const res = await fetch('/api/synthesize', {
                method: 'POST',
                headers: {'Content-Type': 'application/json'},
                body: JSON.stringify({name: 'RecoveredEntity', code: code})
            });
            const data = await res.json();
            document.getElementById('struct-output').textContent = data.cpp_struct;
        }

        async function generateDissector() {
            const name = document.getElementById('proto-name').value;
            const port = document.getElementById('proto-port').value;
            const res = await fetch('/api/dissector?name=' + encodeURIComponent(name) + '&port=' + encodeURIComponent(port));
            const data = await res.json();
            document.getElementById('dissector-output').textContent = data.lua;
        }

        async function runRAGSearch() {
            const query = document.getElementById('rag-query').value;
            const res = await fetch('/api/rag?q=' + encodeURIComponent(query));
            const data = await res.json();
            document.getElementById('rag-output').textContent = JSON.stringify(data, null, 2);
        }
    </script>
</body>
</html>
"""

class MissionControlHandler(BaseHTTPRequestHandler):
    def do_GET(self):
        parsed = urllib.parse.urlparse(self.path)
        params = urllib.parse.parse_qs(parsed.query)

        if parsed.path == "/" or parsed.path == "/index.html":
            self.send_response(200)
            self.send_header("Content-Type", "text/html; charset=utf-8")
            self.end_headers()
            self.wfile.write(HTML_PAGE.encode("utf-8"))
            return

        if parsed.path == "/api/scan":
            path = params.get("path", [""])[0]
            scanner = BinaryScanner(path)
            res = scanner.analyze_pe()
            self._send_json(res)
            return

        if parsed.path == "/api/generate":
            g_type = params.get("type", ["binary"])[0]
            if g_type == "binary":
                p = orchestrator.binary.generate_ghidra_headless_script(os.path.join(BASE_DIR, "1_binary_analysis"))
                with open(p, "r", encoding="utf-8") as f: content = f.read()
            elif g_type == "hook":
                p = orchestrator.hooking.generate_cpp20_hook_template(os.path.join(BASE_DIR, "2_hooking_injection"), "GameTick")
                with open(p, "r", encoding="utf-8") as f: content = f.read()
            elif g_type == "engine":
                p = orchestrator.engine.generate_flecs_ecs_scaffold(os.path.join(BASE_DIR, "4_engine_systems"))
                with open(p, "r", encoding="utf-8") as f: content = f.read()
            elif g_type == "shader":
                content = orchestrator.assets.generate_spirv_transpile_command("game_shader.spv", "hlsl")
            else:
                content = "Invalid type."
            self._send_json({"type": g_type, "content": content})
            return

        if parsed.path == "/api/scaffold":
            engine = params.get("engine", ["fivem"])[0]
            out = os.path.join(BASE_DIR, "scaffolds")
            if engine == "fivem":
                res = ModScaffolder.scaffold_fivem_resource(out)
            elif engine == "unreal":
                res = ModScaffolder.scaffold_unreal_plugin(out)
            elif engine == "bepinex":
                res = ModScaffolder.scaffold_bepinex_mod(out)
            else:
                res = {"error": "Unknown engine"}
            self._send_json(res)
            return

        if parsed.path == "/api/avatar":
            name = params.get("name", ["mp_m_rick_jefferson"])[0]
            out = os.path.join(BASE_DIR, "scaffolds", "avatars")
            res = AvatarPedPipeline.generate_fivem_addon_ped(out, name)
            self._send_json(res)
            return

        if parsed.path == "/api/dissector":
            name = params.get("name", ["GameNet"])[0]
            port = int(params.get("port", [30120])[0])
            schema = [
                {"name": "opcode", "type": "uint8", "desc": "Packet Opcode"},
                {"name": "seq", "type": "uint16", "desc": "Sequence"},
                {"name": "player_id", "type": "uint32", "desc": "Player Entity ID"},
                {"name": "pos_x", "type": "float", "desc": "X Position"},
                {"name": "pos_y", "type": "float", "desc": "Y Position"},
                {"name": "pos_z", "type": "float", "desc": "Z Position"}
            ]
            lua = PacketDissectorGenerator.generate_wireshark_lua(name, port, schema)
            self._send_json({"protocol": name, "port": port, "lua": lua})
            return

        if parsed.path == "/api/rag":
            q = params.get("q", ["decompilation"])[0]
            results = rag.search(q, top_k=5)
            formatted = [{"score": score, "title": doc.get("title"), "url": doc.get("url"), "published": doc.get("published"), "abstract": doc.get("abstract")[:300] + "..."} for doc, score in results]
            self._send_json({"query": q, "count": len(formatted), "results": formatted})
            return

        self.send_response(404)
        self.end_headers()

    def do_POST(self):
        parsed = urllib.parse.urlparse(self.path)
        if parsed.path == "/api/synthesize":
            content_length = int(self.headers.get("Content-Length", 0))
            body = self.rfile.read(content_length)
            data = json.loads(body.decode("utf-8"))
            struct_name = data.get("name", "SynthesizedStruct")
            code = data.get("code", "")
            cpp_struct = StructSynthesizer.synthesize_cpp_struct(struct_name, code)
            self._send_json({"name": struct_name, "cpp_struct": cpp_struct})
            return

        self.send_response(404)
        self.end_headers()

    def _send_json(self, data):
        self.send_response(200)
        self.send_header("Content-Type", "application/json; charset=utf-8")
        self.end_headers()
        self.wfile.write(json.dumps(data, indent=2).encode("utf-8"))

def run_server():
    server = HTTPServer(("127.0.0.1", PORT), MissionControlHandler)
    print(f"[*] RJ Mission Control Web Dashboard running at: http://127.0.0.1:{PORT}")
    server.serve_forever()

if __name__ == "__main__":
    run_server()
