import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「水槽の裏の通路」の演出データ。
 * interact 連鎖、zone 発火、人影 sz-hito / sz-hito2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "suizo-b-d6wv",
  title: "水槽の裏の通路",
  intro: [
    "夜の水族館のバックヤード。",
    "ポンプの脈動、水の揺れる低音。",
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
        { type: "subtitle", text: "夜間の給餌当番。水槽の裏へ、一人で、入る。", duration: 5 },
        { type: "objective", text: "餌の冷凍庫を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "reito", label: "餌の冷凍庫を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "knock", at: { node: "reito" }, volume: 0.6 },
        { type: "subtitle", text: "冷凍庫の中から、こつこつ、叩く音がする。", duration: 5 },
        { type: "objective", text: "水質の計器を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "keiki", label: "水質の計器を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "buzz", at: { node: "keiki" }, volume: 0.6 },
        { type: "subtitle", text: "計器の針が、ぶるぶる、振れる。", duration: 5 },
        { type: "objective", text: "長靴の棚を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "nagagutsu", label: "長靴の棚を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "drip", at: { node: "nagagutsu" }, volume: 0.6 },
        { type: "subtitle", text: "長靴の中から、水が、あふれる。", duration: 5 },
        { type: "objective", text: "水槽の覗き窓を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "mado", label: "水槽の覗き窓を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "breath", at: { node: "mado" }, volume: 0.6 },
        { type: "subtitle", text: "覗き窓の向こうの魚が、一匹残らず、振り向く。", duration: 5 },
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
        { type: "subtitle", text: "計器の水位が、頭の上、天井の高さを、指している。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "sz-hito", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "覗き窓の前。濡れた飼育員の人影が、水槽に、顔を押し付けたまま、水の中の何かと、見つめあっている。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "sz-hito", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "sz-hito", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "sz-hito2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "ガラスが砕け、水と、飼育員の人影が、一緒に、通路を、押し寄せて、あなたを呑み込む。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "sz-hito2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "sz-hito2", visible: false },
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
        { type: "lights", group: "sz", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "関係者口が、水圧で、動かない。通路の床に、水が、満ちはじめる。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "sz", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "sz-hito2", visible: true },
        { type: "move", target: "sz-hito2", to: [0.0, 0.0, 5.4], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "sz-hito2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "sz-hito2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "sz-hito2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "水槽の裏の通路",
          text: "「給餌の時間です」\n翌朝、大水槽に、新しい展示。名札には、飼育員の名前と、あなたの名前。",
        },
      ],
    })),
  ],
};
