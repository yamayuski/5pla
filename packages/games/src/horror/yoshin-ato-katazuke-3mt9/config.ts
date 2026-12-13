import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「余震の夜の片づけ」の演出データ。
 * interact 連鎖、zone 発火、人影 yoshin-hito / yoshin-hito2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "yoshin-ato-katazuke-3mt9",
  title: "余震の夜の片づけ",
  intro: [
    "地震の翌日。",
    "床が、軋む。",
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
        { type: "subtitle", text: "地震の翌日。傾いた家の、片づけをする。", duration: 5 },
        { type: "objective", text: "倒れた本棚を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "hondana", label: "倒れた本棚を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "hondana" }, volume: 0.6 },
        { type: "subtitle", text: "割れた食器が、元の形に、近づいている。破片が、少しずつ、寄り集まる。", duration: 5 },
        { type: "objective", text: "割れた食器を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "shokki", label: "割れた食器を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "static", at: { node: "shokki" }, volume: 0.6 },
        { type: "subtitle", text: "ラジオから、ノイズ混じりの、安否確認の名簿。あなたの名前を、呼ぶ。", duration: 5 },
        { type: "objective", text: "懐中ラジオを見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "radio2", label: "懐中ラジオを見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "buzz", at: { node: "radio2" }, volume: 0.6 },
        { type: "subtitle", text: "家族写真の、一人の顔が、割れたガラスの下で、消えかけている。", duration: 5 },
        { type: "objective", text: "家族写真を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "shashin2", label: "家族写真を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "knock", at: { node: "shashin2" }, volume: 0.6 },
        { type: "subtitle", text: "床下から、とん、とん、と、叩く音。生きている、リズム。", duration: 5 },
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
        { type: "subtitle", text: "本を一冊、戻した。地面が、ぐらり、と、揺れた。余震。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "yoshin-hito", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "本棚の影、傾いた壁にもたれる、人影。頭が、ありえない角度に、傾いている。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "yoshin-hito", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "yoshin-hito", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "yoshin-hito2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "地面が、大きく、揺れる。壁が、裂ける。裂け目から、潰れた人影が、這い出てくる。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "yoshin-hito2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "yoshin-hito2", visible: false },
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
        { type: "lights", group: "ya", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "居間の戸が、歪んで、開かない。余震が、続く。床下から、声が、重なって、這い上がる。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "ya", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "yoshin-hito2", visible: true },
        { type: "move", target: "yoshin-hito2", to: [0.0, 0.0, 4.95], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "yoshin-hito2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "yoshin-hito2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "yoshin-hito2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "余震の夜の片づけ",
          text: "「ここに、いるよ」\n翌朝、倒壊した家の瓦礫の下から、あなたの、荷物が、見つかった。人の気配は、なかった。",
        },
      ],
    })),
  ],
};
