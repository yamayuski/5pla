import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「養鶏場の卵拾い」の演出データ。
 * 産卵箱 nest-a〜c / 選卵機 sorter の interact 連鎖、zone 発火の卵の揺れ、人影 hen / farmer、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "yokei-tamago-vh8a",
  title: "養鶏場の卵拾い",
  intro: [
    "夜明け前の養鶏舎。",
    "鶏が、一羽も、鳴かない。",
  ],
  spawn: { position: [0, 1.6, 1.0], lookAt: [0, 1.3, 7] },
  fog: { color: [0.06, 0.055, 0.04], density: 0.015 },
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
        { type: "subtitle", text: "夜明け前の養鶏舎。卵を、かごに、拾い集める。鶏たちは、なぜか、一羽も、鳴かない。", duration: 5 },
        { type: "objective", text: "一つ目の産卵箱を見る" },
      ],
    },
    {
      id: "a1",
      when: { type: "interact", target: "nest-a", label: "産卵箱を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "nest-a" }, volume: 0.5 },
        { type: "subtitle", text: "卵が、十三個。かごの中も、十三個。数え直すたび、一つずつ、増えている。", duration: 5 },
        { type: "objective", text: "次の箱を見る" },
        { type: "heartbeat", bpm: 76 },
      ],
    },
    {
      id: "b1",
      when: { type: "interact", target: "nest-b", label: "次の産卵箱を見る", maxDistance: 3 },
      requires: ["a1"],
      actions: [
        { type: "sound", sound: "thud", at: { node: "nest-b" }, volume: 0.6 },
        { type: "subtitle", text: "卵が、一つ、割れていた。黄身では、なく、閉じた、人の目。まつ毛が、動いた。", duration: 5 },
        { type: "objective", text: "最後の箱を見る" },
        { type: "flicker", duration: 0.4 },
        { type: "heartbeat", bpm: 92 },
      ],
    },
    {
      id: "z1",
      when: { type: "zone", center: [0, 0, 6], radius: 2.0 },
      requires: ["a1"],
      actions: [
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "鶏舎じゅうの卵が、コトコトと、一斉に、揺れ始めた。", duration: 5 },
        { type: "heartbeat", bpm: 100 },
      ],
    },
    {
      id: "c1",
      when: { type: "interact", target: "nest-c", label: "最後の箱を見る", maxDistance: 3 },
      requires: ["b1"],
      actions: [
        { type: "sound", sound: "slam", at: { node: "nest-c" }, volume: 0.8 },
        { type: "subtitle", text: "箱の中の卵は、全部、孵っている。雛の代わりに、小さな、手。", duration: 5 },
        { type: "heartbeat", bpm: 106 },
        { type: "flicker", duration: 0.5 },
      ],
    },
    {
      id: "h1",
      when: { type: "time", at: 105 },
      actions: [
        { type: "visible", target: "hen", visible: true },
        { type: "sound", sound: "breath", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "産卵箱の陰に、背の丸い、白い影。卵を、抱いたまま、こちらを、見ている。", duration: 4 },
        { type: "heartbeat", bpm: 96 },
      ],
    },
    {
      id: "h1-gone",
      when: { type: "lookAway", target: "hen", minAngleDeg: 70 },
      requires: ["h1"],
      actions: [
        { type: "visible", target: "hen", visible: false },
        { type: "sound", sound: "rattle", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "sorter", label: "選卵機を見る", maxDistance: 3 },
      requires: ["c1"],
      actions: [
        { type: "sound", sound: "buzz", at: { node: "sorter" }, volume: 0.7 },
        { type: "subtitle", text: "選別の、表示が、「異常」。ベルトの、上を、卵が、流れて、こちらへ、来る。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
        { type: "flicker", duration: 0.5 },
      ],
    },
    {
      id: "f1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "farmer", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "鶏舎の奥に、作業着の人影。卵を、ひとつ、手のひらに、乗せている。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "f1-gone",
      when: { type: "lookAway", target: "farmer", minAngleDeg: 70 },
      requires: ["f1"],
      actions: [
        { type: "visible", target: "farmer", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.5 },
      ],
    },
    {
      id: "lock",
      when: { type: "time", at: 172 },
      actions: [
        { type: "door", door: "exit-door", state: "lock" },
        { type: "sound", sound: "slam", at: { node: "exit-door" }, volume: 0.8 },
        { type: "shake", intensity: 0.05, duration: 1.5 },
        { type: "lights", group: "keisha", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "卵が、一斉に、割れる音。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "keisha", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "farmer", visible: true },
        { type: "move", target: "farmer", to: [0, 0, 6], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "farmer", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "farmer" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "farmer" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "養鶏場の卵拾い",
          text: "「今朝の卵は、全部、出荷します」\n翌朝、出荷されたパックの中には、割れていない卵が、十二個。一つだけ、あなたの目の色に、似ていた。",
        },
      ],
    })),
  ],
};
