import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「花火の後の河原」の演出データ。
 * interact 連鎖、zone 発火、人影 yukata / yukata2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "hanabi-kai-kawara-1nwi",
  title: "花火の後の河原",
  intro: [
    "花火の後の河原。",
    "遠くで、虫の声。",
  ],
  spawn: { position: [0, 1.6, 0.9], lookAt: [0, 1.3, 7.0] },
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
        { type: "subtitle", text: "花火の後の夜の河原。ゴミを、拾い集める。", duration: 5 },
        { type: "objective", text: "ゴミ袋を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "gomi", label: "ゴミ袋を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "drip", at: { node: "gomi" }, volume: 0.6 },
        { type: "subtitle", text: "拾ったゴミの中に、焼けた浴衣の帯。サイズは、子供用。濡れている。", duration: 5 },
        { type: "objective", text: "空き缶の山を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "akikan", label: "空き缶の山を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "akikan" }, volume: 0.6 },
        { type: "subtitle", text: "空き缶の底に、顔が、焼き付いている。全て、あなたと同じ顔。", duration: 5 },
        { type: "objective", text: "シートを見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "shito", label: "シートを見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "shito" }, volume: 0.6 },
        { type: "subtitle", text: "シートの上に、人の形の、影。誰も、座っていないのに、団扇が、揺れる。", duration: 5 },
        { type: "objective", text: "打ち上げ筒を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "tsutsu", label: "打ち上げ筒を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "buzz", at: { node: "tsutsu" }, volume: 0.6 },
        { type: "subtitle", text: "打ち上げ筒から、煙。導火線は、まだ、火が点いている。", duration: 5 },
        { type: "objective", text: "" },
        { type: "heartbeat", bpm: 108 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "z1",
      when: { type: "zone", center: [0, 0, 7.0], radius: 2.0 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "遠くで、最後の花火の、残響。誰もいない、夜空が、光った。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "yukata", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "河原の暗がりに、浴衣の人影。団扇を持ったまま、空の、花火の消えた方向を、見上げている。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "yukata", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "yukata", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "yukata2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "一斉に花火が、打ち上がる。閃光に、河原の全ての人影が、照らされ、こちらを、向く。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "yukata2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "yukata2", visible: false },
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
        { type: "lights", group: "hk", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "花火の打ち上げ音が、近づく。筒が、あなたの方を、向く。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "hk", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "yukata2", visible: true },
        { type: "move", target: "yukata2", to: [0.0, 0.0, 6.3], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "yukata2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "yukata2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "yukata2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "花火の後の河原",
          text: "「たーまやー」\n翌朝、河原のゴミは、一つ残らず、片付いていた。打ち上げ筒の脇に、あなたの靴と、焼けた浴衣が、置かれていた。",
        },
      ],
    })),
  ],
};
