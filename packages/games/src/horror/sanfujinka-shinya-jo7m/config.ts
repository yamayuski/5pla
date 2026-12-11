import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「産婦人科の夜間新生児室」の演出データ。
 * interact 連鎖、zone 発火、人影 haha / haha2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "sanfujinka-shinya-jo7m",
  title: "産婦人科の夜間新生児室",
  intro: [
    "夜の産院。",
    "遠くで、赤ん坊の寝息。",
  ],
  spawn: { position: [0, 1.6, 0.9], lookAt: [0, 1.3, 5.5] },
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
        { type: "subtitle", text: "夜の産院。新生児室を、見回る。", duration: 5 },
        { type: "objective", text: "ベビーベッドを見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "bebi", label: "ベビーベッドを見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "giggle", at: { node: "bebi" }, volume: 0.6 },
        { type: "subtitle", text: "ベビーベッドの赤ん坊が、全員、窓の方向を向いている。一人が、笑った。", duration: 5 },
        { type: "objective", text: "沐浴槽を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "mokuyoku", label: "沐浴槽を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "drip", at: { node: "mokuyoku" }, volume: 0.6 },
        { type: "subtitle", text: "沐浴槽の湯が、揺れる。湯気の中に、小さな、手形が、いくつも。", duration: 5 },
        { type: "objective", text: "ナースコールを見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "nurse", label: "ナースコールを見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "buzz", at: { node: "nurse" }, volume: 0.6 },
        { type: "subtitle", text: "ナースコールが、点灯。病室番号は、存在しない、四〇四号室。", duration: 5 },
        { type: "objective", text: "窓を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "mado", label: "窓を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "thud", at: { node: "mado" }, volume: 0.6 },
        { type: "subtitle", text: "窓ガラスの外側に、白い手形。内側からではなく、外から。", duration: 5 },
        { type: "objective", text: "" },
        { type: "heartbeat", bpm: 108 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "z1",
      when: { type: "zone", center: [0, 0, 5.5], radius: 2.0 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "赤ん坊の泣き声が、一斉に、止む。静寂の中、窓の方から、微かな、子守唄。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "haha", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "中庭の暗がりに、病衣の女性。抱いたはずの赤ん坊を探して、窓ガラスを、一枚ずつ、確かめている。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "haha", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "haha", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "haha2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "全てのベビーベッドの赤ん坊が、一斉に、同じ声で、泣き出す。窓が、割れ、冷たい手が、あなたを、抱きしめる。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "haha2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "haha2", visible: false },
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
        { type: "lights", group: "sf", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "子守唄が、近づく。新生児室の扉に、外から、鍵が、かかる。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "sf", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "haha2", visible: true },
        { type: "move", target: "haha2", to: [0.0, 0.0, 4.95], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "haha2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "haha2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "haha2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "産婦人科の夜間新生児室",
          text: "「ねんねんころり」\n翌朝、ベビーベッドの一つに、あなたの名札が、ついていた。中は、空っぽだった。",
        },
      ],
    })),
  ],
};
