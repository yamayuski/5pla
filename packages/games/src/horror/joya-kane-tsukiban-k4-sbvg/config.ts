import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「除夜の鐘の撞き番」の演出データ。
 * interact 連鎖、zone 発火、人影 jk-hito / jk-hito2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "joya-kane-tsukiban-k4-sbvg",
  title: "除夜の鐘の撞き番",
  intro: [
    "大晦日の山寺。",
    "遠くで、鐘の余韻。",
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
        { type: "subtitle", text: "大晦日。山寺で、除夜の鐘を、撞く。", duration: 5 },
        { type: "objective", text: "梵鐘を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "kane", label: "梵鐘を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "chime", at: { node: "kane" }, volume: 0.6 },
        { type: "subtitle", text: "数取り器の数字が、百九、百十、と、勝手に増える。鐘の音と、ずれて。", duration: 5 },
        { type: "objective", text: "撞木を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "shumoku", label: "撞木を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "thud", at: { node: "shumoku" }, volume: 0.6 },
        { type: "subtitle", text: "撞木が、揺れる。誰も触れていないのに、一定の拍子で。", duration: 5 },
        { type: "objective", text: "数取り器を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "kazu", label: "数取り器を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "kazu" }, volume: 0.6 },
        { type: "subtitle", text: "灯籠の灯が、ひとつずつ、消える。その数が、鐘の数と、合う。", duration: 5 },
        { type: "objective", text: "灯籠を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "tourou", label: "灯籠を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "whisper", at: { node: "tourou" }, volume: 0.6 },
        { type: "subtitle", text: "鐘の内側に、無数の、手形。内から、撞いて、いる、ような。", duration: 5 },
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
        { type: "subtitle", text: "数取り器は「百八」。撞木を引いていないのに、鐘が、もう一度、鳴る。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "jk-hito", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "境内の闇、僧衣の人影。合掌したまま、あなたの数に、合わせて、唇を動かしている。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "jk-hito", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "jk-hito", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "jk-hito2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "梵鐘の中から、僧衣の人影が、ずるりと、這い出る。顔が、鐘の内側の、闇と、同じ色。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "jk-hito2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "jk-hito2", visible: false },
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
        { type: "subtitle", text: "山門の鐘が、鳴るたび、門が、閉じていく。境内の闇から、数を数える声が、重なる。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "jk", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "jk-hito2", visible: true },
        { type: "move", target: "jk-hito2", to: [0.0, 0.0, 5.4], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "jk-hito2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "jk-hito2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "jk-hito2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "除夜の鐘の撞き番",
          text: "「百八つ。あなたで、百九つ目」\n翌朝、初詣の参拝客が、鐘楼で見つけたのは、鳴り止んだ梵鐘と、数取り器。数字は、「百九」。",
        },
      ],
    })),
  ],
};
