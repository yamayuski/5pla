import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「路地の提灯の行列」の演出データ。
 * interact 連鎖、zone 発火、人影 kamuro / kamuro2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "izakaya-roji-gzik",
  title: "路地の提灯の行列",
  intro: [
    "祭の夜の薄暗い路地。",
    "遠くで、祭囃子。",
  ],
  spawn: { position: [0, 1.6, 0.9], lookAt: [0, 1.3, 7.0] },
  fog: { color: [0.05, 0.05, 0.045], density: 0.03 },
  ambient: { intensity: 0.2, color: [0.8, 0.85, 0.9] },
  flashlight: { enabled: true, intensity: 0.9, angleDeg: 38, range: 14, color: [1, 0.96, 0.88] },
  walkSpeed: 0.085,
  droneLevel: 0.05,
  triggers: [
    {
      id: "intro",
      when: { type: "time", at: 1 },
      actions: [
        { type: "sound", sound: "breath", at: "player", volume: 0.3 },
        { type: "subtitle", text: "祭の夜の路地。提灯に、灯りを、付けて回る。", duration: 5 },
        { type: "objective", text: "提灯を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "chochin2", label: "提灯を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "buzz", at: { node: "chochin2" }, volume: 0.6 },
        { type: "subtitle", text: "提灯を点ける。遠くの一つが、消える。点けるほど、暗くなる。", duration: 5 },
        { type: "objective", text: "玄関戸を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "genkan", label: "玄関戸を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "whisper", at: { node: "genkan" }, volume: 0.6 },
        { type: "subtitle", text: "玄関戸の隙間から、目。全ての戸に、同じ目。", duration: 5 },
        { type: "objective", text: "郵便受けを見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "yubin2", label: "郵便受けを見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "thud", at: { node: "yubin2" }, volume: 0.6 },
        { type: "subtitle", text: "郵便受けの中に、赤い、小さな、手毬。転がり出て、足元で、止まる。", duration: 5 },
        { type: "objective", text: "井戸を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "ido", label: "井戸を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "drip", at: { node: "ido" }, volume: 0.6 },
        { type: "subtitle", text: "井戸の底から、提灯の灯り。灯りを持つ手が、這い上がってくる。", duration: 5 },
        { type: "objective", text: "" },
        { type: "heartbeat", bpm: 108 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "z1",
      when: { type: "zone", center: [0, 0, 7.0], radius: 2.0 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "祭囃子が、遠ざかる。路地に、足音だけが、残る。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "kamuro", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "路地の奥に、赤い着物の子。提灯を一つ、掲げて、立っている。こちらが、歩み寄るほど、同じだけ、後ろへ下がる。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "kamuro", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "kamuro", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "kamuro2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "路地の全ての提灯が、一斉に灯る。戸が、全て開き、赤い着物の子が、無数に、出てくる。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "kamuro2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "kamuro2", visible: false },
        { type: "sound", sound: "thud", at: "behind", volume: 0.5 },
      ],
    },
    {
      id: "lock",
      when: { type: "time", at: 172 },
      actions: [
        { type: "door", door: "exit-door", state: "lock" },
        { type: "sound", sound: "slam", at: { node: "exit-door" }, volume: 0.8 },
        { type: "shake", intensity: 0.05, duration: 1.5 },
        { type: "lights", group: "ir", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "路地の戸が、奥から、一軒ずつ、ぴしゃり、と、閉まっていく。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "ir", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "kamuro2", visible: true },
        { type: "move", target: "kamuro2", to: [0.0, 0.0, 6.3], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "kamuro2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "kamuro2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "kamuro2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "路地の提灯の行列",
          text: "「あそぼ」\n翌朝、路地の提灯は、全て消えていた。井戸の脇に、赤い手毬と、あなたの、提灯だけが、灯ったまま、残っていた。",
        },
      ],
    })),
  ],
};
