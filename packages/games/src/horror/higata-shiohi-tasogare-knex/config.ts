import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「干潟の潮の満ち引き」の演出データ。
 * interact 連鎖、zone 発火、人影 sunaji-h / sunaji-h2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "higata-shiohi-tasogare-knex",
  title: "干潟の潮の満ち引き",
  intro: [
    "夕暮れの干潟。",
    "潮の、引く音。",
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
        { type: "subtitle", text: "夕暮れの干潟。潮が満ちる前に、見回る。", duration: 5 },
        { type: "objective", text: "潮見表を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "shiomi", label: "潮見表を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "shiomi" }, volume: 0.6 },
        { type: "subtitle", text: "潮見表の満潮時刻が、勝手に、早まる。針が、あなたの、時計と、ずれていく。", duration: 5 },
        { type: "objective", text: "杭を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "kui", label: "杭を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "thud", at: { node: "kui" }, volume: 0.6 },
        { type: "subtitle", text: "杭の数が、増えている。増えた杭には、人の髪が、巻きついている。", duration: 5 },
        { type: "objective", text: "双眼鏡を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "soukan2", label: "双眼鏡を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "whisper", at: { node: "soukan2" }, volume: 0.6 },
        { type: "subtitle", text: "双眼鏡の先、砂地に、点々と、人影。全員、同じ向きに、こちらを、見ている。", duration: 5 },
        { type: "objective", text: "長靴を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "nagagutsu", label: "長靴を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "nagagutsu" }, volume: 0.6 },
        { type: "subtitle", text: "長靴の中に、砂。靴底に、外から来た、足跡が、付いている。", duration: 5 },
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
        { type: "subtitle", text: "潮の引く音。遠くの砂が、ずるずると、動いている。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "sunaji-h", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "窓の外、砂地に、立つ人影。足が、砂に、半分、埋まっている。潮が引くたび、少しずつ、近づく。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "sunaji-h", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "sunaji-h", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "sunaji-h2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "砂の下から、無数の手が、一斉に、這い出す。満ちてきた潮が、小屋の床まで、一気に、押し寄せる。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "sunaji-h2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "sunaji-h2", visible: false },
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
        { type: "lights", group: "hg", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "潮が、一気に、満ちる。小屋の周りの砂地が、水に、飲まれ、道が、消える。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "hg", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "sunaji-h2", visible: true },
        { type: "move", target: "sunaji-h2", to: [0.0, 0.0, 6.3], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "sunaji-h2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "sunaji-h2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "sunaji-h2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "干潟の潮の満ち引き",
          text: "「おいで、おいで」\n翌朝、干潟の足跡は、沖へ向かって、続いていた。あなたの長靴だけが、小屋に、残されていた。",
        },
      ],
    })),
  ],
};
