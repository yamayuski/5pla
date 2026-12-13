import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「草刈り機の土手」の演出データ。
 * interact 連鎖、zone 発火、人影 kusa-hito / kusa-hito2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "kusakari-dote-kiritsu-lch1",
  title: "草刈り機の土手",
  intro: [
    "夕暮れの土手。",
    "草を刈る音。",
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
        { type: "subtitle", text: "夕暮れの土手。草刈りを、終える。", duration: 5 },
        { type: "objective", text: "草刈り機を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "kariki", label: "草刈り機を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "thud", at: { node: "kariki" }, volume: 0.6 },
        { type: "subtitle", text: "刈り跡の地面に、人の形の、窪み。草が、そこだけ、青く、濃い。", duration: 5 },
        { type: "objective", text: "燃料缶を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "nenryou", label: "燃料缶を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "drip", at: { node: "nenryou" }, volume: 0.6 },
        { type: "subtitle", text: "燃料缶の残りが、ほとんど、ない。さっき、満タンに、入れた。", duration: 5 },
        { type: "objective", text: "軍手を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "gunte", label: "軍手を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "gunte" }, volume: 0.6 },
        { type: "subtitle", text: "軍手の中に、他人の、指の感触。引き抜くと、爪が、一枚、残った。", duration: 5 },
        { type: "objective", text: "当番表を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "touban", label: "当番表を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "knock", at: { node: "touban" }, volume: 0.6 },
        { type: "subtitle", text: "当番表の、あなたの名前の横に、「刈られた回数」の欄。数字が、増え続ける。", duration: 5 },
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
        { type: "subtitle", text: "刈った草の山の中で、何かが、むくり、と、動いた。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "kusa-hito", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "土手の草むらに、頭だけ、出ている人影。草と、見分けが、つかない。さっきから、一歩ずつ、近い。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "kusa-hito", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "kusa-hito", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "kusa-hito2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "草が、一斉に、背丈を超えて、伸びる。草の中から、無数の、泥だらけの手と顔が、起き上がる。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "kusa-hito2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "kusa-hito2", visible: false },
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
        { type: "lights", group: "kr", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "小屋の戸の外、草が、びっしり、壁になる。刈り機の刃の音が、ひとりでに、回り始める。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "kr", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "kusa-hito2", visible: true },
        { type: "move", target: "kusa-hito2", to: [0.0, 0.0, 4.95], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "kusa-hito2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "kusa-hito2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "kusa-hito2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "草刈り機の土手",
          text: "「かる、ほうと、かられる、ほう」\n翌朝、土手の草は、一晩で、腰の高さ。その中に、あなたの軍手が、落ちていた。",
        },
      ],
    })),
  ],
};
