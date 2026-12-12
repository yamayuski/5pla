import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「狼煙台の火の番」の演出データ。
 * interact 連鎖、zone 発火、人影 taimatsu-hito / taimatsu-hito2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "noroshi-mikiri-mr28",
  title: "狼煙台の火の番",
  intro: [
    "夜の狼煙台。",
    "遠くの山で、何かが、燃えている。",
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
        { type: "subtitle", text: "夜の狼煙台。火を、絶やさない。", duration: 5 },
        { type: "objective", text: "火床を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "hidoko", label: "火床を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "hidoko" }, volume: 0.6 },
        { type: "subtitle", text: "台帳の最後の行。「火が増えたら、決して、返さないこと」。筆跡は、震えている。", duration: 5 },
        { type: "objective", text: "薪棚を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "makidana", label: "薪棚を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "makidana" }, volume: 0.6 },
        { type: "subtitle", text: "風見が、風もないのに、対岸を、指す。二つ目の火が、灯った。", duration: 5 },
        { type: "objective", text: "見張り台帳を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "daichou", label: "見張り台帳を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "thud", at: { node: "daichou" }, volume: 0.6 },
        { type: "subtitle", text: "火床の灰の中から、人の指の骨のようなものが、覗いている。", duration: 5 },
        { type: "objective", text: "風見を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "kazami", label: "風見を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "rumble", at: { node: "kazami" }, volume: 0.6 },
        { type: "subtitle", text: "薪棚の薪が、一本ずつ、勝手に、火床へ、転がり落ちる。", duration: 5 },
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
        { type: "subtitle", text: "薪をくべる。対岸の山で、小さな火が、ぽっと、灯った。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "taimatsu-hito", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "小屋の窓の向こう、対岸の山の灯りの前に、松明を持った人影。灯りが、こちらへ、ゆっくり、近づいてくる。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "taimatsu-hito", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "taimatsu-hito", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "taimatsu-hito2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "小屋の壁を、無数の松明の灯りが、取り囲む。窓という窓に、焼け爛れた顔が、貼りつく。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "taimatsu-hito2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "taimatsu-hito2", visible: false },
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
        { type: "lights", group: "nr", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "小屋の戸が、外から、閂をかけられたように、動かない。対岸の火が、一斉に、消えた。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "nr", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "taimatsu-hito2", visible: true },
        { type: "move", target: "taimatsu-hito2", to: [0.0, 0.0, 4.95], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "taimatsu-hito2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "taimatsu-hito2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "taimatsu-hito2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "狼煙台の火の番",
          text: "「のろしが、あがった」\n翌朝、狼煙台の火床には、燃え尽きた薪と、見張り番の、ものではない、足跡が、残っていた。",
        },
      ],
    })),
  ],
};
