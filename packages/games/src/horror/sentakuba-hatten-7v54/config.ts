import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「洋館のランドリー室の洗濯物」の演出データ。
 * 洗濯機 sentaku → himo → iron → stove2 の interact 連鎖、zone 発火の回転、人影 meido / meido2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "sentakuba-hatten-7v54",
  title: "洋館のランドリー室の洗濯物",
  intro: [
    "古い洋館の地下のランドリー室。",
    "遠くで、洗濯機の、水の音。",
  ],
  spawn: { position: [0, 1.6, 0.9], lookAt: [0, 1.3, 5] },
  fog: { color: [0.05, 0.055, 0.05], density: 0.035 },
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
        { type: "subtitle", text: "古い洋館の地下。洗濯物を、取り込む。", duration: 5 },
        { type: "objective", text: "洗濯機を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "sentaku", label: "洗濯機を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "drip", at: { node: "sentaku" }, volume: 0.6 },
        { type: "subtitle", text: "洗濯機の中の衣類が、まだ濡れている。名札は、数十年前の使用人。回転が、止まらない。", duration: 5 },
        { type: "objective", text: "物干しを見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "himo", label: "物干しを見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "himo" }, volume: 0.6 },
        { type: "subtitle", text: "物干しのシーツに、あなたの寝間着。濡れているのに、寝た跡の、温もり。", duration: 5 },
        { type: "objective", text: "アイロン台を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "iron", label: "アイロン台を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "whisper", at: { node: "iron" }, volume: 0.6 },
        { type: "subtitle", text: "アイロンの底に、焼け焦げた、人の指の形。蒸気が、あなたの名前を、囁く。", duration: 5 },
        { type: "objective", text: "ストーブを見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "stove2", label: "ストーブを見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "rumble", at: { node: "stove2" }, volume: 0.6 },
        { type: "subtitle", text: "ストーブの火が、青く、揺れる。炉の中の、灰の下に、使用人の名札。", duration: 5 },
        { type: "objective", text: "" },
        { type: "heartbeat", bpm: 108 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "z1",
      when: { type: "zone", center: [0, 0, 5], radius: 2.0 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "洗濯機が、一斉に、全て、回り出す。シーツが、天井から、降りてくる。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "meido", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "物干しの洗濯物の向こうに、白いエプロンの使用人。シーツを、ゆっくり、畳んでいる。畳んでも畳んでも、シーツは、減らない。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "meido", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "meido", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "meido2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "物干しの白いシーツが、一斉に、はためく。その中から、使用人が、顔のない顔で、あなたを、掴む。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "meido2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "meido2", visible: false },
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
        { type: "lights", group: "sh4", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "洗濯物の間を、すり足の足音が、近づく。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "sh4", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "meido2", visible: true },
        { type: "move", target: "meido2", to: [0.0, 0.0, 5.0], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "meido2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "meido2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "meido2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "洋館のランドリー室の洗濯物",
          text: "「シーツを、お取り替えします」\n翌朝、ランドリー室の物干しに、使用人の制服が、一着、増えていた。名札は、あなたの名前だった。",
        },
      ],
    })),
  ],
};
