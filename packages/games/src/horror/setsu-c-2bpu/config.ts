import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「雪室の出し入れ」の演出データ。
 * interact 連鎖、zone 発火、人影 sm-hito / sm-hito2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "setsu-c-2bpu",
  title: "雪室の出し入れ",
  intro: [
    "雪室の中、静寂。",
    "雪の軋み、遠い風。",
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
        { type: "subtitle", text: "特産米の取り出し。凍える雪室に、一人で、入る。", duration: 5 },
        { type: "objective", text: "俵の山を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "tawara", label: "俵の山を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "creak", at: { node: "tawara" }, volume: 0.6 },
        { type: "subtitle", text: "俵が、ひとりでに、きしむ。", duration: 5 },
        { type: "objective", text: "温度計を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "ondo", label: "温度計を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "thud", at: { node: "ondo" }, volume: 0.6 },
        { type: "subtitle", text: "温度計が、ぱきんと、割れる。", duration: 5 },
        { type: "objective", text: "雪の壁を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "yuki", label: "雪の壁を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "whisper", at: { node: "yuki" }, volume: 0.6 },
        { type: "subtitle", text: "雪の下から、ささやきが、聞こえる。", duration: 5 },
        { type: "objective", text: "台帳を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "daicho", label: "台帳を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "drip", at: { node: "daicho" }, volume: 0.6 },
        { type: "subtitle", text: "天井から、雪が、ぱらぱら、落ちる。", duration: 5 },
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
        { type: "subtitle", text: "俵の数が、台帳より、一つ多い。足りないのは、台帳の方。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "sm-hito", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "雪の壁の前。白い蓑をまとった人影が、俵を、背に、積み上げながら、無言で、あなたを数えている。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "sm-hito", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "sm-hito", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "sm-hito2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "雪の壁が、崩れ落ち、蓑の人影が、冷たい手で、あなたの口と鼻を、塞ぐ。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "sm-hito2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "sm-hito2", visible: false },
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
        { type: "lights", group: "sm", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "重い扉が、雪の重みで、閉まる。冷気が、足元から、這い上がってくる。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "sm", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "sm-hito2", visible: true },
        { type: "move", target: "sm-hito2", to: [0.0, 0.0, 4.5], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "sm-hito2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "sm-hito2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "sm-hito2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "雪室の出し入れ",
          text: "「これで、ちょうど」\n翌朝、台帳は、合っている。俵の山の奥に、見覚えのある上着が、積まれている。",
        },
      ],
    })),
  ],
};
