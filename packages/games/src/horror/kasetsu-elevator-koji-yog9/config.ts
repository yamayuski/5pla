import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「仮設エレベーターの十三階」の演出データ。
 * interact 連鎖、zone 発火、人影 sagyoin / sagyoin2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "kasetsu-elevator-koji-yog9",
  title: "仮設エレベーターの十三階",
  intro: [
    "夜の建設現場。",
    "風が、鉄骨を、鳴らす。",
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
        { type: "subtitle", text: "夜の建設現場。仮設エレベーターで、上へ。", duration: 5 },
        { type: "objective", text: "昇降ボタンを見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "botan", label: "昇降ボタンを見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "buzz", at: { node: "botan" }, volume: 0.6 },
        { type: "subtitle", text: "昇降ボタンが、一つ、増えている。「十三」。さっきまで、十二階建て。", duration: 5 },
        { type: "objective", text: "作業日報を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "nippo", label: "作業日報を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "nippo" }, volume: 0.6 },
        { type: "subtitle", text: "作業日報。昨日までの出勤者の欄に、同じ名前が、並ぶ。全て、あなた。", duration: 5 },
        { type: "objective", text: "足場の板を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "ashiba", label: "足場の板を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "step", at: { node: "ashiba" }, volume: 0.6 },
        { type: "subtitle", text: "足場の板に、泥の足跡。上から、降りてきた跡。", duration: 5 },
        { type: "objective", text: "ヘルメットを見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "helmet", label: "ヘルメットを見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "thud", at: { node: "helmet" }, volume: 0.6 },
        { type: "subtitle", text: "ヘルメット掛けのヘルメットが、一つずつ、床に落ちていく。数は、あなたの人数。", duration: 5 },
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
        { type: "subtitle", text: "エレベーターの鎖が、ガタンと鳴る。止まったはずの階が、また、一階、増えた。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "sagyoin", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "足場の端に、ヘルメットの作業員。背を向け、鉄骨の縁に立ち、空を、見上げている。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "sagyoin", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "sagyoin", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "sagyoin2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "足場の全ての板が、一斉に外れる。作業員の群れが、闇の底から、梯子を、這い上がってくる。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "sagyoin2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "sagyoin2", visible: false },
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
        { type: "lights", group: "ke", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "エレベーターのワイヤーが、鳴る。昇降機が、勝手に、一階ずつ、上がり出す。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "ke", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "sagyoin2", visible: true },
        { type: "move", target: "sagyoin2", to: [0.0, 0.0, 5.4], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "sagyoin2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "sagyoin2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "sagyoin2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "仮設エレベーターの十三階",
          text: "「十三階、到着です」\n翌朝、十二階建てのはずのビルの屋上に、ヘルメットが一つ置かれていた。中に、あなたの名前と、日付が、書かれていた。",
        },
      ],
    })),
  ],
};
