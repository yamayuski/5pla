import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「蒸気機関車の保存庫」の演出データ。
 * 罐 kama → untendai → kiteki → sekitan の interact 連鎖、zone 発火の蒸気、人影 kikanshi / kamataki、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "kikansha-shako-8zxl",
  title: "蒸気機関車の保存庫",
  intro: [
    "動かない蒸気機関車の庫。",
    "遠くで、貨車の軋む音。",
  ],
  spawn: { position: [0, 1.6, 0.9], lookAt: [0, 1.3, 6] },
  fog: { color: [0.035, 0.035, 0.03], density: 0.03 },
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
        { type: "subtitle", text: "動態保存会の夜警。冷えた機関車庫を、見回る。", duration: 5 },
        { type: "objective", text: "罐を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "kama", label: "罐を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "breath", at: { node: "kama" }, volume: 0.6 },
        { type: "subtitle", text: "冷え切っているはずの罐が、温かい。耳を当てると、石炭の、爆ぜる音。", duration: 5 },
        { type: "objective", text: "運転台を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "untendai", label: "運転台を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "buzz", at: { node: "untendai" }, volume: 0.6 },
        { type: "subtitle", text: "運転台の圧力計が、勝手に、動く。針が、「発車」を、指す。", duration: 5 },
        { type: "objective", text: "汽笛を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "kiteki", label: "汽笛を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "thud", at: { node: "kiteki" }, volume: 0.6 },
        { type: "subtitle", text: "汽笛の紐が、揺れている。握ると、誰かの手が、紐の反対側を、引いている。", duration: 5 },
        { type: "objective", text: "石炭庫を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "sekitan", label: "石炭庫を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "sekitan" }, volume: 0.6 },
        { type: "subtitle", text: "石炭庫の石炭が、昨日より、減っている。足跡が、罐の中へ、続く。", duration: 5 },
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
        { type: "subtitle", text: "車庫の蒸気が、床を這う。汽笛が、遠くで、鳴り、機関車が、ガタリと、動く。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "kikanshi", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "運転台に、機関士の影。煤けた制帽の下で、前方を、見つめたまま、火かき棒を、握っている。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "kikanshi", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "kikanshi", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "kamataki", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "罐の中から、全身が煤で黒い人影。赤く、光る目で、石炭の山を、踏みながら、近づく。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "kamataki", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "kamataki", visible: false },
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
        { type: "lights", group: "kk", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "罐の奥から、石炭を、ショベルで、掬う音。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "kk", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "kamataki", visible: true },
        { type: "move", target: "kamataki", to: [0.0, 0.0, 6.0], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "kamataki", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "kamataki" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "kamataki" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "蒸気機関車の保存庫",
          text: "「発車オーライ」\n翌朝、保存機関車の罐に、火が入っていた。罐の中の灰に、あなたの制服のボタンが、混じっていた。",
        },
      ],
    })),
  ],
};
