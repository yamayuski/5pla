import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「MRI検査室の磁場」の演出データ。
 * interact 連鎖、zone 発火、人影 kanja-m / kanja-m2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "mri-kensa-shitsu-vuag",
  title: "MRI検査室の磁場",
  intro: [
    "夜のMRI検査室。",
    "装置の、低い唸り。",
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
        { type: "subtitle", text: "夜の病院。MRI検査室を、清掃する。", duration: 5 },
        { type: "objective", text: "MRI装置を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "mri", label: "MRI装置を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "knock", at: { node: "mri" }, volume: 0.6 },
        { type: "subtitle", text: "装置の中から、ドン、ドン、と、叩く音。撮影の駆動音に、混じって、リズムが、ある。", duration: 5 },
        { type: "objective", text: "寝台を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "daiza2", label: "寝台を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "breath", at: { node: "daiza2" }, volume: 0.6 },
        { type: "subtitle", text: "寝台の上に、体温。人の形に、温かい。シーツが、ゆっくり、へこむ。", duration: 5 },
        { type: "objective", text: "操作室の窓を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "soukamado", label: "操作室の窓を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "soukamado" }, volume: 0.6 },
        { type: "subtitle", text: "操作室の窓に、手形。向こう側から、あなたに、向かって、「出して」と、唇が、動く。", duration: 5 },
        { type: "objective", text: "磁場警告を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "jiba", label: "磁場警告を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "buzz", at: { node: "jiba" }, volume: 0.6 },
        { type: "subtitle", text: "磁場警告の文字が、勝手に、点滅する。「強磁性体　持込中　一件　あなた」。", duration: 5 },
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
        { type: "subtitle", text: "装置が、低い唸りを、上げる。撮影中の、ランプが、点いた。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "kanja-m", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "操作室のガラスの向こうに、検査衣の人影。撮影の指示を、静かに、読み上げて、手を、挙げている。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "kanja-m", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "kanja-m", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "kanja-m2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "装置が、轟音と共に、駆動する。金属の物が、全て、あなたへ、引き寄せられ、人影が、装置から、這い出す。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "kanja-m2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "kanja-m2", visible: false },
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
        { type: "lights", group: "mr", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "検査室の扉が、強い磁力で、閉まる。装置の唸りが、部屋を、震わせる。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "mr", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "kanja-m2", visible: true },
        { type: "move", target: "kanja-m2", to: [0.0, 0.0, 5.4], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "kanja-m2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "kanja-m2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "kanja-m2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "MRI検査室の磁場",
          text: "「撮影、終了です」\n翌朝、MRIの撮影データに、一枚、写っていた。装置の中で、笑う、あなたの、横顔だった。",
        },
      ],
    })),
  ],
};
