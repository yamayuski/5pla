import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「取り込み」の演出データ。
 * ベランダの白いシーツ sheet-1〜3（調べて取り込む。薄いので向こうの人影が透ける）、人影 sil-1〜3 と intruder、
 * 掃き出し窓 slider、灯り group room / balcony。フック：wind。gate-N は取り込める時刻。
 */
const SCARES = ["scare-hit", "scare-timeout"];

const take = (n: number, gate: string, text: string, acts: Array<Record<string, unknown>>) => ({
  id: `take-${n}`,
  when: { type: "interact" as const, target: `sheet-${n}`, label: "シーツを取り込む", maxDistance: 2.2 },
  requires: [gate],
  unless: SCARES,
  actions: [
    { type: "visible" as const, target: `sheet-${n}`, visible: false },
    { type: "sound" as const, sound: "rattle" as const, at: { node: `sheet-${n}` }, volume: 0.5 },
    ...(acts as never[]),
    { type: "subtitle" as const, text, duration: 6 },
  ],
});

export const config: HorrorConfig = {
  slug: "balcony-laundry-v9ck",
  title: "取り込み",
  intro: [
    "九階のベランダに、干しっぱなしのシーツ。日没までに取り込むはずだった。",
    "風がやんだ。外は、もう真っ暗だ。",
  ],
  spawn: { position: [-0.4, 1.6, 0.5], lookAt: [0.2, 1.4, 1.2] },
  fog: { color: [0.02, 0.02, 0.03], density: 0.02 },
  ambient: { intensity: 0.1, color: [0.8, 0.85, 1] },
  flashlight: { enabled: false, intensity: 0.5, angleDeg: 50, range: 7, color: [1, 0.97, 0.9] },
  walkSpeed: 0.06,
  droneLevel: 0.04,
  triggers: [
    {
      id: "intro",
      when: { type: "time", at: 1 },
      actions: [
        { type: "subtitle", text: "三枚のシーツが、ロープに掛かっている。向こうの棟の窓あかりが、遠くにぽつぽつ。", duration: 5 },
        { type: "objective", text: "シーツを取り込む（E）" },
      ],
    },
    take(1, "intro", "シーツの向こうに立っていたのは、人の形をした影だった。取り込んだ今は、そこにいない。", [
      { type: "visible", target: "sil-1", visible: true },
      { type: "heartbeat", bpm: 74 },
    ]),
    {
      id: "sil-1-away",
      when: { type: "lookAway", target: "sil-1", minAngleDeg: 70 },
      requires: ["take-1"],
      actions: [{ type: "visible", target: "sil-1", visible: false }, { type: "sound", sound: "step", at: "behind", volume: 0.4 }],
    },
    {
      id: "gate-2",
      when: { type: "time", at: 75 },
      actions: [
        { type: "custom", name: "wind" },
        { type: "sound", sound: "whisper", at: { node: "sheet-2" }, volume: 0.5 },
        { type: "visible", target: "sil-2", visible: true },
        { type: "subtitle", text: "風が戻った。二枚目のシーツの後ろに、人影が透けている。", duration: 5 },
        { type: "heartbeat", bpm: 82 },
      ],
    },
    take(2, "gate-2", "二枚目の向こうにも、誰もいない。足元に、濡れた足跡が二つ。", [{ type: "heartbeat", bpm: 90 }]),
    {
      id: "gate-3",
      when: { type: "time", at: 135 },
      actions: [
        { type: "visible", target: "sil-3", visible: true },
        { type: "sound", sound: "breath", at: { node: "sheet-3" }, volume: 0.6 },
        { type: "lights", group: "balcony", on: false },
        { type: "subtitle", text: "ベランダの灯りが落ちた。三枚目のシーツの後ろの影は、さっきより大きい。", duration: 5 },
        { type: "drone", level: 0.15 },
      ],
    },
    { id: "bal-on", when: { type: "after", trigger: "gate-3", delay: 3 }, actions: [{ type: "lights", group: "balcony", on: true }, { type: "flicker", duration: 0.8 }] },
    take(3, "gate-3", "最後の一枚。シーツが手から離れた瞬間、すぐ目の前に、誰かの足だけが見えた。", [{ type: "heartbeat", bpm: 100 }]),
    // ---- 逃げ道が塞がる ----
    {
      id: "lock",
      when: { type: "time", at: 200 },
      actions: [
        { type: "door", door: "slider", state: "slam" },
        { type: "door", door: "slider", state: "lock" },
        { type: "sound", sound: "slam", at: { node: "slider" }, volume: 0.9 },
        { type: "shake", intensity: 0.02, duration: 0.8 },
        { type: "lights", group: "room", on: false },
        { type: "lights", group: "balcony", on: false },
        { type: "flashlight", state: "on" },
        { type: "custom", name: "wind" },
        { type: "fog", density: 0.06, duration: 5 },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 108 },
        { type: "subtitle", text: "窓が閉まり、鍵の音。室内の灯りも、ベランダの灯りも消えた。外は、九階の風だけ。", duration: 6 },
      ],
    },
    {
      id: "intruder-show",
      when: { type: "after", trigger: "lock", delay: 9 },
      actions: [
        { type: "visible", target: "intruder", visible: true },
        { type: "sound", sound: "breath", at: { node: "intruder" }, volume: 0.9 },
        { type: "heartbeat", bpm: 130 },
        { type: "subtitle", text: "ベランダの東端、手すりの外側から、白い服の人が、ゆっくりと乗り越えてくる。", duration: 6 },
      ],
    },
    // ---- ジャンプスケア ----
    {
      id: "scare-hit",
      when: { type: "look", target: "intruder", maxAngleDeg: 25, maxDistance: 8 },
      requires: ["intruder-show"],
      unless: SCARES,
      actions: [{ type: "jumpscare", figure: "intruder" }],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 320 },
      unless: SCARES,
      actions: [{ type: "visible", target: "intruder", visible: true }, { type: "jumpscare", figure: "intruder" }],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "取り込み",
          text: "翌朝、管理人は九階のベランダの手すりに、ぐっしょり濡れた三枚のシーツが掛かっているのを見た。\n洗濯物は、さっき取り込んだはずだった。",
        },
      ],
    })),
  ],
};
