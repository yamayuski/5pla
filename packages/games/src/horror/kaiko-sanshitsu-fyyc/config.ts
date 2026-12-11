import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「蚕室の桑の葉」の演出データ。
 * interact 連鎖、zone 発火、人影 obaa / obaa2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "kaiko-sanshitsu-fyyc",
  title: "蚕室の桑の葉",
  intro: [
    "夜の蚕室。",
    "遠くで、雨に似た音。",
  ],
  spawn: { position: [0, 1.6, 0.9], lookAt: [0, 1.3, 6.0] },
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
        { type: "subtitle", text: "夜の蚕室。蚕に、桑の葉をやる。", duration: 5 },
        { type: "objective", text: "蚕棚を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "kaiko", label: "蚕棚を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "kaiko" }, volume: 0.6 },
        { type: "subtitle", text: "蚕が、一匹残らず、同じ方向を向いている。あなたを、見ている。", duration: 5 },
        { type: "objective", text: "桑の籠を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "kuwa", label: "桑の籠を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "kuwa" }, volume: 0.6 },
        { type: "subtitle", text: "桑の籠の葉が、全て、食い尽くされている。葉脈だけが、人の指の形に、残る。", duration: 5 },
        { type: "objective", text: "温度計を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "ondo3", label: "温度計を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "breath", at: { node: "ondo3" }, volume: 0.6 },
        { type: "subtitle", text: "温度計が、体温と同じ、三十六度を指す。蚕室が、生き物の体内のように、暖かい。", duration: 5 },
        { type: "objective", text: "繭の山を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "mayu", label: "繭の山を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "thud", at: { node: "mayu" }, volume: 0.6 },
        { type: "subtitle", text: "繭の山の一つが、内側から、破れる。出てきたのは、小さな、白い指。", duration: 5 },
        { type: "objective", text: "" },
        { type: "heartbeat", bpm: 108 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "z1",
      when: { type: "zone", center: [0, 0, 6.0], radius: 2.0 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "蚕の咀嚼音が、ぴたりと、止む。静けさの中に、自分の呼吸だけが、残る。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "obaa", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "蚕棚の陰に、白い着物の老婆。両手いっぱいの桑の葉を、あなたの足元へ、まき散らしている。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "obaa", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "obaa", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "obaa2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "棚という棚から、白い蚕が、雨のように、降ってくる。老婆の口が、耳まで、裂ける。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "obaa2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "obaa2", visible: false },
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
        { type: "lights", group: "ks", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "繭の糸が、出口の扉に、びっしりと、張り巡らされていく。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "ks", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "obaa2", visible: true },
        { type: "move", target: "obaa2", to: [0.0, 0.0, 5.4], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "obaa2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "obaa2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "obaa2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "蚕室の桑の葉",
          text: "「おいで、おいで」\n翌朝、蚕室の繭の山に、あなたの背丈の、大きな繭が、一つ増えていた。",
        },
      ],
    })),
  ],
};
