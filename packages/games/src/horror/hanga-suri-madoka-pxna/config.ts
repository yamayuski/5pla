import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「木版画の摺り」の演出データ。
 * interact 連鎖、zone 発火、人影 hanga-hito / hanga-hito2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "hanga-suri-madoka-pxna",
  title: "木版画の摺り",
  intro: [
    "夜の工房。",
    "墨の匂いが、重い。",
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
        { type: "subtitle", text: "夜の工房。木版を、摺る。", duration: 5 },
        { type: "objective", text: "彫りかけの版木を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "hangi", label: "彫りかけの版木を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "hangi" }, volume: 0.6 },
        { type: "subtitle", text: "摺り上がりの山の絵。前の一枚より、人物が、こちらを、向いている。", duration: 5 },
        { type: "objective", text: "バレンを見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "baren", label: "バレンを見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "thud", at: { node: "baren" }, volume: 0.6 },
        { type: "subtitle", text: "版木の彫り跡が、深くなっている。誰かが、彫り足している。", duration: 5 },
        { type: "objective", text: "摺り上がりの山を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "suri", label: "摺り上がりの山を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "suri" }, volume: 0.6 },
        { type: "subtitle", text: "彫刻刀の刃に、黒い墨。それが、指先に、染み込んでいく。", duration: 5 },
        { type: "objective", text: "彫刻刀を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "chokutou", label: "彫刻刀を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "chokutou" }, volume: 0.6 },
        { type: "subtitle", text: "バレンが、ひとりでに、紙を、擦る。しゅっ、しゅっ。", duration: 5 },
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
        { type: "subtitle", text: "バレンをかける。紙を剥がす。摺り上がった絵の隅に、見覚えのある背中が、あった。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "hanga-hito", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "工房の壁に貼った版画の前、絵と同じ姿勢の、白黒の人影が、立っている。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "hanga-hito", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "hanga-hito", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "hanga-hito2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "壁の版画が、一斉に、剥がれる。白黒の人物が、紙から、立ち上がり、囲んでくる。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "hanga-hito2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "hanga-hito2", visible: false },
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
        { type: "lights", group: "hm", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "工房の戸が、貼られた版画に、覆われて、開かない。絵の人物が、紙から、ずるりと、出る。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "hm", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "hanga-hito2", visible: true },
        { type: "move", target: "hanga-hito2", to: [0.0, 0.0, 4.95], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "hanga-hito2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "hanga-hito2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "hanga-hito2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "木版画の摺り",
          text: "「もう、いちまい」\n翌朝、工房の壁に、新しい版画が、一枚。工房に立つ、あなたの背中が、摺られていた。",
        },
      ],
    })),
  ],
};
