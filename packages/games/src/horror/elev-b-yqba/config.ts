import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「十二階のエレベーターホール」の演出データ。
 * interact 連鎖、zone 発火、人影 ev-hito / ev-hito2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "elev-b-yqba",
  title: "十二階のエレベーターホール",
  intro: [
    "夜のオフィスビル十二階。",
    "空調の唸り、遠いチャイム。",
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
        { type: "subtitle", text: "残業の帰り。エレベーターを、呼ぶ。", duration: 5 },
        { type: "objective", text: "呼び出しボタンを見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "button", label: "呼び出しボタンを見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "chime", at: { node: "button" }, volume: 0.6 },
        { type: "subtitle", text: "階数表示が、十二、十三、十二と、点滅する。", duration: 5 },
        { type: "objective", text: "階数表示を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "hyoji", label: "階数表示を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "breath", at: { node: "hyoji" }, volume: 0.6 },
        { type: "subtitle", text: "扉が、開く。誰もいない。誰かの香水。", duration: 5 },
        { type: "objective", text: "観葉植物を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "plant", label: "観葉植物を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "knock", at: { node: "plant" }, volume: 0.6 },
        { type: "subtitle", text: "非常階段の扉が、向こうから、叩かれる。", duration: 5 },
        { type: "objective", text: "非常階段の扉を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "kaidan", label: "非常階段の扉を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "kaidan" }, volume: 0.6 },
        { type: "subtitle", text: "観葉植物の葉が、風もなく、揺れる。", duration: 5 },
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
        { type: "subtitle", text: "押したのは、下向き。点灯したのは、上向き。表示は、十三階。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "ev-hito", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "ホールの奥。エレベーターの前に、背広の人影が、扉に向かって、立っている。ボタンは、押されていない。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "ev-hito", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "ev-hito", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "ev-hito2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "人影が、扉に額を打ちつけ、振り返ると、顔じゅうが、ボタンのように、光っている。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "ev-hito2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "ev-hito2", visible: false },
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
        { type: "lights", group: "ev", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "エレベーターの扉が、全て閉じる。非常階段の扉も、鍵が、落ちる。照明が、一列ずつ、消える。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "ev", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "ev-hito2", visible: true },
        { type: "move", target: "ev-hito2", to: [0.0, 0.0, 4.95], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "ev-hito2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "ev-hito2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "ev-hito2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "十二階のエレベーターホール",
          text: "「ご乗車、ありがとうございます」\n翌朝、防犯カメラ。十二階で、扉が開き、あなたは、自分から、中へ、入っていく。",
        },
      ],
    })),
  ],
};
