import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「山寺の石段」の演出データ。
 * interact 連鎖、zone 発火、人影 sozu / sozu2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "yama-kaidan-tori-01p8",
  title: "山寺の石段",
  intro: [
    "夜の山寺。",
    "遠くで、鐘の余韻。",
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
        { type: "subtitle", text: "夜の山寺。石段を、数えながら、登る。", duration: 5 },
        { type: "objective", text: "石灯籠を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "touro", label: "石灯籠を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "whisper", at: { node: "touro" }, volume: 0.6 },
        { type: "subtitle", text: "石灯籠の火が、一つ、消える。消えた灯籠の影が、動いている。", duration: 5 },
        { type: "objective", text: "地蔵を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "jizo2", label: "地蔵を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "jizo2" }, volume: 0.6 },
        { type: "subtitle", text: "地蔵の数が、増えている。昨日、五体だった。今は、六体。", duration: 5 },
        { type: "objective", text: "賽銭箱を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "saisen", label: "賽銭箱を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "drip", at: { node: "saisen" }, volume: 0.6 },
        { type: "subtitle", text: "賽銭箱に、小銭が、落ちる音。誰も、入れていない。", duration: 5 },
        { type: "objective", text: "山門を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "sanmon", label: "山門を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "bell", at: { node: "sanmon" }, volume: 0.6 },
        { type: "subtitle", text: "山門の鐘が、鳴る。余韻の中に、足音が、混じる。", duration: 5 },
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
        { type: "subtitle", text: "石段の下から、足音が、一段、遅れて、ついてきた。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "sozu", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "山門の下に、笠をかぶった、巡礼者。石段を、一段ずつ、降りながら、数を、唱えている。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "sozu", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "sozu", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "sozu2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "石灯籠の火が、全て、青白く、燃え上がる。笠の下から、無数の目が、見開かれ、飛びかかる。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "sozu2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "sozu2", visible: false },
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
        { type: "lights", group: "yk", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "来た石段が、霧に、消える。登る段だけが、足元に、続いている。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "yk", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "sozu2", visible: true },
        { type: "move", target: "sozu2", to: [0.0, 0.0, 5.4], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "sozu2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "sozu2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "sozu2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "山寺の石段",
          text: "「ようこそ、おのぼりに」\n翌朝、山寺の石段の脇に、新しい地蔵。あなたに、よく似ていた。",
        },
      ],
    })),
  ],
};
