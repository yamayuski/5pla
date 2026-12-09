import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「紙芝居の最後の一枚」の演出データ。
 * 舞台 stage / 屋台 stall の interact 連鎖、人影 kid / storyteller、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "kamishibai-koen-oo20",
  title: "紙芝居の最後の一枚",
  intro: [
    "日没後の公園。",
    "紙芝居の舞台だけが、薄く、光っている。",
  ],
  spawn: { position: [0, 1.6, 1.2], lookAt: [0, 1.3, 8] },
  fog: { color: [0.05, 0.05, 0.06], density: 0.012 },
  ambient: { intensity: 0.18, color: [0.8, 0.85, 0.9] },
  flashlight: { enabled: true, intensity: 0.9, angleDeg: 38, range: 14, color: [1, 0.96, 0.88] },
  walkSpeed: 0.085,
  droneLevel: 0.05,
  triggers: [
    {
      id: "intro",
      when: { type: "time", at: 1 },
      actions: [
        { type: "sound", sound: "chime", at: "player", volume: 0.3 },
        { type: "subtitle", text: "日没後の公園。紙芝居屋が、まだ、舞台を出している。客席は、あなた一人。", duration: 5 },
        { type: "objective", text: "舞台の前に座る" },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "stage", label: "一枚目をめくる", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "knock", at: { node: "stage" }, volume: 0.5 },
        { type: "subtitle", text: "絵の中の子供は、八人。めくるたび、ひとり、いなくなる。……声は、後ろの席から。", duration: 5 },
        { type: "objective", text: "次をめくる" },
        { type: "heartbeat", bpm: 74 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "stage", label: "次をめくる", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "giggle", at: "behind", volume: 0.5 },
        { type: "subtitle", text: "絵の子供は、四人。背後の客席に、小さな足音が、増えている。", duration: 5 },
        { type: "flicker", duration: 0.4 },
        { type: "heartbeat", bpm: 88 },
      ],
    },
    {
      id: "k1",
      when: { type: "time", at: 98 },
      actions: [
        { type: "visible", target: "kid", visible: true },
        { type: "sound", sound: "giggle", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "客席のベンチに、子供の影。みんな、舞台ではなく、あなたを、見ている。", duration: 4 },
        { type: "heartbeat", bpm: 94 },
      ],
    },
    {
      id: "k1-gone",
      when: { type: "lookAway", target: "kid", minAngleDeg: 70 },
      requires: ["k1"],
      actions: [
        { type: "visible", target: "kid", visible: false },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "a1",
      when: { type: "interact", target: "stall", label: "水飴を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "stall" }, volume: 0.6 },
        { type: "subtitle", text: "屋台の水飴は、さっき、あなたが買った覚えのない、数だけ減っている。", duration: 5 },
        { type: "heartbeat", bpm: 102 },
        { type: "flicker", duration: 0.5 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "stage", label: "最後の一枚をめくる", maxDistance: 3 },
      requires: ["a1"],
      actions: [
        { type: "sound", sound: "thud", at: { node: "stage" }, volume: 0.7 },
        { type: "subtitle", text: "最後の一枚は、白紙。……いや、薄く、人の影。あなたの、座っている姿。", duration: 5 },
        { type: "heartbeat", bpm: 110 },
        { type: "flicker", duration: 0.6 },
      ],
    },
    {
      id: "st1",
      when: { type: "time", at: 140 },
      actions: [
        { type: "visible", target: "storyteller", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "舞台の陰に、紙芝居屋。「さあ、お話の続き」。拍子木が、遅れて、鳴る。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "st1-gone",
      when: { type: "lookAway", target: "storyteller", minAngleDeg: 70 },
      requires: ["st1"],
      actions: [
        { type: "visible", target: "storyteller", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.5 },
      ],
    },
    {
      id: "lock",
      when: { type: "time", at: 168 },
      actions: [
        { type: "door", door: "exit-door", state: "lock" },
        { type: "sound", sound: "slam", at: { node: "exit-door" }, volume: 0.8 },
        { type: "shake", intensity: 0.04, duration: 1.5 },
        { type: "lights", group: "park", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "街灯が、一つずつ、消えていく。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "park", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "storyteller", visible: true },
        { type: "move", target: "storyteller", to: [0, 0, 5], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "storyteller", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "storyteller" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "storyteller" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "紙芝居の最後の一枚",
          text: "「おしまい。……あなたの、ね」\n翌朝、公園の紙芝居の舞台には、最後の絵として、あなたが座る姿が、貼られていた。",
        },
      ],
    })),
  ],
};
