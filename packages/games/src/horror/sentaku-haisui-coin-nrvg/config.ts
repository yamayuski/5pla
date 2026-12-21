import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「古い下宿の共同洗濯機」の演出データ。
 * interact 連鎖、zone 発火、人影 kanrinin / kanrinin2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "sentaku-haisui-coin-nrvg",
  title: "古い下宿の共同洗濯機",
  intro: [
    "古い下宿の洗濯場。",
    "遠くで、洗濯機の、回る音。",
  ],
  spawn: { position: [0, 1.6, 0.9], lookAt: [0, 1.3, 5.0] },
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
        { type: "subtitle", text: "古い下宿の夜。共同洗濯機を、回す。", duration: 5 },
        { type: "objective", text: "洗濯機を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "senta", label: "洗濯機を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "senta" }, volume: 0.6 },
        { type: "subtitle", text: "洗濯槽に、見知らぬ服。持ち主の名札は、全員、同じ苗字。あなたと、同じ。", duration: 5 },
        { type: "objective", text: "洗剤棚を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "senzai", label: "洗剤棚を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "senzai" }, volume: 0.6 },
        { type: "subtitle", text: "洗剤棚の洗剤が、全て、空。代わりに、髪の毛が、詰まっている。", duration: 5 },
        { type: "objective", text: "物干し竿を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "sao2", label: "物干し竿を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "drip", at: { node: "sao2" }, volume: 0.6 },
        { type: "subtitle", text: "物干し竿に、濡れた服が、増えている。滴る水が、足元に、水たまりを、作る。", duration: 5 },
        { type: "objective", text: "掲示板を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "keiji", label: "掲示板を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "keiji" }, volume: 0.6 },
        { type: "subtitle", text: "掲示板の入居者名簿。全員の名前が、斜線で、消されている。あなた以外。", duration: 5 },
        { type: "objective", text: "" },
        { type: "heartbeat", bpm: 108 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "z1",
      when: { type: "zone", center: [0, 0, 5.0], radius: 2.0 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "洗濯槽が、ごう、と回る。水が、勝手に、溜まっていく。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "kanrinin", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "物干し竿の下に、割烹着の老人。濡れた服の山を、抱え、洗濯槽の中を、覗き込んでいる。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "kanrinin", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "kanrinin", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "kanrinin2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "洗濯機の全ての蓋が、一斉に開く。服が、人の形に、膨らみ、這い出してくる。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "kanrinin2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "kanrinin2", visible: false },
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
        { type: "lights", group: "sn", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "洗濯機が、全て、同時に、回り出す。脱水の唸りが、床を、震わせる。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "sn", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "kanrinin2", visible: true },
        { type: "move", target: "kanrinin2", to: [0.0, 0.0, 4.5], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "kanrinin2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "kanrinin2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "kanrinin2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "古い下宿の共同洗濯機",
          text: "「お洗濯、終わりました」\n翌朝、洗濯槽に、あなたの服が、きれいに畳まれて、入っていた。中身は、空だった。",
        },
      ],
    })),
  ],
};
