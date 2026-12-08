import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「非常電話」の演出データ。
 * トンネル灯 group tun、赤色灯 group red、非常電話の看板 tel1〜tel4（interact）、非常口の扉 exit、人影 car1 / car2 / voice。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "hijoudenwa-r5jc",
  title: "非常電話",
  intro: [
    "高速道路の長いトンネルの中で、車が止まった。",
    "携帯は、圏外。壁に、非常電話の赤いボックスが並んでいる。",
  ],
  spawn: { position: [0, 1.6, 1.0], lookAt: [0, 1.4, 30] },
  fog: { color: [0.04, 0.03, 0.02], density: 0.012 },
  ambient: { intensity: 0.1, color: [0.8, 0.85, 0.9] },
  flashlight: { enabled: true, intensity: 0.9, angleDeg: 38, range: 14, color: [1, 0.96, 0.88] },
  walkSpeed: 0.085,
  droneLevel: 0.05,
  triggers: [
    {
      id: "intro",
      when: { type: "time", at: 1 },
      actions: [
        { type: "sound", sound: "rumble", at: "player", volume: 0.35 },
        { type: "subtitle", text: "トンネルの中で車が故障した。携帯は、圏外。非常電話が、あると聞いた。", duration: 5 },
        { type: "objective", text: "非常電話で、料金所に連絡する" },
      ],
    },
    {
      id: "t1",
      when: { type: "interact", target: "tel1", label: "受話器を上げる", maxDistance: 3 },
      actions: [
        { type: "sound", sound: "phone", at: { node: "tel1" }, volume: 0.6 },
        { type: "subtitle", text: "「はい、料金所です」……雑音の向こうで、ガラガラと、車輪の音。「落ち着いて。次の電話から、また、かけてください」", duration: 5 },
        { type: "heartbeat", bpm: 72 },
      ],
    },
    {
      id: "car1",
      when: { type: "time", at: 60 },
      actions: [
        { type: "visible", target: "car1", visible: true },
        { type: "subtitle", text: "路肩に、車が一台。ライトもつけず、黄色い作業服の人が、立っている。", duration: 5 },
        { type: "heartbeat", bpm: 80 },
      ],
    },
    {
      id: "car1-gone",
      when: { type: "lookAway", target: "car1", minAngleDeg: 65 },
      requires: ["car1"],
      actions: [
        { type: "visible", target: "car1", visible: false },
        { type: "visible", target: "car2", visible: true },
        { type: "sound", sound: "step", at: "behind", volume: 0.5 },
      ],
    },
    {
      id: "t2",
      when: { type: "interact", target: "tel2", label: "受話器を上げる", maxDistance: 3 },
      requires: ["t1"],
      actions: [
        { type: "sound", sound: "phone", at: { node: "tel2" }, volume: 0.6 },
        { type: "subtitle", text: "「はい、料金所です。……さっきも、お電話、いただきましたよね」。……同じ声。同じ、間。", duration: 5 },
        { type: "heartbeat", bpm: 88 },
      ],
    },
    {
      id: "t3",
      when: { type: "interact", target: "tel3", label: "受話器を上げる", maxDistance: 3 },
      requires: ["t2"],
      actions: [
        { type: "sound", sound: "phone", at: { node: "tel3" }, volume: 0.6 },
        { type: "lights", group: "tun", on: false },
        { type: "flicker", duration: 0.6 },
        { type: "subtitle", text: "「……ここ、です。もしもし。私です」。受話器から聞こえるのは、あなた自身の、声。トンネルの灯りが、一斉に、落ちた。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
        { type: "drone", level: 0.28 },
        { type: "flashlight", state: "on" },
      ],
    },
    {
      id: "auto-dark",
      when: { type: "time", at: 140 },
      unless: ["t3"],
      actions: [
        { type: "lights", group: "tun", on: false },
        { type: "flicker", duration: 0.6 },
        { type: "sound", sound: "slam", at: "behind", volume: 0.8 },
        { type: "shake", intensity: 0.03, duration: 1.5 },
        { type: "subtitle", text: "トンネルの灯りが、遠くから順に、消えていく。", duration: 5 },
        { type: "drone", level: 0.28 },
        { type: "flashlight", state: "on" },
        { type: "heartbeat", bpm: 100 },
      ],
    },
    {
      id: "t4",
      when: { type: "interact", target: "tel4", label: "受話器を上げる", maxDistance: 3 },
      requiresAny: ["t3", "auto-dark"],
      actions: [
        { type: "sound", sound: "phone", at: { node: "tel4" }, volume: 0.7 },
        { type: "lights", group: "red", on: true },
        { type: "subtitle", text: "「出口は、そちらです。……あなたの、うしろ、です」。受話器が、冷たい。", duration: 5 },
        { type: "heartbeat", bpm: 124 },
        { type: "objective", text: "非常口へ走る" },
      ],
    },
    {
      id: "exit",
      when: { type: "zone", center: [0, 1.5, 55], radius: 3.0 },
      requiresAny: ["t4", "auto-dark"],
      unless: SCARES,
      actions: [
        { type: "door", door: "exit", state: "unlock" },
        { type: "door", door: "exit", state: "open" },
        { type: "lights", group: "red", on: true },
        { type: "visible", target: "voice", visible: true },
        { type: "face", target: "voice" },
        { type: "sound", sound: "creak", at: { node: "exit" }, volume: 0.8 },
        { type: "heartbeat", bpm: 140 },
        { type: "objective", text: "" },
        { type: "subtitle", text: "非常口が開いた。……外ではない。受話器を持った人が、立っている。", duration: 5 },
      ],
    },
    {
      id: "exit-auto",
      when: { type: "time", at: 215 },
      unless: ["exit", "scare-hit", "scare-timeout"],
      actions: [
        { type: "door", door: "exit", state: "unlock" },
        { type: "door", door: "exit", state: "open" },
        { type: "lights", group: "red", on: true },
        { type: "visible", target: "voice", visible: true },
        { type: "face", target: "voice" },
        { type: "heartbeat", bpm: 140 },
        { type: "objective", text: "" },
        { type: "subtitle", text: "非常口が、ひとりでに開いた。", duration: 5 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "voice", maxAngleDeg: 22, maxDistance: 20 },
      requiresAny: ["exit", "exit-auto"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "voice" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 322 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "voice" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "非常電話",
          text: "翌朝、トンネル管理事務所の通話記録には、四件の発信が、残っていた。\n発信場所は、すべて、料金所の内側。受話器は、まだ、温かかった。",
        },
      ],
    })),
  ],
};
