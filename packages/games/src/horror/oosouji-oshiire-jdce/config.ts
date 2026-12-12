import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「大掃除の押入れ」の演出データ。
 * interact 連鎖、zone 発火、人影 oshiire-kage / oshiire-kage2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "oosouji-oshiire-jdce",
  title: "大掃除の押入れ",
  intro: [
    "年の瀬の和室。",
    "押入れの奥で、衣擦れ。",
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
        { type: "subtitle", text: "年の瀬。祖母の家の押入れを、片付ける。", duration: 5 },
        { type: "objective", text: "押入れを見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "oshiire", label: "押入れを見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "oshiire" }, volume: 0.6 },
        { type: "subtitle", text: "箱の写真。全て、あなたが、写っている。背景は、見覚えのない、この家の、押入れの中。", duration: 5 },
        { type: "objective", text: "段ボールを見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "danbo", label: "段ボールを見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "thud", at: { node: "danbo" }, volume: 0.6 },
        { type: "subtitle", text: "箪笥の引き出しが、一つ、勝手に、開く。中に、あなたの、乳歯。名前入り。", duration: 5 },
        { type: "objective", text: "古い箪笥を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "tansu", label: "古い箪笥を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "tansu" }, volume: 0.6 },
        { type: "subtitle", text: "カレンダーの明日の日付が、赤く、丸で囲まれている。「迎えに、いきます」。", duration: 5 },
        { type: "objective", text: "卓上カレンダーを見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "calendar2", label: "卓上カレンダーを見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "knock", at: { node: "calendar2" }, volume: 0.6 },
        { type: "subtitle", text: "襖の向こうで、とん、とん、と、押入れの板を、内側から、叩く音。", duration: 5 },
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
        { type: "subtitle", text: "押入れの奥の、箱を、引き出す。中で、何かが、からん、と、転がった。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "oshiire-kage", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "押入れの襖の隙間から、覗く、白い顔。小さく、にたりと、笑って、襖を、一枚ずつ、開けていく。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "oshiire-kage", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "oshiire-kage", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "oshiire-kage2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "全ての襖が、一斉に、開く。押入れの中に、びっしり、詰まった、無数の同じ顔が、あなたを、見る。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "oshiire-kage2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "oshiire-kage2", visible: false },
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
        { type: "lights", group: "os", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "和室の襖が、全て、閉まる。押入れの襖だけが、じり、と、開いていく。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "os", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "oshiire-kage2", visible: true },
        { type: "move", target: "oshiire-kage2", to: [0.0, 0.0, 5.4], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "oshiire-kage2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "oshiire-kage2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "oshiire-kage2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "大掃除の押入れ",
          text: "「みつけた」\n翌朝、押入れの奥には、あなたの、子供の頃の服を着た、小さな足跡が、残っていた。",
        },
      ],
    })),
  ],
};
