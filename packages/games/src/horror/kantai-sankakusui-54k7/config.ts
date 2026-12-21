import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「観測所の積雪深」の演出データ。
 * interact 連鎖、zone 発火、人影 yuki-mochi / yuki-mochi2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "kantai-sankakusui-54k7",
  title: "観測所の積雪深",
  intro: [
    "夜の観測小屋。",
    "雪を掘る、音。",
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
        { type: "subtitle", text: "夜の雪山。観測小屋で、記録を、とる。", duration: 5 },
        { type: "objective", text: "積雪計を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "sekisetsu", label: "積雪計を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "sekisetsu" }, volume: 0.6 },
        { type: "subtitle", text: "積雪計の数値が、勝手に、二十センチ、下がる。誰かが、掘り返した、跡。", duration: 5 },
        { type: "objective", text: "気温記録を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "kion", label: "気温記録を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "kion" }, volume: 0.6 },
        { type: "subtitle", text: "気温記録に、昨夜の人の筆跡。「雪の下の人が、手を、振っている」。", duration: 5 },
        { type: "objective", text: "無線機を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "musenki", label: "無線機を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "static", at: { node: "musenki" }, volume: 0.6 },
        { type: "subtitle", text: "無線機から、雪混じりの、声。「ここに　います　ここに」。", duration: 5 },
        { type: "objective", text: "ストーブを見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "stove2", label: "ストーブを見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "whisper", at: { node: "stove2" }, volume: 0.6 },
        { type: "subtitle", text: "ストーブの火が、揺れる。窓の外の雪面に、人型の、くぼみ。", duration: 5 },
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
        { type: "subtitle", text: "外で、さく、さく、と、雪を、掘る音。小屋の周りだけ、風が、止んでいる。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "yuki-mochi", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "窓の外、雪の中から、人の形に、積もった雪が、起き上がる。窓の霜を、指で、なぞっている。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "yuki-mochi", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "yuki-mochi", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "yuki-mochi2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "窓が、割れる。雪が、人の形になって、小屋へ、雪崩れ込む。口から、雪が、あふれる。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "yuki-mochi2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "yuki-mochi2", visible: false },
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
        { type: "lights", group: "sk2", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "小屋の戸の周りの雪が、せり上がる。窓が、白く、塞がれていく。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "sk2", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "yuki-mochi2", visible: true },
        { type: "move", target: "yuki-mochi2", to: [0.0, 0.0, 4.95], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "yuki-mochi2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "yuki-mochi2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "yuki-mochi2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "観測所の積雪深",
          text: "「みつけた」\n翌朝の雪解けで、小屋の周りから、十数人分の足跡が、見つかった。全て、小屋の中へ、向かっていた。",
        },
      ],
    })),
  ],
};
