import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「カラオケボックスの延長」の演出データ。
 * モニター kmon → remocon → mic5 → sofa5 の interact 連鎖、zone 発火のミラーボール、人影 utau / utau2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "karaoke-seisou-6e93",
  title: "カラオケボックスの延長",
  intro: [
    "閉店前のカラオケボックス。",
    "隣の部屋から、くぐもった歌声。",
  ],
  spawn: { position: [0, 1.6, 0.9], lookAt: [0, 1.3, 4.5] },
  fog: { color: [0.07, 0.03, 0.09], density: 0.04 },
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
        { type: "subtitle", text: "閉店前のカラオケボックス。五号室を確認する。", duration: 5 },
        { type: "objective", text: "モニターを見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "kmon", label: "モニターを見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "static", at: { node: "kmon" }, volume: 0.6 },
        { type: "subtitle", text: "画面の予約曲は、三十四曲。歌手名の欄は全て、あなたの名前。", duration: 5 },
        { type: "objective", text: "リモコンを見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "remocon", label: "リモコンを見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "remocon" }, volume: 0.6 },
        { type: "subtitle", text: "リモコンの履歴。「最後に入れた曲」は、まだ、入れていない曲。", duration: 5 },
        { type: "objective", text: "マイクを見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "mic5", label: "マイクを見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "breath", at: { node: "mic5" }, volume: 0.6 },
        { type: "subtitle", text: "マイクから、息づかいが、返ってくる。ハウリングの奥で、子守唄。", duration: 5 },
        { type: "objective", text: "ソファを見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "sofa5", label: "ソファを見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "thud", at: { node: "sofa5" }, volume: 0.6 },
        { type: "subtitle", text: "ソファに、座った窪みが、人数分。クッションの下に、置かれた、大量の、延長の伝票。", duration: 5 },
        { type: "objective", text: "" },
        { type: "heartbeat", bpm: 108 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "z1",
      when: { type: "zone", center: [0, 0, 5], radius: 2.0 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "ミラーボールが、勝手に回り出す。歌声は、あなたの声に、変わっていく。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "utau", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "ソファの端に、客の影。マイクを握ったまま、画面の歌詞を、一行ずつ遅れて、口だけ動かしている。", duration: 4 },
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
        { type: "subtitle", text: "画面が砂嵐になり、歌詞の字幕の行が、人の形に集まって、立ち上がる。", duration: 5 },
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
        { type: "lights", group: "kr", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "画面の歌詞が、床にこぼれて、這い寄る。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "kr", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "utau2", visible: true },
        { type: "move", target: "utau2", to: [0.0, 0.0, 5.0], duration: 6 },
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
          title: "カラオケボックスの延長",
          text: "「延長中」\n翌日、五号室の履歴に、あなたの一曲が残っていた。歌い終わる前に、退出ボタンが、押されていた。",
        },
      ],
    })),
  ],
};
