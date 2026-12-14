import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「雑居ビルの非常ベル」の演出データ。
 * interact 連鎖、zone 発火、人影 hb-hito / hb-hito2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "hijoubell-zakkyo-c3-90lm",
  title: "雑居ビルの非常ベル",
  intro: [
    "夜の雑居ビル。",
    "非常ベルの、けたたましい音。",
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
        { type: "subtitle", text: "深夜の雑居ビル。残業中、非常ベルが、鳴り響く。", duration: 5 },
        { type: "objective", text: "非常ベルを見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "bell", label: "非常ベルを見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "bell" }, volume: 0.6 },
        { type: "subtitle", text: "消火器の安全ピンが、抜けている。誰かが、さっきまで、握っていたように、温かい。", duration: 5 },
        { type: "objective", text: "消火器を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "shoukaki", label: "消火器を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "buzz", at: { node: "shoukaki" }, volume: 0.6 },
        { type: "subtitle", text: "誘導灯が、逆向きを指す。「←非常口」が、上階を、指している。", duration: 5 },
        { type: "objective", text: "誘導灯を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "yuudou", label: "誘導灯を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "knock", at: { node: "yuudou" }, volume: 0.6 },
        { type: "subtitle", text: "防火扉の向こうで、ノックの音。叩く間隔が、あなたの、鼓動と、同じ。", duration: 5 },
        { type: "objective", text: "防火扉を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "bouka", label: "防火扉を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "footsteps", at: { node: "bouka" }, volume: 0.6 },
        { type: "subtitle", text: "下の階で、ベルが、止まる。かわりに、足音が、のぼってくる。", duration: 5 },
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
        { type: "subtitle", text: "ベルの音。煙は、ない。避難指示の、放送も、ない。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "hb-hito", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "階段の下、人影。非常ベルの赤い光を、浴びながら、ゆっくり、のぼってくる。逃げる気配は、ない。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "hb-hito", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "hb-hito", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "hb-hito2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "赤い光が、脈打つ。人影が、瞬間移動のように、一段ずつ、近づく。顔は、焼けただれている。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "hb-hito2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "hb-hito2", visible: false },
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
        { type: "lights", group: "hb", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "一階への出口が、防火扉で、遮断される。赤いランプが、点滅し、非常ベルが、あなたの、耳元で、鳴る。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "hb", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "hb-hito2", visible: true },
        { type: "move", target: "hb-hito2", to: [0.0, 0.0, 7.2], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "hb-hito2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "hb-hito2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "hb-hito2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "雑居ビルの非常ベル",
          text: "「まだ、逃げ遅れた方が、いらっしゃいます」\n翌朝、雑居ビルの火災報告書。逃げ遅れ、一名。焼け跡に、あなたの、名札。",
        },
      ],
    })),
  ],
};
