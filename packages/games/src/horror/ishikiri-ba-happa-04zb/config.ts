import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「石切場の待避所」の演出データ。
 * interact 連鎖、zone 発火、人影 ichi-ninme / ichi-ninme2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "ishikiri-ba-happa-04zb",
  title: "石切場の待避所",
  intro: [
    "夜の石切場。",
    "遠くで、岩の崩れる音。",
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
        { type: "subtitle", text: "夜の石切場。発破の前に、点呼を、取る。", duration: 5 },
        { type: "objective", text: "導火線を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "doukasen", label: "導火線を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "doukasen" }, volume: 0.6 },
        { type: "subtitle", text: "点呼板の人数が、一人、多い。名前の欄は、土で、汚れて、読めない。", duration: 5 },
        { type: "objective", text: "点呼板を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "tenko2", label: "点呼板を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "thud", at: { node: "tenko2" }, volume: 0.6 },
        { type: "subtitle", text: "ヘルメット棚。一つだけ、泥だらけのヘルメットが、湿っている。", duration: 5 },
        { type: "objective", text: "ヘルメット棚を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "helmet", label: "ヘルメット棚を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "rumble", at: { node: "helmet" }, volume: 0.6 },
        { type: "subtitle", text: "導火線の端が、勝手に、燻っている。誰も、火を、つけていない。", duration: 5 },
        { type: "objective", text: "警報器を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "keihou", label: "警報器を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "buzz", at: { node: "keihou" }, volume: 0.6 },
        { type: "subtitle", text: "警報器が、鳴る。止めようとすると、岩の奥から、返事のように、鳴り返す。", duration: 5 },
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
        { type: "subtitle", text: "遠くで、岩の軋む音。山が、ゆっくり、息を、している。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "ichi-ninme", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "待避所の隅に、土まみれの作業員。数に入っていない一人。ずっと、こちらを、見て、数を、数えている。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "ichi-ninme", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "ichi-ninme", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "ichi-ninme2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "山肌が、轟音と共に、崩れる。土煙の中から、作業員の影が、無数に、立ち上がって、迫る。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "ichi-ninme2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "ichi-ninme2", visible: false },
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
        { type: "lights", group: "is", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "待避所の鉄扉が、土砂の重みで、きしむ。出口の隙間から、土が、流れ込む。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "is", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "ichi-ninme2", visible: true },
        { type: "move", target: "ichi-ninme2", to: [0.0, 0.0, 5.4], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "ichi-ninme2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "ichi-ninme2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "ichi-ninme2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "石切場の待避所",
          text: "「いち、にい、さん、よん」\n翌朝、点呼板の人数は、合っていた。ただし、あなたは、数に入っていなかった。",
        },
      ],
    })),
  ],
};
