import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「部室棟の鍵当番」の演出データ。
 * 鍵束 keys / 部室の扉 club-a/b/c の interact 連鎖、人影 member / captain、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "bushitsu-to-c3gi",
  title: "部室棟の鍵当番",
  intro: [
    "大会前夜の部室棟の廊下。",
    "窓の外は、もう、真っ暗だ。",
  ],
  spawn: { position: [0, 1.6, 1.2], lookAt: [0, 1.4, 10] },
  fog: { color: [0.06, 0.06, 0.06], density: 0.012 },
  ambient: { intensity: 0.2, color: [0.8, 0.85, 0.9] },
  flashlight: { enabled: true, intensity: 0.9, angleDeg: 38, range: 14, color: [1, 0.96, 0.88] },
  walkSpeed: 0.085,
  droneLevel: 0.05,
  triggers: [
    {
      id: "intro",
      when: { type: "time", at: 1 },
      actions: [
        { type: "sound", sound: "chime", at: "player", volume: 0.3 },
        { type: "subtitle", text: "大会前夜の部室棟。当番として、各部室の鍵を確かめて、施錠して回る。", duration: 5 },
        { type: "objective", text: "鍵束を取る" },
      ],
    },
    {
      id: "k1",
      when: { type: "interact", target: "keys", label: "鍵束を取る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "keys" }, volume: 0.5 },
        { type: "subtitle", text: "鍵は、七本。部室は、三つ。余った四本に、見覚えのない部の名札。", duration: 5 },
        { type: "objective", text: "部室を施錠する" },
        { type: "heartbeat", bpm: 74 },
      ],
    },
    {
      id: "c1",
      when: { type: "interact", target: "club-a", label: "野球部の部室を施錠する", maxDistance: 3 },
      requires: ["k1"],
      actions: [
        { type: "sound", sound: "knock", at: { node: "club-a" }, volume: 0.6 },
        { type: "subtitle", text: "鍵を回すと、部屋の中から、「ワン、ツー」と、掛け声が一人ぶん、聞こえた。", duration: 5 },
        { type: "objective", text: "次の部室へ" },
        { type: "heartbeat", bpm: 82 },
      ],
    },
    {
      id: "c2",
      when: { type: "interact", target: "club-b", label: "剣道部の部室を施錠する", maxDistance: 3 },
      requires: ["c1"],
      actions: [
        { type: "sound", sound: "thud", at: { node: "club-b" }, volume: 0.6 },
        { type: "subtitle", text: "こちらからも、掛け声。二人ぶん。扉の内側から、ドンと、押された。", duration: 5 },
        { type: "flicker", duration: 0.4 },
        { type: "heartbeat", bpm: 92 },
      ],
    },
    {
      id: "m1",
      when: { type: "time", at: 98 },
      actions: [
        { type: "visible", target: "member", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "廊下の扉の前に、ユニフォーム姿の人。扉に、額をつけて、立っている。", duration: 4 },
        { type: "heartbeat", bpm: 94 },
      ],
    },
    {
      id: "m1-gone",
      when: { type: "lookAway", target: "member", minAngleDeg: 70 },
      requires: ["m1"],
      actions: [
        { type: "visible", target: "member", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "c3",
      when: { type: "interact", target: "club-c", label: "放送部の部室を施錠する", maxDistance: 3 },
      requires: ["c2"],
      actions: [
        { type: "sound", sound: "static", at: { node: "club-c" }, volume: 0.7 },
        { type: "subtitle", text: "放送部の中から、校内放送。「これより、全員、点呼」。あなたの名前が、呼ばれた。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
        { type: "flicker", duration: 0.5 },
      ],
    },
    {
      id: "ca1",
      when: { type: "time", at: 140 },
      actions: [
        { type: "visible", target: "captain", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "廊下の奥に、キャプテンマークの人影。号令を、かけている。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "ca1-gone",
      when: { type: "lookAway", target: "captain", minAngleDeg: 70 },
      requires: ["ca1"],
      actions: [
        { type: "visible", target: "captain", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.5 },
      ],
    },
    {
      id: "lock",
      when: { type: "time", at: 168 },
      actions: [
        { type: "door", door: "exit-door", state: "lock" },
        { type: "sound", sound: "slam", at: { node: "exit-door" }, volume: 0.8 },
        { type: "shake", intensity: 0.05, duration: 1.5 },
        { type: "lights", group: "hall", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "全部室の扉が、内側から、一斉に開いた。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "hall", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "captain", visible: true },
        { type: "move", target: "captain", to: [0, 0, 8], duration: 7 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "captain", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "captain" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "captain" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "部室棟の鍵当番",
          text: "「全員、揃ったな」\n翌朝、部室棟の施錠簿の最後の行には、あなたの名前と、廃部の日付が、記されていた。",
        },
      ],
    })),
  ],
};
