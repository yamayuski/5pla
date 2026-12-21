import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「山車蔵の夜番」の演出データ。
 * 山車 dashi → ningyo2 → taiko → chochin の interact 連鎖、zone 発火の祭囃子、人影 hanten / ningyo3、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "dashi-gura-8unq",
  title: "山車蔵の夜番",
  intro: [
    "祭りを控えた山車蔵。",
    "遠くの、祭り太鼓の練習。",
  ],
  spawn: { position: [0, 1.6, 0.9], lookAt: [0, 1.3, 6] },
  fog: { color: [0.05, 0.04, 0.035], density: 0.02 },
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
        { type: "subtitle", text: "祭りの三日前。山車蔵で、泊まり込みの夜番をする。", duration: 5 },
        { type: "objective", text: "山車を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "dashi", label: "山車を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "thud", at: { node: "dashi" }, volume: 0.6 },
        { type: "subtitle", text: "山車の人形の首が、先ほどと、反対を向いている。目が、あなたを、追う。", duration: 5 },
        { type: "objective", text: "人形を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "ningyo2", label: "人形を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "ningyo2" }, volume: 0.6 },
        { type: "subtitle", text: "人形の足元に、泥。山車に、乗せたはずなのに、足が、土間に、触れた跡。", duration: 5 },
        { type: "objective", text: "太鼓を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "taiko", label: "太鼓を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "rumble", at: { node: "taiko" }, volume: 0.6 },
        { type: "subtitle", text: "太鼓が、一人でに、一度、鳴る。皮が、内側から、膨らんで、へこむ。", duration: 5 },
        { type: "objective", text: "提灯を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "chochin", label: "提灯を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "breath", at: { node: "chochin" }, volume: 0.6 },
        { type: "subtitle", text: "提灯の中の蝋燭が、全て、溶けている。残った芯が、人の指の形。", duration: 5 },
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
        { type: "subtitle", text: "祭囃子が、遠くから、近づいてくる。提灯が、一つずつ、消える。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "hanten", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "蔵の隅に、半纏の男。祭りの笛を、口に当てたまま、鳴らさず、こちらを、見ている。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "hanten", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "hanten", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "ningyo3", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "山車の人形が、いつの間にか、降りている。ぎこちなく、人形の関節で、近づく。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "ningyo3", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "ningyo3", visible: false },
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
        { type: "lights", group: "dg2", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "山車の車輪が、ごろ、ごろ、と、床を、鳴らす。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "dg2", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "ningyo3", visible: true },
        { type: "move", target: "ningyo3", to: [0.0, 0.0, 6.0], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "ningyo3", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "ningyo3" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "ningyo3" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "山車蔵の夜番",
          text: "「お祭り、始まります」\n祭りの当日、山車の人形は、一つ、増えていた。顔は、あなたと、同じで、笑ったまま、祭り囃子に、合わせて、揺れていた。",
        },
      ],
    })),
  ],
};
