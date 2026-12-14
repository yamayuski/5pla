import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「稲荷の千本鳥居」の演出データ。
 * interact 連鎖、zone 発火、人影 it-hito / it-hito2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "inari-torii-kitsune-p5-z4vd",
  title: "稲荷の千本鳥居",
  intro: [
    "夜の稲荷の参道。",
    "遠い、鈴の音。",
  ],
  spawn: { position: [0, 1.6, 0.9], lookAt: [0, 1.3, 9.0] },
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
        { type: "subtitle", text: "夜の稲荷。奥の院を目指して、参道を登る。", duration: 5 },
        { type: "objective", text: "祠を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "hokora", label: "祠を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "creak", at: { node: "hokora" }, volume: 0.6 },
        { type: "subtitle", text: "祠の油揚げが、すべて、齧られている。小さな歯型。歯型は、四つ足ではない。", duration: 5 },
        { type: "objective", text: "狐の像を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "kitsune", label: "狐の像を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "whisper", at: { node: "kitsune" }, volume: 0.6 },
        { type: "subtitle", text: "狐の像の向きが、さっきと違う。全部が、あなたの背後を、睨んでいる。", duration: 5 },
        { type: "objective", text: "絵馬を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "ema", label: "絵馬を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "buzz", at: { node: "ema" }, volume: 0.6 },
        { type: "subtitle", text: "絵馬の願い事。全部、同じ筆跡。「かえして」。あなたの名前入り。", duration: 5 },
        { type: "objective", text: "灯籠を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "touro", label: "灯籠を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "bell", at: { node: "touro" }, volume: 0.6 },
        { type: "subtitle", text: "灯籠の火が、一つずつ、消える。消えるたびに、「ひとつ」と、声。", duration: 5 },
        { type: "objective", text: "" },
        { type: "heartbeat", bpm: 108 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "z1",
      when: { type: "zone", center: [0, 0, 9.0], radius: 2.0 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "鳥居をくぐるたび、後ろで、「ひとつ」と、声。振り返っても、誰もいない。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "it-hito", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "鳥居の連なる先、白い面の人影。数を、数えている。口が、動いている。声は、あなたの後ろから、聞こえる。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "it-hito", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "it-hito", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "it-hito2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "面が、外れる。狐のように、細長く裂けた顔。「いち、に、さん」と、あなたの耳元で、数える。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "it-hito2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "it-hito2", visible: false },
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
        { type: "lights", group: "it", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "参道が、鳥居で、背後から、埋まる。数える声が、近づく。「さんびゃく」", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "it", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "it-hito2", visible: true },
        { type: "move", target: "it-hito2", to: [0.0, 0.0, 8.1], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "it-hito2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "it-hito2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "it-hito2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "稲荷の千本鳥居",
          text: "「ぜんぶ、数えたよ。ひとり、足りない」\n翌朝、鳥居の柱の根元に、新しい奉納。名前の欄に、あなたの、名前。",
        },
      ],
    })),
  ],
};
