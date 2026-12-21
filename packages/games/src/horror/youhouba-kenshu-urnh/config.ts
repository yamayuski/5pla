import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「養蜂場の巣箱点検」の演出データ。
 * interact 連鎖、zone 発火、人影 yohou / yohou2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "youhouba-kenshu-urnh",
  title: "養蜂場の巣箱点検",
  intro: [
    "夜明け前の養蜂場。",
    "遠くで、微かな羽音。",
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
        { type: "subtitle", text: "夜明け前の養蜂場。巣箱を、点検する。", duration: 5 },
        { type: "objective", text: "巣箱を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "subako", label: "巣箱を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "buzz", at: { node: "subako" }, volume: 0.6 },
        { type: "subtitle", text: "巣箱の中に、蜜蝋でできた、小さな人の顔。蜂が、一匹ずつ、作っている。", duration: 5 },
        { type: "objective", text: "燻煙器を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "kunen", label: "燻煙器を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "whisper", at: { node: "kunen" }, volume: 0.6 },
        { type: "subtitle", text: "燻煙器の煙が、人の字を、描く。同じ字を、何度も。", duration: 5 },
        { type: "objective", text: "蜂蜜瓶を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "mitsu", label: "蜂蜜瓶を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "drip", at: { node: "mitsu" }, volume: 0.6 },
        { type: "subtitle", text: "蜂蜜の瓶の中に、爪。蜜の中で、まだ、動いている。", duration: 5 },
        { type: "objective", text: "防護服を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "bogofuku", label: "防護服を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "buzz", at: { node: "bogofuku" }, volume: 0.6 },
        { type: "subtitle", text: "防護服が、壁の釘から、落ちている。中から、羽音。", duration: 5 },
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
        { type: "subtitle", text: "羽音が、一斉に、止まる。小屋の外が、不自然なほど、静まり返る。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "yohou", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "防護服の人影が、巣箱の前に立っている。網の奥の顔は、蜂で、びっしり、満たされている。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "yohou", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "yohou", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "yohou2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "全ての巣箱の蓋が、一斉に跳ねる。蜂の黒い渦が、人の形になって、迫ってくる。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "yohou2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "yohou2", visible: false },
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
        { type: "subtitle", text: "小屋の壁の向こうで、無数の羽音が、一つの声に、揃っていく。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "yk", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "yohou2", visible: true },
        { type: "move", target: "yohou2", to: [0.0, 0.0, 4.95], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "yohou2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "yohou2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "yohou2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "養蜂場の巣箱点検",
          text: "「ぶんぶん、ぶん」\n翌朝、養蜂場の巣箱は、一つ増えていた。中の蜜蝋の女王の顔は、あなたの顔と、そっくりだった。",
        },
      ],
    })),
  ],
};
