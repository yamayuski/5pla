import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「非常階段の踊り場」の演出データ。
 * 階数札 floor → hydrant → rail → fire の interact 連鎖、zone 発火の非常灯、人影 worker / floorx、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "hinan-kaidan-q9ez",
  title: "非常階段の踊り場",
  intro: [
    "夜のオフィスビル。",
    "非常灯の、緑の光。",
  ],
  spawn: { position: [0, 1.6, 0.9], lookAt: [0, 1.3, 6] },
  fog: { color: [0.03, 0.04, 0.04], density: 0.02 },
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
        { type: "subtitle", text: "エレベーターが止まった。非常階段で、降りる。", duration: 5 },
        { type: "objective", text: "階数札を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "floor", label: "階数札を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "floor" }, volume: 0.6 },
        { type: "subtitle", text: "階数札が、８階。次の踊り場も、８階。数字が、減らない。", duration: 5 },
        { type: "objective", text: "消火栓を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "hydrant", label: "消火栓を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "knock", at: { node: "hydrant" }, volume: 0.6 },
        { type: "subtitle", text: "消火栓の扉の裏に、手書きの文字。「降りてはいけない。のぼりなさい」。", duration: 5 },
        { type: "objective", text: "手すりを見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "rail", label: "手すりを見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "thud", at: { node: "rail" }, volume: 0.6 },
        { type: "subtitle", text: "手すりに、無数の、指の跡。降りる向きにだけ、強く、握った跡。", duration: 5 },
        { type: "objective", text: "防火扉を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "fire", label: "防火扉を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "buzz", at: { node: "fire" }, volume: 0.6 },
        { type: "subtitle", text: "防火扉の向こうから、残業中の、オフィスの音。あなたの、キーボードの音。", duration: 5 },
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
        { type: "subtitle", text: "非常灯が、一段ずつ、点滅する。足音が、遅れて、重なる。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "worker", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "踊り場の隅に、残業中の同僚。座り込み、スマホの光で、顔だけが、青白い。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "worker", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "worker", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "floorx", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "階段の下から、足音が、のぼってくる。上から降りてきたはずの、自分の足音。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "floorx", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "floorx", visible: false },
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
        { type: "lights", group: "st", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "階段の下で、扉の閉まる音が、連続する。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "st", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "floorx", visible: true },
        { type: "move", target: "floorx", to: [0.0, 0.0, 6.0], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "floorx", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "floorx" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "floorx" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "非常階段の踊り場",
          text: "「非常階段　点検異常なし」\n翌朝、警備員は九階の机で、あなたの鞄を見つけた。階段の踊り場には、数え切れない、同じ靴跡が、上下に、続いていた。",
        },
      ],
    })),
  ],
};
