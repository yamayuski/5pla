import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「客室清掃、四〇四号室」の演出データ。
 * ベッド bed / 浴室 bath / テレビ tv / カート cart の interact 連鎖、人影 maid / guest、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "hotel-seisou-8dp3",
  title: "客室清掃、四〇四号室",
  intro: [
    "ビジネスホテルの夜間清掃。",
    "チェックアウト済みの、はずの、四〇四号室。",
  ],
  spawn: { position: [0, 1.6, 1.0], lookAt: [0, 1.3, 6] },
  fog: { color: [0.07, 0.06, 0.05], density: 0.011 },
  ambient: { intensity: 0.26, color: [0.8, 0.85, 0.9] },
  flashlight: { enabled: true, intensity: 0.9, angleDeg: 38, range: 14, color: [1, 0.96, 0.88] },
  walkSpeed: 0.085,
  droneLevel: 0.05,
  triggers: [
    {
      id: "intro",
      when: { type: "time", at: 1 },
      actions: [
        { type: "sound", sound: "chime", at: "player", volume: 0.3 },
        { type: "subtitle", text: "ビジネスホテルの夜間清掃。四〇四号室。チェックアウト済みの、はずの部屋だ。", duration: 5 },
        { type: "objective", text: "ベッドを整える" },
      ],
    },
    {
      id: "b1",
      when: { type: "interact", target: "bed", label: "ベッドを整える", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "bed" }, volume: 0.5 },
        { type: "subtitle", text: "シーツを張る。目を離すと、枕の位置に、人の頭の窪みが、戻っている。", duration: 5 },
        { type: "objective", text: "浴室を確かめる" },
        { type: "heartbeat", bpm: 76 },
      ],
    },
    {
      id: "ba1",
      when: { type: "interact", target: "bath", label: "浴室を確かめる", maxDistance: 3 },
      requires: ["b1"],
      actions: [
        { type: "sound", sound: "drip", at: { node: "bath" }, volume: 0.6 },
        { type: "subtitle", text: "曇りガラスの向こうから、湯気。シャワーの音は、していない。鏡に、手形。", duration: 5 },
        { type: "objective", text: "テレビを消す" },
        { type: "flicker", duration: 0.4 },
        { type: "heartbeat", bpm: 90 },
      ],
    },
    {
      id: "tv1",
      when: { type: "interact", target: "tv", label: "テレビを消す", maxDistance: 3 },
      requires: ["ba1"],
      actions: [
        { type: "sound", sound: "static", at: { node: "tv" }, volume: 0.7 },
        { type: "subtitle", text: "勝手に点いた。画面は、この部屋の、天井の隅から、撮った映像。ベッドの上に、人影。", duration: 5 },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.5 },
      ],
    },
    {
      id: "m1",
      when: { type: "time", at: 105 },
      actions: [
        { type: "visible", target: "maid", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "廊下側に、清掃員の影。カートを、押す音が、部屋の、外から、聞こえる。", duration: 4 },
        { type: "heartbeat", bpm: 96 },
      ],
    },
    {
      id: "m1-gone",
      when: { type: "lookAway", target: "maid", minAngleDeg: 70 },
      requires: ["m1"],
      actions: [
        { type: "visible", target: "maid", visible: false },
        { type: "sound", sound: "rattle", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "c1",
      when: { type: "interact", target: "cart", label: "カートを見る", maxDistance: 3 },
      requires: ["b1"],
      actions: [
        { type: "sound", sound: "thud", at: { node: "cart" }, volume: 0.6 },
        { type: "subtitle", text: "備品の宿泊カードの束。全部、この部屋の、宿泊者。全員、今夜の、日付。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
        { type: "flicker", duration: 0.5 },
      ],
    },
    {
      id: "g1",
      when: { type: "time", at: 148 },
      actions: [
        { type: "visible", target: "guest", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "浴室の曇りガラスに、立つ人影。湯気の中で、こちらを向いて、動かない。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "g1-gone",
      when: { type: "lookAway", target: "guest", minAngleDeg: 70 },
      requires: ["g1"],
      actions: [
        { type: "visible", target: "guest", visible: false },
        { type: "sound", sound: "drip", at: "behind", volume: 0.5 },
      ],
    },
    {
      id: "lock",
      when: { type: "time", at: 170 },
      actions: [
        { type: "door", door: "exit-door", state: "lock" },
        { type: "sound", sound: "slam", at: { node: "exit-door" }, volume: 0.8 },
        { type: "shake", intensity: 0.04, duration: 1.5 },
        { type: "lights", group: "kyaku", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "ドアの内側の、チェーンが、かかった。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "kyaku", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "guest", visible: true },
        { type: "move", target: "guest", to: [-1.8, 0, 5], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "guest", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "guest" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "guest" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "客室清掃、四〇四号室",
          text: "「お客様、お部屋の、清掃は、結構です」\n翌朝、四〇四号室の宿泊台帳には、チェックイン記録が一件。あなたの名前で、チェックアウトの欄だけ、空白だった。",
        },
      ],
    })),
  ],
};
