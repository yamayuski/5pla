import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「スカイダイビング格納庫の予備傘」の演出データ。
 * interact 連鎖、zone 発火、人影 rakka-hito / rakka-hito2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "skydive-hangar-7pib",
  title: "スカイダイビング格納庫の予備傘",
  intro: [
    "夜の格納庫。",
    "布の擦れる音。",
  ],
  spawn: { position: [0, 1.6, 0.9], lookAt: [0, 1.3, 6.5] },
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
        { type: "subtitle", text: "夜の格納庫。傘を、一つずつ、検査する。", duration: 5 },
        { type: "objective", text: "梱包台を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "konpou", label: "梱包台を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "konpou" }, volume: 0.6 },
        { type: "subtitle", text: "畳んだはずの傘が、台の上で、膨らんでいる。中に、空気ではない、何かが、ある。", duration: 5 },
        { type: "objective", text: "予備傘を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "yobi", label: "予備傘を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "thud", at: { node: "yobi" }, volume: 0.6 },
        { type: "subtitle", text: "予備傘の検査票。「使用済」の判が、全てに、押されている。", duration: 5 },
        { type: "objective", text: "風速計を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "fuusoku", label: "風速計を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "fuusoku" }, volume: 0.6 },
        { type: "subtitle", text: "風速計が、屋内で、勢いよく、回る。", duration: 5 },
        { type: "objective", text: "搭乗扉を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "tojo", label: "搭乗扉を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "whisper", at: { node: "tojo" }, volume: 0.6 },
        { type: "subtitle", text: "搭乗扉の窓の外に、地面に向かって、落ちていく人影。", duration: 5 },
        { type: "objective", text: "" },
        { type: "heartbeat", bpm: 108 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "z1",
      when: { type: "zone", center: [0, 0, 6.5], radius: 2.0 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "天井の梁が、きい、と、軋む。風のない屋内で、傘の布が、ふわり、と、膨らんだ。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "rakka-hito", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "格納庫の梁から、逆さまに、ぶら下がる影。ハーネスの紐が、ぎしぎし、と、揺れている。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "rakka-hito", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "rakka-hito", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "rakka-hito2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "天井から、無数の傘の布が、降りてくる。布の下で、人の形が、あなたを、覆い込む。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "rakka-hito2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "rakka-hito2", visible: false },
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
        { type: "lights", group: "sd", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "格納庫のシャッターが、落ちる。天井から、布が、ばさり、ばさり、と、降りる。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "sd", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "rakka-hito2", visible: true },
        { type: "move", target: "rakka-hito2", to: [0.0, 0.0, 5.8500000000000005], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "rakka-hito2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "rakka-hito2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "rakka-hito2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "スカイダイビング格納庫の予備傘",
          text: "「ひらかなかった」\n翌朝、検査済みの予備傘の一つが、中から、鈍い音がするまで、誰も開けなかった。",
        },
      ],
    })),
  ],
};
