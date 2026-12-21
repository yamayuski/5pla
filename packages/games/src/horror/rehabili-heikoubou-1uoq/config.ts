import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「深夜のリハビリ室」の演出データ。
 * interact 連鎖、zone 発火、人影 kanja3 / kanja4、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "rehabili-heikoubou-1uoq",
  title: "深夜のリハビリ室",
  intro: [
    "夜のリハビリ室。",
    "廊下の奥で、車椅子の軋む音。",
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
        { type: "subtitle", text: "夜の病院。リハビリ室の機器を、点検する。", duration: 5 },
        { type: "objective", text: "平行棒を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "heikou", label: "平行棒を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "step", at: { node: "heikou" }, volume: 0.6 },
        { type: "subtitle", text: "平行棒の床に、素足の足跡。一歩ごとに、少しずつ、こちらへ、近づく。", duration: 5 },
        { type: "objective", text: "歩行器を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "hokouki", label: "歩行器を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "hokouki" }, volume: 0.6 },
        { type: "subtitle", text: "歩行器の高さが、一段、下がっている。自分より、背の低い誰かに、合わせて。", duration: 5 },
        { type: "objective", text: "訓練用ベッドを見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "bed7", label: "訓練用ベッドを見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "breath", at: { node: "bed7" }, volume: 0.6 },
        { type: "subtitle", text: "ベッドのシーツに、人の形の窪み。まだ、温かい。", duration: 5 },
        { type: "objective", text: "体重計を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "taiju", label: "体重計を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "buzz", at: { node: "taiju" }, volume: 0.6 },
        { type: "subtitle", text: "体重計の表示が、ゼロのまま、点滅する。上に、何かが、乗っている。", duration: 5 },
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
        { type: "subtitle", text: "歩行器の車輪が、きしむ。誰も触れていないのに、一歩、前へ、進んだ。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "kanja3", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "平行棒の端に、患者衣の人影。手すりを掴み、折れた足で、一歩ずつ、こちらへ、歩いてくる。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "kanja3", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "kanja3", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "kanja4", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "全ての機器が、一斉に動き出す。平行棒の上を、無数の足が、駆け抜けてくる。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "kanja4", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "kanja4", visible: false },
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
        { type: "lights", group: "rh", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "平行棒の向こうから、「いち、に、いち、に」と、数える声が、近づく。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "rh", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "kanja4", visible: true },
        { type: "move", target: "kanja4", to: [0.0, 0.0, 4.95], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "kanja4", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "kanja4" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "kanja4" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "深夜のリハビリ室",
          text: "「歩けましたよ」\n翌朝、リハビリ室の平行棒の端に、使い込まれた松葉杖が、一本、残されていた。あなたの背丈に、ぴったりの。",
        },
      ],
    })),
  ],
};
