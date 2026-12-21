import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「雀荘の四人目」の演出データ。
 * 卓 table・牌 tiles の interact 連鎖（手牌が減る）、人影 p1〜p3 / boss、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "janso-yonin-agwa",
  title: "雀荘の四人目",
  intro: [
    "深夜の雀荘。",
    "自動卓の牌を混ぜる音だけが、続いている。",
  ],
  spawn: { position: [0, 1.6, 1.2], lookAt: [0, 1.4, 7] },
  fog: { color: [0.07, 0.06, 0.05], density: 0.012 },
  ambient: { intensity: 0.22, color: [0.8, 0.85, 0.9] },
  flashlight: { enabled: true, intensity: 0.9, angleDeg: 38, range: 14, color: [1, 0.96, 0.88] },
  walkSpeed: 0.085,
  droneLevel: 0.05,
  triggers: [
    {
      id: "intro",
      when: { type: "time", at: 1 },
      actions: [
        { type: "sound", sound: "chime", at: "player", volume: 0.3 },
        { type: "subtitle", text: "深夜の雀荘。「三人打ちだから、四人目、頼むよ」と電話で呼ばれて来た。", duration: 5 },
        { type: "objective", text: "卓を確かめる" },
      ],
    },
    {
      id: "p-vis",
      when: { type: "time", at: 3 },
      actions: [
        { type: "visible", target: "p1", visible: true },
        { type: "visible", target: "p2", visible: true },
        { type: "visible", target: "p3", visible: true },
        { type: "sound", sound: "rattle", at: "behind", volume: 0.3 },
      ],
    },
    {
      id: "t1",
      when: { type: "interact", target: "table", label: "卓に着く", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "knock", at: { node: "table" }, volume: 0.6 },
        { type: "subtitle", text: "卓には、もう三人。牌を混ぜる音が、一拍ずつ、遅れて聞こえる。", duration: 5 },
        { type: "objective", text: "配牌を見る" },
        { type: "heartbeat", bpm: 76 },
      ],
    },
    {
      id: "t2",
      when: { type: "interact", target: "tiles", label: "配牌を見る", maxDistance: 3 },
      requires: ["t1"],
      actions: [
        { type: "sound", sound: "thud", at: { node: "tiles" }, volume: 0.6 },
        { type: "subtitle", text: "手牌は十三枚のはず。数えると、十二枚。", duration: 5 },
        { type: "flicker", duration: 0.4 },
        { type: "heartbeat", bpm: 88 },
      ],
    },
    {
      id: "t3",
      when: { type: "interact", target: "tiles", label: "もう一度、配牌を見る", maxDistance: 3 },
      requires: ["t2"],
      actions: [
        { type: "sound", sound: "whisper", at: { node: "tiles" }, volume: 0.6 },
        { type: "subtitle", text: "手牌、十一枚。点棒の表示は「北 ?????」。あなたの席だけが、読めない。", duration: 5 },
        { type: "heartbeat", bpm: 98 },
        { type: "flicker", duration: 0.5 },
      ],
    },
    {
      id: "g1",
      when: { type: "time", at: 120 },
      actions: [
        { type: "visible", target: "p1", visible: false },
        { type: "visible", target: "p2", visible: false },
        { type: "visible", target: "p3", visible: false },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.5 },
        { type: "subtitle", text: "三人の姿が、いなくなっていた。牌の混ざる音だけが、卓から、している。", duration: 5 },
        { type: "heartbeat", bpm: 100 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "boss", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "帳場に、店主。あなたに向かって、手招きしている。", duration: 5 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "boss", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "boss", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.5 },
      ],
    },
    {
      id: "lock",
      when: { type: "time", at: 170 },
      actions: [
        { type: "door", door: "exit-door", state: "lock" },
        { type: "sound", sound: "slam", at: { node: "exit-door" }, volume: 0.8 },
        { type: "shake", intensity: 0.04, duration: 1.5 },
        { type: "lights", group: "janso", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "「ツモ」", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "janso", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "p2", visible: true },
        { type: "move", target: "p2", to: [0, 0, 4.5], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "p2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "p2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "p2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "雀荘の四人目",
          text: "「ロン」\n翌朝、雀荘の成績表には、四人目の欄に、あなたの名前と、ありえない点数が書かれていた。",
        },
      ],
    })),
  ],
};
