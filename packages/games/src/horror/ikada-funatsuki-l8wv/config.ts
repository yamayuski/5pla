import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「筏下りの船着き」の演出データ。
 * interact 連鎖、zone 発火、人影 kawa-hito / kawa-hito2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "ikada-funatsuki-l8wv",
  title: "筏下りの船着き",
  intro: [
    "夜の船着き。",
    "川の流れが、止まったような、静けさ。",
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
        { type: "subtitle", text: "夜の船着き。筏の荷を、数える。", duration: 5 },
        { type: "objective", text: "筏を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "ikada1", label: "筏を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "ikada1" }, volume: 0.6 },
        { type: "subtitle", text: "荷札の数が、一枚、多い。余分な札に、あなたの、名前。", duration: 5 },
        { type: "objective", text: "竹竿を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "sao", label: "竹竿を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "drip", at: { node: "sao" }, volume: 0.6 },
        { type: "subtitle", text: "竹竿が、水の中から、引き上げられたように、濡れている。持ち手に、指の跡。", duration: 5 },
        { type: "objective", text: "荷札を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "nifuda", label: "荷札を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "whisper", at: { node: "nifuda" }, volume: 0.6 },
        { type: "subtitle", text: "灯籠の灯りが、一つずつ、川下へ、流れ去っていく。", duration: 5 },
        { type: "objective", text: "灯籠を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "tourou", label: "灯籠を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "tourou" }, volume: 0.6 },
        { type: "subtitle", text: "筏の縄が、勝手に、ほどけ始める。", duration: 5 },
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
        { type: "subtitle", text: "筏の下で、とん、と、何かが、当たる。流木では、ない。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "kawa-hito", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "筏の上に、笠をかぶった人影が、竿を、持って、立っている。足元は、水に、浸かっている。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "kawa-hito", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "kawa-hito", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "kawa-hito2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "筏が、勝手に、岸を離れる。水面から、無数の手が、船縁を、つかむ。笠の下には、顔が、ない。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "kawa-hito2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "kawa-hito2", visible: false },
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
        { type: "lights", group: "if", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "桟橋の板が、一枚ずつ、外れて、水に、沈む。帰り道が、細くなる。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "if", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "kawa-hito2", visible: true },
        { type: "move", target: "kawa-hito2", to: [0.0, 0.0, 5.4], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "kawa-hito2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "kawa-hito2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "kawa-hito2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "筏下りの船着き",
          text: "「のってく？」\n翌朝、筏が一艘、消えていた。川の岸に、あなたの、靴だけが、揃えてあった。",
        },
      ],
    })),
  ],
};
