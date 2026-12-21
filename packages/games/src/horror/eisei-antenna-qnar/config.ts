import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「衛星アンテナの受信小屋」の演出データ。
 * interact 連鎖、zone 発火、人影 sora-hito / sora-hito2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "eisei-antenna-qnar",
  title: "衛星アンテナの受信小屋",
  intro: [
    "夜の受信所。",
    "機器の、低い、唸り。",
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
        { type: "subtitle", text: "夜の受信所。受信状況を、監視する。", duration: 5 },
        { type: "objective", text: "受信機を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "jushin", label: "受信機を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "static", at: { node: "jushin" }, volume: 0.6 },
        { type: "subtitle", text: "ログに、時刻のずれた、受信履歴。「十年前の　今夜　あなたの　声」。", duration: 5 },
        { type: "objective", text: "波形モニターを見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "hakei", label: "波形モニターを見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "buzz", at: { node: "hakei" }, volume: 0.6 },
        { type: "subtitle", text: "モニターの波形が、単語に、変わる。「うしろ」。", duration: 5 },
        { type: "objective", text: "ログ記録を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "rogu", label: "ログ記録を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "buzz", at: { node: "rogu" }, volume: 0.6 },
        { type: "subtitle", text: "電源盤のランプが、一つずつ、点灯。誰も、触っていない。", duration: 5 },
        { type: "objective", text: "電源盤を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "dengen", label: "電源盤を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "rumble", at: { node: "dengen" }, volume: 0.6 },
        { type: "subtitle", text: "アンテナの駆動音が、止まらない。窓の外、地上へ、向きを、変えている。", duration: 5 },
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
        { type: "subtitle", text: "波形が、乱れる。ノイズの中に、微かな、人の声。「きこえますか」", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "sora-hito", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "窓の外の、アンテナの影の下に、天を仰ぐ、人影。口が、開いたまま、受信波形と、同じ周期で、揺れる。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "sora-hito", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "sora-hito", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "sora-hito2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "全てのモニターが、同時に、人の顔を、映す。窓の外、アンテナの下に、無数の影が、空を指して、並ぶ。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "sora-hito2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "sora-hito2", visible: false },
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
        { type: "lights", group: "ea", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "受信所の扉が、電子ロックで、閉まる。スピーカーから、あなたの声が、流れ始める。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "ea", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "sora-hito2", visible: true },
        { type: "move", target: "sora-hito2", to: [0.0, 0.0, 5.4], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "sora-hito2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "sora-hito2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "sora-hito2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "衛星アンテナの受信小屋",
          text: "「こちら　しょうき」\n翌朝、受信所のログには、あなたの名前で、「応答」の記録が、延々と、残っていた。",
        },
      ],
    })),
  ],
};
