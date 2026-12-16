import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「校庭の百葉箱」の演出データ。
 * interact 連鎖、zone 発火、人影 hy-hito / hy-hito2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "hyakuyobako-kou-v2-t2yi",
  title: "校庭の百葉箱",
  intro: [
    "夜の校庭。",
    "風に、鉄棒が、小さく鳴る。",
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
        { type: "subtitle", text: "忘れ物の体操服を取りに、夜の校庭へ。", duration: 5 },
        { type: "objective", text: "百葉箱を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "hyakuyo", label: "百葉箱を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "creak", at: { node: "hyakuyo" }, volume: 0.6 },
        { type: "subtitle", text: "日誌の筆跡が、あなたの、字に、似てくる。", duration: 5 },
        { type: "objective", text: "鉄棒を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "tetsubo", label: "鉄棒を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "tetsubo" }, volume: 0.6 },
        { type: "subtitle", text: "飼育小屋のウサギが、全部、百葉箱の方を向いている。", duration: 5 },
        { type: "objective", text: "飼育小屋を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "kogoya", label: "飼育小屋を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "step", at: { node: "kogoya" }, volume: 0.6 },
        { type: "subtitle", text: "鉄棒に、小さな靴の、列。まだ、揺れている。", duration: 5 },
        { type: "objective", text: "朝礼台を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "chorei", label: "朝礼台を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "static", at: { node: "chorei" }, volume: 0.6 },
        { type: "subtitle", text: "朝礼台のスピーカーから、点呼。あなたの名前が、呼ばれる。", duration: 5 },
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
        { type: "subtitle", text: "百葉箱の温度計が、三十六度。体温と、同じ。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "hy-hito", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "朝礼台の上、体操服の人影。日誌を、胸に抱えて、直立している。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "hy-hito", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "hy-hito", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "hy-hito2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "朝礼台の人影が、ぐるりと首だけ回す。体操服の、ずぶ濡れの子が、駆けてくる。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "hy-hito2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "hy-hito2", visible: false },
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
        { type: "lights", group: "hy", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "校門の鉄扉が、ひとりでに、閉まる。校舎の窓の明かりが、全部、点く。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "hy", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "hy-hito2", visible: true },
        { type: "move", target: "hy-hito2", to: [0.0, 0.0, 5.4], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "hy-hito2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "hy-hito2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "hy-hito2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "校庭の百葉箱",
          text: "「本日の欄、記入済み」\n翌朝、百葉箱の日誌に、新しい行。気温の欄は、冷たい数字。署名は、あなた。",
        },
      ],
    })),
  ],
};
