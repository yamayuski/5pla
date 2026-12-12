import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「高圧鉄塔の登塔訓練」の演出データ。
 * interact 連鎖、zone 発火、人影 tower-hito / tower-hito2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "takakura-kanshi-i4hc",
  title: "高圧鉄塔の登塔訓練",
  intro: [
    "夜の鉄塔。",
    "風が、鉄骨を、鳴らす。",
  ],
  spawn: { position: [0, 1.6, 0.9], lookAt: [0, 1.3, 8.0] },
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
        { type: "subtitle", text: "夜の訓練場。登塔の、準備を、する。", duration: 5 },
        { type: "objective", text: "鉄塔の脚を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "ashi", label: "鉄塔の脚を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "ashi" }, volume: 0.6 },
        { type: "subtitle", text: "安全帯のフックが、勝手に、揺れる。上へ、引っ張られている。", duration: 5 },
        { type: "objective", text: "安全帯を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "anzen", label: "安全帯を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "anzen" }, volume: 0.6 },
        { type: "subtitle", text: "点検札の名簿。参加者は三名。札は、四枚、掛かっている。", duration: 5 },
        { type: "objective", text: "点検札を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "satsu", label: "点検札を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "static", at: { node: "satsu" }, volume: 0.6 },
        { type: "subtitle", text: "詰所の無線。「上で、待っています」。", duration: 5 },
        { type: "objective", text: "詰所を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "tsume", label: "詰所を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "thud", at: { node: "tsume" }, volume: 0.6 },
        { type: "subtitle", text: "鉄塔の脚に、手の跡が、上へ向かって、続く。", duration: 5 },
        { type: "objective", text: "" },
        { type: "heartbeat", bpm: 108 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "z1",
      when: { type: "zone", center: [0, 0, 8.0], radius: 2.0 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "頭上で、カラビナの金属音が、一つ、また一つ。誰も、登っていない。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "tower-hito", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "鉄塔の足元、ヘルメットの人影が、上を見上げたまま、立つ。上から、紐のように、血が、一筋、垂れている。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "tower-hito", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "tower-hito", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "tower-hito2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "頭上から、人が、落ちてくる。安全帯の紐が、首に、絡んだまま、顔の前で、止まる。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "tower-hito2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "tower-hito2", visible: false },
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
        { type: "lights", group: "tk", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "訓練場の門が、風で、閉まる。鉄塔の上から、足音が、降りてくる。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "tk", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "tower-hito2", visible: true },
        { type: "move", target: "tower-hito2", to: [0.0, 0.0, 7.2], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "tower-hito2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "tower-hito2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "tower-hito2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "高圧鉄塔の登塔訓練",
          text: "「いっしょに、のぼろう」\n翌朝、鉄塔の頂上に、安全帯が、一本、掛かっていた。人の形を、した結び目で。",
        },
      ],
    })),
  ],
};
