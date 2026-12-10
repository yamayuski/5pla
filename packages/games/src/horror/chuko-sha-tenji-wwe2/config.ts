import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「中古車展示場の試乗」の演出データ。
 * 値札 tag → car1 → desk → keybox の interact 連鎖、zone 発火のヘッドライト、人影 driver / pedestrian、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "chuko-sha-tenji-wwe2",
  title: "中古車展示場の試乗",
  intro: [
    "夜のショールーム。",
    "蛍光灯の唸りと、遠い国道の音。",
  ],
  spawn: { position: [0, 1.6, 0.9], lookAt: [0, 1.3, 7] },
  fog: { color: [0.05, 0.05, 0.06], density: 0.015 },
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
        { type: "subtitle", text: "閉店後のショールーム。試乗の鍵を、鍵箱に戻す。", duration: 5 },
        { type: "objective", text: "値札を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "tag", label: "値札を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "tag" }, volume: 0.6 },
        { type: "subtitle", text: "値札の「修復歴」欄が、全て「あり」。備考に、被害者の、年齢。", duration: 5 },
        { type: "objective", text: "展示車を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "car1", label: "展示車を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "thud", at: { node: "car1" }, volume: 0.6 },
        { type: "subtitle", text: "展示車のボンネットが、まだ、熱い。フロントに、小さな手形が、びっしり。", duration: 5 },
        { type: "objective", text: "事務所を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "desk", label: "事務所を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "buzz", at: { node: "desk" }, volume: 0.6 },
        { type: "subtitle", text: "事務所の売買契約書。購入者欄が、あなたの名前。納車日は、今夜。", duration: 5 },
        { type: "objective", text: "鍵箱を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "keybox", label: "鍵箱を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "rumble", at: { node: "keybox" }, volume: 0.6 },
        { type: "subtitle", text: "鍵箱の鍵が、全部、エンジンを、かけている。キーを、回す音が、重なる。", duration: 5 },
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
        { type: "subtitle", text: "展示車のヘッドライトが、全車、一斉に点く。光が、あなたを、追う。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "driver", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "展示車の運転席に、人影。ハンドルを握ったまま、前を、向いている。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "driver", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "driver", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "pedestrian", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "ショーウィンドウの外から、濡れた歩行者が、ガラスをすり抜ける。ヘッドライトの中で、近づく。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "pedestrian", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "pedestrian", visible: false },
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
        { type: "lights", group: "sh", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "エンジンの空ぶかしが、展示場に、満ちる。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "sh", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "pedestrian", visible: true },
        { type: "move", target: "pedestrian", to: [0.0, 0.0, 5.0], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "pedestrian", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "pedestrian" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "pedestrian" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "中古車展示場の試乗",
          text: "「ご納車、完了しました」\n翌朝、展示場の車が一台、増えていた。ボンネットは熱く、運転席には、あなたの上着が、掛かっていた。",
        },
      ],
    })),
  ],
};
