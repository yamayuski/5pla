import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「税務署の夜間窓口」の演出データ。
 * 番号札機 bangou → madoguchi → shorui → shinkoku の interact 連鎖、zone 発火の掲示演出、人影 nokyaku / shokuin、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "zeimusho-yakan-yox9",
  title: "税務署の夜間窓口",
  intro: [
    "閉庁間際の税務署。",
    "遠くで、コピー機の音。",
  ],
  spawn: { position: [0, 1.6, 0.9], lookAt: [0, 1.3, 6] },
  fog: { color: [0.05, 0.055, 0.05], density: 0.015 },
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
        { type: "subtitle", text: "確定申告の最終日。閉庁間際、番号札を処理する。", duration: 5 },
        { type: "objective", text: "番号札機を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "bangou", label: "番号札機を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "buzz", at: { node: "bangou" }, volume: 0.6 },
        { type: "subtitle", text: "番号札機が、勝手に、札を吐く。番号は、あなたの生年月日と、没年。", duration: 5 },
        { type: "objective", text: "窓口を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "madoguchi", label: "窓口を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "thud", at: { node: "madoguchi" }, volume: 0.6 },
        { type: "subtitle", text: "窓口の前の椅子に、待つ客が、いつの間にか、座っている。順番を、待っている。あなたの、順番。", duration: 5 },
        { type: "objective", text: "書類棚を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "shorui", label: "書類棚を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "shorui" }, volume: 0.6 },
        { type: "subtitle", text: "書類棚のファイル。全て、同じ名前。納税者欄が、あなたの名前で、住所が、この建物。", duration: 5 },
        { type: "objective", text: "申告書を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "shinkoku", label: "申告書を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "breath", at: { node: "shinkoku" }, volume: 0.6 },
        { type: "subtitle", text: "申告書の職業欄に、「ここの職員」。印鑑が、まだ、湿っている。", duration: 5 },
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
        { type: "subtitle", text: "電光掲示の番号が、一斉に、同じ数字に。蛍光灯が、窓口から、順に、消える。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "nokyaku", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "待合の椅子に、背広の客。番号札を握りしめて、ずっと、あなたを、見ている。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "nokyaku", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "nokyaku", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "shokuin", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "窓口の奥から、職員が、笑顔のまま、帳簿を抱えて、ゆっくり、近づく。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "shokuin", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "shokuin", visible: false },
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
        { type: "lights", group: "zm", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "館内放送が、あなたの番号を、繰り返す。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "zm", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "shokuin", visible: true },
        { type: "move", target: "shokuin", to: [0.0, 0.0, 6.0], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "shokuin", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "shokuin" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "shokuin" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "税務署の夜間窓口",
          text: "「受付終了」\n翌朝、税務署の窓口に、一つ、新しい席があった。名札は、あなた。笑顔のまま、番号を、呼び続けていた。",
        },
      ],
    })),
  ],
};
