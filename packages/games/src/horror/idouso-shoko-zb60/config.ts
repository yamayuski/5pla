import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「大学図書館の移動書庫」の演出データ。
 * interact 連鎖、zone 発火、人影 gakusei / gakusei2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "idouso-shoko-zb60",
  title: "大学図書館の移動書庫",
  intro: [
    "大学図書館の地下書庫。",
    "遠くで、空調の低い唸り。",
  ],
  spawn: { position: [0, 1.6, 0.9], lookAt: [0, 1.3, 5.5] },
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
        { type: "subtitle", text: "夜の大学図書館の地下。返却本を、戻す。", duration: 5 },
        { type: "objective", text: "電動ハンドルを見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "handle2", label: "電動ハンドルを見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "buzz", at: { node: "handle2" }, volume: 0.6 },
        { type: "subtitle", text: "ハンドルの表示灯が、赤。「この通路に、人がいます」。通路には、あなた一人。", duration: 5 },
        { type: "objective", text: "返却台車を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "cart4", label: "返却台車を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "cart4" }, volume: 0.6 },
        { type: "subtitle", text: "返却台車の本の全てに、同じ貸出カード。借りた人は、あなた。返却期限は、昨日。", duration: 5 },
        { type: "objective", text: "貸出カードを見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "card7", label: "貸出カードを見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "card7" }, volume: 0.6 },
        { type: "subtitle", text: "貸出カードの裏に、学籍番号と、没の判。日付は、今日。", duration: 5 },
        { type: "objective", text: "閲覧禁止の棚を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "kinsho", label: "閲覧禁止の棚を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "thud", at: { node: "kinsho" }, volume: 0.6 },
        { type: "subtitle", text: "閲覧禁止の棚の背表紙に、あなたの名前が、並んでいる。全て、蔵書として。", duration: 5 },
        { type: "objective", text: "" },
        { type: "heartbeat", bpm: 108 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "z1",
      when: { type: "zone", center: [0, 0, 5.5], radius: 2.0 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "書庫の棚が、勝手に動き出す。通路が、一本ずつ、消えていく。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "gakusei", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "棚の隙間に、女子学生が、立っている。ぎっしりの本の背に、横顔を、押しつぶされて。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "gakusei", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "gakusei", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "gakusei2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "書庫の全ての棚が、一斉に、閉じ始める。その間から、潰れた腕が、何本も、伸びる。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "gakusei2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "gakusei2", visible: false },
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
        { type: "lights", group: "ib", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "棚が、軋みながら、閉じていく。出口まで、あと一通路。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "ib", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "gakusei2", visible: true },
        { type: "move", target: "gakusei2", to: [0.0, 0.0, 4.95], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "gakusei2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "gakusei2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "gakusei2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "大学図書館の移動書庫",
          text: "「返却期限は、本日です」\n翌朝、書庫の棚の間から、一冊の本が見つかった。装丁は、人の皮のようだった。著者名は、あなただった。",
        },
      ],
    })),
  ],
};
