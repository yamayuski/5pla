import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「ため池の水抜き」の演出データ。
 * interact 連鎖、zone 発火、人影 tk-hito / tk-hito2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "tameike-kagi-k1-k6zr",
  title: "ため池の水抜き",
  intro: [
    "夜明け前のため池。",
    "遠くの蛙の声が、ふと、止む。",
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
        { type: "subtitle", text: "夜明け前、水利組合の当番で池へ。", duration: 5 },
        { type: "objective", text: "水位標を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "suii", label: "水位標を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "giggle", at: { node: "suii" }, volume: 0.6 },
        { type: "subtitle", text: "樋門の奥から、ごぼごぼと、笑うような、音。", duration: 5 },
        { type: "objective", text: "樋門を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "himon", label: "樋門を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "drip", at: { node: "himon" }, volume: 0.6 },
        { type: "subtitle", text: "池底に、鳥居の頭。昨日までは、なかった。", duration: 5 },
        { type: "objective", text: "草刈り機を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "kusakari", label: "草刈り機を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "kusakari" }, volume: 0.6 },
        { type: "subtitle", text: "草刈り機が、ひとりでに、かかる。刃に、髪が、絡みつく。", duration: 5 },
        { type: "objective", text: "池底の鳥居を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "torii", label: "池底の鳥居を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "whisper", at: { node: "torii" }, volume: 0.6 },
        { type: "subtitle", text: "池の底に、靴が、びっしり。どれも、同じ向きで、堤を向いている。", duration: 5 },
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
        { type: "subtitle", text: "水位が、まだ、下がり続けている。栓は、抜いていない。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "tk-hito", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "干上がった池底に、ずぶ濡れの人影。こちらを見上げて、手招きしている。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "tk-hito", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "tk-hito", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "tk-hito2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "池底から、無数の濡れた手が伸びる。ずぶ濡れの人影が、堤を、駆け上がる。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "tk-hito2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "tk-hito2", visible: false },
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
        { type: "subtitle", text: "帰り道の柵が、閉まる。水位標が、一気に「ゼロ」を示し、地面が、ぬかるむ。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "tk", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "tk-hito2", visible: true },
        { type: "move", target: "tk-hito2", to: [0.0, 0.0, 6.3], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "tk-hito2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "tk-hito2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "tk-hito2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "ため池の水抜き",
          text: "「水が、なくなったね」\n翌朝、組合の人が、池の底に、新しい靴を、一足見つける。あなたのもの。中は、濡れている。",
        },
      ],
    })),
  ],
};
