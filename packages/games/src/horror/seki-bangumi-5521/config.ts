import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「深夜ラジオの生放送」の演出データ。
 * interact 連鎖、zone 発火、人影 dj / dj2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "seki-bangumi-5521",
  title: "深夜ラジオの生放送",
  intro: [
    "深夜のスタジオ。",
    "機材の、低いノイズ。",
  ],
  spawn: { position: [0, 1.6, 0.9], lookAt: [0, 1.3, 5.5] },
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
        { type: "subtitle", text: "深夜の放送局。生放送を、一人で回す。", duration: 5 },
        { type: "objective", text: "マイクを見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "mic", label: "マイクを見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "static", at: { node: "mic" }, volume: 0.6 },
        { type: "subtitle", text: "ミキサーの未使用の回線に、音が乗っている。聞き取れる。あなたの、息遣い。", duration: 5 },
        { type: "objective", text: "ミキサーを見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "mixer", label: "ミキサーを見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "mixer" }, volume: 0.6 },
        { type: "subtitle", text: "葉書の束。全て、同じ宛先、同じ文面。「うしろ、見て」。", duration: 5 },
        { type: "objective", text: "葉書の束を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "hagaki", label: "葉書の束を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "buzz", at: { node: "hagaki" }, volume: 0.6 },
        { type: "subtitle", text: "ON AIRランプが、点く。放送していないはずの、時間に。", duration: 5 },
        { type: "objective", text: "ON AIRランプを見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "onair", label: "ON AIRランプを見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "whisper", at: { node: "onair" }, volume: 0.6 },
        { type: "subtitle", text: "ヘッドホンから、誰かが読む、ニュース。「本日未明、局内で、男性が」。", duration: 5 },
        { type: "objective", text: "" },
        { type: "heartbeat", bpm: 108 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "z1",
      when: { type: "zone", center: [0, 0, 5.5], radius: 2.0 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "ヘッドホンに、微かな、息遣い。誰も、喋っていない。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "dj", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "ブースのガラス越しに、ヘッドホンの人影。マイクに、あなたの原稿を、あなたの声で、先に、読んでいる。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "dj", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "dj", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "dj2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "全ての機材が、一斉に、爆音を発する。ヘッドホンの人影が、ガラスを突き破って、迫る。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "dj2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "dj2", visible: false },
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
        { type: "lights", group: "sb3", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "ON AIRのランプが、赤く、点いたまま。スタジオの防音扉が、重く、閉まる。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "sb3", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "dj2", visible: true },
        { type: "move", target: "dj2", to: [0.0, 0.0, 4.95], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "dj2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "dj2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "dj2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "深夜ラジオの生放送",
          text: "「今夜も、お別れの、時間です」\n翌朝、録音を聞き直すと、最後の一分、あなたの声ではない何かが、笑っていた。",
        },
      ],
    })),
  ],
};
