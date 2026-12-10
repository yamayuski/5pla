import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「リフト乗り場の小屋」の演出データ。
 * 制御盤 panel2 → radio → chairs → stove の interact 連鎖、zone 発火の吹雪灯、人影 rider / snowman、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "lift-goya-yuki-1dyb",
  title: "リフト乗り場の小屋",
  intro: [
    "吹雪のスキー場。",
    "風とワイヤーの軋み。",
  ],
  spawn: { position: [0, 1.6, 0.9], lookAt: [0, 1.3, 6] },
  fog: { color: [0.07, 0.07, 0.08], density: 0.04 },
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
        { type: "subtitle", text: "吹雪の夜。止まったリフトの、最終点検。", duration: 5 },
        { type: "objective", text: "制御盤を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "panel2", label: "制御盤を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "buzz", at: { node: "panel2" }, volume: 0.6 },
        { type: "subtitle", text: "制御盤の乗車人数が、一名。運転は停止中なのに、数字が、増えていく。", duration: 5 },
        { type: "objective", text: "無線機を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "radio", label: "無線機を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "static", at: { node: "radio" }, volume: 0.6 },
        { type: "subtitle", text: "無線機から、山頂の声。「降ります、降ります」。降り口は、ここ。", duration: 5 },
        { type: "objective", text: "窓を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "chairs", label: "窓を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "whisper", at: { node: "chairs" }, volume: 0.6 },
        { type: "subtitle", text: "窓の外を通る椅子に、乗客。一つ前の椅子の人が、後ろを、振り向いた。", duration: 5 },
        { type: "objective", text: "ストーブを見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "stove", label: "ストーブを見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "drip", at: { node: "stove" }, volume: 0.6 },
        { type: "subtitle", text: "ストーブの上の、凍った手袋。解けた水が、小屋の床を、ここへ。", duration: 5 },
        { type: "objective", text: "" },
        { type: "heartbeat", bpm: 108 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "z1",
      when: { type: "zone", center: [0, 0, 6], radius: 2.0 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "小屋の灯りが、吹雪に揺れる。ワイヤーの軋みが、満ちる。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "rider", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "窓の外のリフトに、乗客。雪を被ったまま、降り口を、過ぎても、降りない。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "rider", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "rider", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "snowman", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "吹雪の中から、雪まみれの人影。小屋の扉を、すり抜けて、近づく。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "snowman", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "snowman", visible: false },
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
        { type: "lights", group: "lf", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "外で、椅子が降り口に着く音が、連続する。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "lf", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "snowman", visible: true },
        { type: "move", target: "snowman", to: [0.0, 0.0, 5.0], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "snowman", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "snowman" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "snowman" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "リフト乗り場の小屋",
          text: "「リフト　運転再開」\n翌朝、止まったはずのリフトの椅子に、あなたの手袋が、一つ、掛かっていた。降り口には、雪に埋もれた、足跡が、小屋へ、向かっていた。",
        },
      ],
    })),
  ],
};
