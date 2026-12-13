import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「化石発掘現場の仮設テント」の演出データ。
 * interact 連鎖、zone 発火、人影 kaseki-hone / kaseki-hone2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "kaseki-hakkutsu-tent-q0lt",
  title: "化石発掘現場の仮設テント",
  intro: [
    "崖下の夜。",
    "土の崩れる音。",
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
        { type: "subtitle", text: "崖下の発掘現場。夜番に、就く。", duration: 5 },
        { type: "objective", text: "化石層を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "kasekiso", label: "化石層を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "buzz", at: { node: "kasekiso" }, volume: 0.6 },
        { type: "subtitle", text: "発掘図の骨の位置と、露出した骨が、一致。図は、昨日描いた。骨は、今朝まで、なかった。", duration: 5 },
        { type: "objective", text: "刷毛を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "hake", label: "刷毛を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "hake" }, volume: 0.6 },
        { type: "subtitle", text: "刷毛が、土を、勝手に、掃いている。見えない手が、持っている。", duration: 5 },
        { type: "objective", text: "ランタンを見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "lantern", label: "ランタンを見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "drip", at: { node: "lantern" }, volume: 0.6 },
        { type: "subtitle", text: "ランタンの光が、層に、人の影を、描く。影だけ、肩が、上下している。", duration: 5 },
        { type: "objective", text: "発掘図を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "hakkutsuzu", label: "発掘図を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "breath", at: { node: "hakkutsuzu" }, volume: 0.6 },
        { type: "subtitle", text: "層から、かすかに、息の音。何千年も、前の、息。", duration: 5 },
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
        { type: "subtitle", text: "層の土が、ぱらぱら、と、崩れた。下から、白い指先が、一本、のぞいた。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "kaseki-hone", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "テントの影に、白い骨の人型が、座っている。肋骨が、呼吸のように、上下している。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "kaseki-hone", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "kaseki-hone", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "kaseki-hone2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "崖の層が、崩れる。壁のように、並んだ化石の眼窩が、一斉に、こちらを、向く。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "kaseki-hone2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "kaseki-hone2", visible: false },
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
        { type: "lights", group: "kh", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "テントの入口が、土砂で、塞がる。化石層の骨が、すべて、人の形に、組み上がっていく。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "kh", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "kaseki-hone2", visible: true },
        { type: "move", target: "kaseki-hone2", to: [0.0, 0.0, 5.4], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "kaseki-hone2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "kaseki-hone2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "kaseki-hone2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "化石発掘現場の仮設テント",
          text: "「ほりだして、くれた」\n翌朝、発掘現場には、新しい層の骨が、一体、露出していた。あなたの手に、よく似た、指の骨だった。",
        },
      ],
    })),
  ],
};
