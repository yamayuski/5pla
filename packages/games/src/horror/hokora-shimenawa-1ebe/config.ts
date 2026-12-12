import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「路傍の祠の注連縄」の演出データ。
 * interact 連鎖、zone 発火、人影 miko / miko2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "hokora-shimenawa-1ebe",
  title: "路傍の祠の注連縄",
  intro: [
    "夜の田舎道。",
    "虫の音が、途切れる。",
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
        { type: "subtitle", text: "夜の田舎道。故障した車を置いて、歩いて帰る。", duration: 5 },
        { type: "objective", text: "祠を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "hokora", label: "祠を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "creak", at: { node: "hokora" }, volume: 0.6 },
        { type: "subtitle", text: "祠の注連縄。さっき通ったとき、結び目は、二つ。今は、三つ。", duration: 5 },
        { type: "objective", text: "注連縄を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "shimenawa", label: "注連縄を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "thud", at: { node: "shimenawa" }, volume: 0.6 },
        { type: "subtitle", text: "道祖神の顔が、こちらを向いている。さっきは、反対を、向いていた。", duration: 5 },
        { type: "objective", text: "道祖神を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "dosojin", label: "道祖神を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "buzz", at: { node: "dosojin" }, volume: 0.6 },
        { type: "subtitle", text: "街灯が、一本ずつ、消えていく。祠だけが、白く、浮かんで見える。", duration: 5 },
        { type: "objective", text: "街灯を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "gaito", label: "街灯を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "whisper", at: { node: "gaito" }, volume: 0.6 },
        { type: "subtitle", text: "祠の扉の隙間から、湿った、声。「通せ、通せ」。", duration: 5 },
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
        { type: "subtitle", text: "祠の方から、紙が、擦れる音。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "miko", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "道の先に、白装束の人影。注連縄を、手に、握りしめ、一歩ずつ、同じ歩幅で、あなたに、近づいている。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "miko", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "miko", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "miko2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "祠の扉が、轟音とともに、開く。中から、無数の、白い手が、伸びる。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "miko2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "miko2", visible: false },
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
        { type: "lights", group: "hm", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "来た道が、祠の前に、戻る。何度、歩いても、同じ祠。注連縄が、足に、絡む。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "hm", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "miko2", visible: true },
        { type: "move", target: "miko2", to: [0.0, 0.0, 6.3], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "miko2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "miko2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "miko2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "路傍の祠の注連縄",
          text: "「結び直して、くれた」\n翌朝、祠の注連縄の結び目は、一つ多かった。結び目の中に、あなたの髪が、編み込まれていた。",
        },
      ],
    })),
  ],
};
