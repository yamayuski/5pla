import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「ナイター打ちっぱなし」の演出データ。
 * かご basket → mat → net → scoreboard の interact 連鎖、zone 発火の転がる音、人影 golfer / caddie、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "golf-uchippa-56ob",
  title: "ナイター打ちっぱなし",
  intro: [
    "夜のゴルフ練習場。",
    "遠くで、ボールが、ネットに当たる。",
  ],
  spawn: { position: [0, 1.6, 0.9], lookAt: [0, 1.3, 6] },
  fog: { color: [0.02, 0.04, 0.03], density: 0.015 },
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
        { type: "subtitle", text: "深夜の練習場。かごのボールを、全部、打ち切って、帰る。", duration: 5 },
        { type: "objective", text: "ボールかごを見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "basket", label: "ボールかごを見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "basket" }, volume: 0.6 },
        { type: "subtitle", text: "かごのボールは、いつも、同じ数に戻る。数えるたび、一つ、増える。", duration: 5 },
        { type: "objective", text: "マットを見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "mat", label: "マットを見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "thud", at: { node: "mat" }, volume: 0.6 },
        { type: "subtitle", text: "打席マットの上に、足跡。あなたの靴と、同じ。でも、前を、向いて、いない。", duration: 5 },
        { type: "objective", text: "ネットを見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "net", label: "ネットを見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "slam", at: { node: "net" }, volume: 0.6 },
        { type: "subtitle", text: "ネットに、ボールが、びっしり、めり込んでいる。全部、こちら側から、打たれた跡。", duration: 5 },
        { type: "objective", text: "スコアボードを見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "scoreboard", label: "スコアボードを見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "drip", at: { node: "scoreboard" }, volume: 0.6 },
        { type: "subtitle", text: "スコアボードの記録。「本日の打数　三百十一」。あなたの名前が、最下位に、赤く光る。", duration: 5 },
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
        { type: "subtitle", text: "ボールが、全部、こちらへ、転がってくる。音が、揃う。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "golfer", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "ネットの手前に、スイングの姿勢のまま、固まった人影。クラブの先は、こちら。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "golfer", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "golfer", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "caddie", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "ネットの向こうから、ボールを拾う影が、ゆっくり、這い寄る。ボールの数だけ、手が、ある。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "caddie", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "caddie", visible: false },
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
        { type: "lights", group: "tee", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "打席の照明が、順に、消える。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "tee", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "caddie", visible: true },
        { type: "move", target: "caddie", to: [0.0, 0.0, 5.0], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "caddie", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "caddie" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 324 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "caddie" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "ナイター打ちっぱなし",
          text: "「本日の営業は終了しました」\n翌朝、練習場のネットの内側から、白骨のような手の形の、ボールの山が見つかった。かごの底には、あなたの名札が貼ってあった。",
        },
      ],
    })),
  ],
};
