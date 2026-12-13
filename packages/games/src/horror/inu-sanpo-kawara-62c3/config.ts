import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「犬の散歩コース」の演出データ。
 * interact 連鎖、zone 発火、人影 sanpo-hito / sanpo-hito2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "inu-sanpo-kawara-62c3",
  title: "犬の散歩コース",
  intro: [
    "夜の河川敷。",
    "川の音と、犬の息。",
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
        { type: "subtitle", text: "夜の河川敷。犬との散歩の途中、橋の下で、止まる。", duration: 5 },
        { type: "objective", text: "リードを見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "lead", label: "リードを見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "thud", at: { node: "lead" }, volume: 0.6 },
        { type: "subtitle", text: "リードの先の輪が、無い。誰かの手の、形に、締めつけた跡。", duration: 5 },
        { type: "objective", text: "ベンチを見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "bench", label: "ベンチを見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "drip", at: { node: "bench" }, volume: 0.6 },
        { type: "subtitle", text: "ベンチに、湿った座り跡。座面の水が、下流から、足で、上がってきた形。", duration: 5 },
        { type: "objective", text: "街灯を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "gaitou", label: "街灯を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "buzz", at: { node: "gaitou" }, volume: 0.6 },
        { type: "subtitle", text: "街灯が、あなたの影を、二つ、落としている。もう一つは、歩いて、いる。", duration: 5 },
        { type: "objective", text: "ゴミ箱を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "gomibako", label: "ゴミ箱を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "gomibako" }, volume: 0.6 },
        { type: "subtitle", text: "ゴミ箱の中から、散歩袋が、ひとりでに、あふれる。数が、毎回、合わない。", duration: 5 },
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
        { type: "subtitle", text: "リードが、突然、ぴんと、張った。犬は、後ろで、震えている。前へ、引かれているのに。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "sanpo-hito", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "橋脚の影に、リードを持つ、人影。繋がれている先に、何もない。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "sanpo-hito", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "sanpo-hito", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "sanpo-hito2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "リードの先が、闇から、ぐいと、引かれる。引いている何かが、あなたの足に、絡みつく。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "sanpo-hito2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "sanpo-hito2", visible: false },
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
        { type: "lights", group: "is", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "犬の吠え声が、遠のく。橋の上の車の音が、止まり、橋脚の出口が、闇に、呑まれる。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "is", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "sanpo-hito2", visible: true },
        { type: "move", target: "sanpo-hito2", to: [0.0, 0.0, 5.4], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "sanpo-hito2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "sanpo-hito2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "sanpo-hito2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "犬の散歩コース",
          text: "「いっしょに、いこ」\n翌朝、河川敷で、リードの先を握った犬が、一匹、座っていた。握っているのは、あなたの手袋だった。",
        },
      ],
    })),
  ],
};
