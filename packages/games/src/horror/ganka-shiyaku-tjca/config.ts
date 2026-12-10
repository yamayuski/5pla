import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「眼科の暗室検査」の演出データ。
 * 視力表 shiryoku → kensaki → ganq → shinsatsu の interact 連鎖、zone 発火の暗転、人影 kanja / ishi、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "ganka-shiyaku-tjca",
  title: "眼科の暗室検査",
  intro: [
    "閉院後の眼科。",
    "検査機の、低い、唸り。",
  ],
  spawn: { position: [0, 1.6, 0.9], lookAt: [0, 1.3, 5] },
  fog: { color: [0.035, 0.04, 0.045], density: 0.02 },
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
        { type: "subtitle", text: "閉院後の眼科。暗室の検査機器を、片付ける。", duration: 5 },
        { type: "objective", text: "視力表を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "shiryoku", label: "視力表を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "whisper", at: { node: "shiryoku" }, volume: 0.6 },
        { type: "subtitle", text: "最上段の文字が、読める。「うしろ」。下の段は、もっと、細かい字で、あなたの、名前。", duration: 5 },
        { type: "objective", text: "検査機を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "kensaki", label: "検査機を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "breath", at: { node: "kensaki" }, volume: 0.6 },
        { type: "subtitle", text: "検査機をのぞくと、気球の絵ではなく、暗い部屋に立つ、自分の後ろ姿。", duration: 5 },
        { type: "objective", text: "眼球模型を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "ganq", label: "眼球模型を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "thud", at: { node: "ganq" }, volume: 0.6 },
        { type: "subtitle", text: "眼球模型が、全て、こちらを向いている。瞳孔が、ゆっくり、広がる。", duration: 5 },
        { type: "objective", text: "診察券を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "shinsatsu", label: "診察券を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "shinsatsu" }, volume: 0.6 },
        { type: "subtitle", text: "診察券の患者名が、全て、あなた。症状欄には、「見えてはいけないものが、見える」。", duration: 5 },
        { type: "objective", text: "" },
        { type: "heartbeat", bpm: 108 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "z1",
      when: { type: "zone", center: [0, 0, 5], radius: 2.0 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "暗室の灯りが、全て、落ちる。視力表だけが、白く、光り続ける。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "kanja", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "待合の椅子に、患者の影。目だけを、大きく開けて、瞬きを、一度もしない。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "kanja", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "kanja", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "ishi", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "視力表の前に、白衣の医師。両目が、黒く塗りつぶされた顔で、ゆっくり、近づく。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "ishi", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "ishi", visible: false },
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
        { type: "lights", group: "gk", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "暗闇の中、瞬きの、湿った音が、近づく。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "gk", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "ishi", visible: true },
        { type: "move", target: "ishi", to: [0.0, 0.0, 5.0], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "ishi", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "ishi" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "ishi" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "眼科の暗室検査",
          text: "「視力検査の結果」\n翌朝、診察券の、あなたの欄に、新しい記録が増えていた。「視力：検出不能」。暗室の視力表の前に、あなたの眼鏡が、置かれていた。",
        },
      ],
    })),
  ],
};
