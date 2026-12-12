import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「馬小屋の夜番」の演出データ。
 * interact 連鎖、zone 発火、人影 kuroi-uma / kuroi-uma2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "umagoya-yaban-kz24",
  title: "馬小屋の夜番",
  intro: [
    "夜の馬小屋。",
    "馬の鼻息が、揃っている。",
  ],
  spawn: { position: [0, 1.6, 0.9], lookAt: [0, 1.3, 6.5] },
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
        { type: "subtitle", text: "夜の馬小屋。寝ずの番をする。", duration: 5 },
        { type: "objective", text: "馬房を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "bobou", label: "馬房を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "drip", at: { node: "bobou" }, volume: 0.6 },
        { type: "subtitle", text: "飼葉桶の水に、波紋。馬房の蹄の音は、止んでいるのに。", duration: 5 },
        { type: "objective", text: "干し草を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "hoshikusa", label: "干し草を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "thud", at: { node: "hoshikusa" }, volume: 0.6 },
        { type: "subtitle", text: "蹄鉄が、壁から、一つ、外れて、落ちる。八つ目の蹄鉄。馬は、四本脚のはず。", duration: 5 },
        { type: "objective", text: "飼葉桶を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "kaibaoke", label: "飼葉桶を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "breath", at: { node: "kaibaoke" }, volume: 0.6 },
        { type: "subtitle", text: "干し草の山の中で、何かが、息をしている。仔馬にしては、大きい。", duration: 5 },
        { type: "objective", text: "蹄鉄を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "teitetsu", label: "蹄鉄を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "whisper", at: { node: "teitetsu" }, volume: 0.6 },
        { type: "subtitle", text: "馬房の奥から、人の声で、嘶きが、聞こえる。", duration: 5 },
        { type: "objective", text: "" },
        { type: "heartbeat", bpm: 108 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "z1",
      when: { type: "zone", center: [0, 0, 6.5], radius: 2.0 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "馬が、一斉に、鼻を鳴らす。視線は、全頭、あなたの、背後。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "kuroi-uma", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "通路の奥、馬房の闇の中、首の長すぎる黒い影。立っているのに、足が、八本、見える。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "kuroi-uma", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "kuroi-uma", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "kuroi-uma2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "馬房の扉が、全て、蹴破られる。黒い馬の群れが、血走った目で、通路を、駆け抜けてくる。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "kuroi-uma2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "kuroi-uma2", visible: false },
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
        { type: "lights", group: "ug", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "小屋の戸が、風もないのに、ばたんと、閉まる。馬が、一斉に、後ろ足で、立ち上がる。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "ug", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "kuroi-uma2", visible: true },
        { type: "move", target: "kuroi-uma2", to: [0.0, 0.0, 5.8500000000000005], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "kuroi-uma2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "kuroi-uma2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "kuroi-uma2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "馬小屋の夜番",
          text: "「うまれたよ」\n翌朝、馬房の仔馬は、無事だった。ただ、その目が、人間の目を、していた。",
        },
      ],
    })),
  ],
};
