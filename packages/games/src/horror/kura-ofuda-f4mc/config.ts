import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「札」の演出データ。
 * 四方の壁の spot-n/e/s/w（調べて札を貼る）と貼った札 ofuda-n/e/s/w、中央奥の長持 chest（蓋はフック openChest）、
 * 戸 kura-door、灯り group kura、長持から現れる oni。placed-all は四枚が貼り終わった状態。
 */
const SCARES = ["scare-hit", "scare-timeout"];
const DIRS: Array<[string, string, string]> = [
  ["n", "北", "最初の札を貼った。長持が、こつん、と内側から小さく鳴った。"],
  ["e", "東", "二枚目。棚の壺が一つ、ひとりでに傾いた。"],
  ["s", "南", "三枚目。戸の隙間の風が、ぴたりと止まった。"],
  ["w", "西", "四枚目。蔵の中が、水の底のように静かになった。"],
];
const place = DIRS.map(([id, jp, text]) => ({
  id: `place-${id}`,
  when: { type: "interact" as const, target: `spot-${id}`, label: `${jp}の壁に札を貼る`, maxDistance: 2.4 },
  unless: SCARES,
  actions: [
    { type: "visible" as const, target: `ofuda-${id}`, visible: true },
    { type: "sound" as const, sound: "thud" as const, at: { node: `spot-${id}` }, volume: 0.5 },
    { type: "subtitle" as const, text, duration: 5 },
    { type: "heartbeat" as const, bpm: 76 },
  ],
}));

export const config: HorrorConfig = {
  slug: "kura-ofuda-f4mc",
  title: "札",
  intro: [
    "曾祖母の家の土蔵。遺品の整理に入ると、中央の長持の上に、四枚の古い札が置いてあった。",
    "戸口の貼り紙。「四方に札を貼り終えるまで、長持を見ないこと」。",
  ],
  spawn: { position: [1.5, 1.6, 1.0], lookAt: [-0.5, 1.5, 3] },
  fog: { color: [0.03, 0.025, 0.02], density: 0.02 },
  ambient: { intensity: 0.08, color: [1, 0.9, 0.75] },
  flashlight: { enabled: false, intensity: 0.5, angleDeg: 45, range: 8, color: [1, 0.95, 0.85] },
  walkSpeed: 0.07,
  droneLevel: 0.05,
  triggers: [
    {
      id: "intro",
      when: { type: "time", at: 1 },
      actions: [
        { type: "sound", sound: "creak", at: "player", volume: 0.3 },
        { type: "subtitle", text: "埃と古い紙の匂い。四つの壁には、札を貼るための薄い枠が残っている。", duration: 5 },
        { type: "objective", text: "四方の壁に札を貼る（E）" },
      ],
    },
    ...place,
    // ---- 小さな異変 ----
    {
      id: "chest-rattle",
      when: { type: "time", at: 60 },
      actions: [
        { type: "custom", name: "rattleChest" },
        { type: "subtitle", text: "長持が、かたかたと小さく揺れた。目を向けてはいけない。", duration: 5 },
        { type: "heartbeat", bpm: 80 },
      ],
    },
    {
      id: "chest-seen",
      when: { type: "look", target: "chest", maxAngleDeg: 15, maxDistance: 5 },
      requires: ["chest-rattle"],
      unless: ["placed-all", ...SCARES],
      actions: [
        { type: "sound", sound: "knock", at: { node: "chest" }, volume: 0.9 },
        { type: "subtitle", text: "見てしまった。長持の内側から、ノックが二回、返ってきた。", duration: 5 },
        { type: "heartbeat", bpm: 96 },
      ],
    },
    {
      id: "jar-fall",
      when: { type: "time", at: 115 },
      actions: [
        { type: "sound", sound: "thud", at: [-2.1, 0.3, 2.5], volume: 0.9 },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.6 },
        { type: "lights", group: "kura", on: false },
        { type: "subtitle", text: "棚の壺が落ちて割れた。灯りが一瞬消えて、戻ったとき、長持の蓋が少し浮いていた。", duration: 6 },
        { type: "drone", level: 0.2 },
      ],
    },
    { id: "kura-back", when: { type: "after", trigger: "jar-fall", delay: 2.5 }, actions: [{ type: "lights", group: "kura", on: true }, { type: "flicker", duration: 0.8 }] },
    // ---- 逃げ道が塞がる ----
    {
      id: "door-shut",
      when: { type: "time", at: 170 },
      actions: [
        { type: "door", door: "kura-door", state: "slam" },
        { type: "door", door: "kura-door", state: "lock" },
        { type: "sound", sound: "slam", at: { node: "kura-door" }, volume: 1 },
        { type: "shake", intensity: 0.025, duration: 0.8 },
        { type: "subtitle", text: "重い戸が、ひとりでに閉まった。閂の落ちる音。残りの札を貼るしかない。", duration: 5 },
        { type: "heartbeat", bpm: 100 },
      ],
    },
    {
      id: "ofuda-tear",
      when: { type: "time", at: 205 },
      unless: SCARES,
      actions: [
        { type: "visible", target: "ofuda-n", visible: false },
        { type: "visible", target: "ofuda-e", visible: false },
        { type: "visible", target: "ofuda-s", visible: false },
        { type: "visible", target: "ofuda-w", visible: false },
        { type: "sound", sound: "rattle", at: "player", volume: 0.8 },
        { type: "lights", group: "kura", on: false },
        { type: "flashlight", state: "on" },
        { type: "fog", density: 0.06, duration: 5 },
        { type: "drone", level: 0.35 },
        { type: "heartbeat", bpm: 110 },
        { type: "subtitle", text: "貼った札が、四枚とも一斉に壁から剥がれて、床に落ちた。灯りが消える。", duration: 6 },
      ],
    },
    {
      id: "placed-all",
      when: { type: "after", trigger: "ofuda-tear", delay: 8 },
      actions: [
        { type: "custom", name: "openChest" },
        { type: "visible", target: "oni", visible: true },
        { type: "sound", sound: "breath", at: { node: "oni" }, volume: 0.9 },
        { type: "heartbeat", bpm: 130 },
        { type: "objective", text: "" },
        { type: "subtitle", text: "長持の蓋が、ゆっくりと持ち上がる。白い髪の長いものが、中から、起き上がってくる。", duration: 6 },
      ],
    },
    // ---- ジャンプスケア ----
    {
      id: "scare-hit",
      when: { type: "look", target: "oni", maxAngleDeg: 22, maxDistance: 8 },
      requires: ["placed-all"],
      unless: SCARES,
      actions: [{ type: "jumpscare", figure: "oni" }],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 320 },
      unless: SCARES,
      actions: [{ type: "visible", target: "oni", visible: true }, { type: "jumpscare", figure: "oni" }],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "札",
          text: "後日、親戚が蔵を開けると、長持の蓋は開け放たれ、中は空だった。\n壁の四枚の札は貼られたまま、全部、蔵の外側を向いていた。",
        },
      ],
    })),
  ],
};
