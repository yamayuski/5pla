import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「電報局の夜勤」の演出データ。
 * interact 連鎖、zone 発火、人影 dempou-h / dempou-h2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "dempou-kyoku-yagan-mvf9",
  title: "電報局の夜勤",
  intro: [
    "夜の電報局。",
    "受信機の、かたかたという音。",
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
        { type: "subtitle", text: "夜の電報局。受信機を、番する。", duration: 5 },
        { type: "objective", text: "受信機を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "jushin", label: "受信機を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "buzz", at: { node: "jushin" }, volume: 0.6 },
        { type: "subtitle", text: "電文を解読する。「いま　あなた　受信機を　見ている」。打電は、今、現在進行。", duration: 5 },
        { type: "objective", text: "電鍵を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "denken", label: "電鍵を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "thud", at: { node: "denken" }, volume: 0.6 },
        { type: "subtitle", text: "電鍵が、勝手に、打たれる。送信先の表示が、「あなたの背後」。", duration: 5 },
        { type: "objective", text: "電文用紙を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "denbun", label: "電文用紙を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "denbun" }, volume: 0.6 },
        { type: "subtitle", text: "電文用紙が、巻き取られ、文字が、増える。「うしろ　に　いる」。", duration: 5 },
        { type: "objective", text: "配線盤を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "haisenban", label: "配線盤を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "haisenban" }, volume: 0.6 },
        { type: "subtitle", text: "配線盤の線が、一本ずつ、抜けていく。抜けた線が、床を、這って、近づく。", duration: 5 },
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
        { type: "subtitle", text: "受信機が、かたかた、と、鳴り始める。誰も、送っていない。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "dempou-h", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "配線盤の陰に、制服の人影。受信機に、耳を、押し当て、あなたの動きを、指で、打電している。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "dempou-h", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "dempou-h", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "dempou-h2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "受信機が、全て、一斉に、鳴り響く。配線盤から、無数の電線が、蛇のように、あなたに、巻きつく。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "dempou-h2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "dempou-h2", visible: false },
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
        { type: "lights", group: "dm", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "通信室の電灯が、消える。受信機の打電の音だけが、速く、大きくなる。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "dm", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "dempou-h2", visible: true },
        { type: "move", target: "dempou-h2", to: [0.0, 0.0, 5.4], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "dempou-h2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "dempou-h2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "dempou-h2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "電報局の夜勤",
          text: "「ヨウ　ケン　ナシ」\n翌朝、電報局の電文用紙には、あなたの、最後の動きが、一行ずつ、克明に、打電されていた。",
        },
      ],
    })),
  ],
};
