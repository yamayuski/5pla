import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「戸籍窓口の最終受付」の演出データ。
 * 番号札機 ticket / 呼出表示 display / 窓口 window / 書類棚 files の interact 連鎖、zone 発火の呼出音、人影 citizen / clerk、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "koseki-madoguchi-r3d1",
  title: "戸籍窓口の最終受付",
  intro: [
    "市役所の夜間窓口。最終受付。",
    "蛍光灯の音と、時計の音だけ。",
  ],
  spawn: { position: [0, 1.6, 1.0], lookAt: [0, 1.3, 8] },
  fog: { color: [0.07, 0.07, 0.07], density: 0.01 },
  ambient: { intensity: 0.28, color: [0.8, 0.85, 0.9] },
  flashlight: { enabled: true, intensity: 0.9, angleDeg: 38, range: 14, color: [1, 0.96, 0.88] },
  walkSpeed: 0.085,
  droneLevel: 0.05,
  triggers: [
    {
      id: "intro",
      when: { type: "time", at: 1 },
      actions: [
        { type: "sound", sound: "chime", at: "player", volume: 0.4 },
        { type: "subtitle", text: "市役所の夜間窓口。最終受付。待合に、あなたの番号札の、次の人が、座っている。", duration: 5 },
        { type: "objective", text: "番号札を取る" },
      ],
    },
    {
      id: "tk1",
      when: { type: "interact", target: "ticket", label: "番号札を取る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "ticket" }, volume: 0.5 },
        { type: "subtitle", text: "札の番号は、〇四。呼出番号は、〇三。ピンポン。次は、〇二。番号が、減っていく。", duration: 5 },
        { type: "objective", text: "呼出表示を見る" },
        { type: "heartbeat", bpm: 76 },
      ],
    },
    {
      id: "d1",
      when: { type: "interact", target: "display", label: "呼出表示を見る", maxDistance: 3 },
      requires: ["tk1"],
      actions: [
        { type: "sound", sound: "chime", at: { node: "display" }, volume: 0.7 },
        { type: "subtitle", text: "〇二。〇一。〇〇。ピンポン。「〇〇番の方、窓口へ」。誰も、立たない。", duration: 5 },
        { type: "objective", text: "窓口へ行く" },
        { type: "flicker", duration: 0.4 },
        { type: "heartbeat", bpm: 90 },
      ],
    },
    {
      id: "w1",
      when: { type: "interact", target: "window", label: "窓口へ行く", maxDistance: 3 },
      requires: ["d1"],
      actions: [
        { type: "sound", sound: "thud", at: { node: "window" }, volume: 0.6 },
        { type: "subtitle", text: "窓口の、奥から、戸籍謄本が、差し出された。本籍欄に、あなたの住所。筆頭者は、あなた。生年月日は、明日。", duration: 5 },
        { type: "objective", text: "書類棚を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.5 },
      ],
    },
    {
      id: "c1",
      when: { type: "time", at: 105 },
      actions: [
        { type: "visible", target: "citizen", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "待合のベンチに、一人。番号札を、握りしめている。札の番号は、空白。", duration: 4 },
        { type: "heartbeat", bpm: 96 },
      ],
    },
    {
      id: "c1-gone",
      when: { type: "lookAway", target: "citizen", minAngleDeg: 70 },
      requires: ["c1"],
      actions: [
        { type: "visible", target: "citizen", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "f1",
      when: { type: "interact", target: "files", label: "書類棚を見る", maxDistance: 3 },
      requires: ["w1"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "files" }, volume: 0.7 },
        { type: "subtitle", text: "あなたの名前の、ファイル。厚い。除籍の欄に、判子。日付は、今夜。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
        { type: "flicker", duration: 0.5 },
      ],
    },
    {
      id: "z1",
      when: { type: "zone", center: [0, 0, 7.5], radius: 2.0 },
      requires: ["tk1"],
      actions: [
        { type: "sound", sound: "buzz", at: "behind", volume: 0.5 },
        { type: "subtitle", text: "全部の呼出表示が、同時に、〇〇を、点灯。ピンポン、が、重なる。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "k1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "clerk", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "窓口の奥に、職員の影。判子を、持ち上げた形で、動かない。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "k1-gone",
      when: { type: "lookAway", target: "clerk", minAngleDeg: 70 },
      requires: ["k1"],
      actions: [
        { type: "visible", target: "clerk", visible: false },
        { type: "sound", sound: "thud", at: "behind", volume: 0.5 },
      ],
    },
    {
      id: "lock",
      when: { type: "time", at: 172 },
      actions: [
        { type: "door", door: "exit-door", state: "lock" },
        { type: "sound", sound: "slam", at: { node: "exit-door" }, volume: 0.8 },
        { type: "shake", intensity: 0.04, duration: 1.5 },
        { type: "lights", group: "shiyakusho", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "シャッターが、下りる音。受付は、終了しました。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "shiyakusho", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "clerk", visible: true },
        { type: "move", target: "clerk", to: [0, 0, 6], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "clerk", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "clerk" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "clerk" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "戸籍窓口の最終受付",
          text: "「受理しました」\n翌朝の戸籍課の台帳には、あなたの名前の行に、除籍の判子が押されていた。窓口の番号札には、〇〇番、と印字されていた。",
        },
      ],
    })),
  ],
};
