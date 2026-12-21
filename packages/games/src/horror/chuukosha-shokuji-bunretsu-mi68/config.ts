import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「中古車展示場の試乗」の演出データ。
 * interact 連鎖、zone 発火、人影 sales / sales2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "chuukosha-shokuji-bunretsu-mi68",
  title: "中古車展示場の試乗",
  intro: [
    "閉店後の中古車展示場。",
    "遠くで、シャッターの音。",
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
        { type: "subtitle", text: "閉店後の中古車展示場。試乗の準備をする。", duration: 5 },
        { type: "objective", text: "展示車を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "car2", label: "展示車を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "buzz", at: { node: "car2" }, volume: 0.6 },
        { type: "subtitle", text: "メーターの走行距離が、あなたの年齢と、同じ。全車、全く、同じ数字。", duration: 5 },
        { type: "objective", text: "鍵ボックスを見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "kagibox", label: "鍵ボックスを見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "kagibox" }, volume: 0.6 },
        { type: "subtitle", text: "鍵ボックスの鍵が、全て、あなたの家の、鍵に、なっている。", duration: 5 },
        { type: "objective", text: "見積書を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "mitsumori", label: "見積書を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "mitsumori" }, volume: 0.6 },
        { type: "subtitle", text: "見積書の車種欄に、あなたの名前。支払いは、「一括」。", duration: 5 },
        { type: "objective", text: "洗車ブラシを見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "burashi", label: "洗車ブラシを見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "rumble", at: { node: "burashi" }, volume: 0.6 },
        { type: "subtitle", text: "洗車ブラシが、勝手に、回り出す。泡の中に、人の顔。", duration: 5 },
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
        { type: "subtitle", text: "どこかの車の、エンジンが、一度だけ、かかった。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "sales", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "展示車の陰に、スーツの人影。名刺を、差し出したまま、笑顔で、固まっている。「お客様」と、唇が、動く。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "sales", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "sales", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "sales2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "展示車の全てのヘッドライトが、点く。ドアが、一斉に開き、運転席の人影が、笑顔で、手招きする。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "sales2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "sales2", visible: false },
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
        { type: "lights", group: "cj", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "展示場のシャッターが、降りる。展示車の全てが、エンジンを、かける。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "cj", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "sales2", visible: true },
        { type: "move", target: "sales2", to: [0.0, 0.0, 6.3], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "sales2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "sales2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "sales2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "中古車展示場の試乗",
          text: "「ご契約、ありがとうございます」\n翌朝、展示場に、新しい展示車が、一台、増えていた。運転席に、あなたが、笑顔で、座っていた。",
        },
      ],
    })),
  ],
};
