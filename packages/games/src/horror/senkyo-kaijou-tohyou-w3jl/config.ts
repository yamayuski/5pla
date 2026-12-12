import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「投票所の記載台」の演出データ。
 * interact 連鎖、zone 発火、人影 tohyosha / tohyosha2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "senkyo-kaijou-tohyou-w3jl",
  title: "投票所の記載台",
  intro: [
    "夜の体育館。",
    "遠くで、足音の反響。",
  ],
  spawn: { position: [0, 1.6, 0.9], lookAt: [0, 1.3, 6.0] },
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
        { type: "subtitle", text: "夜の体育館。投票所を、設営する。", duration: 5 },
        { type: "objective", text: "記載台を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "kisai", label: "記載台を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "kisai" }, volume: 0.6 },
        { type: "subtitle", text: "記載台に、記入済みの用紙。候補者名の欄に、あなたの名前。筆跡は、あなた。", duration: 5 },
        { type: "objective", text: "投票箱を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "tohyou", label: "投票箱を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "thud", at: { node: "tohyou" }, volume: 0.6 },
        { type: "subtitle", text: "投票箱が、重い。振ると、紙の、擦れる音が、無数。", duration: 5 },
        { type: "objective", text: "立会人の机を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "tachiai", label: "立会人の机を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "whisper", at: { node: "tachiai" }, volume: 0.6 },
        { type: "subtitle", text: "立会人の机の名簿。全員、昨年、亡くなった、人。", duration: 5 },
        { type: "objective", text: "衝立を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "tsuitate", label: "衝立を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "step", at: { node: "tsuitate" }, volume: 0.6 },
        { type: "subtitle", text: "衝立の向こうで、鉛筆を、走らせる音。人数が、増えていく。", duration: 5 },
        { type: "objective", text: "" },
        { type: "heartbeat", bpm: 108 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "z1",
      when: { type: "zone", center: [0, 0, 6.0], radius: 2.0 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "記載台の鉛筆が、かたん、と、転がった。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "tohyosha", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "衝立の陰に、帽子の有権者。何枚もの、投票用紙を、箱に、入れ続けている。全て、同じ名前。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "tohyosha", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "tohyosha", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "tohyosha2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "投票箱の蓋が、跳ね上がり、大量の用紙が、噴き出す。有権者が、全ての用紙を、あなたに、押しつけ迫る。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "tohyosha2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "tohyosha2", visible: false },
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
        { type: "lights", group: "tp", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "体育館の扉が、閉まる。投票箱から、開票の、カウントの声。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "tp", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "tohyosha2", visible: true },
        { type: "move", target: "tohyosha2", to: [0.0, 0.0, 5.4], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "tohyosha2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "tohyosha2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "tohyosha2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "投票所の記載台",
          text: "「当選、おめでとう」\n翌朝、開票結果に、あなたの名前。得票数は、ゼロ。だが、当選確実だった。",
        },
      ],
    })),
  ],
};
