import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「灯油販売車の歌」の演出データ。
 * interact 連鎖、zone 発火、人影 it-hito / it-hito2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "idouhanbai-toyu-h9-m1gi",
  title: "灯油販売車の歌",
  intro: [
    "雪の夜の住宅街。",
    "遠くで、童謡。",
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
        { type: "subtitle", text: "雪の夜。灯油のポリタンクを、持って外に出る。", duration: 5 },
        { type: "objective", text: "ポリタンクを見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "poly", label: "ポリタンクを見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "chime", at: { node: "poly" }, volume: 0.6 },
        { type: "subtitle", text: "歌の二番。「きょうは、おふろに、はいった、ね」。見ていたかのような、歌詞。", duration: 5 },
        { type: "objective", text: "販売車を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "sha", label: "販売車を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "buzz", at: { node: "sha" }, volume: 0.6 },
        { type: "subtitle", text: "販売車の窓。ライトが点き、中に、人影。運転席は、空のはずなのに。", duration: 5 },
        { type: "objective", text: "玄関灯を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "genkan", label: "玄関灯を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "creak", at: { node: "genkan" }, volume: 0.6 },
        { type: "subtitle", text: "玄関灯が、かすかに、揺れる。灯の中に、あなたの家の、窓が、映る。誰かが、のぞいている。", duration: 5 },
        { type: "objective", text: "ポストを見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "post", label: "ポストを見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "post" }, volume: 0.6 },
        { type: "subtitle", text: "ポストに、一通。差出人は、灯油の販売会社。宛先は、あなたの、墓。", duration: 5 },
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
        { type: "subtitle", text: "スピーカーの童謡。「ゆきのよる、ひとりで、おるすばん、あなたの、いえに、だれか、いる」", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "it-hito", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "路地の奥、防寒着の人影。灯油の給油ホースを引きずって、こちらに、歩いてくる。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "it-hito", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "it-hito", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "it-hito2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "販売車の荷台から、店員が、ぬるりと降りる。ホースが、あなたの首に、巻きつく。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "it-hito2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "it-hito2", visible: false },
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
        { type: "lights", group: "it", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "路地の入口が、除雪車の雪で、塞がれる。童謡が、すぐ後ろまで、近づく。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "it", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "it-hito2", visible: true },
        { type: "move", target: "it-hito2", to: [0.0, 0.0, 6.3], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "it-hito2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "it-hito2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "it-hito2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "灯油販売車の歌",
          text: "「ごくろうさま、また、きますね」\n翌朝、あなたの家の前に、ポリタンクが、ひとつ、置かれていた。蓋を開けると、あなたの、声が、小さく、歌っていた。",
        },
      ],
    })),
  ],
};
