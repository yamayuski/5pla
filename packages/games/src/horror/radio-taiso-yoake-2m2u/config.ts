import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「夜明け前のラジオ体操」の演出データ。
 * interact 連鎖、zone 発火、人影 taiso-hito / taiso-hito2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "radio-taiso-yoake-2m2u",
  title: "夜明け前のラジオ体操",
  intro: [
    "夜明け前の用具小屋。",
    "遠くの蝉。",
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
        { type: "subtitle", text: "夜明け前の公園。体操の準備を、する。", duration: 5 },
        { type: "objective", text: "ラジカセを見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "radio", label: "ラジカセを見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "thud", at: { node: "radio" }, volume: 0.6 },
        { type: "subtitle", text: "スタンプ帳に、見覚えのない、ハンコ。「ずっと　皆勤」。", duration: 5 },
        { type: "objective", text: "スタンプ帳を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "stamp", label: "スタンプ帳を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "buzz", at: { node: "stamp" }, volume: 0.6 },
        { type: "subtitle", text: "出席簿に、五十人の、名前。全員、同じ筆跡。", duration: 5 },
        { type: "objective", text: "出席簿を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "shusseki", label: "出席簿を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "footsteps", at: { node: "shusseki" }, volume: 0.6 },
        { type: "subtitle", text: "朝礼台が、きしむ。誰も、乗っていないのに、足音が、跳ねる。", duration: 5 },
        { type: "objective", text: "朝礼台を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "chorei", label: "朝礼台を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "whisper", at: { node: "chorei" }, volume: 0.6 },
        { type: "subtitle", text: "ラジカセの声が、あなたの名前を、点呼する。", duration: 5 },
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
        { type: "subtitle", text: "ラジカセの、「ラジオ体操の歌」が、勝手に、始まった。テープは、入っていない。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "taiso-hito", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "小屋の外の朝礼台に、子供の人影。体操の姿勢で、止まっている。首が、変な向きに、曲がっている。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "taiso-hito", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "taiso-hito", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "taiso-hito2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "ラジカセが、第三の音を、鳴らす。子供の影が、小屋を、取り囲み、一斉に、深く、お辞儀する。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "taiso-hito2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "taiso-hito2", visible: false },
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
        { type: "lights", group: "rt", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "夜明けが、来ない。窓の外に、子供の影が、並ぶ。ラジカセの音が、小屋全体に、響く。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "rt", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "taiso-hito2", visible: true },
        { type: "move", target: "taiso-hito2", to: [0.0, 0.0, 4.95], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "taiso-hito2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "taiso-hito2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "taiso-hito2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "夜明け前のラジオ体操",
          text: "「せいれーつ」\n翌朝、出席簿の最後に、あなたの名前と、皆勤賞の、ハンコが、押してあった。",
        },
      ],
    })),
  ],
};
