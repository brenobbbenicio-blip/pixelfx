#!/usr/bin/env node
// Verifica mídia local. Saída JSON, status 1 em caso de falha.
import { execFileSync } from "node:child_process";
import { readFileSync, statSync } from "node:fs";
import { resolve } from "node:path";
import { parseArgs } from "node:util";

const help = `Uso: node conferir.mjs ARQUIVO [--largura PX] [--altura PX] [--frames N]
  [--duracao SEGUNDOS] [--max-bytes N] [--loop] [--sem-audio | --com-audio]
Requer FFmpeg e ffprobe. --loop exige GIF animado com repetição infinita.
A tolerância de duração é de 0,02 s. Use ponto para o separador decimal.`;

const numbers = ["largura", "altura", "frames", "duracao", "max-bytes"];
const flags = ["loop", "sem-audio", "com-audio", "help"];

function run(command, args) {
  return execFileSync(command, args, { encoding: "utf8", stdio: ["ignore", "pipe", "pipe"] });
}

// A extensão de repetição vem antes dos blocos de imagem.
function infiniteLoop(file) {
  const data = readFileSync(file);
  let pos = 13 + (data[10] & 128 ? 3 * (2 << (data[10] & 7)) : 0);
  while (data[pos] === 0x21) {
    const kind = data[pos + 1];
    pos += 2;
    if (kind === 0xff && data[pos] === 11 &&
        ["NETSCAPE2.0", "ANIMEXTS1.0"].includes(data.toString("ascii", pos + 1, pos + 12))) {
      return data[pos + 12] === 3 && data[pos + 13] === 1 && data.readUInt16LE(pos + 14) === 0;
    }
    while (data[pos]) pos += 1 + data[pos];
    pos++;
  }
  return false;
}

function main() {
  const options = Object.fromEntries([...numbers, ...flags].map(name =>
    [name, { type: numbers.includes(name) ? "string" : "boolean" }]));
  const { values: check, positionals } = parseArgs({ options, allowPositionals: true });
  if (check.help) return console.log(help);
  if (positionals.length !== 1 || (check["sem-audio"] && check["com-audio"])) throw Error(help);
  for (const name of numbers) {
    if (check[name] === undefined) continue;
    const n = Number(check[name]);
    if (!Number.isFinite(n) || n <= 0 || (name !== "duracao" && !Number.isSafeInteger(n))) {
      throw Error("Valor inválido para --" + name);
    }
    check[name] = n;
  }
  const file = resolve(positionals[0]);
  const info = statSync(file);
  if (!info.isFile() || info.size === 0) throw Error("Forneça um arquivo de mídia não vazio.");
  const { streams, format } = JSON.parse(run("ffprobe", [
    "-v", "error", "-count_frames", "-show_entries",
    "stream=codec_type,codec_name,width,height,pix_fmt,nb_read_frames,duration:format=duration",
    "-of", "json", file,
  ]));
  const video = streams.find(s => s.codec_type === "video");
  if (!video || !(Number(video.nb_read_frames) > 0)) throw Error("Sem quadros decodificáveis.");
  run("ffmpeg", ["-nostdin", "-v", "error", "-xerror", "-i", file,
    "-map", "0:v:0", "-map", "0:a?", "-f", "null", "-"]);
  const media = {
    arquivo: positionals[0], codec: video.codec_name, pixels: video.pix_fmt,
    largura: video.width, altura: video.height, frames: Number(video.nb_read_frames),
    duracao: Number(video.duration ?? format.duration) || null, bytes: info.size,
    audio: streams.filter(s => s.codec_type === "audio").map(s => s.codec_name),
    loopInfinito: video.codec_name === "gif" ? infiniteLoop(file) : null,
  };
  const errors = [];
  for (const key of ["largura", "altura", "frames"]) {
    if (check[key] && check[key] !== media[key]) errors.push(key + " esperado = " + check[key]);
  }
  if (check.duracao && (!media.duracao || Math.abs(check.duracao - media.duracao) > 0.020001))
    errors.push("duração esperada = " + check.duracao + " s");
  if (check["max-bytes"] && media.bytes > check["max-bytes"]) errors.push("limite de bytes excedido");
  if (check.loop && (!media.loopInfinito || media.frames < 2)) errors.push("sem GIF animado em loop infinito");
  if (check["sem-audio"] && media.audio.length) errors.push("áudio inesperado");
  if (check["com-audio"] && !media.audio.length) errors.push("áudio ausente");
  console.log(JSON.stringify({ ...media, erros: errors }, null, 2));
  if (errors.length) process.exitCode = 1;
}

try {
  main();
} catch (error) {
  console.error(error.code === "ENOENT" ? "Arquivo ou executável não encontrado: " + error.path : error.message);
  process.exitCode = 1;
}
