import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「天文台のスリット」の演出データ。
 * 星図 chart → scope → control → notebook の interact 連鎖、zone 発火の回転、人影 viewer / star、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "tenmondai-dome-xug6",
  title: "天文台のスリット",
  intro: [
    "閉館後の天文台。",
    "ドームの風の音。",
  ],
  spawn: { position: [0, 1.6, 0.9], lookAt: [0, 1.3, 7] },
  fog: { color: [0.02, 0.02, 0.05], density: 0.014 },
  ambient: { intensity: 0.15, color: [0.8, 0.85, 0.9] },
  flashlight: { enabled: true, intensity: 0.9, angleDeg: 38, range: 14, color: [1, 0.96, 0.88] },
  walkSpeed: 0.085,
  droneLevel: 0.05,
  triggers: [
    {
      id: "intro",
      when: { type: "time", at: 1 },
      actions: [
        { type: "sound", sound: "breath", at: "player", volume: 0.3 },
        { type: "subtitle", text: "観望会のあとの天文台。ドームを閉めて、鍵を返す。", duration: 5 },
        { type: "objective", text: "星図を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "chart", label: "星図を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "chart" }, volume: 0.6 },
        { type: "subtitle", text: "星図に、見覚えのない、星座が、描き足されている。人が、両手を、広げた形。", duration: 5 },
        { type: "objective", text: "望遠鏡を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "scope", label: "望遠鏡を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "thud", at: { node: "scope" }, volume: 0.6 },
        { type: "subtitle", text: "接眼レンズの中。星の一つが、瞬きをした。それが、目だと気づく。", duration: 5 },
        { type: "objective", text: "操作盤を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "control", label: "操作盤を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "slam", at: { node: "control" }, volume: 0.6 },
        { type: "subtitle", text: "スリットを閉じる、ボタンが、反応しない。ドームが、きしみながら、勝手に、回る。", duration: 5 },
        { type: "objective", text: "観測ノートを見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "notebook", label: "観測ノートを見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "drip", at: { node: "notebook" }, volume: 0.6 },
        { type: "subtitle", text: "観測ノートの、最後の頁。「今夜、星が、一つ、増えた」。あなたの、筆跡。", duration: 5 },
        { type: "objective", text: "" },
        { type: "heartbeat", bpm: 108 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "z1",
      when: { type: "zone", center: [0, 0, 6], radius: 2.0 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "ドームが、ゆっくり、回りだす。スリットの隙間が、こちらを、向く。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "viewer", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "望遠鏡の脇に、人影。接眼レンズに、顔を、押しつけたまま、動かない。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "viewer", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "viewer", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "star", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "スリットの向こうの、夜空の一点が、近づく。人の形をした影が、ドームに降りてくる。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "star", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "star", visible: false },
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
        { type: "lights", group: "dome", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "星明かりが、急に、消える。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "dome", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "star", visible: true },
        { type: "move", target: "star", to: [0.0, 0.0, 5.0], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "star", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "star" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 324 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "star" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "天文台のスリット",
          text: "「観測完了」\n翌朝、天文台の長期露出写真に、ドームの中に立つ人影が、写っていた。星図の新しい星座の名は、あなたの名前だった。",
        },
      ],
    })),
  ],
};
