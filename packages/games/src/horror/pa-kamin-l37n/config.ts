import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「高速PAの仮眠」の演出データ。
 * interact 連鎖、zone 発火、人影 pa-hito / pa-hito2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "pa-kamin-l37n",
  title: "高速PAの仮眠",
  intro: [
    "深夜のPA。",
    "遠くを、トラックが、通る。",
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
        { type: "subtitle", text: "深夜のPA。仮眠を、とる。", duration: 5 },
        { type: "objective", text: "仮眠ベッドを見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "kamin", label: "仮眠ベッドを見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "buzz", at: { node: "kamin" }, volume: 0.6 },
        { type: "subtitle", text: "道路情報板の文字が、流れる。「この先　出口　なし」。", duration: 5 },
        { type: "objective", text: "自販機を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "jihan5", label: "自販機を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "thud", at: { node: "jihan5" }, volume: 0.6 },
        { type: "subtitle", text: "自販機が、勝手に、缶コーヒーを、吐き出す。全て、ぬるい。", duration: 5 },
        { type: "objective", text: "道路情報板を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "jouhou", label: "道路情報板を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "footsteps", at: { node: "jouhou" }, volume: 0.6 },
        { type: "subtitle", text: "長椅子に、誰かが、座った温もり。冷たい足音が、遠ざかる。", duration: 5 },
        { type: "objective", text: "長椅子を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "isu3", label: "長椅子を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "isu3" }, volume: 0.6 },
        { type: "subtitle", text: "駐車場の車の数を、数える。さっきより、確かに、三台、増えている。", duration: 5 },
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
        { type: "subtitle", text: "窓の外の駐車場に、昨日は、なかったはずの、車が、一台。ライトが、点いている。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "pa-hito", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "窓の外の駐車場、停車した車の間を、一台ずつ、運転席を覗き込みながら、歩いてくる人影。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "pa-hito", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "pa-hito", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "pa-hito2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "窓ガラスが、一斉に、叩かれる。窓の外に、びっしりと、無数の顔が、貼りついている。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "pa-hito2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "pa-hito2", visible: false },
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
        { type: "lights", group: "pk", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "休憩所の自動ドアが、閉まる。駐車場の車が、全て、ライトを、こちらへ、向ける。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "pk", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "pa-hito2", visible: true },
        { type: "move", target: "pa-hito2", to: [0.0, 0.0, 5.8500000000000005], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "pa-hito2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "pa-hito2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "pa-hito2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "高速PAの仮眠",
          text: "「おきて」\n翌朝、PAの防犯カメラには、深夜、あなたが、車の窓を、一台ずつ、覗き込む姿が、映っていた。",
        },
      ],
    })),
  ],
};
