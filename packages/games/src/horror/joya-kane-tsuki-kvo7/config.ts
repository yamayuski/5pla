import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「除夜の鐘の撞き番」の演出データ。
 * interact 連鎖、zone 発火、人影 kane-hito / kane-hito2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "joya-kane-tsuki-kvo7",
  title: "除夜の鐘の撞き番",
  intro: [
    "大晦日の深夜。",
    "遠くで、鐘が、鳴る。",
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
        { type: "subtitle", text: "大晦日の深夜。鐘を、撞く順番を、待つ。", duration: 5 },
        { type: "objective", text: "撞木を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "shumoku", label: "撞木を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "shumoku" }, volume: 0.6 },
        { type: "subtitle", text: "数取り珠が、百九つ、ある。一つ、数えても、減らない。", duration: 5 },
        { type: "objective", text: "数取り珠を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "juzu", label: "数取り珠を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "whisper", at: { node: "juzu" }, volume: 0.6 },
        { type: "subtitle", text: "香炉の灰に、「あと　ひとつ」と、書かれている。あなたの、後ろから。", duration: 5 },
        { type: "objective", text: "甘酒の釜を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "amazake2", label: "甘酒の釜を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "drip", at: { node: "amazake2" }, volume: 0.6 },
        { type: "subtitle", text: "甘酒の釜の中に、髪の毛が、渦を巻いている。香りが、血の匂いに、変わる。", duration: 5 },
        { type: "objective", text: "香炉を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "kouro", label: "香炉を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "thud", at: { node: "kouro" }, volume: 0.6 },
        { type: "subtitle", text: "撞木の綱に、掌の跡。握る位置が、あなたの、掌より、小さい。", duration: 5 },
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
        { type: "subtitle", text: "鐘が、ごん、と、鳴る。撞いていないのに、余韻が、二度、重なった。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "kane-hito", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "控え間の隅、鐘の影の中に、墨染めの人影。顔を伏せたまま、鐘の音に、合わせて、指を、折っている。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "kane-hito", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "kane-hito", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "kane-hito2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "鐘が、轟音と共に、落ちる。釣鐘の内側から、無数の墨染めの腕が、のび、あなたを、掴む。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "kane-hito2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "kane-hito2", visible: false },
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
        { type: "lights", group: "jk", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "控え間の戸が、鐘の音と共に、閉まる。外で、百八つ目の鐘が、ひとりでに、鳴り始める。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "jk", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "kane-hito2", visible: true },
        { type: "move", target: "kane-hito2", to: [0.0, 0.0, 5.4], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "kane-hito2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "kane-hito2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "kane-hito2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "除夜の鐘の撞き番",
          text: "「ひゃくはち」\n新年の朝、鐘の内側から、新しい墨の手形が、見つかった。数は、百八。一つだけ、あなたの手と、同じ大きさだった。",
        },
      ],
    })),
  ],
};
