import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「骨格標本の向き」の演出データ。
 * 照明 group hall、骨格の頭 skull（move で向きを変える）、人影 guard、扉 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "kyoryu-kaseki-vjfh",
  title: "骨格標本の向き",
  intro: [
    "閉館後の自然史博物館。恐竜ホールの見回り。",
    "骨格は、動かないはずだ。",
  ],
  spawn: { position: [0, 1.6, 1.0], lookAt: [0, 1.5, 12] },
  fog: { color: [0.05, 0.05, 0.04], density: 0.012 },
  ambient: { intensity: 0.2, color: [0.8, 0.85, 0.9] },
  flashlight: { enabled: true, intensity: 0.9, angleDeg: 38, range: 14, color: [1, 0.96, 0.88] },
  walkSpeed: 0.085,
  droneLevel: 0.05,
  triggers: [
    {
      id: "intro",
      when: { type: "time", at: 1 },
      actions: [
        { type: "sound", sound: "rumble", at: "player", volume: 0.2 },
        { type: "subtitle", text: "閉館後の恐竜ホール。見回りは、あなた一人だ。", duration: 5 },
        { type: "objective", text: "骨格の前を通って、奥の非常口まで見回る" },
      ],
    },
    {
      id: "plate",
      when: { type: "interact", target: "plate", label: "説明板を読む", maxDistance: 3 },
      actions: [
        { type: "subtitle", text: "『頭部：前方を向く』。いまは、少し右を向いている気がする。", duration: 4 },
      ],
    },
    {
      id: "turn1",
      when: { type: "time", at: 30 },
      actions: [
        { type: "move", target: "skull", to: [-0.6, 3.4, 7.0], duration: 0.1 },
        { type: "sound", sound: "creak", at: { node: "skull" }, volume: 0.3 },
        { type: "heartbeat", bpm: 72 },
      ],
    },
    {
      id: "turn1-look",
      when: { type: "look", target: "skull", maxAngleDeg: 40, maxDistance: 15 },
      requires: ["turn1"],
      actions: [
        { type: "subtitle", text: "頭蓋骨が、少し、こちらに向いている。……動いた？", duration: 4 },
      ],
    },
    {
      id: "turn2",
      when: { type: "lookAway", target: "skull", minAngleDeg: 70 },
      requires: ["turn1"],
      actions: [
        { type: "move", target: "skull", to: [-1.2, 3.2, 8.0], duration: 0.1 },
        { type: "sound", sound: "creak", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "背後で、骨がきしむ音。", duration: 3 },
        { type: "heartbeat", bpm: 84 },
      ],
    },
    {
      id: "guard",
      when: { type: "time", at: 95 },
      actions: [
        { type: "visible", target: "guard", visible: true },
        { type: "subtitle", text: "ケースの陰に、制服の警備員。……夜間警備は、あなた一人。", duration: 4 },
        { type: "heartbeat", bpm: 92 },
      ],
    },
    {
      id: "guard-gone",
      when: { type: "lookAway", target: "guard", minAngleDeg: 65 },
      requires: ["guard"],
      actions: [
        { type: "visible", target: "guard", visible: false },
        { type: "sound", sound: "step", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "turn3",
      when: { type: "zone", center: [0, 1.5, 14], radius: 4 },
      actions: [
        { type: "move", target: "skull", to: [-1.8, 2.8, 10.0], duration: 0.1 },
        { type: "lights", group: "hall", on: false },
        { type: "sound", sound: "rumble", at: "player", volume: 0.6 },
        { type: "drone", level: 0.3 },
        { type: "subtitle", text: "停電。骨格の影が、天井いっぱいに伸びる。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "restore",
      when: { type: "after", trigger: "turn3", delay: 4 },
      actions: [
        { type: "lights", group: "hall", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "move", target: "skull", to: [-2.2, 2.4, 12.0], duration: 0.1 },
        { type: "sound", sound: "creak", at: "behind", volume: 0.7 },
        { type: "subtitle", text: "頭蓋骨が、あなたの真正面を向いている。顎が、少し開いている。", duration: 5 },
        { type: "heartbeat", bpm: 118 },
      ],
    },
    {
      id: "unlock",
      when: { type: "time", at: 185 },
      actions: [
        { type: "door", door: "exit-door", state: "unlock" },
        { type: "sound", sound: "creak", at: { node: "exit-door" }, volume: 0.5 },
        { type: "subtitle", text: "非常口の鍵が、外れた。", duration: 3 },
        { type: "objective", text: "非常口へ向かう" },
      ],
    },
    {
      id: "final",
      when: { type: "zone", center: [0, 1.5, 20], radius: 3 },
      requires: ["unlock"],
      unless: SCARES,
      actions: [
        { type: "move", target: "skull", to: [-0.8, 2.0, 19.0], duration: 0.1 },
        { type: "sound", sound: "rumble", at: "behind", volume: 0.9 },
        { type: "shake", intensity: 0.04, duration: 1.5 },
        { type: "heartbeat", bpm: 138 },
        { type: "objective", text: "" },
        { type: "subtitle", text: "振り返ると、頭蓋骨は、すぐ背後に。", duration: 5 },
      ],
    },
    {
      id: "auto",
      when: { type: "time", at: 255 },
      unless: ["final", "scare-hit", "scare-timeout"],
      actions: [
        { type: "move", target: "skull", to: [-0.8, 2.0, 19.0], duration: 0.1 },
        { type: "sound", sound: "rumble", at: "behind", volume: 0.9 },
        { type: "heartbeat", bpm: 138 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "skull", maxAngleDeg: 25, maxDistance: 18 },
      requiresAny: ["final", "auto"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "skull" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 330 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "skull" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "骨格標本の向き",
          text: "翌朝、学芸員は首をひねった。「展示の頭部は、前を向くように固定してあるのに」\n監視カメラには、骨格が、夜中に、ゆっくりと向きを変える様子が映っていた。",
        },
      ],
    })),
  ],
};
