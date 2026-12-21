import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「養蚕部屋の桑の音」の演出データ。
 * interact 連鎖、zone 発火、人影 yousan-onna / yousan-onna2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "yousan-kaiko-yane-vjon",
  title: "養蚕部屋の桑の音",
  intro: [
    "夜の蚕室。",
    "雨のような、食む音。",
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
        { type: "subtitle", text: "蚕室の夜番。桑を、運ぶ。", duration: 5 },
        { type: "objective", text: "蚕棚を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "kodana", label: "蚕棚を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "kodana" }, volume: 0.6 },
        { type: "subtitle", text: "桑の葉が、減るのが、早すぎる。籠が、空になる。音は、まだ、続く。", duration: 5 },
        { type: "objective", text: "桑籠を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "kuwakago", label: "桑籠を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "buzz", at: { node: "kuwakago" }, volume: 0.6 },
        { type: "subtitle", text: "温度計が、体温と、同じ数字を、指している。部屋が、生きているみたいに。", duration: 5 },
        { type: "objective", text: "温度計を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "ondo", label: "温度計を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "breath", at: { node: "ondo" }, volume: 0.6 },
        { type: "subtitle", text: "棚の繭に、顔の凹み。目の位置が、少し、盛り上がる。", duration: 5 },
        { type: "objective", text: "繭を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "mayu", label: "繭を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "whisper", at: { node: "mayu" }, volume: 0.6 },
        { type: "subtitle", text: "蚕の音が、揃う。「もっと、くれ」と、聞こえた。", duration: 5 },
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
        { type: "subtitle", text: "蚕が、食むのを、やめた。部屋じゅうの音が、すう、と、引いた。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "yousan-onna", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "蚕棚の隙間から、白い着物の女。糸を、手繰るように、指が、動く。足が、ない。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "yousan-onna", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "yousan-onna", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "yousan-onna2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "棚の蚕が、一斉に、這い出す。白い糸が、あなたの足に、絡み、女が、天井から、降りてくる。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "yousan-onna2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "yousan-onna2", visible: false },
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
        { type: "subtitle", text: "蚕室の戸に、糸が、巻きつく。白い糸が、床を、覆い、出口へ、向かう。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "yk", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "yousan-onna2", visible: true },
        { type: "move", target: "yousan-onna2", to: [0.0, 0.0, 5.4], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "yousan-onna2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "yousan-onna2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "yousan-onna2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "養蚕部屋の桑の音",
          text: "「まゆに、なって」\n翌朝、蚕室の棚には、人の大きさの繭が、一つ。中で、何かが、かすかに、動いていた。",
        },
      ],
    })),
  ],
};
