import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「歯科の麻酔が切れる夜」の演出データ。
 * interact 連鎖、zone 発火、人影 cm-hito / cm-hito2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "clinic-masui-y2-mps2",
  title: "歯科の麻酔が切れる夜",
  intro: [
    "夜の診療室。",
    "ドリル音、吸引器の音。",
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
        { type: "subtitle", text: "夜間診療で、歯の治療を受ける。", duration: 5 },
        { type: "objective", text: "診療台を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "chair", label: "診療台を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "chair" }, volume: 0.6 },
        { type: "subtitle", text: "器具トレイの器具が、一本、減る。口の中で、金属の音。", duration: 5 },
        { type: "objective", text: "ライトを見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "light", label: "ライトを見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "whisper", at: { node: "light" }, volume: 0.6 },
        { type: "subtitle", text: "レントゲン写真に、あなたの歯が、一本、多い。", duration: 5 },
        { type: "objective", text: "器具トレイを見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "tray", label: "器具トレイを見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "buzz", at: { node: "tray" }, volume: 0.6 },
        { type: "subtitle", text: "ライトが、首を、傾げて、あなたを覗き込む。", duration: 5 },
        { type: "objective", text: "レントゲン写真を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "xray", label: "レントゲン写真を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "slam", at: { node: "xray" }, volume: 0.6 },
        { type: "subtitle", text: "隣の診療室から、同じ、ドリルの音。助手の悲鳴。", duration: 5 },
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
        { type: "subtitle", text: "口の中の感覚がない。なのに、舌の先が、勝手に、動く。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "cm-hito", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "診療室の奥、マスクの医師の人影。ドリルを、持ったまま、あなたの口を、見つめている。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "cm-hito", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "cm-hito", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "cm-hito2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "ライトが落ち、ドリルの唸りと共に、マスクの下の、裂けた口が、あなたの顔に迫る。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "cm-hito2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "cm-hito2", visible: false },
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
        { type: "lights", group: "cm", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "待合室の扉が、閉まる。診療台のベルトが、ひとりでに、あなたの腕に、巻き付く。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "cm", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "cm-hito2", visible: true },
        { type: "move", target: "cm-hito2", to: [0.0, 0.0, 4.5], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "cm-hito2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "cm-hito2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "cm-hito2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "歯科の麻酔が切れる夜",
          text: "「お口を、開けてください」\n翌朝、受付に、診察券だけが置かれている。カルテの治療歴は、あなたの歯の数より、はるかに長い。",
        },
      ],
    })),
  ],
};
