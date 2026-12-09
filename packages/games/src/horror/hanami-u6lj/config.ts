import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「夜桜の席」の演出データ。
 * ぼんぼり group lantern、月明かり group moon、紙コップ看板 cup1〜5（interact）、人影 sit1〜5 / host。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "hanami-u6lj",
  title: "夜桜の席",
  intro: [
    "会社の花見の場所取り。夜の桜並木に、ブルーシートを広げた。",
    "同僚が来るまで、ひとりで待つ。",
  ],
  spawn: { position: [0, 1.6, 1.0], lookAt: [0, 1.4, 14] },
  fog: { color: [0.04, 0.03, 0.05], density: 0.012 },
  ambient: { intensity: 0.1, color: [0.8, 0.7, 0.9] },
  flashlight: { enabled: true, intensity: 0.9, angleDeg: 38, range: 14, color: [1, 0.96, 0.88] },
  walkSpeed: 0.085,
  droneLevel: 0.05,
  triggers: [
    {
      id: "intro",
      when: { type: "time", at: 1 },
      actions: [
        { type: "sound", sound: "whisper", at: "player", volume: 0.15 },
        { type: "subtitle", text: "会社の花見の場所取り。夜桜の下に、ブルーシートを広げて、待つ。", duration: 5 },
        { type: "objective", text: "紙コップを並べて、席を整える" },
      ],
    },
    {
      id: "c1",
      when: { type: "interact", target: "cup1", label: "紙コップを置く", maxDistance: 3 },
      actions: [
        { type: "sound", sound: "thud", at: "player", volume: 0.3 },
        { type: "subtitle", text: "一つ目。……風が止まった。桜の花びらだけが、落ちてくる。", duration: 5 },
        { type: "heartbeat", bpm: 70 },
      ],
    },
    {
      id: "c2",
      when: { type: "interact", target: "cup2", label: "紙コップを置く", maxDistance: 3 },
      requires: ["c1"],
      actions: [
        { type: "sound", sound: "thud", at: "player", volume: 0.3 },
        { type: "visible", target: "sit1", visible: true },
        { type: "subtitle", text: "二つ目を置いた。輪の向こうに、誰か、座っている。……注いだ覚えのない酒が、紙コップに満ちている。", duration: 5 },
        { type: "heartbeat", bpm: 80 },
      ],
    },
    {
      id: "sit1-gone",
      when: { type: "lookAway", target: "sit1", minAngleDeg: 65 },
      requires: ["c2"],
      actions: [
        { type: "visible", target: "sit1", visible: false },
        { type: "visible", target: "sit2", visible: true },
        { type: "sound", sound: "step", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "人影が、一つ、増えた。ブルーシートが、少し、広がっている。", duration: 5 },
      ],
    },
    {
      id: "auto-c",
      when: { type: "time", at: 70 },
      unless: ["c2"],
      actions: [
        { type: "visible", target: "sit1", visible: true },
        { type: "subtitle", text: "ブルーシートの端に、人が座っている。誘っても、いないのに。", duration: 5 },
        { type: "heartbeat", bpm: 76 },
      ],
    },
    {
      id: "c3",
      when: { type: "interact", target: "cup3", label: "紙コップを置く", maxDistance: 3 },
      requires: ["c2"],
      actions: [
        { type: "sound", sound: "thud", at: "player", volume: 0.3 },
        { type: "visible", target: "sit3", visible: true },
        { type: "visible", target: "sit4", visible: true },
        { type: "sound", sound: "giggle", at: "behind", volume: 0.5 },
        { type: "subtitle", text: "三つ目。笑い声。……酔った客の、笑い声が、桜の木の上から、降ってくる。", duration: 5 },
        { type: "heartbeat", bpm: 96 },
      ],
    },
    {
      id: "c4",
      when: { type: "interact", target: "cup4", label: "紙コップを置く", maxDistance: 3 },
      requires: ["c3"],
      actions: [
        { type: "sound", sound: "thud", at: "player", volume: 0.3 },
        { type: "lights", group: "lantern", on: false },
        { type: "flicker", duration: 0.6 },
        { type: "sound", sound: "slam", at: "behind", volume: 0.7 },
        { type: "subtitle", text: "四つ目。ぼんぼりが、一斉に、消えた。月明かりだけが、輪の中を、照らす。", duration: 5 },
        { type: "drone", level: 0.28 },
        { type: "flashlight", state: "on" },
        { type: "heartbeat", bpm: 112 },
        { type: "lights", group: "moon", on: true },
        { type: "visible", target: "sit5", visible: true },
      ],
    },
    {
      id: "auto-dark",
      when: { type: "time", at: 150 },
      unless: ["c4"],
      actions: [
        { type: "lights", group: "lantern", on: false },
        { type: "lights", group: "moon", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "sound", sound: "giggle", at: "behind", volume: 0.7 },
        { type: "visible", target: "sit5", visible: true },
        { type: "subtitle", text: "ぼんぼりの灯りが、一斉に、消えた。", duration: 5 },
        { type: "drone", level: 0.28 },
        { type: "flashlight", state: "on" },
        { type: "heartbeat", bpm: 106 },
      ],
    },
    {
      id: "c5",
      when: { type: "interact", target: "cup5", label: "最後の紙コップを置く", maxDistance: 3 },
      requiresAny: ["c4", "auto-dark"],
      unless: SCARES,
      actions: [
        { type: "visible", target: "host", visible: true },
        { type: "face", target: "host" },
        { type: "face", target: "sit1" },
        { type: "face", target: "sit2" },
        { type: "face", target: "sit3" },
        { type: "face", target: "sit4" },
        { type: "face", target: "sit5" },
        { type: "sound", sound: "whisper", at: { node: "host" }, volume: 0.8 },
        { type: "heartbeat", bpm: 140 },
        { type: "objective", text: "" },
        { type: "subtitle", text: "全員が、こちらを向いた。桜の幹の陰から、幹事が、現れる。「乾杯、しましょう」", duration: 5 },
      ],
    },
    {
      id: "c5-auto",
      when: { type: "time", at: 205 },
      unless: ["c5", "scare-hit", "scare-timeout"],
      actions: [
        { type: "visible", target: "host", visible: true },
        { type: "face", target: "host" },
        { type: "heartbeat", bpm: 140 },
        { type: "objective", text: "" },
        { type: "subtitle", text: "輪の全員が、こちらを向いている。幹事が、立ち上がる。", duration: 5 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "host", maxAngleDeg: 22, maxDistance: 14 },
      requiresAny: ["c5", "c5-auto"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "host" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 322 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "host" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "夜桜の席",
          text: "翌朝、公園の管理人は、桜の木の下の、ブルーシートに、五つの紙コップが、並んでいるのを見つけた。\nどれも、満ちたまま、冷えていなかった。",
        },
      ],
    })),
  ],
};
