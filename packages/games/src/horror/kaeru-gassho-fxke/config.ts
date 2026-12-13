import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「蛙の合唱を聞き分ける」の演出データ。
 * interact 連鎖、zone 発火、人影 kaeru-hito / kaeru-hito2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "kaeru-gassho-fxke",
  title: "蛙の合唱を聞き分ける",
  intro: [
    "梅雨の夜。",
    "蛙の声が、満ちる。",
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
        { type: "subtitle", text: "梅雨の夜。蛙の合唱を、録音する。", duration: 5 },
        { type: "objective", text: "録音機を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "rokuon", label: "録音機を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "buzz", at: { node: "rokuon" }, volume: 0.6 },
        { type: "subtitle", text: "録音の波形に、同じ言葉の繰り返し。「ここ、ここ、ここ」。", duration: 5 },
        { type: "objective", text: "ヘッドホンを見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "headphone", label: "ヘッドホンを見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "headphone" }, volume: 0.6 },
        { type: "subtitle", text: "日誌に、見覚えのない筆跡。「合唱が、止んだら、決して、振り向くな」。", duration: 5 },
        { type: "objective", text: "観察日誌を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "nisshi", label: "観察日誌を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "step", at: { node: "nisshi" }, volume: 0.6 },
        { type: "subtitle", text: "長靴に、田んぼの泥。履いた覚えは、ない。足跡が、窓の外へ。", duration: 5 },
        { type: "objective", text: "長靴を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "nagagutsu3", label: "長靴を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "drip", at: { node: "nagagutsu3" }, volume: 0.6 },
        { type: "subtitle", text: "蛙の合唱が、ぴたり、と、止む。静寂の中、水を蹴る音。", duration: 5 },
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
        { type: "subtitle", text: "ヘッドホンの中、蛙の声に混じって、あなたの名前を、呼ぶ、小さな声。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "kaeru-hito", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "窓の外、田んぼの水の中に、しゃがんだ人影。喉が、膨らんで、鳴いている。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "kaeru-hito", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "kaeru-hito", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "kaeru-hito2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "田んぼの水が、波立つ。しゃがんだ人影が、何十人も、一斉に、こちらへ、跳ねてくる。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "kaeru-hito2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "kaeru-hito2", visible: false },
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
        { type: "lights", group: "kg2", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "小屋の戸が、泥の重みで、閉まる。合唱が、再び、始まる。すべて、人の声。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "kg2", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "kaeru-hito2", visible: true },
        { type: "move", target: "kaeru-hito2", to: [0.0, 0.0, 4.95], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "kaeru-hito2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "kaeru-hito2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "kaeru-hito2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "蛙の合唱を聞き分ける",
          text: "「ここ、ここ」\n翌朝、録音機には、あなたの声で、蛙の鳴き声が、何時間も、録音されていた。",
        },
      ],
    })),
  ],
};
