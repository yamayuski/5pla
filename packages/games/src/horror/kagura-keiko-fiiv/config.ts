import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「神楽殿の稽古」の演出データ。
 * interact 連鎖、zone 発火、人影 maibito / maibito2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "kagura-keiko-fiiv",
  title: "神楽殿の稽古",
  intro: [
    "祭りの前夜の神楽殿。",
    "遠くで、笛の音。",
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
        { type: "subtitle", text: "祭りの前夜。神楽殿の、面を虫干しする。", duration: 5 },
        { type: "objective", text: "舞台を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "butai", label: "舞台を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "thud", at: { node: "butai" }, volume: 0.6 },
        { type: "subtitle", text: "舞台の面が、こちらを向いている。昨日まで、棚にあった、鬼の面。", duration: 5 },
        { type: "objective", text: "神楽面の棚を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "men", label: "神楽面の棚を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "men" }, volume: 0.6 },
        { type: "subtitle", text: "面の棚の隙間が、一つ、増えている。面の数が、数えるたび、減る。", duration: 5 },
        { type: "objective", text: "太鼓を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "taiko", label: "太鼓を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "rumble", at: { node: "taiko" }, volume: 0.6 },
        { type: "subtitle", text: "太鼓の皮が、内側から、押されている。ゆっくり、ふくらむ。", duration: 5 },
        { type: "objective", text: "衣装箱を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "isho", label: "衣装箱を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "isho" }, volume: 0.6 },
        { type: "subtitle", text: "衣装箱の中の衣装が、人の形に、畳まれている。袖から、爪が、覗く。", duration: 5 },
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
        { type: "subtitle", text: "太鼓が、一つ、とん、と鳴る。バチは、誰の手にも、ない。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "maibito", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "舞台の奥に、鬼面の舞い手。太鼓の音もないのに、静かに、舞い始める。足音だけが、拍を刻む。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "maibito", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "maibito", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "maibito2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "鬼面が、一気に、客席へ跳ぶ。面の奥の目が、あなたの目と、重なる。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "maibito2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "maibito2", visible: false },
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
        { type: "lights", group: "kg", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "太鼓の音が、四方から、鳴り出す。出口の扉が、舞い手の影に、塞がれる。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "kg", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "maibito2", visible: true },
        { type: "move", target: "maibito2", to: [0.0, 0.0, 5.4], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "maibito2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "maibito2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "maibito2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "神楽殿の稽古",
          text: "「奉納、いたします」\n翌朝、舞台の鬼面の裏に、あなたの汗が、貼りついていた。面は、まだ、生温かった。",
        },
      ],
    })),
  ],
};
