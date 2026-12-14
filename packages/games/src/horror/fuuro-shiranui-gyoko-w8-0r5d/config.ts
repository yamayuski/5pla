import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「渡し船の灯り」の演出データ。
 * interact 連鎖、zone 発火、人影 wt-hito / wt-hito2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "fuuro-shiranui-gyoko-w8-0r5d",
  title: "渡し船の灯り",
  intro: [
    "夜の川の渡し船。",
    "水を、かく音。",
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
        { type: "subtitle", text: "夜の渡し船。対岸の駅へ、急いでいる。", duration: 5 },
        { type: "objective", text: "櫂を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "kai", label: "櫂を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "drip", at: { node: "kai" }, volume: 0.6 },
        { type: "subtitle", text: "櫂の先に、長い髪が、からみつく。水の底から、引っ張られているのは、船か、あなたか。", duration: 5 },
        { type: "objective", text: "提灯を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "chochin", label: "提灯を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "whisper", at: { node: "chochin" }, volume: 0.6 },
        { type: "subtitle", text: "提灯の数が、乗客と、一致しない。数えるたび、一つ、足りなくなる。", duration: 5 },
        { type: "objective", text: "座布団を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "zabuton", label: "座布団を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "breath", at: { node: "zabuton" }, volume: 0.6 },
        { type: "subtitle", text: "座布団が、湿っている。誰かが、座っていた、跡。まだ、湯気のような、水蒸気。", duration: 5 },
        { type: "objective", text: "手すりを見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "tesuri", label: "手すりを見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "creak", at: { node: "tesuri" }, volume: 0.6 },
        { type: "subtitle", text: "手すりを、後ろから、誰かが、握る。指の跡が、水で、浮かぶ。", duration: 5 },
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
        { type: "subtitle", text: "提灯の灯りが、ひとつ、増えた。水面の、すぐ下に。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "wt-hito", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "船尾に、笠をかぶった船頭。櫂を、漕いでいる。水音がしない。漕ぐたび、顔だけが、こちらを、向く。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "wt-hito", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "wt-hito", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "wt-hito2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "笠が外れる。水ぶくれの顔。「ここで、降りる人は、いませんかね」と、船全体が、軋む。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "wt-hito2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "wt-hito2", visible: false },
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
        { type: "lights", group: "wt", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "船が、止まる。対岸は、遠いまま。水面の灯りが、全部、船を、取り囲む。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "wt", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "wt-hito2", visible: true },
        { type: "move", target: "wt-hito2", to: [0.0, 0.0, 5.4], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "wt-hito2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "wt-hito2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "wt-hito2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "渡し船の灯り",
          text: "「着きましたよ。こちら側へ、ようこそ」\n翌朝、船着場の縄に、新しい提灯が、一つ。灯りの形は、あなたの目。",
        },
      ],
    })),
  ],
};
