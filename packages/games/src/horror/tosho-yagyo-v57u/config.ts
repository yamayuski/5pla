import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「書庫の貸出請求」の演出データ。
 * interact 連鎖、zone 発火、人影 gakusei / gakusei2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "tosho-yagyo-v57u",
  title: "書庫の貸出請求",
  intro: [
    "夜の書庫。",
    "紙の匂いと、空調の唸り。",
  ],
  spawn: { position: [0, 1.6, 0.9], lookAt: [0, 1.3, 6.0] },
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
        { type: "subtitle", text: "夜の大学図書館。閉架書庫で、請求の本を探す。", duration: 5 },
        { type: "objective", text: "移動書架を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "shoka", label: "移動書架を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "shoka" }, volume: 0.6 },
        { type: "subtitle", text: "請求票の題名。「あなたが、この書庫で見つかった日」。請求番号は、今日の日付。", duration: 5 },
        { type: "objective", text: "請求カウンターを見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "counter", label: "請求カウンターを見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "thud", at: { node: "counter" }, volume: 0.6 },
        { type: "subtitle", text: "書架の隙間に、一冊だけ、飛び出した本。背表紙に、あなたの名前。", duration: 5 },
        { type: "objective", text: "脚立を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "kyatatsu", label: "脚立を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "creak", at: { node: "kyatatsu" }, volume: 0.6 },
        { type: "subtitle", text: "脚立が、書架の上段に、立てかけられている。誰かが、登った跡がある。", duration: 5 },
        { type: "objective", text: "台車を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "daisha", label: "台車を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "whisper", at: { node: "daisha" }, volume: 0.6 },
        { type: "subtitle", text: "台車の本が、全部、同じ題名。「出られない」。", duration: 5 },
        { type: "objective", text: "" },
        { type: "heartbeat", bpm: 108 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "z1",
      when: { type: "zone", center: [0, 0, 6.0], radius: 2.0 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "どこかの書架が、勝手に、ごとり、と動いた。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "gakusei", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "書架の通路の奥に、学生服の人影。背表紙を、一冊ずつ、指でなぞりながら、あなたの方へ、近づく。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "gakusei", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "gakusei", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "gakusei2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "移動書架が、轟音とともに、左右から迫る。隙間から、無数の本と手が、あなたを引き込む。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "gakusei2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "gakusei2", visible: false },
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
        { type: "lights", group: "ty", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "移動書架が、ゆっくり、通路を塞ぐ。出口の方向が、本の壁になる。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "ty", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "gakusei2", visible: true },
        { type: "move", target: "gakusei2", to: [0.0, 0.0, 5.4], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "gakusei2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "gakusei2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "gakusei2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "書庫の貸出請求",
          text: "「貸出、延長しますか？」\n翌朝、閉架書庫の蔵書に、新しい一冊が加わっていた。表紙は、あなたの顔写真。",
        },
      ],
    })),
  ],
};
