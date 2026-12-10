import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「夜泣きの子守部屋」の演出データ。
 * ベッド beddo → orugoru → bm → yofuku の interact 連鎖、zone 発火の揺れ演出、人影 haha / kageko、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "yonaki-ikuji-e9cf",
  title: "夜泣きの子守部屋",
  intro: [
    "夜の子守部屋。",
    "遠くで、赤ちゃんの、泣き声。",
  ],
  spawn: { position: [0, 1.6, 0.9], lookAt: [0, 1.3, 5] },
  fog: { color: [0.07, 0.065, 0.06], density: 0.015 },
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
        { type: "subtitle", text: "夜勤のベビーシッター。他人の家の子守部屋で、夜泣きを、あやす。", duration: 5 },
        { type: "objective", text: "ベッドを見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "beddo", label: "ベッドを見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "breath", at: { node: "beddo" }, volume: 0.6 },
        { type: "subtitle", text: "ベッドは、空。シーツが、まだ、温かい。泣き声は、部屋の外から。", duration: 5 },
        { type: "objective", text: "オルゴールを見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "orugoru", label: "オルゴールを見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "bell", at: { node: "orugoru" }, volume: 0.6 },
        { type: "subtitle", text: "オルゴールが、勝手に鳴る。曲が、ねんねんころりの、逆再生。", duration: 5 },
        { type: "objective", text: "ベビーモニターを見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "bm", label: "ベビーモニターを見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "static", at: { node: "bm" }, volume: 0.6 },
        { type: "subtitle", text: "ベビーモニターの画面。廊下に、あなたの後ろ姿。抱いているのは、赤ちゃんではなく、あなたの影。", duration: 5 },
        { type: "objective", text: "ダンスを見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "yofuku", label: "ダンスを見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "knock", at: { node: "yofuku" }, volume: 0.6 },
        { type: "subtitle", text: "ダンスの中の服が、全部、小さい。内側から、爪で、扉を掻く音。", duration: 5 },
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
        { type: "subtitle", text: "オルゴールが、止まる。泣き声が、ぴたりと、止み、代わりに、笑い声。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "haha", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "部屋の隅に、母親の影。赤ちゃんを抱く腕の形のまま、腕の中は、空。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "haha", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "haha", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "kageko", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "洋服ダンスの扉が開き、細長い影が、四つん這いで、あやす声を、真似ながら、近づく。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "kageko", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "kageko", visible: false },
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
        { type: "lights", group: "yn", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "部屋の灯りが、ゆりかごのように、揺れる。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "yn", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "kageko", visible: true },
        { type: "move", target: "kageko", to: [0.0, 0.0, 5.0], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "kageko", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "kageko" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "kageko" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "夜泣きの子守部屋",
          text: "「ご利用ありがとうございました」\n翌朝、帰宅した両親は、ベッドで寝ている赤ちゃんを、確認した。その横の、シッターの席に、あなたの上着だけが、残っていた。",
        },
      ],
    })),
  ],
};
