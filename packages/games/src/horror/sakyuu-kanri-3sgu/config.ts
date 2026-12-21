import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「砂丘のラクダ小屋」の演出データ。
 * interact 連鎖、zone 発火、人影 tabibito / tabibito2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "sakyuu-kanri-3sgu",
  title: "砂丘のラクダ小屋",
  intro: [
    "夜の砂丘の管理小屋。",
    "遠くで、風に砂が流れる音。",
  ],
  spawn: { position: [0, 1.6, 0.9], lookAt: [0, 1.3, 5.0] },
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
        { type: "subtitle", text: "夜の砂丘。ラクダ小屋を、見回る。", duration: 5 },
        { type: "objective", text: "ラクダの鞍を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "kura", label: "ラクダの鞍を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "kura" }, volume: 0.6 },
        { type: "subtitle", text: "鞍に、砂が、びっしり。払うと、下の革に、人の手の跡。", duration: 5 },
        { type: "objective", text: "餌箱を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "esabako", label: "餌箱を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "thud", at: { node: "esabako" }, volume: 0.6 },
        { type: "subtitle", text: "餌箱の餌が、減っている。ラクダは、もう、いない。", duration: 5 },
        { type: "objective", text: "足跡の台帳を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "ashiato", label: "足跡の台帳を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "ashiato" }, volume: 0.6 },
        { type: "subtitle", text: "足跡の台帳に、数。今日の分は、裸足が、百。全て、小屋に、向かっている。", duration: 5 },
        { type: "objective", text: "砂時計を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "sunadokei", label: "砂時計を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "buzz", at: { node: "sunadokei" }, volume: 0.6 },
        { type: "subtitle", text: "砂時計の砂が、上に、落ちていく。", duration: 5 },
        { type: "objective", text: "" },
        { type: "heartbeat", bpm: 108 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "z1",
      when: { type: "zone", center: [0, 0, 5.0], radius: 2.0 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "風が、止まる。砂の上の足跡だけが、増える音を、立てている。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "tabibito", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "窓の外の砂の上に、旅人の人影。ターバンの下の顔は、ない。砂が、顔の形を、している。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "tabibito", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "tabibito", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "tabibito2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "小屋の壁が、砂になって崩れる。砂の人影が、無数、波のように、押し寄せる。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "tabibito2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "tabibito2", visible: false },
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
        { type: "lights", group: "sa", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "小屋の外の砂を、擦る足音が、壁に、沿って、ぐるりと、回る。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "sa", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "tabibito2", visible: true },
        { type: "move", target: "tabibito2", to: [0.0, 0.0, 4.5], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "tabibito2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "tabibito2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "tabibito2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "砂丘のラクダ小屋",
          text: "「砂に、なりなさい」\n翌朝、小屋は、半分、砂に埋もれていた。砂の上に、あなたの靴と、裸足の足跡が、一本だけ、続いていた。",
        },
      ],
    })),
  ],
};
