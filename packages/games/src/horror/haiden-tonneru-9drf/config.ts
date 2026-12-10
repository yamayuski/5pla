import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「配電トンネルの点検」の演出データ。
 * 盤 breaker → cable → log2 → vent の interact 連鎖、zone 発火の明滅、人影 sagyoin / kanden、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "haiden-tonneru-9drf",
  title: "配電トンネルの点検",
  intro: [
    "地下の配電トンネル。",
    "低い、電気の唸り。",
  ],
  spawn: { position: [0, 1.6, 0.9], lookAt: [0, 1.3, 6] },
  fog: { color: [0.04, 0.045, 0.035], density: 0.025 },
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
        { type: "subtitle", text: "停電復旧の夜。地下の配電トンネルで、ブレーカーを上げる。", duration: 5 },
        { type: "objective", text: "ブレーカー盤を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "breaker", label: "ブレーカー盤を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "buzz", at: { node: "breaker" }, volume: 0.6 },
        { type: "subtitle", text: "ブレーカーを上げると、奥から、小さく、「ありがとう」。声は、一つではない。", duration: 5 },
        { type: "objective", text: "ケーブルを見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "cable", label: "ケーブルを見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "breath", at: { node: "cable" }, volume: 0.6 },
        { type: "subtitle", text: "ケーブルの束が、脈打っている。中を、何かが、流れる。人の鼓動。", duration: 5 },
        { type: "objective", text: "日誌を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "log2", label: "日誌を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "log2" }, volume: 0.6 },
        { type: "subtitle", text: "点検日誌。「異常なし」の字が、全部、あなたの字。日付は、十年前から。", duration: 5 },
        { type: "objective", text: "換気口を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "vent", label: "換気口を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "whisper", at: { node: "vent" }, volume: 0.6 },
        { type: "subtitle", text: "換気口から、暖かい風。人の吐息の湿り気が、あなたの首元を、撫でる。", duration: 5 },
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
        { type: "subtitle", text: "トンネルの電灯が、一斉に、明滅する。ブレーカーが、勝手に、全て、落ちる。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "sagyoin", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "トンネルの端に、作業服の人影。ヘルメットのライトだけが、こちらを、照らしている。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "sagyoin", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "sagyoin", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "kanden", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "換気口の下から、電線を巻き付けた人影が、ぎこちなく、歩み寄る。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "kanden", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "kanden", visible: false },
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
        { type: "lights", group: "hdl", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "奥から、ケーブルを引きずる音が、近づく。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "hdl", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "kanden", visible: true },
        { type: "move", target: "kanden", to: [0.0, 0.0, 6.0], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "kanden", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "kanden" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "kanden" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "配電トンネルの点検",
          text: "「復旧完了」\n翌朝、町の電気は、全て、戻った。配電トンネルの奥の盤に、あなたの作業手袋が、ケーブルと一緒に、巻き込まれていた。",
        },
      ],
    })),
  ],
};
