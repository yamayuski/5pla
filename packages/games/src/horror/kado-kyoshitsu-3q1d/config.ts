import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「華道教室の剣山」の演出データ。
 * 剣山 kenzan / 花器 vase / 花台 stand-b の interact 連鎖、人影 pupil / sensei、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "kado-kyoshitsu-3q1d",
  title: "華道教室の剣山",
  intro: [
    "夜の華道教室。",
    "花器の水面が、かすかに、揺れている。",
  ],
  spawn: { position: [0, 1.6, 1.2], lookAt: [0, 1.2, 7] },
  fog: { color: [0.06, 0.06, 0.05], density: 0.01 },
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
        { type: "subtitle", text: "夜の華道教室。先生に頼まれて、残された花を活け直す。まず、剣山から。", duration: 5 },
        { type: "objective", text: "剣山を整える" },
      ],
    },
    {
      id: "k1",
      when: { type: "interact", target: "kenzan", label: "剣山を整える", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "kenzan" }, volume: 0.5 },
        { type: "subtitle", text: "挿した茎の数は、七本。数え直すと、八本。八本目の茎に、血のような、紅い露。", duration: 5 },
        { type: "objective", text: "花器を見る" },
        { type: "heartbeat", bpm: 74 },
      ],
    },
    {
      id: "v1",
      when: { type: "interact", target: "vase", label: "花器をのぞく", maxDistance: 3 },
      requires: ["k1"],
      actions: [
        { type: "sound", sound: "drip", at: { node: "vase" }, volume: 0.5 },
        { type: "subtitle", text: "水面に、顔が映っている。あなたの顔では、ない。", duration: 5 },
        { type: "flicker", duration: 0.4 },
        { type: "heartbeat", bpm: 88 },
      ],
    },
    {
      id: "p1",
      when: { type: "time", at: 98 },
      actions: [
        { type: "visible", target: "pupil", visible: true },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "畳の端に、正座する人。花鋏を握ったまま、あなたの背中を、見ている。", duration: 4 },
        { type: "heartbeat", bpm: 94 },
      ],
    },
    {
      id: "p1-gone",
      when: { type: "lookAway", target: "pupil", minAngleDeg: 70 },
      requires: ["p1"],
      actions: [
        { type: "visible", target: "pupil", visible: false },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "stand-b", label: "花を直す", maxDistance: 3 },
      requires: ["v1"],
      actions: [
        { type: "sound", sound: "thud", at: { node: "stand-b" }, volume: 0.6 },
        { type: "subtitle", text: "活けた花が、全部、こちらを向いた。花びらの重さで、茎が、ぎしぎし鳴る。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
        { type: "flicker", duration: 0.5 },
      ],
    },
    {
      id: "se1",
      when: { type: "time", at: 140 },
      actions: [
        { type: "visible", target: "sensei", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "床の間に、先生。「そこ、もう少し」。手が、剣山の位置を、指している。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "se1-gone",
      when: { type: "lookAway", target: "sensei", minAngleDeg: 70 },
      requires: ["se1"],
      actions: [
        { type: "visible", target: "sensei", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.5 },
      ],
    },
    {
      id: "lock",
      when: { type: "time", at: 168 },
      actions: [
        { type: "door", door: "exit-door", state: "lock" },
        { type: "sound", sound: "slam", at: { node: "exit-door" }, volume: 0.8 },
        { type: "shake", intensity: 0.04, duration: 1.5 },
        { type: "lights", group: "kado", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "花瓶の水が、ひとりでに、波打った。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "kado", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "sensei", visible: true },
        { type: "move", target: "sensei", to: [0, 0, 5], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "sensei", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "sensei" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "sensei" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "華道教室の剣山",
          text: "「いけたのは、あなた」\n翌朝、教室の花器には、あなたの姿を象った、見事な生け花が、一輪、活けられていた。",
        },
      ],
    })),
  ],
};
