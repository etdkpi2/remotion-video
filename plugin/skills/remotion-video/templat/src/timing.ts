// Semua durasi dihitung dari data (video.json). Tidak ada angka mati.
import {SCENES, VO} from './script';
import {ENABLE_OUTRO, FPS_VIDEO, OUTRO_SECONDS} from './flags';

export const WIDTH = 1920;
export const HEIGHT = 1080;
/** Diatur lewat FPS_VIDEO di src/flags.ts. */
export const FPS: number = FPS_VIDEO;

/** Lama transisi antar scene (frame) = 0,5 detik pada FPS berapa pun. Jeda antar scene di suara tipis. */
export const TRANS = Math.round(0.5 * FPS);
/** Frame "pemanasan" sebelum narasi dimulai pada scene yang memakai transisi. */
export const LEAD = TRANS;
/** Ekor setelah kata terakhir suara (detik). */
const TAIL_SEC = 0.5;

export type Slot = {
  index: number;
  id: number;
  start: number; // frame narasi mulai (absolut)
  end: number; // frame narasi selesai (absolut)
  dur: number; // end - start
  lead: number; // frame sebelum narasi di dalam sequence
  position: number; // frame sequence mulai (absolut) = start - lead
  overlapIn: number; // overlap transisi masuk (0 bila cut)
  length: number; // panjang sequence
};

/** Lama minimal satu scene (frame). Pengaman bila data waktu di video.json rusak. */
const MIN_SCENE = 2 * FPS;

/** Peringatan data waktu yang dibetulkan otomatis (tampil di konsol Studio). */
export const PERINGATAN_WAKTU: string[] = [];

const base: {s: (typeof SCENES)[number]; start: number; end: number}[] = [];
SCENES.forEach((s, i) => {
  const isFirst = i === 0;
  const isLast = i === SCENES.length - 1;
  // scene pertama dimulai di frame 0; scene terakhir berakhir di akhir suara + ekor
  let start = isFirst ? 0 : Math.round(s.voMulai * FPS);
  let end = Math.round((isLast ? Math.max(VO.duration, s.voSelesai) + TAIL_SEC : s.voSelesai) * FPS);
  // Pengaman: awal scene tidak boleh mundur dari scene sebelumnya, dan scene minimal 2 detik.
  const prev = base[i - 1];
  if (prev && start < prev.start + MIN_SCENE) {
    PERINGATAN_WAKTU.push(`Scene ${s.id}: mulai (${(start / FPS).toFixed(2)} s) sebelum scene sebelumnya; digeser.`);
    start = prev.start + MIN_SCENE;
  }
  if (end < start + MIN_SCENE) {
    PERINGATAN_WAKTU.push(`Scene ${s.id}: selesai (${(end / FPS).toFixed(2)} s) sebelum atau terlalu dekat dengan awalnya (${(start / FPS).toFixed(2)} s); diperpanjang. Periksa cues dan voDuration di src/data/video.json.`);
    end = start + MIN_SCENE;
  }
  base.push({s, start, end});
});
if (PERINGATAN_WAKTU.length) console.warn('[timing] Data waktu di src/data/video.json tidak wajar:\n' + PERINGATAN_WAKTU.join('\n'));

const leads = base.map((b, i) => {
  if (i === 0) return 0;
  if (b.s.kind !== 'cut') return LEAD;
  // cut: scene sebelumnya harus selesai bicara dulu
  return Math.min(LEAD, Math.max(0, b.start - base[i - 1].end));
});

export const SLOTS: Slot[] = base.map((b, i) => {
  const lead = leads[i];
  const position = b.start - lead;
  const nextB = base[i + 1];
  const overlapNext = nextB && nextB.s.kind !== 'cut' ? TRANS : 0;
  const length = nextB ? nextB.start - leads[i + 1] + overlapNext - position : b.end - position;
  return {
    index: i,
    id: b.s.id,
    start: b.start,
    end: b.end,
    dur: b.end - b.start,
    lead,
    position,
    overlapIn: i > 0 && b.s.kind !== 'cut' ? TRANS : 0,
    length: Math.max(1, length),
  };
});

const last = SLOTS[SLOTS.length - 1];
/** Akhir scene terakhir (tanpa outro). */
export const TOTAL_FRAMES = last.position + last.length;
export const OUTRO_FRAMES = ENABLE_OUTRO ? Math.round(OUTRO_SECONDS * FPS) : 0;
/** Panjang komposisi Main = video + outro. */
export const MAIN_FRAMES = TOTAL_FRAMES + OUTRO_FRAMES;
