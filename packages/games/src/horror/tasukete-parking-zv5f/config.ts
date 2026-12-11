import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「立体駐車場の精算機」の演出データ。
 * interact 連鎖、zone 発火、人影 untenshu / untenshu2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "tasukete-parking-zv5f",
  title: "立体駐車場の精算機",
  intro: [
    "深夜の立体駐車場。",
    "遠くで、タイヤの軋む音。",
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
        { type: "subtitle", text: "深夜の立体駐車場。精算機の前に立つ。", duration: 5 },
        { type: "objective", text: "精算機を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "seisan", label: "精算機を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "buzz", at: { node: "seisan" }, volume: 0.6 },
        { type: "subtitle", text: "精算機の画面。「入庫から、四十年。料金、お支払い済み」。支払者は、あなた。", duration: 5 },
        { type: "objective", text: "放置された車を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "kuruma", label: "放置された車を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "thud", at: { node: "kuruma" }, volume: 0.6 },
        { type: "subtitle", text: "放置された車のボンネットが、温かい。持ち主は、とうにいないはず。", duration: 5 },
        { type: "objective", text: "案内板を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "annai", label: "案内板を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "buzz", at: { node: "annai" }, volume: 0.6 },
        { type: "subtitle", text: "案内板の「出口は一階」が、「出口は、ありません」に、点滅する。", duration: 5 },
        { type: "objective", text: "非常電話を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "denwa8", label: "非常電話を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "static", at: { node: "denwa8" }, volume: 0.6 },
        { type: "subtitle", text: "非常電話から、息遣い。「そっちに、行く」。", duration: 5 },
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
        { type: "subtitle", text: "スロープの向こうで、タイヤの擦れる音が、一周、また一周、上ってくる。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "untenshu", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "奥の車の運転席に、人影。エンジンも、ライトも、消えているのに、ハンドルを、ゆっくり、切っている。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "untenshu", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "untenshu", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "untenshu2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "フロアの全ての車のヘッドライトが、一斉に点く。眩しい光の中から、運転席の影が、全部、こちらを向く。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "untenshu2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "untenshu2", visible: false },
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
        { type: "lights", group: "tp", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "スロープを上る車の音が、すぐ下の階まで、迫る。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "tp", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "untenshu2", visible: true },
        { type: "move", target: "untenshu2", to: [0.0, 0.0, 5.4], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "untenshu2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "untenshu2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "untenshu2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "立体駐車場の精算機",
          text: "「出庫、できません」\n翌朝、三階に、一台の車が残っていた。ナンバーは、あなたの誕生日。運転席は、空だった。",
        },
      ],
    })),
  ],
};
