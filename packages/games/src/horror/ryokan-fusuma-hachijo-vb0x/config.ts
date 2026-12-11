import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「旅館の襖の奥の八畳間」の演出データ。
 * interact 連鎖、zone 発火、人影 nakai / nakai2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "ryokan-fusuma-hachijo-vb0x",
  title: "旅館の襖の奥の八畳間",
  intro: [
    "古い旅館の客室。",
    "遠くで、柱時計の音。",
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
        { type: "subtitle", text: "古い旅館の夜。襖の奥を、確かめる。", duration: 5 },
        { type: "objective", text: "襖を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "fusuma", label: "襖を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "creak", at: { node: "fusuma" }, volume: 0.6 },
        { type: "subtitle", text: "襖を開ける。同じ八畳間。座卓の上の湯呑みが、一つ、増えている。", duration: 5 },
        { type: "objective", text: "座卓を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "zataku", label: "座卓を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "zataku" }, volume: 0.6 },
        { type: "subtitle", text: "掛軸の絵が、変わっている。描かれているのは、この部屋と、背を向けた、あなた。", duration: 5 },
        { type: "objective", text: "掛軸を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "kakejiku", label: "掛軸を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "breath", at: { node: "kakejiku" }, volume: 0.6 },
        { type: "subtitle", text: "布団が、敷かれている。人の形に、膨らんで、寝息を、立てている。", duration: 5 },
        { type: "objective", text: "布団を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "futon", label: "布団を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "thud", at: { node: "futon" }, volume: 0.6 },
        { type: "subtitle", text: "襖を、もう一度、開ける。同じ部屋。座卓の前に、さっきの自分が、座っている。", duration: 5 },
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
        { type: "subtitle", text: "襖の向こうで、畳を擦る音。誰かが、座り直した。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "nakai", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "部屋の隅に、仲居の人影。正座したまま、背を向け、畳の目を、一つずつ、数えている。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "nakai", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "nakai", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "nakai2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "全ての襖が、一斉に開く。同じ部屋が、無限に続き、奥の全員が、一斉に、振り返る。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "nakai2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "nakai2", visible: false },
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
        { type: "lights", group: "ry", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "全ての襖が、背後で、すう、と閉じる。出口が、どちらか、わからなくなる。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "ry", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "nakai2", visible: true },
        { type: "move", target: "nakai2", to: [0.0, 0.0, 4.95], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "nakai2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "nakai2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "nakai2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "旅館の襖の奥の八畳間",
          text: "「お客様、お部屋を、お間違えです」\n翌朝、旅館の女将は、同じ八畳間が、一つ増えているのに、気づいた。座卓に、あなたの湯呑みが、一つ、置かれていた。",
        },
      ],
    })),
  ],
};
