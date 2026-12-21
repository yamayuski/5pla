import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「電話交換台の深夜当直」の演出データ。
 * interact 連鎖、zone 発火、人影 kokan-hito / kokan-hito2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "kokan-dai-yakin-q3vk",
  title: "電話交換台の深夜当直",
  intro: [
    "旧電話局の交換室。",
    "ランプの明滅。",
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
        { type: "subtitle", text: "旧電話局の交換室。当直に、つく。", duration: 5 },
        { type: "objective", text: "交換台を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "kokandai", label: "交換台を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "buzz", at: { node: "kokandai" }, volume: 0.6 },
        { type: "subtitle", text: "交換台のランプが、一つ、点滅。差し込むと、聞こえるのは、自分の、呼吸。", duration: 5 },
        { type: "objective", text: "接続コードを見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "cord", label: "接続コードを見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "cord" }, volume: 0.6 },
        { type: "subtitle", text: "接続コードが、二本、絡んでいる。ほどくと、先は、同じ穴。", duration: 5 },
        { type: "objective", text: "通話記録簿を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "kiroku", label: "通話記録簿を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "knock", at: { node: "kiroku" }, volume: 0.6 },
        { type: "subtitle", text: "通話記録簿の最後の行。発信者、あなた。時刻は、今から、五分後。", duration: 5 },
        { type: "objective", text: "受話器を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "juwaki", label: "受話器を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "whisper", at: { node: "juwaki" }, volume: 0.6 },
        { type: "subtitle", text: "受話器から、小さな声。「うしろ、うしろ」。声は、あなたの声。", duration: 5 },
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
        { type: "subtitle", text: "ジジ、と、ランプが灯る。回線は、とっくに、切られている。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "kokan-hito", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "交換台の向こう、ヘッドセットの人影。背を向けたまま、プラグを、一本ずつ、抜き差ししている。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "kokan-hito", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "kokan-hito", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "kokan-hito2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "全部の回線が、同時に、鳴る。人影が、振り向く。口が、受話器の形に、裂けている。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "kokan-hito2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "kokan-hito2", visible: false },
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
        { type: "lights", group: "kd", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "交換室の扉に、錠が下りる。全回線のランプが、赤く、点く。受話器が、一斉に、持ち上がる。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "kd", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "kokan-hito2", visible: true },
        { type: "move", target: "kokan-hito2", to: [0.0, 0.0, 5.4], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "kokan-hito2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "kokan-hito2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "kokan-hito2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "電話交換台の深夜当直",
          text: "「もしもし、つながりました」\n翌朝、交換台の通話記録簿の最終行に、あなたの名前と、通話中、の文字が、残っていた。",
        },
      ],
    })),
  ],
};
