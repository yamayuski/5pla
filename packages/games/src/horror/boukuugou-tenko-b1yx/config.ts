import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「防空壕の点呼」の演出データ。
 * interact 連鎖、zone 発火、人影 tenkoyaku / tenkoyaku2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "boukuugou-tenko-b1yx",
  title: "防空壕の点呼",
  intro: [
    "裏山の防空壕。",
    "遠くで、土の崩れる音。",
  ],
  spawn: { position: [0, 1.6, 0.9], lookAt: [0, 1.3, 7.0] },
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
        { type: "subtitle", text: "裏山の防空壕。壁の名前を、数える。", duration: 5 },
        { type: "objective", text: "壁の名前を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "namae", label: "壁の名前を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "namae" }, volume: 0.6 },
        { type: "subtitle", text: "壁の名前。十二名のはず。数えると、十三。最後の名前は、爪で、掘られた、新しい字。", duration: 5 },
        { type: "objective", text: "木箱を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "hako6", label: "木箱を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "hako6" }, volume: 0.6 },
        { type: "subtitle", text: "木箱の中に、古い名簿。点呼欄に、全員の返事が、「在」。あなたの欄だけ、空白。", duration: 5 },
        { type: "objective", text: "古い時計を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "tokei", label: "古い時計を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "bell", at: { node: "tokei" }, volume: 0.6 },
        { type: "subtitle", text: "古い時計が、動き出す。針は、逆回り。", duration: 5 },
        { type: "objective", text: "梯子を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "hashigo", label: "梯子を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "rumble", at: { node: "hashigo" }, volume: 0.6 },
        { type: "subtitle", text: "梯子の上の蓋から、土が、ぱらぱらと、降る。上から、誰かが、埋めている。", duration: 5 },
        { type: "objective", text: "" },
        { type: "heartbeat", bpm: 108 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "z1",
      when: { type: "zone", center: [0, 0, 7.0], radius: 2.0 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "土の奥から、「いち」と、声がした。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "tenkoyaku", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "壕の奥に、国防色の人影。名簿を、持ったまま、あなたの名前だけ、何度も、読み上げている。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "tenkoyaku", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "tenkoyaku", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "tenkoyaku2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "壕の全ての壁が、軋む。闇の中から、「はい」と、無数の声。人影が、一斉に、あなたを、指差す。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "tenkoyaku2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "tenkoyaku2", visible: false },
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
        { type: "lights", group: "bk", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "壕の入口が、土で、崩れる。点呼の声が、あなたの番を、数える。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "bk", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "tenkoyaku2", visible: true },
        { type: "move", target: "tenkoyaku2", to: [0.0, 0.0, 6.3], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "tenkoyaku2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "tenkoyaku2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "tenkoyaku2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "防空壕の点呼",
          text: "「十三番、在」\n翌朝、防空壕の入口は崩れていた。掘り返すと、壁に、新しい名前が一つ、刻まれていた。あなたの名前だった。",
        },
      ],
    })),
  ],
};
