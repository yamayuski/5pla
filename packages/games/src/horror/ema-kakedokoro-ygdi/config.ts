import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「絵馬掛け所の書き換え」の演出データ。
 * 手水舎 temizu / 絵馬 rack-a, rack-b の interact 連鎖、look 発火の kitsune、人影 miko、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "ema-kakedokoro-ygdi",
  title: "絵馬掛け所の書き換え",
  intro: [
    "無人の神社の境内。",
    "提灯の灯りが、絵馬の影を、揺らしている。",
  ],
  spawn: { position: [0, 1.6, 1.2], lookAt: [0, 1.4, 6] },
  fog: { color: [0.03, 0.05, 0.04], density: 0.02 },
  ambient: { intensity: 0.14, color: [0.8, 0.85, 0.9] },
  flashlight: { enabled: true, intensity: 0.9, angleDeg: 38, range: 14, color: [1, 0.96, 0.88] },
  walkSpeed: 0.085,
  droneLevel: 0.05,
  triggers: [
    {
      id: "intro",
      when: { type: "time", at: 1 },
      actions: [
        { type: "sound", sound: "chime", at: "player", volume: 0.3 },
        { type: "subtitle", text: "無人の神社。参拝の帰りに、掛け所の、自分の絵馬を探す。", duration: 5 },
        { type: "objective", text: "手水舎で手を清める" },
      ],
    },
    {
      id: "w1",
      when: { type: "interact", target: "temizu", label: "手を清める", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "drip", at: { node: "temizu" }, volume: 0.6 },
        { type: "subtitle", text: "水面に、鳥居の向こう、立っている人の、逆さの影。振り向いても、誰もいない。", duration: 5 },
        { type: "objective", text: "絵馬を探す" },
        { type: "heartbeat", bpm: 76 },
      ],
    },
    {
      id: "a1",
      when: { type: "interact", target: "rack-a", label: "絵馬を読む", maxDistance: 3 },
      requires: ["w1"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "rack-a" }, volume: 0.5 },
        { type: "subtitle", text: "「合格祈願」の下に、別の筆跡。「落ちたよ」。あなたの字を、真似ている。", duration: 5 },
        { type: "objective", text: "もう一列を見る" },
        { type: "flicker", duration: 0.4 },
        { type: "heartbeat", bpm: 88 },
      ],
    },
    {
      id: "b1",
      when: { type: "interact", target: "rack-b", label: "絵馬を読む", maxDistance: 3 },
      requires: ["a1"],
      actions: [
        { type: "sound", sound: "whisper", at: { node: "rack-b" }, volume: 0.5 },
        { type: "subtitle", text: "「家内安全」が、消えていた。いま、さっき見た、一枚前の絵馬だけ、「帰れない」に変わった。", duration: 5 },
        { type: "heartbeat", bpm: 102 },
        { type: "flicker", duration: 0.5 },
      ],
    },
    {
      id: "k1",
      when: { type: "look", target: "rack-a", maxAngleDeg: 25, maxDistance: 8 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "kitsune", visible: true },
        { type: "sound", sound: "breath", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "掛け所の裏に、小さな影。絵馬を、一枚ずつ、嗅いでいる。", duration: 4 },
        { type: "heartbeat", bpm: 96 },
      ],
    },
    {
      id: "k1-gone",
      when: { type: "lookAway", target: "kitsune", minAngleDeg: 70 },
      requires: ["k1"],
      actions: [
        { type: "visible", target: "kitsune", visible: false },
        { type: "sound", sound: "rattle", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "m1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "miko", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "拝殿の前に、白い装束の人影。こちらに、背を向けて、鈴を鳴らしている。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "m1-gone",
      when: { type: "lookAway", target: "miko", minAngleDeg: 70 },
      requires: ["m1"],
      actions: [
        { type: "visible", target: "miko", visible: false },
        { type: "sound", sound: "bell", at: "behind", volume: 0.5 },
      ],
    },
    {
      id: "lock",
      when: { type: "time", at: 172 },
      actions: [
        { type: "door", door: "exit-door", state: "lock" },
        { type: "sound", sound: "slam", at: { node: "exit-door" }, volume: 0.8 },
        { type: "shake", intensity: 0.04, duration: 1.5 },
        { type: "lights", group: "keidai", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "掛け所の、全部の絵馬が、一斉に、裏返った。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "keidai", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "miko", visible: true },
        { type: "move", target: "miko", to: [0, 0, 5], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "miko", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "miko" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "miko" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "絵馬掛け所の書き換え",
          text: "「願いは、叶いました」\n翌朝、掛け所の絵馬には、あなたの名前と、昨日の日付、それに、「帰れない」と書かれた一枚が増えていた。",
        },
      ],
    })),
  ],
};
