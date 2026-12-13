import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「掘りごたつの足元」の演出データ。
 * interact 連鎖、zone 発火、人影 hori-obaa / hori-obaa2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "horigotatsu-ashimoto-35x9",
  title: "掘りごたつの足元",
  intro: [
    "古い民宿の居間。",
    "こたつの、鈍い熱。",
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
        { type: "subtitle", text: "古い民宿の居間。掘りごたつで、休む。", duration: 5 },
        { type: "objective", text: "掘りごたつを見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "kotatsu2", label: "掘りごたつを見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "kotatsu2" }, volume: 0.6 },
        { type: "subtitle", text: "宿帳の名前が、一つ多い。あなたの前の欄に、今夜の日付で、「掘りごたつ」と。", duration: 5 },
        { type: "objective", text: "宿帳を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "yadochou", label: "宿帳を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "thud", at: { node: "yadochou" }, volume: 0.6 },
        { type: "subtitle", text: "蜜柑の皮が、剥かれて、並んでいる。中身は、人の指の、本数。", duration: 5 },
        { type: "objective", text: "蜜柑の籠を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "mikan", label: "蜜柑の籠を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "buzz", at: { node: "mikan" }, volume: 0.6 },
        { type: "subtitle", text: "柱時計の針が、逆に、回り出す。こたつの中で、足を、掴まれる。", duration: 5 },
        { type: "objective", text: "柱時計を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "tokei", label: "柱時計を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "thud", at: { node: "tokei" }, volume: 0.6 },
        { type: "subtitle", text: "布団の内側で、ぽん、ぽん、と、膝を叩く。", duration: 5 },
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
        { type: "subtitle", text: "足を入れる。底に、何かが、触れた。生き物の、ように、あたたかい。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "hori-obaa", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "居間の座布団に、背を丸めた、民宿の老婆の人影。こたつの中を、じっと、見つめている。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "hori-obaa", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "hori-obaa", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "hori-obaa2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "こたつの布団が、跳ね上がる。穴の底から、無数の、白い手が、足首を、引きずり込む。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "hori-obaa2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "hori-obaa2", visible: false },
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
        { type: "lights", group: "hg2", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "居間の襖が、全て、閉まる。こたつの穴の底が、ずるりと、深くなる。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "hg2", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "hori-obaa2", visible: true },
        { type: "move", target: "hori-obaa2", to: [0.0, 0.0, 4.95], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "hori-obaa2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "hori-obaa2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "hori-obaa2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "掘りごたつの足元",
          text: "「ずっと、あったかい、よ」\n翌朝、掘りごたつの布団の下から、あなたの靴下が、片方、見つかった。底は、なかった。",
        },
      ],
    })),
  ],
};
