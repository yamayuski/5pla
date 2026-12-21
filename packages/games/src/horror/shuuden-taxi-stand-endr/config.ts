import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「終電後のタクシー乗り場」の演出データ。
 * タクシー taxi → tsume → hyouji → kasa の interact 連鎖、zone 発火のヘッドライト、人影 kyaku5 / untenshu3、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "shuuden-taxi-stand-endr",
  title: "終電後のタクシー乗り場",
  intro: [
    "終電後の駅前。",
    "遠くで、踏切の、音。",
  ],
  spawn: { position: [0, 1.6, 0.9], lookAt: [0, 1.3, 6] },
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
        { type: "subtitle", text: "終電後の駅前。タクシー乗り場で、最後の客を待つ。", duration: 5 },
        { type: "objective", text: "タクシーを見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "taxi", label: "タクシーを見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "thud", at: { node: "taxi" }, volume: 0.6 },
        { type: "subtitle", text: "先頭のタクシーの後部ドアが、勝手に、開く。乗っている客は、いない。座席が、へこんでいる。", duration: 5 },
        { type: "objective", text: "詰所を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "tsume", label: "詰所を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "tsume" }, volume: 0.6 },
        { type: "subtitle", text: "詰所の運行表。今夜の行先は、全部、あなたの自宅の住所。", duration: 5 },
        { type: "objective", text: "時刻表示を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "hyouji", label: "時刻表示を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "buzz", at: { node: "hyouji" }, volume: 0.6 },
        { type: "subtitle", text: "電光掲示の「空車」が、「迎車」に変わる。迎える客の名前は、あなた。", duration: 5 },
        { type: "objective", text: "傘立てを見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "kasa", label: "傘立てを見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "breath", at: { node: "kasa" }, volume: 0.6 },
        { type: "subtitle", text: "傘立ての傘が、全て、濡れている。一本だけ、あなたの傘。持ち手が、温かい。", duration: 5 },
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
        { type: "subtitle", text: "タクシーのドアが、一斉に、開く。ヘッドライトが、全て、こちらを向く。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "kyaku5", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "乗り場の端に、傘を差した客。雨でもないのに、顔を傘で、隠している。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "kyaku5", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "kyaku5", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "untenshu3", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "タクシーの運転席から、白手袋の運転手が、降りて、ぎこちなく、近づく。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "untenshu3", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "untenshu3", visible: false },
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
        { type: "lights", group: "tx", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "メーターの音が、カチカチと、鳴り始める。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "tx", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "untenshu3", visible: true },
        { type: "move", target: "untenshu3", to: [0.0, 0.0, 6.0], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "untenshu3", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "untenshu3" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "untenshu3" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "終電後のタクシー乗り場",
          text: "「ご乗車ありがとうございました」\n翌朝、駅前のタクシー乗り場に、乗車記録が、一件。降車地は、あなたの自宅。料金は、「命」で、精算されていた。",
        },
      ],
    })),
  ],
};
