import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「ベビーカー置き場の点呼」の演出データ。
 * interact 連鎖、zone 発火、人影 baby-hito / baby-hito2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "babycar-hiroba-w4n7-0ssh",
  title: "ベビーカー置き場の点呼",
  intro: [
    "閉店後のモール。",
    "どこかで、車輪の音。",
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
        { type: "subtitle", text: "閉店後のモール。ベビーカーを、数える。", duration: 5 },
        { type: "objective", text: "ベビーカーを見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "stroller", label: "ベビーカーを見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "breath", at: { node: "stroller" }, volume: 0.6 },
        { type: "subtitle", text: "列の端のベビーカーだけ、座面が、あたたかい。ほんのり、乳の匂い。", duration: 5 },
        { type: "objective", text: "貸出台帳を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "daichou", label: "貸出台帳を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "buzz", at: { node: "daichou" }, volume: 0.6 },
        { type: "subtitle", text: "台帳の最後の行。「貸出中　一名様」。時刻は、いま。署名は、あなた。", duration: 5 },
        { type: "objective", text: "授乳室の扉を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "jonyu", label: "授乳室の扉を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "knock", at: { node: "jonyu" }, volume: 0.6 },
        { type: "subtitle", text: "授乳室の中から、ごく小さく、鍵をかける音。中は、無人のはず。", duration: 5 },
        { type: "objective", text: "迷子放送器を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "maigo", label: "迷子放送器を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "static", at: { node: "maigo" }, volume: 0.6 },
        { type: "subtitle", text: "迷子放送のスイッチが入る。「お連れのお子様が、お待ちです」", duration: 5 },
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
        { type: "subtitle", text: "遠くで、赤ん坊が、笑った。館内に、もう、誰もいないはずだった。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "baby-hito", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "ベビーカーの陰、フードを深くかぶった人影。押し手のない車を、あやすように、揺らしている。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "baby-hito", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "baby-hito", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "baby-hito2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "フードが、ずり落ちる。顔のない人影が、空のベビーカーを、あなたの顔の前へ、突き出す。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "baby-hito2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "baby-hito2", visible: false },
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
        { type: "lights", group: "bc", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "モールのシャッターが、下りていく。ベビーカーの列が、ひとりでに、通路を、ふさぐ。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "bc", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "baby-hito2", visible: true },
        { type: "move", target: "baby-hito2", to: [0.0, 0.0, 4.95], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "baby-hito2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "baby-hito2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "baby-hito2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "ベビーカー置き場の点呼",
          text: "「ママ、みつけた」\n翌朝、貸出ベビーカーは、一台増えていた。座面には、あなたの上着が、きれいに、畳んであった。",
        },
      ],
    })),
  ],
};
