import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「雑居ビルの共用トイレ」の演出データ。
 * 個室 kosshitsu → kagami9 → souji → mado11 の interact 連鎖、zone 発火の水音、人影 shoubensozo / shoubensozo2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "meishi-yuurei-biru-52gk",
  title: "雑居ビルの共用トイレ",
  intro: [
    "深夜の雑居ビル。",
    "蛍光灯が、時々、小さく、点滅する。",
  ],
  spawn: { position: [0, 1.6, 0.9], lookAt: [0, 1.3, 4.5] },
  fog: { color: [0.06, 0.08, 0.05], density: 0.035 },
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
        { type: "subtitle", text: "深夜の雑居ビル。共用トイレで、手を洗う。", duration: 5 },
        { type: "objective", text: "個室のドアを見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "kosshitsu", label: "個室のドアを見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "knock", at: { node: "kosshitsu" }, volume: 0.6 },
        { type: "subtitle", text: "個室のドア。ノックすると、内側から、ノックが、一回多く返る。", duration: 5 },
        { type: "objective", text: "洗面鏡を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "kagami9", label: "洗面鏡を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "buzz", at: { node: "kagami9" }, volume: 0.6 },
        { type: "subtitle", text: "鏡の中の個室は、四つ。振り返ると、三つ。鏡の方に、ドアが一つ、多い。", duration: 5 },
        { type: "objective", text: "用具入れを見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "souji", label: "用具入れを見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "drip", at: { node: "souji" }, volume: 0.6 },
        { type: "subtitle", text: "用具入れの中に、びしょ濡れのモップ。柄の先に、人の髪の毛が、からまっている。", duration: 5 },
        { type: "objective", text: "窓を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "mado11", label: "窓を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "step", at: { node: "mado11" }, volume: 0.6 },
        { type: "subtitle", text: "小窓の外の非常階段を、誰かが、一段ずつ、降りてくる。踊り場ごとに、足音が、止まる。", duration: 5 },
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
        { type: "subtitle", text: "全ての水道が、一斉に、出る。排水口が、低く、唸る。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "shoubensozo", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "一番奥の個室の下に、足が、見える。膝を揃えて、爪先だけが、こちらを向いている。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "shoubensozo", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "shoubensozo", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "shoubensozo2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "個室の扉が全部開き、中から、腕の長い影が、床を這って、ずるずる、出てくる。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "shoubensozo2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "shoubensozo2", visible: false },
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
        { type: "lights", group: "bt", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "四つ目の個室のロックが、ゆっくり、外れる。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "bt", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "shoubensozo2", visible: true },
        { type: "move", target: "shoubensozo2", to: [0.0, 0.0, 5.0], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "shoubensozo2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "shoubensozo2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "shoubensozo2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "雑居ビルの共用トイレ",
          text: "「使用後は水を流してください」\n翌朝、清掃員が見つけた個室の中には、あなたの鞄と、水の流れ続けるトイレだけがあった。",
        },
      ],
    })),
  ],
};
