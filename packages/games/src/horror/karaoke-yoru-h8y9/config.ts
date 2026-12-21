import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「カラオケボックスの深夜清掃」の演出データ。
 * interact 連鎖、zone 発火、人影 utau / utau2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "karaoke-yoru-h8y9",
  title: "カラオケボックスの深夜清掃",
  intro: [
    "閉店後のカラオケボックスの個室。",
    "遠くで、歌のような、くぐもった声。",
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
        { type: "subtitle", text: "閉店後のカラオケボックス。個室の、清掃に回る。", duration: 5 },
        { type: "objective", text: "モニターを見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "monitor5", label: "モニターを見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "buzz", at: { node: "monitor5" }, volume: 0.6 },
        { type: "subtitle", text: "モニターの予約履歴。最後の曲名は、あなたの名前。歌手名は、空欄。", duration: 5 },
        { type: "objective", text: "マイクを見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "mic", label: "マイクを見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "static", at: { node: "mic" }, volume: 0.6 },
        { type: "subtitle", text: "マイクの電源が、入っている。拾われているのは、あなたの、心臓の音。", duration: 5 },
        { type: "objective", text: "予約履歴を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "rireki", label: "予約履歴を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "rireki" }, volume: 0.6 },
        { type: "subtitle", text: "予約履歴の最後の曲の、歌詞。全て、あなたが、今まで、口にした言葉。", duration: 5 },
        { type: "objective", text: "ソファを見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "sofa2", label: "ソファを見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "breath", at: { node: "sofa2" }, volume: 0.6 },
        { type: "subtitle", text: "ソファが、へこんでいる。ついさっきまで、誰かが、座っていた。", duration: 5 },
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
        { type: "subtitle", text: "館内BGMが、止まる。隣の個室から、くぐもった歌声が、漏れる。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "utau", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "暗い部屋の、ソファの端に、人影。マイクを握ったまま、一つも、声を出さず、口だけを、動かし続けている。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "utau", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "utau", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "utau2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "モニターが、一斉に、全ての個室で、点灯する。画面に、歌詞が、流れる。歌っているのは、背後の、無数の人影。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "utau2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "utau2", visible: false },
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
        { type: "lights", group: "ky3", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "モニターの歌詞が、止まった。マイクのハウリングが、背後で、鋭く、鳴る。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "ky3", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "utau2", visible: true },
        { type: "move", target: "utau2", to: [0.0, 0.0, 4.5], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "utau2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "utau2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "utau2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "カラオケボックスの深夜清掃",
          text: "「次の、曲どうぞ」\n翌朝、カラオケボックスの予約履歴に、最後の曲が追加されていた。曲名は、あなたの名前。採点は、百点だった。",
        },
      ],
    })),
  ],
};
