// node --test tools/estudio.test.mjs
import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync, mkdirSync, mkdtempSync, rmSync } from "node:fs";
import { join } from "node:path";
import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL("../", import.meta.url));
const skill = "skills/estudio-visual";
const read = file => readFileSync(join(root, file), "utf8");
const run = (cmd, ...args) => spawnSync(cmd, args, { cwd: root, encoding: "utf8" });

test("as duas entradas encaminham aos mesmos sete especialistas e guias", () => {
  const client = read(".agents/skills/estudio-visual/SKILL.md");
  const director = read(skill + "/SKILL.md");
  const roles = [...director.matchAll(/\x60(arte-[a-z]+)\x60 \| \[.+?\]\((references\/[a-z]+\.md)\)/g)];
  assert.equal(roles.length, 7);
  assert.equal(new Set(roles.map(m => m[1])).size, 7);
  for (const [, name, ref] of roles) {
    const codex = read(".codex/agents/" + name + ".toml");
    const claude = read("agents/" + name + ".md");
    const guide = skill + "/" + ref;
    assert(client.includes(name));
    assert(codex.includes('name = "' + name + '"'));
    assert(codex.includes('developer_instructions = """'));
    assert(claude.startsWith("---\nname: " + name + "\n"));
    const description = claude.match(/^description: (.+)$/m)[1];
    assert(codex.includes('description = "' + description + '"'));
    assert(codex.includes(guide) && claude.includes(guide));
    assert(read(guide).startsWith("# "));
  }
});

test("o verificador recusa parâmetros inválidos e arquivos que não são mídia", () => {
  const script = skill + "/scripts/conferir.mjs";
  for (const args of [["--frames", "1.5"], ["--max-bytes", "-1"], ["--sem-audio", "--com-audio"], []]) {
    const r = run(process.execPath, script, "AGENTS.md", ...args);
    assert.equal(r.status, 1);
    assert(r.stderr.trim());
  }
});

test("exportação do pixelfx com aferição de PNG, GIF e vídeo", t => {
  for (const cmd of ["ffmpeg", "ffprobe"]) {
    if (run(cmd, "-version").status !== 0) return t.skip("Instale FFmpeg e ffprobe para testar as mídias.");
  }
  mkdirSync(join(root, "records"), { recursive: true });
  const out = mkdtempSync(join(root, "records", "teste-estudio-"));
  t.after(() => rmSync(out, { recursive: true, force: true }));
  const effect = "arcane/portal";
  const render = run(process.execPath, "tools/render.mjs", effect, "--out", out,
    "--fps", "10", "--loops", "1", "--scale", "1", "--gif", "--mp4", "--sheet");
  assert.equal(render.status, 0, render.stderr);
  const check = (file, ...args) => run(process.execPath, skill + "/scripts/conferir.mjs", join(out, effect, file), ...args);
  for (const [file, ...args] of [
    ["portal.png", "--frames", "1"],
    ["anim.gif", "--largura", "152", "--altura", "116", "--loop", "--duracao", "2.4", "--frames", "24"],
    ["anim.mp4", "--sem-audio", "--duracao", "7.2", "--frames", "72"],
  ]) {
    const r = check(file, ...args);
    assert.equal(r.status, 0, r.stderr || r.stdout);
    assert.deepEqual(JSON.parse(r.stdout).erros, []);
  }
  const r = check("anim.mp4", "--loop", "--com-audio", "--max-bytes", "100", "--largura", "1", "--duracao", "1");
  assert.equal(r.status, 1);
  assert.equal(JSON.parse(r.stdout).erros.length, 5);
});
