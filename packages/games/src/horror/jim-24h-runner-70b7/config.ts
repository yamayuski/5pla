import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「二十四時間ジムの走行機」の演出データ。
 * interact 連鎖、zone 発火、人影 gym-hito / gym-hito2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "jim-24h-runner-70b7",
  title: "二十四時間ジムの走行機",
  intro: [
    "深夜のジム。",
    "マシンの駆動音。",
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
        { type: "subtitle", text: "深夜のジム。ランニングマシンを、始める。", duration: 5 },
        { type: "objective", text: "ランニングマシンを見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "treadmill", label: "ランニングマシンを見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "buzz", at: { node: "treadmill" }, volume: 0.6 },
        { type: "subtitle", text: "鏡に映る、隣のマシンに、人影。振り返ると、誰も、いない。", duration: 5 },
        { type: "objective", text: "鏡を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "mirror", label: "鏡を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "mirror" }, volume: 0.6 },
        { type: "subtitle", text: "ダンベルが、一つずつ、床で、あなたの方へ、転がる。", duration: 5 },
        { type: "objective", text: "ダンベルを見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "dumbbell", label: "ダンベルを見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "thud", at: { node: "dumbbell" }, volume: 0.6 },
        { type: "subtitle", text: "受付の無人モニターに、会員番号。あなたの会員証の番号と、同じ。", duration: 5 },
        { type: "objective", text: "受付を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "uketsuke", label: "受付を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "heartbeat", at: { node: "uketsuke" }, volume: 0.6 },
        { type: "subtitle", text: "マシンの速度が、あなたの心拍と、揃う。止めても、止まらない。", duration: 5 },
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
        { type: "subtitle", text: "隣のマシンが、勝手に、動き出した。速度は、あなたと、同じ。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "gym-hito", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "奥のマシンで、人影が、走っている。足音が、聞こえない。速度表示は、赤。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "gym-hito", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "gym-hito", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "gym-hito2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "走っていた人影が、マシンから、飛び降りる。床を、滑るように、あなたに、向かってくる。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "gym-hito2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "gym-hito2", visible: false },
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
        { type: "lights", group: "jm", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "ジムの灯りが、ちらついて、消える。非常口の鍵が、自動で、かかる。マシンの音だけが、全て、動き出す。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "jm", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "gym-hito2", visible: true },
        { type: "move", target: "gym-hito2", to: [0.0, 0.0, 5.4], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "gym-hito2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "gym-hito2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "gym-hito2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "二十四時間ジムの走行機",
          text: "「もう、いっぽん」\n翌朝、ランニングマシンの上に、あなたのシューズが、一足だけ、走り続けていた。",
        },
      ],
    })),
  ],
};
