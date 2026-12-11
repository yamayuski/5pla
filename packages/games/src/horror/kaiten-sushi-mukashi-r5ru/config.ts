import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「回転寿司の閉店後レーン」の演出データ。
 * レーン lane10 → shoyu5 → tablet3 → case9 の interact 連鎖、zone 発火の皿の集合、人影 kyaku3 / itamae、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "kaiten-sushi-mukashi-r5ru",
  title: "回転寿司の閉店後レーン",
  intro: [
    "閉店後の回転寿司店。",
    "レーンの回る音と、冷蔵庫の唸り。",
  ],
  spawn: { position: [0, 1.6, 0.9], lookAt: [0, 1.3, 5] },
  fog: { color: [0.09, 0.05, 0.04], density: 0.025 },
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
        { type: "subtitle", text: "閉店後の回転寿司店。レーンを回収する。", duration: 5 },
        { type: "objective", text: "レーンを見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "lane10", label: "レーンを見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "rumble", at: { node: "lane10" }, volume: 0.6 },
        { type: "subtitle", text: "止めたはずのレーンが、動く。流れてくる皿は、蓋をした、一皿だけ。", duration: 5 },
        { type: "objective", text: "醤油差しを見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "shoyu5", label: "醤油差しを見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "drip", at: { node: "shoyu5" }, volume: 0.6 },
        { type: "subtitle", text: "醤油の瓶が、傾いている。垂れた醤油が、床に文字を書く。「たべて」。", duration: 5 },
        { type: "objective", text: "注文タブレットを見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "tablet3", label: "注文タブレットを見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "buzz", at: { node: "tablet3" }, volume: 0.6 },
        { type: "subtitle", text: "注文履歴。あなたの席番号で、深夜に、「人間　一人前」が、注文されている。", duration: 5 },
        { type: "objective", text: "ショーケースを見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "case9", label: "ショーケースを見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "case9" }, volume: 0.6 },
        { type: "subtitle", text: "ケースの中の、ネタの目が、全部、あなたの方を向く。包丁の研ぐ音が、奥から、聞こえる。", duration: 5 },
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
        { type: "subtitle", text: "全てのレーンが、一斉に、動き出す。皿が、あなたの席に、向かって、集まる。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "kyaku3", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "カウンター席の端に、客の影。皿を重ねながら、無言で、レーンの流れを、目で追っている。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "kyaku3", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "kyaku3", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "itamae", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "ショーケースの奥の暗がりから、ねじり鉢巻の影が、包丁を、引きずって、近づく。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "itamae", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "itamae", visible: false },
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
        { type: "lights", group: "ks", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "包丁を研ぐ音が、止まる。奥から、足音が、近づく。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "ks", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "itamae", visible: true },
        { type: "move", target: "itamae", to: [0.0, 0.0, 5.0], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "itamae", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "itamae" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "itamae" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "回転寿司の閉店後レーン",
          text: "「本日の最後の一皿」\n翌朝、回収された最後の皿の蓋の下には、あなたの名札が、載っていた。レーンは、止まったままだった。",
        },
      ],
    })),
  ],
};
