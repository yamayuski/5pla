import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「製パン工場の仕込み」の演出データ。
 * interact 連鎖、zone 発火、人影 sp-hito / sp-hito2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "seipan-kouba-yoshikomi-s5-uedc",
  title: "製パン工場の仕込み",
  intro: [
    "夜のパン工場。",
    "ミキサーの、回る音。",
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
        { type: "subtitle", text: "午前二時。パン工場の仕込みシフト。", duration: 5 },
        { type: "objective", text: "ミキサーを見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "mixer", label: "ミキサーを見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "breath", at: { node: "mixer" }, volume: 0.6 },
        { type: "subtitle", text: "生地の表面に、指の跡。内側から、押されたように、盛り上がっている。", duration: 5 },
        { type: "objective", text: "発酵室を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "hakkou", label: "発酵室を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "drip", at: { node: "hakkou" }, volume: 0.6 },
        { type: "subtitle", text: "発酵室の小窓。曇りの中、白いふくらみが、並んで、立っている。", duration: 5 },
        { type: "objective", text: "作業台を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "daidai", label: "作業台を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "buzz", at: { node: "daidai" }, volume: 0.6 },
        { type: "subtitle", text: "作業台の生地。計量ミスで、重さが「六十八キロ」と表示される。", duration: 5 },
        { type: "objective", text: "小麦粉の袋を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "komugi", label: "小麦粉の袋を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "footsteps", at: { node: "komugi" }, volume: 0.6 },
        { type: "subtitle", text: "小麦粉の袋。粉の上に、小さな足跡が、搬出口の方から、続く。", duration: 5 },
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
        { type: "subtitle", text: "ミキサーが、止まらない。生地が、ボウルの縁を、のぼってくる。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "sp-hito", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "作業台の向こう、白衣と帽子の人影。粉まみれの手で、何かを、こねている。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "sp-hito", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "sp-hito", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "sp-hito2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "発酵室の扉が、内側から割れる。膨れ上がった、白い、人型が、ずるずると、這い出てくる。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "sp-hito2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "sp-hito2", visible: false },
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
        { type: "lights", group: "sp", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "搬出口のシャッターが、降りる。ミキサーの回転が、速くなり、床まで、白い粉が、舞う。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "sp", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "sp-hito2", visible: true },
        { type: "move", target: "sp-hito2", to: [0.0, 0.0, 5.4], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "sp-hito2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "sp-hito2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "sp-hito2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "製パン工場の仕込み",
          text: "「ふくらんだ、ふくらんだ」\n翌朝、焼きたてのパンが、棚に並ぶ。ひとつだけ、人の顔の形をした、あなたの、顔の、パン。",
        },
      ],
    })),
  ],
};
