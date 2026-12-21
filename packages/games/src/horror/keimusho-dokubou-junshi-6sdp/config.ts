import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「刑務所の独房の巡視」の演出データ。
 * interact 連鎖、zone 発火、人影 shuujin / shuujin2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "keimusho-dokubou-junshi-6sdp",
  title: "刑務所の独房の巡視",
  intro: [
    "夜の刑務所。",
    "遠くで、鉄の扉の、閉まる音。",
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
        { type: "subtitle", text: "夜の刑務所。独房棟を、巡視する。", duration: 5 },
        { type: "objective", text: "覗き窓を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "nozoki2", label: "覗き窓を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "nozoki2" }, volume: 0.6 },
        { type: "subtitle", text: "覗き窓の目が、全て、こちらを、見ている。歩くと、目だけが、ついてくる。", duration: 5 },
        { type: "objective", text: "巡視簿を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "junshi", label: "巡視簿を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "junshi" }, volume: 0.6 },
        { type: "subtitle", text: "巡視簿に、今夜の巡視者の署名。まだ、巡視していない時刻まで、あなたの筆跡で。", duration: 5 },
        { type: "objective", text: "房番札を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "fuda2", label: "房番札を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "fuda2" }, volume: 0.6 },
        { type: "subtitle", text: "房番札の一つに、あなたの囚人番号。空房の、はずの、房。", duration: 5 },
        { type: "objective", text: "配膳口を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "haizenguchi", label: "配膳口を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "knock", at: { node: "haizenguchi" }, volume: 0.6 },
        { type: "subtitle", text: "配膳口の蓋が、開く。食事の盆が、内側から、押し出される。", duration: 5 },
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
        { type: "subtitle", text: "どこかの房で、鉄の扉を、ことり、と、叩く音。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "shuujin", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "廊下の奥の房の扉が、開き、囚人服の人影が、出てくる。覗き窓越しに、あなたを、見ていた、目だった。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "shuujin", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "shuujin", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "shuujin2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "全ての房の扉が、一斉に、開く。無数の囚人服の人影が、廊下に、溢れ、あなたの名前を、叫び始める。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "shuujin2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "shuujin2", visible: false },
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
        { type: "lights", group: "ks", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "廊下の鉄格子が、一枚ずつ、閉まる。巡視の足音が、あなたの後ろに、もう一つ。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "ks", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "shuujin2", visible: true },
        { type: "move", target: "shuujin2", to: [0.0, 0.0, 6.3], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "shuujin2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "shuujin2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "shuujin2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "刑務所の独房の巡視",
          text: "「房に、もどれ」\n翌朝、あなたの番号の房が、施錠されていた。巡視簿の最後は、あなたの字で、「異常なし」だった。",
        },
      ],
    })),
  ],
};
