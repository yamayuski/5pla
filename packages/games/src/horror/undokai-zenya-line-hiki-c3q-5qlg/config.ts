import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「運動会前夜のライン引き」の演出データ。
 * interact 連鎖、zone 発火、人影 un-hito / un-hito2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "undokai-zenya-line-hiki-c3q-5qlg",
  title: "運動会前夜のライン引き",
  intro: [
    "夜の校庭。",
    "石灰の匂い。",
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
        { type: "subtitle", text: "運動会前夜の校庭。白線を、引き直す。", duration: 5 },
        { type: "objective", text: "ライン引きを見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "liner", label: "ライン引きを見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "step", at: { node: "liner" }, volume: 0.6 },
        { type: "subtitle", text: "石灰の線に、足跡が、浮かぶ。数えると、一年から六年の全員より、一足、多い。", duration: 5 },
        { type: "objective", text: "石灰の袋を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "sekkai", label: "石灰の袋を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "sekkai" }, volume: 0.6 },
        { type: "subtitle", text: "石灰の袋が、軽い。口の隙間から、白い手が、粉の中を、探っている。", duration: 5 },
        { type: "objective", text: "ゴールテープを見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "tape", label: "ゴールテープを見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "creak", at: { node: "tape" }, volume: 0.6 },
        { type: "subtitle", text: "ゴールテープが、風もないのに、びくりと、切れかける。誰かが、先に、飛び込んだ。", duration: 5 },
        { type: "objective", text: "来賓テントを見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "tent", label: "来賓テントを見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "whisper", at: { node: "tent" }, volume: 0.6 },
        { type: "subtitle", text: "来賓テントの椅子が、全部、こちらを、向いている。拍手の音。", duration: 5 },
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
        { type: "subtitle", text: "白線の内側に、小さな足跡。足跡は、あなたの方へ、走ってくる向きに、並んでいる。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "un-hito", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "ゴールテープの先、体操服の人影。ゴールのつもりで、立っている。誰かが走ってくるのを、待っているように。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "un-hito", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "un-hito", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "un-hito2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "笛が鳴る。人影が、猛スピードで、あなたに向かって、走る。顔の位置に、ゴールテープが、巻かれている。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "un-hito2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "un-hito2", visible: false },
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
        { type: "lights", group: "un", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "校庭の照明が、一つずつ、落ちる。校門の鉄扉が、閉まる。白線が、あなたの周りに、円を描く。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "un", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "un-hito2", visible: true },
        { type: "move", target: "un-hito2", to: [0.0, 0.0, 8.1], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "un-hito2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "un-hito2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "un-hito2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "運動会前夜のライン引き",
          text: "「位置について、よーい」\n翌朝、運動会。白線の円の中心に、あなたの靴。石灰の足跡が、ゴールテープの向こうまで、続いていた。",
        },
      ],
    })),
  ],
};
