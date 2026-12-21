import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「競馬場の払戻窓口」の演出データ。
 * 窓口 mado → haraimodoshi → shusso → tv の interact 連鎖、zone 発火の蹄音、人影 kyakuba / kishu、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "keibajo-harai-uojc",
  title: "競馬場の払戻窓口",
  intro: [
    "無人の競馬場。",
    "風に舞う、馬券の紙片。",
  ],
  spawn: { position: [0, 1.6, 0.9], lookAt: [0, 1.3, 6] },
  fog: { color: [0.045, 0.045, 0.04], density: 0.02 },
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
        { type: "subtitle", text: "最終レースの後。払戻窓口を、閉める。", duration: 5 },
        { type: "objective", text: "窓口を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "mado", label: "窓口を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "mado" }, volume: 0.6 },
        { type: "subtitle", text: "窓口の台に、当たり馬券が、一枚。購入時刻は、あなたが生まれた、時刻。", duration: 5 },
        { type: "objective", text: "払戻機を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "haraimodoshi", label: "払戻機を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "buzz", at: { node: "haraimodoshi" }, volume: 0.6 },
        { type: "subtitle", text: "払戻機が、勝手に、金額を吐き出す。受取人欄に、あなたの名前。", duration: 5 },
        { type: "objective", text: "出走表を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "shusso", label: "出走表を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "thud", at: { node: "shusso" }, volume: 0.6 },
        { type: "subtitle", text: "出走表の十八頭目の名前。「ふりかえるな」。騎手欄は、空白。", duration: 5 },
        { type: "objective", text: "モニターを見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "tv", label: "モニターを見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "static", at: { node: "tv" }, volume: 0.6 },
        { type: "subtitle", text: "モニターの最終レース。映る観客席に、あなたが、一人で、座っている。", duration: 5 },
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
        { type: "subtitle", text: "スタンドの上から、蹄の音。通路の蛍光灯が、奥から、順に、落ちる。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "kyakuba", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "窓口の列の端に、新聞を握った客。同じ馬券を、何度も、何度も、見返している。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "kyakuba", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "kyakuba", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "kishu", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "モニターの前に、勝負服の騎手。顔は、ゴーグルの黒。歩幅だけ、馬の蹄の速さで、迫る。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "kishu", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "kishu", visible: false },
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
        { type: "lights", group: "kb", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "場内放送が、「ただいまより、発走です」と、告げる。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "kb", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "kishu", visible: true },
        { type: "move", target: "kishu", to: [0.0, 0.0, 5.0], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "kishu", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "kishu" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "kishu" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "競馬場の払戻窓口",
          text: "「ゴール」\n翌日の最終レースの記録に、一頭だけ、出走名簿にない馬がいた。騎手欄には、あなたの名前が、書かれていた。",
        },
      ],
    })),
  ],
};
