import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「ビジネスホテルの非常階段」の演出データ。
 * 階数表示 kaisuu → shoka → hijoutobira → mado10 の interact 連鎖、zone 発火の消灯、人影 shucchou / kurayami、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "shuuden-ekimae-hoteru-9tpy",
  title: "ビジネスホテルの非常階段",
  intro: [
    "出張先のビジネスホテルの夜。",
    "遠くで、エレベータの、到着音。",
  ],
  spawn: { position: [0, 1.6, 0.9], lookAt: [0, 1.3, 4] },
  fog: { color: [0.04, 0.04, 0.035], density: 0.03 },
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
        { type: "subtitle", text: "出張先のビジネスホテル。深夜、製氷機を探して、階段へ。", duration: 5 },
        { type: "objective", text: "階数表示を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "kaisuu", label: "階数表示を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "kaisuu" }, volume: 0.6 },
        { type: "subtitle", text: "階数表示。「十二」「十三」「十四」。このホテルは、十二階建て。", duration: 5 },
        { type: "objective", text: "消火栓を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "shoka", label: "消火栓を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "thud", at: { node: "shoka" }, volume: 0.6 },
        { type: "subtitle", text: "消火栓の扉の内側に、手形。降りるたび、その手形が、一つずつ、増える。", duration: 5 },
        { type: "objective", text: "非常扉を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "hijoutobira", label: "非常扉を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "whisper", at: { node: "hijoutobira" }, volume: 0.6 },
        { type: "subtitle", text: "非常扉の向こうから、フロアの話し声。ドアの下の隙間から、足が、一組。", duration: 5 },
        { type: "objective", text: "踊り場の窓を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "mado10", label: "踊り場の窓を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "thud", at: { node: "mado10" }, volume: 0.6 },
        { type: "subtitle", text: "窓の外に、ホテルの別棟。同じ階段の踊り場に、自分が、立っている。", duration: 5 },
        { type: "objective", text: "" },
        { type: "heartbeat", bpm: 108 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "z1",
      when: { type: "zone", center: [0, 0, 4], radius: 2.0 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "非常灯が、一つずつ、消える。上からも下からも、足音が、近づく。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "shucchou", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "階段の上の踊り場に、スーツの男。ルームキーを持ち、階数表示を、見上げて、固まっている。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "shucchou", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "shucchou", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "kurayami", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "階段の下の闇から、同じスーツの人影が、一段ずつ、上がる。顔は、あなたと同じ。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "kurayami", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "kurayami", visible: false },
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
        { type: "lights", group: "hh", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "階段の闇から、自分と同じ靴音が、上がる。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "hh", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "kurayami", visible: true },
        { type: "move", target: "kurayami", to: [0.0, 0.0, 4.0], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "kurayami", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "kurayami" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "kurayami" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "ビジネスホテルの非常階段",
          text: "「お客様、お部屋を、お間違いでは」\n翌朝、ホテルの宿泊台帳に、あなたの名前が、二つ並んでいた。一つは、チェックアウト済み、もう一つは、「滞在中」。",
        },
      ],
    })),
  ],
};
