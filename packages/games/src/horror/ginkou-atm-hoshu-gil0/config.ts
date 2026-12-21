import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「コンビニATMの現金補充」の演出データ。
 * interact 連鎖、zone 発火、人影 kyaku13 / kyaku14、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "ginkou-atm-hoshu-gil0",
  title: "コンビニATMの現金補充",
  intro: [
    "深夜のコンビニのバックヤード。",
    "遠くで、冷蔵庫の唸り。",
  ],
  spawn: { position: [0, 1.6, 0.9], lookAt: [0, 1.3, 4.5] },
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
        { type: "subtitle", text: "深夜のコンビニ。ATMに、現金を、補充する。", duration: 5 },
        { type: "objective", text: "ATM裏扉を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "atm-ura", label: "ATM裏扉を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "atm-ura" }, volume: 0.6 },
        { type: "subtitle", text: "カセットの紙幣の全てに、同じ番号。透かしに、人の目が、浮かぶ。", duration: 5 },
        { type: "objective", text: "現金カセットを見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "cassette", label: "現金カセットを見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "buzz", at: { node: "cassette" }, volume: 0.6 },
        { type: "subtitle", text: "明細。出金者の名前は、全員、亡くなった人。時刻は、毎回、今。", duration: 5 },
        { type: "objective", text: "取引明細を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "meisai", label: "取引明細を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "knock", at: { node: "meisai" }, volume: 0.6 },
        { type: "subtitle", text: "ATMの裏扉が、内側から、軽く、叩かれている。コインの音のような。", duration: 5 },
        { type: "objective", text: "防犯モニターを見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "monitor3", label: "防犯モニターを見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "static", at: { node: "monitor3" }, volume: 0.6 },
        { type: "subtitle", text: "防犯モニターに、店のレジ。客が、一人、背後に立っている。振り向くと、誰も。", duration: 5 },
        { type: "objective", text: "" },
        { type: "heartbeat", bpm: 108 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "z1",
      when: { type: "zone", center: [0, 0, 4.5], radius: 2.0 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "店内の自動ドアが、誰もいないのに、開いては、閉じる。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "kyaku13", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "店の前に、客。ATMの前で、暗証番号を、延々と、入力している。画面には、あなたの名前。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "kyaku13", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "kyaku13", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "kyaku14", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "全ての画面が、同時に、赤く染まる。ATMの取り出し口から、無数の手が、紙幣を、握ったまま、あなたの腕を、掴む。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "kyaku14", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "kyaku14", visible: false },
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
        { type: "lights", group: "at", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "ATMの操作音が、店内に、響き渡る。暗証番号を、打つ音。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "at", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "kyaku14", visible: true },
        { type: "move", target: "kyaku14", to: [0.0, 0.0, 4.05], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "kyaku14", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "kyaku14" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "kyaku14" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "コンビニATMの現金補充",
          text: "「残高は、ゼロです」\n翌朝、ATMの取引履歴に、あなたの名前の出金。口座の残高は、ゼロ。引き出されたのは、あなたの、寿命、だった。",
        },
      ],
    })),
  ],
};
