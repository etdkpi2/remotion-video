// Mode presisi (opsional): menyelaraskan ulang waktu subtitle dengan Whisper di Codespace.
// Teks subtitle TETAP dari src/data/video.json (script); Whisper hanya dipakai untuk mencari waktu tiap kata.
// Jalankan:  npm run srt
// Sekali pertama: memasang whisper.cpp (~1-2 menit) dan mengunduh model "small" (~470 MB).
// Hasil: src/data/video.json (waktu cue diperbarui) dan subtitle.srt, plus laporan kalimat yang perlu dicek.
import {execSync} from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';

const ROOT = process.cwd();
const VIDEO = path.join(ROOT, 'src/data/video.json');
const WHISPER_DIR = path.join(ROOT, 'whisper.cpp');
const WHISPER_VERSION = '1.5.5';
const MODEL = process.env.WHISPER_MODEL || 'small';
const LEAD = 0.05, TAIL = 0.2, MIN_TAMPIL = 1.8, GAP_MIN = 0.07;

const norm = (s) => s.toLowerCase().normalize('NFKD').replace(/[^0-9a-z]+/g, ' ').trim();
const kataDari = (s) => norm(s).split(/\s+/).filter(Boolean);

/** Selaraskan kata script dengan kata Whisper (Needleman-Wunsch), kembalikan waktu per cue. */
export const selaraskan = (cues, kataWhisper) => {
  const A = [];
  cues.forEach((c, ci) => kataDari(c.text).forEach((w) => A.push({w, ci})));
  const B = kataWhisper;
  const n = A.length, m = B.length;
  const sama = (a, b) => a === b || (a.length > 3 && b.length > 3 && (a.startsWith(b) || b.startsWith(a)));
  const dp = Array.from({length: n + 1}, () => new Int32Array(m + 1));
  for (let i = 0; i <= n; i++) dp[i][0] = -i;
  for (let j = 0; j <= m; j++) dp[0][j] = -j;
  for (let i = 1; i <= n; i++)
    for (let j = 1; j <= m; j++)
      dp[i][j] = Math.max(dp[i - 1][j - 1] + (sama(A[i - 1].w, B[j - 1].w) ? 2 : -1), dp[i - 1][j] - 1, dp[i][j - 1] - 1);
  const peta = new Array(n).fill(-1);
  for (let i = n, j = m; i > 0 && j > 0; ) {
    if (dp[i][j] === dp[i - 1][j - 1] + (sama(A[i - 1].w, B[j - 1].w) ? 2 : -1)) {
      if (sama(A[i - 1].w, B[j - 1].w)) peta[i - 1] = j - 1;
      i--; j--;
    } else if (dp[i][j] === dp[i - 1][j] - 1) i--;
    else j--;
  }
  return cues.map((c, ci) => {
    const idx = A.map((a, k) => (a.ci === ci ? k : -1)).filter((k) => k >= 0);
    const cocok = idx.map((k) => peta[k]).filter((j) => j >= 0);
    return {
      ...c,
      cocok: idx.length ? cocok.length / idx.length : 0,
      from: cocok.length ? B[Math.min(...cocok)].start : null,
      to: cocok.length ? B[Math.max(...cocok)].end : null,
    };
  });
};

/** Aturan tampil: muncul 0,05 s sebelum, hilang 0,2 s sesudah, minimal 1,8 s, celah < 0,4 s disambung. */
export const aturTampil = (cues, durasi) => {
  // isi cue yang tidak cocok dengan interpolasi dari tetangga
  cues.forEach((c, i) => {
    if (c.from === null) {
      const prev = cues.slice(0, i).reverse().find((x) => x.to !== null);
      const next = cues.slice(i + 1).find((x) => x.from !== null);
      c.from = prev ? prev.to + 0.1 : 0;
      c.to = next ? Math.max(c.from + 0.5, next.from - 0.1) : Math.min(durasi, c.from + 2);
    }
  });
  cues.forEach((c, i) => {
    const nxt = i + 1 < cues.length ? cues[i + 1].from - LEAD : durasi;
    c.from = Math.max(0, c.from - LEAD);
    c.to = Math.min(c.to + TAIL, nxt - GAP_MIN);
    if (c.to - c.from < MIN_TAMPIL) c.to = Math.max(c.to, Math.min(c.from + MIN_TAMPIL, nxt - GAP_MIN));
  });
  for (let i = 0; i < cues.length - 1; i++) {
    const gap = cues[i + 1].from - cues[i].to;
    if (gap > 0 && gap < 0.4) cues[i].to = cues[i + 1].from - 0.01;
  }
  return cues;
};

const srtWaktu = (t) => {
  const ms = Math.round(t * 1000);
  const p = (v, l = 2) => String(v).padStart(l, '0');
  return `${p(Math.floor(ms / 3600000))}:${p(Math.floor(ms / 60000) % 60)}:${p(Math.floor(ms / 1000) % 60)},${p(ms % 1000, 3)}`;
};

const tulisSrt = (cues, istilah, file) => {
  const esc = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const re = istilah.length ? new RegExp(`\\b(${istilah.map(esc).join('|')})\\b`, 'gi') : null;
  const isi = cues
    .map((c, i) => `${i + 1}\n${srtWaktu(c.from)} --> ${srtWaktu(c.to)}\n${re ? c.text.replace(re, '<i>$1</i>') : c.text}\n`)
    .join('\n');
  fs.writeFileSync(file, isi);
};

const main = async () => {
  const video = JSON.parse(fs.readFileSync(VIDEO, 'utf8'));
  let kata;
  const uji = process.argv.indexOf('--uji');
  if (uji > 0) {
    // uji tanpa Whisper: file JSON [{w, start, end}] (detik)
    kata = JSON.parse(fs.readFileSync(process.argv[uji + 1], 'utf8')).map((k) => ({...k, w: norm(k.w)}));
  } else {
    const {installWhisperCpp, downloadWhisperModel, transcribe, toCaptions} = await import('@remotion/install-whisper-cpp');
    console.log('1/4 Memasang whisper.cpp (sekali saja)...');
    await installWhisperCpp({to: WHISPER_DIR, version: WHISPER_VERSION});
    console.log(`2/4 Mengunduh model ${MODEL} (sekali saja)...`);
    await downloadWhisperModel({model: MODEL, folder: WHISPER_DIR});
    console.log('3/4 Mengubah voice over ke wav 16 kHz...');
    const wav = path.join(WHISPER_DIR, 'vo16k.wav');
    execSync(`npx remotion ffmpeg -y -i public/${video.voFile} -ar 16000 -ac 1 "${wav}"`, {stdio: 'ignore'});
    console.log('4/4 Mentranskripsi (beberapa menit)...');
    const out = await transcribe({
      inputPath: wav,
      whisperPath: WHISPER_DIR,
      whisperCppVersion: WHISPER_VERSION,
      model: MODEL,
      tokenLevelTimestamps: true,
      language: 'id',
      splitOnWord: true,
    });
    const {captions} = toCaptions({whisperCppOutput: out});
    kata = captions
      .flatMap((c) => kataDari(c.text).map((w) => ({w, start: c.startMs / 1000, end: c.endMs / 1000})))
      .filter((k) => k.w);
  }
  const hasil = aturTampil(selaraskan(video.cues, kata), video.voDuration);
  const cek = hasil.filter((c) => c.cocok < 0.5);
  video.cues = hasil.map(({scene, from, to, text}) => ({scene, from: +from.toFixed(3), to: +to.toFixed(3), text}));
  fs.writeFileSync(VIDEO, JSON.stringify(video, null, 1) + '\n');
  tulisSrt(video.cues, video.istilahAsing || [], path.join(ROOT, 'subtitle.srt'));
  console.log(`Selesai: ${video.cues.length} subtitle diselaraskan -> src/data/video.json dan subtitle.srt`);
  if (cek.length) {
    console.log('PERLU DICEK (suara mungkin berbeda dari script):');
    cek.forEach((c) => console.log(`  scene ${c.scene}: "${c.text}" (cocok ${Math.round(c.cocok * 100)}%)`));
  }
};

if (import.meta.url === `file://${process.argv[1]}`) {
  main().catch((e) => {
    console.error('Gagal:', e.message);
    process.exit(1);
  });
}
