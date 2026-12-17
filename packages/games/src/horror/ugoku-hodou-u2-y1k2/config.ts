import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「動く歩道の逆走」の演出データ。
 * interact 連鎖、zone 発火、人影 ug-hito / ug-hito2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "ugoku-hodou-u2-y1k2",
  title: "動く歩道の逆走",
  intro: [
    "夜の空港。",
    "動く歩道の駆動音、遠いアナウンス。",
  ],
  spawn: { position: [0, 1.6, 0.9], lookAt: [0, 1.3, 8.0] },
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
        { type: "subtitle", text: "終電後の空港で、搭乗口まで、動く歩道を歩く。", duration: 5 },
        { type: "objective", text: "案内板を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "annai", label: "案内板を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "breath", at: { node: "annai" }, volume: 0.6 },
        { type: "subtitle", text: "手すりが、あなたの手と、同じ温度になる。", duration: 5 },
        { type: "objective", text: "手すりを見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "tesuri", label: "手すりを見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "tesuri" }, volume: 0.6 },
        { type: "subtitle", text: "荷物カートが、反対方向へ、勝手に流れていく。", duration: 5 },
        { type: "objective", text: "荷物カートを見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "cart", label: "荷物カートを見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "buzz", at: { node: "cart" }, volume: 0.6 },
        { type: "subtitle", text: "非常ボタンに、赤い指紋が、一つ、残っている。", duration: 5 },
        { type: "objective", text: "非常ボタンを見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "hijou", label: "非常ボタンを見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "chime", at: { node: "hijou" }, volume: 0.6 },
        { type: "subtitle", text: "アナウンス。「乗り遅れの方、お急ぎください」足音が、近い。", duration: 5 },
        { type: "objective", text: "" },
        { type: "heartbeat", bpm: 108 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "z1",
      when: { type: "zone", center: [0, 0, 8.0], radius: 2.0 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "案内板の距離。歩いても、減らない。逆に、増えている。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "ug-hito", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "歩道の先、搭乗口の前に、スーツの人影。歩道に逆らって、こちらへ歩いている。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "ug-hito", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "ug-hito", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "ug-hito2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "動く歩道が急停止。スーツの人影が、慣性のまま滑り込み、あなたの鼻先で止まる。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "ug-hito2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "ug-hito2", visible: false },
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
        { type: "lights", group: "ug", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "歩道の速度が、上がっていく。後方の照明が、手前から、順に消える。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "ug", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "ug-hito2", visible: true },
        { type: "move", target: "ug-hito2", to: [0.0, 0.0, 7.2], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "ug-hito2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "ug-hito2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "ug-hito2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "動く歩道の逆走",
          text: "「ご搭乗、お待ちしておりました」\n翌朝の清掃員が、動く歩道の終点で、あなたの靴を拾う。歩道は、一晩中、逆向きに、動いていた。",
        },
      ],
    })),
  ],
};
