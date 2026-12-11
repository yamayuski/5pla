import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「南極基地の食料庫」の演出データ。
 * interact 連鎖、zone 発火、人影 taiin / taiin2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "nankyoku-kichi-soko-4uic",
  title: "南極基地の食料庫",
  intro: [
    "南極観測基地の食料庫。",
    "外は、ブリザード。",
  ],
  spawn: { position: [0, 1.6, 0.9], lookAt: [0, 1.3, 5.0] },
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
        { type: "subtitle", text: "南極の観測基地。食料庫で、在庫を数える。", duration: 5 },
        { type: "objective", text: "缶詰棚を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "kanzume", label: "缶詰棚を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "kanzume" }, volume: 0.6 },
        { type: "subtitle", text: "在庫表の合計が、毎回違う。隊員名簿の欄外に、一人分、余分な配給。", duration: 5 },
        { type: "objective", text: "在庫表を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "zaiko", label: "在庫表を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "zaiko" }, volume: 0.6 },
        { type: "subtitle", text: "缶詰棚の缶が、全て、ラベルを剥がされている。中身の音が、液体ではない。", duration: 5 },
        { type: "objective", text: "冷凍庫を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "reitou", label: "冷凍庫を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "thud", at: { node: "reitou" }, volume: 0.6 },
        { type: "subtitle", text: "冷凍庫の中に、霜の人影。扉の内側に、爪の跡。", duration: 5 },
        { type: "objective", text: "無線機を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "musen9", label: "無線機を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "static", at: { node: "musen9" }, volume: 0.6 },
        { type: "subtitle", text: "無線機から、救助要請。声は、あなた。送信元は、この基地。", duration: 5 },
        { type: "objective", text: "" },
        { type: "heartbeat", bpm: 108 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "z1",
      when: { type: "zone", center: [0, 0, 5.0], radius: 2.0 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "食料庫の換気扇が止まる。外のブリザードが、壁を叩く音だけになる。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "taiin", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "棚の奥に、防寒服の隊員。霜だらけのフードの中で、缶詰を、一つずつ、口に運んでいる。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "taiin", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "taiin", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "taiin2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "凍った防寒服の群れが、一斉に、フードを上げる。全員、同じ顔。あなたの顔が、霜の下から、笑う。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "taiin2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "taiin2", visible: false },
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
        { type: "lights", group: "nk", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "外の足音が、食料庫の扉の前で、止まる。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "nk", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "taiin2", visible: true },
        { type: "move", target: "taiin2", to: [0.0, 0.0, 4.5], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "taiin2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "taiin2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "taiin2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "南極基地の食料庫",
          text: "「配給です」\n翌春、交代の隊が食料庫を開けた。在庫は一つも減っていない。隊員名簿の数が、一人、多かった。",
        },
      ],
    })),
  ],
};
