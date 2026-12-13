import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「蚊帳の座敷」の演出データ。
 * interact 連鎖、zone 発火、人影 kaya-hito / kaya-hito2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "kaya-zashiki-c8rn-svcs",
  title: "蚊帳の座敷",
  intro: [
    "夏の座敷。",
    "衣擦れの音。",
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
        { type: "subtitle", text: "夏の座敷。蚊帳を、吊る。", duration: 5 },
        { type: "objective", text: "蚊帳を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "kaya", label: "蚊帳を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "kaya" }, volume: 0.6 },
        { type: "subtitle", text: "蚊帳の裾に、白い手の跡。外から、内へ、引き込もうとした形。", duration: 5 },
        { type: "objective", text: "蚊遣り豚を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "kayari", label: "蚊遣り豚を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "breath", at: { node: "kayari" }, volume: 0.6 },
        { type: "subtitle", text: "蚊遣り豚の煙が、まっすぐ、あなたの方へ、流れてくる。", duration: 5 },
        { type: "objective", text: "団扇を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "uchiwa", label: "団扇を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "creak", at: { node: "uchiwa" }, volume: 0.6 },
        { type: "subtitle", text: "団扇が、ひとりでに、扇ぐ。風が、あなたの首筋に、当たる。", duration: 5 },
        { type: "objective", text: "床の間を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "toko", label: "床の間を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "thud", at: { node: "toko" }, volume: 0.6 },
        { type: "subtitle", text: "床の間の掛け軸の人物が、いつのまにか、こちらを、向いている。", duration: 5 },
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
        { type: "subtitle", text: "蚊の羽音が、しない。代わりに、衣擦れの音が、蚊帳の周りを、回っている。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "kaya-hito", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "蚊帳の外、うちわを扇ぐ、人影。蚊帳の薄い布越しに、動かず、こちらを、ずっと、見ている。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "kaya-hito", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "kaya-hito", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "kaya-hito2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "蚊帳が、ばさり、と、めくれ上がる。白い顔が、布の向こうから、鼻先まで、迫った。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "kaya-hito2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "kaya-hito2", visible: false },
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
        { type: "lights", group: "ky", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "座敷の襖が、すべて、すうっと閉まる。蚊帳の周りに、座る影が、ぐるりと、あなたを囲む。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "ky", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "kaya-hito2", visible: true },
        { type: "move", target: "kaya-hito2", to: [0.0, 0.0, 4.95], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "kaya-hito2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "kaya-hito2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "kaya-hito2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "蚊帳の座敷",
          text: "「中に、入れて」\n翌朝、蚊帳の中の布団に、あなたの形の、くぼみ。外には、足跡が、びっしり、残っていた。",
        },
      ],
    })),
  ],
};
