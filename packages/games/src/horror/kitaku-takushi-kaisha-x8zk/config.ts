import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「個人タクシーの営業所」の演出データ。
 * interact 連鎖、zone 発火、人影 taku-kyaku / taku-kyaku2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "kitaku-takushi-kaisha-x8zk",
  title: "個人タクシーの営業所",
  intro: [
    "夜の営業所。",
    "無線の、ノイズ。",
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
        { type: "subtitle", text: "夜の営業所。点呼を、受ける。", duration: 5 },
        { type: "objective", text: "無線機を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "musenki", label: "無線機を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "knock", at: { node: "musenki" }, volume: 0.6 },
        { type: "subtitle", text: "日報に、五号車の売上。昨夜の日付。金額欄は、空。「お代は、あとで」。", duration: 5 },
        { type: "objective", text: "日報を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "nippou", label: "日報を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "drip", at: { node: "nippou" }, volume: 0.6 },
        { type: "subtitle", text: "鍵箱の五番の鍵が、ない。鍵箱の中が、濡れている。", duration: 5 },
        { type: "objective", text: "鍵箱を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "kagibako", label: "鍵箱を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "thud", at: { node: "kagibako" }, volume: 0.6 },
        { type: "subtitle", text: "配車盤の五号車の札が、「回送」から、「実車」に、ひっくり返る。", duration: 5 },
        { type: "objective", text: "配車盤を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "haisha", label: "配車盤を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "chime", at: { node: "haisha" }, volume: 0.6 },
        { type: "subtitle", text: "窓の外で、メーターの音。ちん、ちん、と、料金が、上がっていく。", duration: 5 },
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
        { type: "subtitle", text: "無線に、雑音混じりの、声。「五号車、お客様、お待ちです」。五号車は、駐車場の、隅。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "taku-kyaku", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "窓の外、廃車の五号車の後部座席に、客が、座っている。ずっと、こちらを、見ている。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "taku-kyaku", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "taku-kyaku", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "taku-kyaku2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "五号車のドアが、開く。後部座席から、顔のない客が、這い出し、あなたの前に、乗り込んでくる。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "taku-kyaku2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "taku-kyaku2", visible: false },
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
        { type: "lights", group: "tk", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "営業所の戸が、開かなくなる。五号車のヘッドライトが、事務所を、まっすぐ、照らす。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "tk", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "taku-kyaku2", visible: true },
        { type: "move", target: "taku-kyaku2", to: [0.0, 0.0, 4.95], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "taku-kyaku2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "taku-kyaku2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "taku-kyaku2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "個人タクシーの営業所",
          text: "「おのせ、ください」\n翌朝、五号車のメーターには、運賃が、一件。行き先は、「あなたの家」。後部座席は、濡れていた。",
        },
      ],
    })),
  ],
};
