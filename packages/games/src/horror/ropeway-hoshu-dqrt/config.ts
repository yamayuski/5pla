import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「スキー場のリフト小屋」の演出データ。
 * interact 連鎖、zone 発火、人影 sukiyaa / sukiyaa2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "ropeway-hoshu-dqrt",
  title: "スキー場のリフト小屋",
  intro: [
    "閉鎖後のスキー場のリフト小屋。",
    "外は、吹雪。",
  ],
  spawn: { position: [0, 1.6, 0.9], lookAt: [0, 1.3, 5.0] },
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
        { type: "subtitle", text: "閉鎖後のスキー場。リフトの最終便を、記録する。", duration: 5 },
        { type: "objective", text: "運転盤を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "unten", label: "運転盤を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "buzz", at: { node: "unten" }, volume: 0.6 },
        { type: "subtitle", text: "運転盤のランプが、全て、点灯。リフトは、稼働中。乗客、十一名。", duration: 5 },
        { type: "objective", text: "運転記録を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "kiroku6", label: "運転記録を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "kiroku6" }, volume: 0.6 },
        { type: "subtitle", text: "運転記録の最終便。乗客の数が、降りた数より、一人、多い。", duration: 5 },
        { type: "objective", text: "監視窓を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "kanshi-mado", label: "監視窓を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "static", at: { node: "kanshi-mado" }, volume: 0.6 },
        { type: "subtitle", text: "無線機から、ノイズ。「寒い。降ろして。降ろして」。", duration: 5 },
        { type: "objective", text: "無線機を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "musen13", label: "無線機を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "whisper", at: { node: "musen13" }, volume: 0.6 },
        { type: "subtitle", text: "窓の外、椅子に、人影が、増えていく。手を、振っている。", duration: 5 },
        { type: "objective", text: "" },
        { type: "heartbeat", bpm: 108 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "z1",
      when: { type: "zone", center: [0, 0, 5.0], radius: 2.0 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "リフトのワイヤーが、動き出す音。誰も、運転していない。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "sukiyaa", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "窓の外のリフトの椅子に、スキーヤーが一人、座ったまま、降りてこない。ゴーグルの下に、雪が、詰まっている。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "sukiyaa", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "sukiyaa", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "sukiyaa2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "リフトの椅子が、全て、猛スピードで、小屋に突っ込む。座るスキーヤーの無数の、雪まみれの手が、あなたを、掴む。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "sukiyaa2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "sukiyaa2", visible: false },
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
        { type: "lights", group: "rw", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "ワイヤーの軋みが、小屋の壁を、揺らす。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "rw", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "sukiyaa2", visible: true },
        { type: "move", target: "sukiyaa2", to: [0.0, 0.0, 4.5], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "sukiyaa2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "sukiyaa2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "sukiyaa2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "スキー場のリフト小屋",
          text: "「おりたい、のに」\n翌朝、リフトの最後の椅子に、雪に覆われた人影が、座っていた。ゴーグルの下には、あなたの顔が、凍っていた。",
        },
      ],
    })),
  ],
};
