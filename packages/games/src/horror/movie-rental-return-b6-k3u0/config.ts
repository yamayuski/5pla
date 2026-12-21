import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「レンタルビデオの返却ボックス」の演出データ。
 * interact 連鎖、zone 発火、人影 mv-hito / mv-hito2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "movie-rental-return-b6-k3u0",
  title: "レンタルビデオの返却ボックス",
  intro: [
    "閉店後のビデオ店。",
    "ビデオデッキの、モーター音。",
  ],
  spawn: { position: [0, 1.6, 0.9], lookAt: [0, 1.3, 7.0] },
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
        { type: "subtitle", text: "閉店後のレンタルビデオ店。返却処理中。", duration: 5 },
        { type: "objective", text: "返却ボックスを見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "box1", label: "返却ボックスを見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "thud", at: { node: "box1" }, volume: 0.6 },
        { type: "subtitle", text: "落ちてきたテープ。ラベルに、今日の日付と、あなたの顔写真。タイトル欄は、空白。", duration: 5 },
        { type: "objective", text: "カウンターを見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "counter", label: "カウンターを見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "buzz", at: { node: "counter" }, volume: 0.6 },
        { type: "subtitle", text: "カウンターの延滞金表示。「あなた　三千日分」。返却期限は、昨日。", duration: 5 },
        { type: "objective", text: "棚を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "tana", label: "棚を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "tana" }, volume: 0.6 },
        { type: "subtitle", text: "棚のテープが、一本ずつ、背表紙を、あなたに向ける。全部、同じ、タイトル。", duration: 5 },
        { type: "objective", text: "モニターを見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "monitor", label: "モニターを見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "static", at: { node: "monitor" }, volume: 0.6 },
        { type: "subtitle", text: "モニターが、勝手に再生。映っているのは、この店。今の、あなたの、後ろ姿。", duration: 5 },
        { type: "objective", text: "" },
        { type: "heartbeat", bpm: 108 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "z1",
      when: { type: "zone", center: [0, 0, 7.0], radius: 2.0 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "ガコン。返却ボックスに、テープが、落ちた音。誰も、返しに来ていない。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "mv-hito", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "棚の通路の奥、ヘッドホンの人影。ビデオテープを、胸に抱え、あなたの動きを、真似している。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "mv-hito", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "mv-hito", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "mv-hito2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "モニターが砂嵐。人影が、そこから、這い出てくる。テープの帯のような、黒い髪を引きずって。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "mv-hito2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "mv-hito2", visible: false },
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
        { type: "lights", group: "mv", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "出口の自動ドアが、再生停止のように、ぴたりと止まる。店内の音が、巻き戻る。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "mv", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "mv-hito2", visible: true },
        { type: "move", target: "mv-hito2", to: [0.0, 0.0, 6.3], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "mv-hito2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "mv-hito2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "mv-hito2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "レンタルビデオの返却ボックス",
          text: "「ご返却、ありがとうございます。次の、お客様」\n翌朝、店の新作コーナーに、一本。タイトルは、あなたの名前。再生時間は、五分。",
        },
      ],
    })),
  ],
};
