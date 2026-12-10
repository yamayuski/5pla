import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「市役所の夜間窓口」の演出データ。
 * 整理券機 seiri → shinsei → keiji → madoguchi の interact 連鎖、zone 発火のシャッター、人影 shinsei2 / kakaricho、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "kamigami-heya-zhwp",
  title: "市役所の夜間窓口",
  intro: [
    "年度末の市役所の夜。",
    "遠くで、複合機の、動作音。",
  ],
  spawn: { position: [0, 1.6, 0.9], lookAt: [0, 1.3, 6] },
  fog: { color: [0.05, 0.055, 0.05], density: 0.02 },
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
        { type: "subtitle", text: "年度末の市役所。夜間窓口で、転出届を、受け付ける。", duration: 5 },
        { type: "objective", text: "整理券機を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "seiri", label: "整理券機を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "buzz", at: { node: "seiri" }, volume: 0.6 },
        { type: "subtitle", text: "整理券機。呼ばれた番号が、あなたの住民番号。窓口の表示は、「一番」。", duration: 5 },
        { type: "objective", text: "申請書棚を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "shinsei", label: "申請書棚を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "shinsei" }, volume: 0.6 },
        { type: "subtitle", text: "申請書棚の転出届。全て、あなたの筆跡。転出先の欄は、全て、「この庁舎」。", duration: 5 },
        { type: "objective", text: "掲示板を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "keiji", label: "掲示板を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "whisper", at: { node: "keiji" }, volume: 0.6 },
        { type: "subtitle", text: "掲示板。「本日の転出者：一名」。写真は、あなたの、いまの、後ろ姿。", duration: 5 },
        { type: "objective", text: "窓口を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "madoguchi", label: "窓口を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "thud", at: { node: "madoguchi" }, volume: 0.6 },
        { type: "subtitle", text: "窓口の向こうの係員が、判を、押す。「受理しました」。音は、背後から。", duration: 5 },
        { type: "objective", text: "" },
        { type: "heartbeat", bpm: 108 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "z1",
      when: { type: "zone", center: [0, 0, 6], radius: 2.0 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "庁舎の灯りが、順に、消える。窓口のシャッターが、一枚ずつ、降りる。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "shinsei2", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "窓口の前に、申請者。記入台に、向かったまま、動かない。書類の氏名欄は、あなたの名前。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "shinsei2", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "shinsei2", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "kakaricho", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "掲示板の裏の闇から、スーツの係長。書類を抱え、「転出先は、こちらです」と、近づく。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "kakaricho", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "kakaricho", visible: false },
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
        { type: "lights", group: "km", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "闇の奥から、判を押す音が、近づく。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "km", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "kakaricho", visible: true },
        { type: "move", target: "kakaricho", to: [0.0, 0.0, 5.0], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "kakaricho", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "kakaricho" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "kakaricho" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "市役所の夜間窓口",
          text: "「転出、受理しました」\n翌朝、市の住民票から、あなたの名前が、消えていた。庁舎の死亡届の束に、あなたの書類が、一通、混ざっていた。",
        },
      ],
    })),
  ],
};
