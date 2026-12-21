import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「観光洞窟のガイド小屋」の演出データ。
 * interact 連鎖、zone 発火、人影 gaido / gaido2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "kankoutaxi-gaido-66lf",
  title: "観光洞窟のガイド小屋",
  intro: [
    "閉門後の観光洞窟。",
    "奥から、水の滴る音。",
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
        { type: "subtitle", text: "閉門後の観光洞窟。ガイド小屋で、確認をする。", duration: 5 },
        { type: "objective", text: "入洞者カウンターを見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "counter4", label: "入洞者カウンターを見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "buzz", at: { node: "counter4" }, volume: 0.6 },
        { type: "subtitle", text: "カウンターの数が、帰りの方が、一つ多い。洞窟から、誰かが、ついてきた。", duration: 5 },
        { type: "objective", text: "ヘルメット棚を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "helmet2", label: "ヘルメット棚を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "helmet2" }, volume: 0.6 },
        { type: "subtitle", text: "ヘルメット棚のヘルメットが、一つ、足りない。洞窟の中へ、持っていかれた。", duration: 5 },
        { type: "objective", text: "洞窟地図を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "chizu2", label: "洞窟地図を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "chizu2" }, volume: 0.6 },
        { type: "subtitle", text: "洞窟地図に、あなたの小屋。洞窟の、奥の、行き止まりと、繋がっている。", duration: 5 },
        { type: "objective", text: "ガイド笛を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "fue", label: "ガイド笛を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "whisper", at: { node: "fue" }, volume: 0.6 },
        { type: "subtitle", text: "ガイド笛が、勝手に、鳴る。洞窟の奥から、笛で、返事。", duration: 5 },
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
        { type: "subtitle", text: "洞窟の奥から、遠く、見学者の、行列の足音。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "gaido", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "洞窟の入口の闇の中に、ガイド。提灯を持ち、無言で、手招きしている。足音が、しない。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "gaido", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "gaido", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "gaido2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "洞窟の闇から、無数の見学者が、同時に走り出す。ヘルメットの下は、全員、顔のない、のっぺらぼう。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "gaido2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "gaido2", visible: false },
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
        { type: "lights", group: "gd", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "洞窟の入口の闇が、小屋の中へ、少しずつ、にじんでくる。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "gd", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "gaido2", visible: true },
        { type: "move", target: "gaido2", to: [0.0, 0.0, 4.5], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "gaido2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "gaido2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "gaido2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "観光洞窟のガイド小屋",
          text: "「次の見学者、どうぞ」\n翌日、洞窟の入洞者数は、一人、多く記録された。ガイドの名簿には、あなたの名前が、追加されていた。",
        },
      ],
    })),
  ],
};
