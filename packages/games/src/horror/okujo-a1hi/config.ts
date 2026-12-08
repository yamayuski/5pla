import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「屋上遊園地」の演出データ。
 * 屋上の街灯 group deck、遊具の人影 rider1 / rider2、ステージの着ぐるみ mascot。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "okujo-a1hi",
  title: "屋上遊園地",
  intro: [
    "閉店が決まった百貨店。屋上遊園地の最後の見回りを任された。",
    "もう動かない遊具が、夜の風に揺れている。",
  ],
  spawn: { position: [0, 1.6, 1.0], lookAt: [0, 1.5, 12] },
  fog: { color: [0.04, 0.04, 0.06], density: 0.012 },
  ambient: { intensity: 0.1, color: [0.8, 0.85, 0.9] },
  flashlight: { enabled: true, intensity: 0.9, angleDeg: 38, range: 14, color: [1, 0.96, 0.88] },
  walkSpeed: 0.085,
  droneLevel: 0.05,
  triggers: [
    {
      id: "intro",
      when: { type: "time", at: 1 },
      actions: [
        { type: "sound", sound: "static", at: "player", volume: 0.2 },
        { type: "subtitle", text: "廃業が決まった百貨店。最後の見回りで、屋上遊園地の鍵を開けた。", duration: 5 },
        { type: "objective", text: "屋上を一周して、異常がないか確認する" },
      ],
    },
    {
      id: "rider1",
      when: { type: "time", at: 35 },
      actions: [
        { type: "visible", target: "rider1", visible: true },
        { type: "sound", sound: "giggle", at: { node: "rider1" }, volume: 0.4 },
        { type: "subtitle", text: "端のパンダの乗り物に、小さな人が乗っている。動かない。コインは、入っていない。", duration: 5 },
        { type: "heartbeat", bpm: 78 },
      ],
    },
    {
      id: "rider-away",
      when: { type: "lookAway", target: "rider1", minAngleDeg: 70 },
      requires: ["rider1"],
      actions: [
        { type: "visible", target: "rider1", visible: false },
        { type: "visible", target: "rider2", visible: true },
        { type: "sound", sound: "rattle", at: "behind", volume: 0.5 },
        { type: "subtitle", text: "今度は、別のパンダ。乗り物は、さっきと反対を向いている。", duration: 5 },
      ],
    },
    {
      id: "merry",
      when: { type: "time", at: 100 },
      actions: [
        { type: "sound", sound: "bell", at: "player", volume: 0.5 },
        { type: "subtitle", text: "メリーゴーランドの音楽が、ゆっくり鳴り出した。電気は、とっくに止めたはず。", duration: 5 },
        { type: "heartbeat", bpm: 94 },
        { type: "flicker", duration: 0.5 },
      ],
    },
    {
      id: "dark",
      when: { type: "time", at: 150 },
      actions: [
        { type: "lights", group: "deck", on: false },
        { type: "sound", sound: "slam", at: "behind", volume: 0.8 },
        { type: "shake", intensity: 0.03, duration: 1.5 },
        { type: "subtitle", text: "街灯が全部落ちた。音楽だけが、回っている。出入口の扉が、重い音を立てて閉まった。", duration: 5 },
        { type: "drone", level: 0.28 },
        { type: "flashlight", state: "on" },
        { type: "heartbeat", bpm: 116 },
        { type: "objective", text: "ステージの方を見る" },
      ],
    },
    {
      id: "stage",
      when: { type: "time", at: 180 },
      unless: ["scare-hit", "scare-timeout"],
      actions: [
        { type: "visible", target: "mascot", visible: true },
        { type: "sound", sound: "step", at: { node: "mascot" }, volume: 0.8 },
        { type: "subtitle", text: "ステージの上に、着ぐるみが立っている。……ショーは、終わったはずなのに。", duration: 5 },
        { type: "heartbeat", bpm: 135 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "stage-face",
      when: { type: "after", trigger: "stage", delay: 8 },
      unless: ["scare-hit", "scare-timeout"],
      actions: [
        { type: "face", target: "mascot" },
        { type: "sound", sound: "whisper", at: { node: "mascot" }, volume: 0.7 },
        { type: "subtitle", text: "着ぐるみが、ゆっくり、こちらを向いた。", duration: 5 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "mascot", maxAngleDeg: 22, maxDistance: 24 },
      requiresAny: ["stage"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "mascot" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 322 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "mascot" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "屋上遊園地",
          text: "取り壊しの前日、屋上の乗り物はすべて、出入口の方を向いて、止まっていた。\n着ぐるみの中は、誰も、入っていなかった。",
        },
      ],
    })),
  ],
};
