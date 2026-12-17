import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「夜間保育のお迎え」の演出データ。
 * interact 連鎖、zone 発火、人影 yh-hito / yh-hito2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "yakan-hoikuen-z8-j823",
  title: "夜間保育のお迎え",
  intro: [
    "夜の保育園。",
    "小さな寝息、時計の音。",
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
        { type: "subtitle", text: "夜間保育園へ、子供を迎えに行く。", duration: 5 },
        { type: "objective", text: "靴箱を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "kutsubako", label: "靴箱を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "kutsubako" }, volume: 0.6 },
        { type: "subtitle", text: "おもちゃ棚の積み木が、勝手に、崩れる。", duration: 5 },
        { type: "objective", text: "おもちゃ棚を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "omocha", label: "おもちゃ棚を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "whisper", at: { node: "omocha" }, volume: 0.6 },
        { type: "subtitle", text: "連絡帳の今日の欄。「ずっと、待っていました」", duration: 5 },
        { type: "objective", text: "連絡帳を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "renraku", label: "連絡帳を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "breath", at: { node: "renraku" }, volume: 0.6 },
        { type: "subtitle", text: "昼寝布団の盛り上がりが、寝返りを打つ。", duration: 5 },
        { type: "objective", text: "昼寝布団を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "futon", label: "昼寝布団を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "giggle", at: { node: "futon" }, volume: 0.6 },
        { type: "subtitle", text: "壁のお絵かき。描かれた人物は、全部、あなた。", duration: 5 },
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
        { type: "subtitle", text: "靴箱の名札に、あなたの苗字。靴は、とても小さい。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "yh-hito", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "保育室の奥、小さな背中。壁を向いて、立っている。先生は、いない。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "yh-hito", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "yh-hito", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "yh-hito2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "小さな影が振り向く。顔のない顔が、あなたの脚に、しがみつく。「パパ、おそい」", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "yh-hito2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "yh-hito2", visible: false },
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
        { type: "lights", group: "yh", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "玄関が閉まり、保育室の灯が、一つ、消える。小さな手が、あなたの手を、握る。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "yh", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "yh-hito2", visible: true },
        { type: "move", target: "yh-hito2", to: [0.0, 0.0, 4.5], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "yh-hito2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "yh-hito2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "yh-hito2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "夜間保育のお迎え",
          text: "「かえろう」\n翌朝、保育士が、夜勤の記録に、一名超過の印を見つける。靴箱の小さな靴は、泥で、汚れていた。",
        },
      ],
    })),
  ],
};
