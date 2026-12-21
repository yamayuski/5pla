import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「花火大会の本部テント」の演出データ。
 * 台帳 daicho → yukata → musen2 → maigo の interact 連鎖、zone 発火の花火遅れ演出、人影 yukatako / hanabi、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "hanabi-honbu-dbg8",
  title: "花火大会の本部テント",
  intro: [
    "花火の後の河川敷。",
    "虫の声と、火薬の匂い。",
  ],
  spawn: { position: [0, 1.6, 0.9], lookAt: [0, 1.3, 6] },
  fog: { color: [0.05, 0.05, 0.06], density: 0.02 },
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
        { type: "subtitle", text: "花火の後の河川敷。本部テントで、忘れ物を台帳に記録する。", duration: 5 },
        { type: "objective", text: "台帳を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "daicho", label: "台帳を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "daicho" }, volume: 0.6 },
        { type: "subtitle", text: "台帳の忘れ物欄。「下駄　片方」「うちわ」「あなたの影」。最後だけ、受取済み。", duration: 5 },
        { type: "objective", text: "浴衣の箱を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "yukata", label: "浴衣の箱を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "breath", at: { node: "yukata" }, volume: 0.6 },
        { type: "subtitle", text: "箱の浴衣が、湿っている。袖の中には、小さな手の形の、空気。", duration: 5 },
        { type: "objective", text: "無線機を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "musen2", label: "無線機を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "static", at: { node: "musen2" }, volume: 0.6 },
        { type: "subtitle", text: "無線から、迷子の放送。「お名前は？」「あなたの、うしろ」。声が、近づく。", duration: 5 },
        { type: "objective", text: "迷子札を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "maigo", label: "迷子札を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "thud", at: { node: "maigo" }, volume: 0.6 },
        { type: "subtitle", text: "迷子札の名前欄。あなたの名前。保護者欄が、空白。", duration: 5 },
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
        { type: "subtitle", text: "遠くで、最後の一発が、遅れて、上がる。テントの灯りが、花火の音のたび、消える。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "yukatako", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "テントの端に、浴衣の子。うちわを持ち、背を向けたまま、肩だけ、小さく、震えている。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "yukatako", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "yukatako", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "hanabi", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "本部の奥の暗がりから、花火の煙をまとった人影が、ゆらゆらと、歩いてくる。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "hanabi", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "hanabi", visible: false },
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
        { type: "lights", group: "hn", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "河川敷の闇から、下駄の音が、寄ってくる。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "hn", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "hanabi", visible: true },
        { type: "move", target: "hanabi", to: [0.0, 0.0, 5.0], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "hanabi", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "hanabi" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "hanabi" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "花火大会の本部テント",
          text: "「本日の大会は、終了いたしました」\n翌年の花火大会、本部テントの忘れ物台帳の最初の行は、あなたの名前だった。受取人は、まだ、来ていない。",
        },
      ],
    })),
  ],
};
