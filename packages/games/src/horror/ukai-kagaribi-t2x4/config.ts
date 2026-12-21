import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「鵜飼の篝火」の演出データ。
 * interact 連鎖、zone 発火、人影 ukai-jin / ukai-jin2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "ukai-kagaribi-t2x4",
  title: "鵜飼の篝火",
  intro: [
    "夜の川。",
    "水を打つ、鵜の羽音。",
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
        { type: "subtitle", text: "夜の川。鵜飼の舟に、同乗する。", duration: 5 },
        { type: "objective", text: "篝火を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "kagaribi", label: "篝火を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "kagaribi" }, volume: 0.6 },
        { type: "subtitle", text: "鵜籠の鵜が、十三羽。一羽、多い。目だけ、人の目。", duration: 5 },
        { type: "objective", text: "鵜籠を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "ukago", label: "鵜籠を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "creak", at: { node: "ukago" }, volume: 0.6 },
        { type: "subtitle", text: "手綱が、引かれる。水の中の、何かが、掴んでいる。", duration: 5 },
        { type: "objective", text: "手綱を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "tazuna", label: "手綱を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "tazuna" }, volume: 0.6 },
        { type: "subtitle", text: "記録帳の「釣果」。魚ではなく、「髪」の、字が、並ぶ。", duration: 5 },
        { type: "objective", text: "記録帳を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "kiroku3", label: "記録帳を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "buzz", at: { node: "kiroku3" }, volume: 0.6 },
        { type: "subtitle", text: "篝火が、水面に、映る。映った影の舟には、乗客が、一人、多い。", duration: 5 },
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
        { type: "subtitle", text: "鵜が、水に潜る。上がってきた鵜の嘴には、女の、長い髪が、絡んでいた。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "ukai-jin", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "舟の舳先、烏帽子の鵜匠の人影。手綱を、握っている。手綱の先に、鵜は、いない。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "ukai-jin", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "ukai-jin", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "ukai-jin2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "篝火が、燃え上がる。水面から、無数の、濡れた手が、舟を、掴み、人影が、這い上がる。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "ukai-jin2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "ukai-jin2", visible: false },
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
        { type: "lights", group: "uk", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "舟が、岸から、離れる。篝火が、消える。水の中から、誰かが、舟縁を、掴む。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "uk", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "ukai-jin2", visible: true },
        { type: "move", target: "ukai-jin2", to: [0.0, 0.0, 5.4], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "ukai-jin2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "ukai-jin2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "ukai-jin2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "鵜飼の篝火",
          text: "「もうひとつ、つれた」\n翌朝、川岸の篝火の跡に、あなたの手帳が、濡れて、残されていた。",
        },
      ],
    })),
  ],
};
