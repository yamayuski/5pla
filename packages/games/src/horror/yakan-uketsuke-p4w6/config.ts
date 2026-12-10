import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「病院の夜間受付」の演出データ。
 * 受付簿 uketsuke → bangou → jidou → isu の interact 連鎖、zone 発火の消灯、人影 kanja / nurse、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "yakan-uketsuke-p4w6",
  title: "病院の夜間受付",
  intro: [
    "深夜の総合病院。",
    "遠くで、救急車の、サイレン。",
  ],
  spawn: { position: [0, 1.6, 0.9], lookAt: [0, 1.3, 6] },
  fog: { color: [0.05, 0.06, 0.055], density: 0.02 },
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
        { type: "subtitle", text: "総合病院の夜間受付。受付簿を、まとめる。", duration: 5 },
        { type: "objective", text: "受付簿を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "uketsuke", label: "受付簿を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "uketsuke" }, volume: 0.6 },
        { type: "subtitle", text: "受付簿の最後の行。「受付番号〇〇〇　あなた」。時刻は、まだ、来ていない未来。", duration: 5 },
        { type: "objective", text: "番号表示を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "bangou", label: "番号表示を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "buzz", at: { node: "bangou" }, volume: 0.6 },
        { type: "subtitle", text: "番号表示が、勝手に、減る。「あと三人」「あと二人」。待合の誰かが、立ち上がる。", duration: 5 },
        { type: "objective", text: "自動ドアを見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "jidou", label: "自動ドアを見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "thud", at: { node: "jidou" }, volume: 0.6 },
        { type: "subtitle", text: "自動ドアが、開く。誰もいない。床に、濡れた足跡が、受付へ、向かう。", duration: 5 },
        { type: "objective", text: "待合の長椅子を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "isu", label: "待合の長椅子を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "isu" }, volume: 0.6 },
        { type: "subtitle", text: "長椅子に、診察券が、一枚。あなたの名前。裏には、「死亡確認」。", duration: 5 },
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
        { type: "subtitle", text: "照明が、一つずつ、落ちる。番号表示が、「呼出」を、点滅させる。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "kanja", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "待合の長椅子に、患者。診察券を握り、うなだれている。呼ばれる番号は、いつも、一つ前。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "kanja", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "kanja", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "nurse", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "奥の暗い廊下から、血のついた白衣の看護師。カルテを抱え、「お待たせしました」と、微笑む。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "nurse", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "nurse", visible: false },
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
        { type: "lights", group: "yu", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "奥の廊下から、車椅子の軋む音。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "yu", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "nurse", visible: true },
        { type: "move", target: "nurse", to: [0.0, 0.0, 5.0], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "nurse", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "nurse" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "nurse" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "病院の夜間受付",
          text: "「お待たせしました」\n翌朝、夜間受付の受付簿に、あなたの名前で、診察券が、一枚。診察室は、霊安室と、書かれていた。",
        },
      ],
    })),
  ],
};
