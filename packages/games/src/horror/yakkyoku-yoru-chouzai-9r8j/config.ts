import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「深夜薬局の調剤」の演出データ。
 * interact 連鎖、zone 発火、人影 machiai-h / machiai-h2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "yakkyoku-yoru-chouzai-9r8j",
  title: "深夜薬局の調剤",
  intro: [
    "深夜の薬局。",
    "冷蔵庫の唸る音。",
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
        { type: "subtitle", text: "深夜の薬局。処方箋を、調剤する。", duration: 5 },
        { type: "objective", text: "調剤棚を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "tana4", label: "調剤棚を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "tana4" }, volume: 0.6 },
        { type: "subtitle", text: "処方箋の氏名が、全て、同じ。生年月日は、まだ、来ていない日。", duration: 5 },
        { type: "objective", text: "処方箋トレイを見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "shohou", label: "処方箋トレイを見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "buzz", at: { node: "shohou" }, volume: 0.6 },
        { type: "subtitle", text: "計量器の針が、薬を載せていないのに、振れる。目盛りは、「人の重さ」。", duration: 5 },
        { type: "objective", text: "計量器を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "keiryou", label: "計量器を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "keiryou" }, volume: 0.6 },
        { type: "subtitle", text: "調剤棚の薬瓶のラベルが、一つずつ、「あなた用」に、変わっていく。", duration: 5 },
        { type: "objective", text: "待合椅子を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "isu", label: "待合椅子を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "thud", at: { node: "isu" }, volume: 0.6 },
        { type: "subtitle", text: "待合椅子の影が、増える。数を、数えるたび、一人、多い。", duration: 5 },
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
        { type: "subtitle", text: "待合室の自動ドアが、一度だけ、開いて、閉まる。誰も、いない。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "machiai-h", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "待合椅子に、背を丸めた人影。ずっと、名前を呼ばれるのを、待っている。顔が、上がらない。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "machiai-h", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "machiai-h", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "machiai-h2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "全ての薬の瓶が、棚から落ちる。待合の闇から、無数の患者が、一斉に、カウンターに、押し寄せる。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "machiai-h2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "machiai-h2", visible: false },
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
        { type: "lights", group: "yk", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "自動ドアが、閉まり、ロックされる。待合の灯りが、一つずつ、落ちていく。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "yk", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "machiai-h2", visible: true },
        { type: "move", target: "machiai-h2", to: [0.0, 0.0, 4.95], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "machiai-h2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "machiai-h2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "machiai-h2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "深夜薬局の調剤",
          text: "「お薬、出ました」\n翌朝、薬局のカウンターに、あなた宛ての薬袋が一つ。「一日三回、ずっと、ここで」と、書かれていた。",
        },
      ],
    })),
  ],
};
