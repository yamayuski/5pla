import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「席取りのブルーシート」の演出データ。
 * 提灯 group lantern、四隅の石 rock-1〜4、人影 p1〜p3。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "yozakura-406z",
  title: "席取りのブルーシート",
  intro: [
    "夜桜の下で、会社の花見の場所取りをする。",
    "朝まで、ここでシートを守る。",
  ],
  spawn: { position: [0, 1.6, 1.0], lookAt: [0, 1.5, 14] },
  fog: { color: [0.04, 0.04, 0.06], density: 0.012 },
  ambient: { intensity: 0.2, color: [0.8, 0.85, 0.9] },
  flashlight: { enabled: false, intensity: 0.9, angleDeg: 38, range: 14, color: [1, 0.96, 0.88] },
  walkSpeed: 0.085,
  droneLevel: 0.05,
  triggers: [
    {
      id: "intro",
      when: { type: "time", at: 1 },
      actions: [
        { type: "sound", sound: "chime", at: "player", volume: 0.2 },
        { type: "subtitle", text: "夜桜の下で、会社の花見の場所取り。シートは、もう広げてある。", duration: 5 },
        { type: "objective", text: "四隅の石を確かめる（E）" },
      ],
    },
    {
      id: "r1",
      when: { type: "interact", target: "rock-1", label: "石を押さえる", maxDistance: 3 },
      actions: [
        { type: "sound", sound: "thud", at: { node: "rock-1" }, volume: 0.4 },
        { type: "visible", target: "p1", visible: true },
        { type: "subtitle", text: "一隅を押さえると、隣の桜の下に、青いシートの上に座る人影が一つ。", duration: 5 },
        { type: "heartbeat", bpm: 74 },
      ],
    },
    {
      id: "p1-gone",
      when: { type: "lookAway", target: "p1", minAngleDeg: 65 },
      requires: ["r1"],
      actions: [
        { type: "visible", target: "p1", visible: false },
        { type: "sound", sound: "step", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "r2",
      when: { type: "interact", target: "rock-2", label: "石を押さえる", maxDistance: 3 },
      requires: ["r1"],
      actions: [
        { type: "sound", sound: "thud", at: { node: "rock-2" }, volume: 0.4 },
        { type: "visible", target: "p2", visible: true },
        { type: "visible", target: "p1", visible: true },
        { type: "subtitle", text: "二隅目。人影が二つ。どちらも、こちらを向いて、座っている。", duration: 5 },
        { type: "heartbeat", bpm: 86 },
      ],
    },
    {
      id: "note",
      when: { type: "interact", target: "note", label: "メモを見る", maxDistance: 3 },
      requires: ["r1"],
      actions: [
        { type: "subtitle", text: "『営業部　花見　参加予定　十二名』。……席が足りないと思っていたが、すでに、満席だ。", duration: 5 },
      ],
    },
    {
      id: "move",
      when: { type: "lookAway", target: "p2", minAngleDeg: 65 },
      requires: ["r2"],
      actions: [
        { type: "move", target: "p1", to: [-2.5, 0, 13], duration: 4 },
        { type: "move", target: "p2", to: [2.5, 0, 15], duration: 4 },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "r3",
      when: { type: "interact", target: "rock-3", label: "石を押さえる", maxDistance: 3 },
      requires: ["r2"],
      actions: [
        { type: "sound", sound: "thud", at: { node: "rock-3" }, volume: 0.4 },
        { type: "visible", target: "p3", visible: true },
        { type: "lights", group: "lantern", on: false },
        { type: "flicker", duration: 0.5 },
        { type: "drone", level: 0.3 },
        { type: "subtitle", text: "三隅目。提灯が、いっせいに消えた。花びらが、真横に降っている。", duration: 5 },
        { type: "heartbeat", bpm: 100 },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "r3", delay: 4 },
      actions: [
        { type: "lights", group: "lantern", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "subtitle", text: "提灯が戻った。シートの周りを、人影が三つ、囲んで座っている。", duration: 5 },
        { type: "heartbeat", bpm: 115 },
      ],
    },
    {
      id: "r4",
      when: { type: "interact", target: "rock-4", label: "最後の石を押さえる", maxDistance: 3 },
      requires: ["r3"],
      unless: SCARES,
      actions: [
        { type: "sound", sound: "thud", at: { node: "rock-4" }, volume: 0.9 },
        { type: "move", target: "p1", to: [-1.6, 0, 13.2], duration: 0.8 },
        { type: "move", target: "p3", to: [1.6, 0, 14.4], duration: 0.8 },
        { type: "heartbeat", bpm: 142 },
        { type: "objective", text: "" },
        { type: "subtitle", text: "四隅が揃った瞬間、人影が、いっせいに、あなたに顔を向けた。", duration: 5 },
      ],
    },
    {
      id: "auto",
      when: { type: "after", trigger: "r3", delay: 36 },
      unless: ["r4", "scare-hit", "scare-timeout"],
      actions: [
        { type: "move", target: "p1", to: [-1.6, 0, 13.2], duration: 1.5 },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.9 },
        { type: "heartbeat", bpm: 142 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "p1", maxAngleDeg: 25, maxDistance: 14 },
      requiresAny: ["r4", "auto"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "p1" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 330 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "p1" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "席取りのブルーシート",
          text: "翌朝、同僚たちが来ると、桜の下には、ブルーシートが、十二枚、きれいに並んでいた。\nどれも、誰かの体温が、まだ残っていた。",
        },
      ],
    })),
  ],
};
