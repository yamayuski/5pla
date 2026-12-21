import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「貨物ヤードの入換小屋」の演出データ。
 * 編成表 hensei → radio2 → lever → mado5 の interact 連鎖、zone 発火の連結音、人影 irekae / kasha、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "kamotsu-yard-jit4",
  title: "貨物ヤードの入換小屋",
  intro: [
    "深夜の貨物ヤード。",
    "遠くで、連結の、衝撃音。",
  ],
  spawn: { position: [0, 1.6, 0.9], lookAt: [0, 1.3, 5] },
  fog: { color: [0.04, 0.04, 0.035], density: 0.02 },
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
        { type: "subtitle", text: "深夜の貨物ヤード。入換小屋で、翌朝の編成表を、確認する。", duration: 5 },
        { type: "objective", text: "編成表を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "hensei", label: "編成表を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "hensei" }, volume: 0.6 },
        { type: "subtitle", text: "編成表の両数が、一両ずつ、増える。最後尾の貨車の荷主は、あなた。", duration: 5 },
        { type: "objective", text: "無線機を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "radio2", label: "無線機を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "static", at: { node: "radio2" }, volume: 0.6 },
        { type: "subtitle", text: "無線機から、入換の合図。「連結、よし」。声は、あなたの、声。", duration: 5 },
        { type: "objective", text: "レバーを見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "lever", label: "レバーを見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "thud", at: { node: "lever" }, volume: 0.6 },
        { type: "subtitle", text: "転轍機のレバーが、勝手に、倒れる。窓の外の貨車が、こちらへ、進んでくる。", duration: 5 },
        { type: "objective", text: "窓を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "mado5", label: "窓を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "breath", at: { node: "mado5" }, volume: 0.6 },
        { type: "subtitle", text: "窓の外の貨車の扉が、全て、開いている。中は、無人の、座席の列。", duration: 5 },
        { type: "objective", text: "" },
        { type: "heartbeat", bpm: 108 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "z1",
      when: { type: "zone", center: [0, 0, 5], radius: 2.0 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "ヤードの照明が、遠くから、順に、落ちる。連結の衝撃音が、近づく。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "irekae", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "窓の外の線路に、入換担当の影。合図灯を、振り続けているが、誰にも、向けていない。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "irekae", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "irekae", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "kasha", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "貨車の列の闇から、油にまみれた人影。連結器のように、腕を、ぎこちなく、伸ばして、近づく。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "kasha", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "kasha", visible: false },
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
        { type: "lights", group: "ky2", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "線路を、軋ませて、貨車が、こちらへ、進んでくる。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "ky2", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "kasha", visible: true },
        { type: "move", target: "kasha", to: [0.0, 0.0, 5.0], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "kasha", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "kasha" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "kasha" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "貨物ヤードの入換小屋",
          text: "「連結、完了」\n翌朝、貨物列車の最後尾に、見覚えのない貨車が、一両、連結されていた。荷札には、あなたの名前と、「回送」と書かれていた。",
        },
      ],
    })),
  ],
};
