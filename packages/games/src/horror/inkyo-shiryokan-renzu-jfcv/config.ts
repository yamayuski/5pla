import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「望遠鏡の遠隔観測室」の演出データ。
 * 操作卓 sousadai → log3 → monitor4 → dome の interact 連鎖、zone 発火の機械音、人影 kansokusha / kansokusha2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "inkyo-shiryokan-renzu-jfcv",
  title: "望遠鏡の遠隔観測室",
  intro: [
    "山頂の天文台。",
    "遠くで、風の唸り。",
  ],
  spawn: { position: [0, 1.6, 0.9], lookAt: [0, 1.3, 6] },
  fog: { color: [0.03, 0.035, 0.05], density: 0.035 },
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
        { type: "subtitle", text: "山頂の天文台。遠隔観測のログを、確認する。", duration: 5 },
        { type: "objective", text: "操作卓を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "sousadai", label: "操作卓を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "buzz", at: { node: "sousadai" }, volume: 0.6 },
        { type: "subtitle", text: "望遠鏡の向きが、地平線。山麓の街の、一軒の窓に、焦点が合っている。あなたの家だ。", duration: 5 },
        { type: "objective", text: "観測ログを見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "log3", label: "観測ログを見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "log3" }, volume: 0.6 },
        { type: "subtitle", text: "ログの最終行。「対象：観測者」。観測者の欄は、あなた。観測時間、四十五分。", duration: 5 },
        { type: "objective", text: "モニターを見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "monitor4", label: "モニターを見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "static", at: { node: "monitor4" }, volume: 0.6 },
        { type: "subtitle", text: "モニターに、あなたの家の居間。ソファに、あなたが座っている。寝ている。", duration: 5 },
        { type: "objective", text: "ドームのスイッチを見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "dome", label: "ドームのスイッチを見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "rumble", at: { node: "dome" }, volume: 0.6 },
        { type: "subtitle", text: "ドームの開閉スイッチが、勝手に、入る。夜空が、開く。星が、全て、目に変わる。", duration: 5 },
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
        { type: "subtitle", text: "観測室の機械が、一斉に、唸り出す。望遠鏡が、あなたの方に、向きを変える。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "kansokusha", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "ドームの隙間に、望遠鏡を覗く人影。接眼レンズの先は、観測室の、あなた。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "kansokusha", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "kansokusha", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "kansokusha2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "ドームが、ゆっくり、開く。星の光の中、望遠鏡から、無数の、目が、こちらを、覗く。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "kansokusha2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "kansokusha2", visible: false },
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
        { type: "lights", group: "it", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "ドームの上から、何かが、覗いている。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "it", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "kansokusha2", visible: true },
        { type: "move", target: "kansokusha2", to: [0.0, 0.0, 6.0], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "kansokusha2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "kansokusha2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "kansokusha2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "望遠鏡の遠隔観測室",
          text: "「観測終了」\n翌朝、天文台のログには、新しい行が足されていた。「対象：観測者。状態：収蔵」。時刻は、今夜だった。",
        },
      ],
    })),
  ],
};
