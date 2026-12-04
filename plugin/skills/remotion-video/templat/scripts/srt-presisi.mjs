// WAJIB sebelum preview dan render: menyelaraskan waktu subtitle dan scene dengan suara VO (Whisper, di Codespace).
// Teks subtitle TETAP dari src/data/video.json (script); Whisper hanya dipakai untuk mencari waktu tiap kata.
// Jalankan:  npm run srt          (paksa selaraskan ulang)
//            npm run srt -- --pastikan   (lewati bila sudah selaras dengan vo.mp3 yang sama; dipakai npm run dev/render)
// Video TANPA subtitle (ENABLE_SUBTITLE = false di src/flags.ts): langkah ini dilewati (waktu perkiraan dari Claude dipakai).
//            Paksa tetap menyelaraskan: npm run srt -- --paksa
// Waktu kata diambil dari stempel DTW Whisper (lebih tepat daripada offset segmen), potongan token digabung jadi kata utuh.
// Sekali pertama: memasang whisper.cpp (~1-2 menit) dan mengunduh model "small" (~470 MB).
// Hasil: src/data/video.json (waktu cue diperbarui) dan subtitle.srt, plus laporan kalimat yang perlu dicek.
// Sebelum menimpa, video.json lama disimpan sebagai src/data/video.sebelum-srt.json. Bila hasil tidak wajar, video.json tidak diubah.
import {execSync} from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';

const ROOT = process.cwd();
const VIDEO = path.join(ROOT, 'src/data/video.json');
const WHISPER_DIR = path.join(ROOT, 'whisper.cpp');
const WHISPER_VERSION = '1.5.5';
const MODEL = process.env.WHISPER_MODEL || 'small';
// LEAD: subtitle muncul 0,15 s SEBELUM kata pertama diucapkan (tidak pernah terlambat dari suara).
const LEAD = 0.15, TAIL = 0.2, MIN_TAMPIL = 1.8, GAP_MIN = 0.07, MAX_CHARS = 70;

const norm = (s) => s.toLowerCase().normalize('NFKD').replace(/[^0-9a-z]+/g, ' ').trim();
const kataDari = (s) => norm(s).split(/\s+/).filter(Boolean);

/**
 * Gabungkan token Whisper menjadi kata utuh. Token yang tidak diawali spasi adalah lanjutan kata sebelumnya
 * ("ber" + "jalan" = "berjalan"). Awal kata = stempel DTW token pertama (bila ada), akhir = offset token terakhir.
 * items: transcription dari whisper.cpp (tokenLevelTimestamps), masing-masing {text, offsets:{from,to}, tokens:[{t_dtw}]} dalam ms / 10 ms.
 */
export const kataDariToken = (items) => {
  const kata = [];
  for (const it of items) {
    const teks = it.text ?? '';
    if (!teks.trim() || /^\s*\[_?[A-Z_]+.*\]\s*$/.test(teks)) continue;
    const dtw = it.tokens?.[0]?.t_dtw;
    const mulai = dtw !== undefined && dtw >= 0 ? dtw / 100 : it.offsets.from / 1000;
    const selesai = it.offsets.to / 1000;
    const baru = kata.length === 0 || /^\s/.test(teks) || !norm(kata[kata.length - 1].raw);
    if (baru) kata.push({raw: teks.trim(), start: mulai, end: Math.max(selesai, mulai)});
    else {
      const k = kata[kata.length - 1];
      k.raw += teks;
      k.end = Math.max(k.end, selesai);
    }
  }
  // Pecah lagi bila satu "kata" berisi beberapa kata setelah dinormalkan (mis. "pt.indomaret"); bagi waktunya rata.
  const hasil = [];
  kata.forEach((k, i) => {
    const ws = kataDari(k.raw);
    if (!ws.length) return;
    const akhir = i + 1 < kata.length ? Math.min(k.end, Math.max(kata[i + 1].start, k.start + 0.05)) : k.end;
    const lama = Math.max(0.05, akhir - k.start) / ws.length;
    ws.forEach((w, j) => hasil.push({w, start: k.start + j * lama, end: k.start + (j + 1) * lama}));
  });
  return hasil;
};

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
      kataMulai: idx.map((k) => (peta[k] >= 0 ? B[peta[k]].start : null)),
      from: cocok.length ? B[Math.min(...cocok)].start : null,
      to: cocok.length ? B[Math.max(...cocok)].end : null,
    };
  });
};

const SAMBUNG = ['yang', 'dan', 'karena', 'untuk', 'dengan', 'atau', 'tetapi', 'tapi', 'saat', 'jika', 'ketika', 'agar', 'sehingga', 'bahwa', 'sampai'];

/** Titik potong (indeks kata) untuk teks > MAX_CHARS: sebelum kata sambung terdekat dari tengah, atau spasi terdekat. Sama dengan subtitles.ts. */
const titikPotong = (words) => {
  const text = words.join(' ');
  const mid = text.length / 2;
  let best = -1, bestDist = Infinity, pos = 0;
  words.forEach((w, i) => {
    if (i > 0 && SAMBUNG.includes(w.toLowerCase().replace(/[^a-z]/g, '')) && Math.abs(pos - mid) < bestDist) {
      best = i;
      bestDist = Math.abs(pos - mid);
    }
    pos += w.length + 1;
  });
  if (best < 0) {
    pos = 0;
    words.forEach((w, i) => {
      if (i > 0 && Math.abs(pos - mid) < bestDist) {
        best = i;
        bestDist = Math.abs(pos - mid);
      }
      pos += w.length + 1;
    });
  }
  return best;
};

/**
 * Pecah cue yang terlalu panjang untuk satu baris MEMAKAI WAKTU KATA dari Whisper, supaya potongan kedua muncul
 * tepat saat kata pertamanya diucapkan (bukan dibagi rata menurut jumlah huruf, yang bisa membuatnya terlambat).
 */
export const pecahPanjang = (cues) =>
  cues.flatMap((c) => {
    const words = c.text.split(' ').filter(Boolean);
    if (c.text.length <= MAX_CHARS || words.length < 2 || c.from === null) return [c];
    // waktu tiap kata teks = waktu kata ternormalisasi pertamanya
    const mulai = [];
    let k = 0;
    words.forEach((w) => {
      const n = kataDari(w).length;
      mulai.push(n ? c.kataMulai?.[k] ?? null : null);
      k += n;
    });
    const pecah = (ws, ms, from, to) => {
      const text = ws.join(' ');
      if (text.length <= MAX_CHARS || ws.length < 2) return [{...c, text, from, to}];
      const i = titikPotong(ws);
      const total = text.length;
      const kira = from + ((ws.slice(0, i).join(' ').length + 1) / total) * (to - from);
      const t = ms[i] !== null && ms[i] > from && ms[i] < to ? ms[i] : kira;
      return [...pecah(ws.slice(0, i), ms.slice(0, i), from, t), ...pecah(ws.slice(i), ms.slice(i), t, to)];
    };
    return pecah(words, mulai, c.from, c.to);
  });

/** Aturan tampil: muncul 0,15 s sebelum, hilang 0,2 s sesudah, minimal 1,8 s, celah < 0,4 s disambung. */
/** Isi cue yang tidak ditemukan di suara dengan interpolasi dari tetangga. */
export const isiKosong = (cues, durasi) => {
  cues.forEach((c, i) => {
    if (c.from === null) {
      const prev = cues.slice(0, i).reverse().find((x) => x.to !== null);
      const next = cues.slice(i + 1).find((x) => x.from !== null);
      c.from = prev ? prev.to + 0.1 : 0;
      c.to = next ? Math.max(c.from + 0.5, next.from - 0.1) : Math.min(durasi, c.from + 2);
    }
  });
  return cues;
};

export const aturTampil = (cues, durasi) => {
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

/** Durasi file suara (detik) lewat ffprobe bawaan Remotion; null bila gagal. */
const durasiMp3 = (file) => {
  try {
    const out = execSync(`npx remotion ffprobe -v error -show_entries format=duration -of csv=p=0 "${file}"`, {encoding: 'utf8'});
    const d = parseFloat(out.trim().split(/\s+/).pop());
    return Number.isFinite(d) && d > 0 ? d : null;
  } catch {
    return null;
  }
};

/** Pengaman: waktu di dalam durasi suara, urut, tidak bertumpuk, dan tiap cue minimal 0,3 s. */
export const rapikan = (cues, durasi) => {
  let batas = 0;
  cues.forEach((c) => {
    c.from = Math.min(Math.max(c.from, batas), durasi);
    c.to = Math.min(Math.max(c.to, c.from + 0.3), durasi);
    batas = c.to + 0.01;
  });
  return cues;
};

/** Pesan kesalahan bila ada scene yang terlalu pendek atau cue yang tidak masuk akal. */
export const periksaScene = (scenes, cues) => {
  const salah = [];
  cues.forEach((c, i) => {
    if (!(c.to - c.from >= 0.29)) salah.push(`cue ${i + 1} (scene ${c.scene}) "${c.text.slice(0, 40)}": ${c.from.toFixed(2)}-${c.to.toFixed(2)} s terlalu pendek`);
  });
  scenes.forEach((s) => {
    const cs = cues.filter((c) => c.scene === s.id);
    if (!cs.length) return;
    const lama = cs[cs.length - 1].to - cs[0].from;
    if (lama < 0.8) salah.push(`scene ${s.id}: hanya ${lama.toFixed(2)} s`);
  });
  return salah;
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

const ukuranVo = (video) => {
  try {
    return fs.statSync(path.join(ROOT, 'public', video.voFile)).size;
  } catch {
    return null;
  }
};

const main = async () => {
  const video = JSON.parse(fs.readFileSync(VIDEO, 'utf8'));
  const flags = fs.existsSync(path.join(ROOT, 'src/flags.ts')) ? fs.readFileSync(path.join(ROOT, 'src/flags.ts'), 'utf8') : '';
  if (/ENABLE_SUBTITLE\s*:\s*boolean\s*=\s*false/.test(flags) && !process.argv.includes('--paksa') && !process.argv.includes('--uji')) {
    console.log('Video tanpa subtitle: penyelarasan Whisper dilewati. Lanjut.');
    return;
  }
  if (process.argv.includes('--pastikan') && video.selaras && video.selaras.voBytes === ukuranVo(video)) {
    console.log(`Subtitle sudah selaras dengan ${video.voFile} (${video.selaras.tanggal}). Lanjut.`);
    return;
  }
  let kata;
  const uji = process.argv.indexOf('--uji');
  if (uji > 0) {
    // uji tanpa Whisper: file JSON [{w, start, end}] (detik)
    kata = JSON.parse(fs.readFileSync(process.argv[uji + 1], 'utf8')).map((k) => ({...k, w: norm(k.w)}));
  } else {
    const {installWhisperCpp, downloadWhisperModel, transcribe} = await import('@remotion/install-whisper-cpp');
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
    });
    kata = kataDariToken(out.transcription);
  }
  // Durasi suara yang sebenarnya (mp3 bisa sudah diganti setelah proyek dibuat).
  if (uji < 0) {
    const d = durasiMp3(path.join(ROOT, 'public', video.voFile));
    console.log(`Durasi ${video.voFile}: ${d ? d.toFixed(1) + ' s' : 'tidak terbaca'} (video.json: ${video.voDuration} s).`);
    if (d && Math.abs(d - video.voDuration) > 0.3) {
      console.log(`voDuration di video.json ${video.voDuration} s, durasi ${video.voFile} sebenarnya ${d.toFixed(3)} s: diperbarui.`);
      video.voDuration = +d.toFixed(3);
    }
  }
  // Kata Whisper di luar durasi suara (halusinasi di akhir) dibuang.
  kata = kata.filter((k) => k.start < video.voDuration && k.end > 0);
  const selaras = selaraskan(video.cues, kata);
  const hasil = rapikan(aturTampil(pecahPanjang(isiKosong(selaras, video.voDuration)), video.voDuration), video.voDuration);
  const cek = hasil.filter((c) => c.cocok < 0.8);
  const salah = periksaScene(video.scenes, hasil);
  // Script lebih panjang dari suara: cue-cue terakhir tidak ditemukan sama sekali di suara.
  let akhirCocok = -1;
  hasil.forEach((c, i) => {
    if (c.cocok >= 0.5) akhirCocok = i;
  });
  const sisa = hasil.length - 1 - akhirCocok;
  if (sisa >= 3) {
    const terakhir = hasil[akhirCocok];
    console.error(`SUARA LEBIH PENDEK DARI SCRIPT: suara di ${video.voFile} berakhir pada cue ${akhirCocok + 1} (scene ${terakhir?.scene}) "${terakhir?.text.slice(0, 50)}".`);
    console.error(`${sisa} cue sesudahnya (scene ${hasil[akhirCocok + 1].scene} sampai ${hasil[hasil.length - 1].scene}) tidak ada di suara.`);
    console.error('Periksa apakah mp3 sudah lengkap (mungkin voice over terbagi dua file), lalu kirim pesan ini ke Claude.');
    process.exit(1);
  }
  if (salah.length) {
    console.error('DIBATALKAN: hasil penyelarasan tidak wajar, src/data/video.json TIDAK diubah.');
    salah.forEach((m) => console.error('  ' + m));
    console.error('Biasanya karena isi voice over berbeda dari script atau mp3 sudah diganti. Kirim pesan ini ke Claude.');
    process.exit(1);
  }
  // Cadangan sebelum menimpa: kembalikan dengan  cp src/data/video.sebelum-srt.json src/data/video.json
  const cadangan = path.join(ROOT, 'src/data/video.sebelum-srt.json');
  if (!fs.existsSync(cadangan)) fs.copyFileSync(VIDEO, cadangan);
  video.cues = hasil.map(({scene, from, to, text}) => ({scene, from: +from.toFixed(3), to: +to.toFixed(3), text}));
  if (uji < 0) video.selaras = {voBytes: ukuranVo(video), model: MODEL, tanggal: new Date().toISOString().slice(0, 16).replace('T', ' ')};
  fs.writeFileSync(VIDEO, JSON.stringify(video, null, 1) + '\n');
  tulisSrt(video.cues, video.istilahAsing || [], path.join(ROOT, 'subtitle.srt'));
  console.log(`Selesai: ${video.cues.length} subtitle diselaraskan -> src/data/video.json dan subtitle.srt`);
  if (cek.length) {
    // Teks subtitle harus sama dengan yang diucapkan. Tampilkan yang terdengar agar teks bisa dikoreksi.
    const laporan = ['PERLU DICEK: teks subtitle mungkin berbeda dari yang diucapkan di VO.'];
    cek.forEach((c) => {
      const dengar = kata.filter((k) => k.start >= c.from - 0.1 && k.start < c.to).map((k) => k.w).join(' ');
      laporan.push(`  scene ${c.scene} ${c.from.toFixed(1)}-${c.to.toFixed(1)} s (cocok ${Math.round(c.cocok * 100)}%)`);
      laporan.push(`    subtitle : ${c.text}`);
      laporan.push(`    terdengar: ${dengar || '(tidak terdengar)'}`);
    });
    laporan.push('Kirim daftar ini ke Claude untuk dikoreksi (Whisper bisa salah dengar; yang benar adalah suara VO).');
    console.log(laporan.join('\n'));
    fs.writeFileSync(path.join(ROOT, 'laporan-subtitle.txt'), laporan.join('\n') + '\n');
  } else {
    console.log('Semua subtitle cocok dengan suara VO.');
    fs.rmSync(path.join(ROOT, 'laporan-subtitle.txt'), {force: true});
  }
};

if (import.meta.url === `file://${process.argv[1]}`) {
  main().catch((e) => {
    console.error('Gagal:', e.message);
    process.exit(1);
  });
}
