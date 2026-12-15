import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「道路清掃車の運転席」の演出データ。
 * interact 連鎖、zone 発火、人影 dk-hito / dk-hito2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "dourokyoku-kakunin-n6-klsl",
  title: "道路清掃車の運転席",
  intro: [
    "未明の車庫。",
    "ブラシの、乾いた、回転音。",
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
        { type: "subtitle", text: "未明の出庫前点検。清掃車の周りを一周する。", duration: 5 },
        { type: "objective", text: "清掃車を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "sosha", label: "清掃車を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "whisper", at: { node: "sosha" }, volume: 0.6 },
        { type: "subtitle", text: "日報ボード。昨日の走行距離が、同じ道の、往復。", duration: 5 },
        { type: "objective", text: "ブラシを見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "burashi", label: "ブラシを見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "burashi" }, volume: 0.6 },
        { type: "subtitle", text: "ゴミ箱の中。手袋が、どれも、同じ向きで、重なっている。", duration: 5 },
        { type: "objective", text: "ゴミ箱を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "gomi", label: "ゴミ箱を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "buzz", at: { node: "gomi" }, volume: 0.6 },
        { type: "subtitle", text: "ブラシが、ひとりで、回り出す。", duration: 5 },
        { type: "objective", text: "日報ボードを見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "nippo", label: "日報ボードを見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "thud", at: { node: "nippo" }, volume: 0.6 },
        { type: "subtitle", text: "清掃車の運転席の窓に、手の跡が、内側から。", duration: 5 },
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
        { type: "subtitle", text: "ブラシに、片方だけの、手袋が絡んでいる。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "dk-hito", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "車庫の奥、作業服の人影。ほうきで、同じ床を、いつまでも、掃いている。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "dk-hito", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "dk-hito", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "dk-hito2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "作業服の人影が、ほうきを捨てて突進する。袖口から、大量の手袋が、こぼれ落ちる。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "dk-hito2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "dk-hito2", visible: false },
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
        { type: "lights", group: "dk", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "車庫のシャッターが降りる。清掃車のライトが、点灯して、あなたを照らす。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "dk", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "dk-hito2", visible: true },
        { type: "move", target: "dk-hito2", to: [0.0, 0.0, 5.4], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "dk-hito2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "dk-hito2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "dk-hito2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "道路清掃車の運転席",
          text: "「ご苦労さま、もう、いっぱいですよ」\n翌朝の車庫。ゴミ箱の底に、あなたの、手袋が、一組。",
        },
      ],
    })),
  ],
};
