import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「学級文庫の貸出カード」の演出データ。
 * interact 連鎖、zone 発火、人影 kodomo / kodomo2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "gakkyu-bunko-sagashi-ymhk",
  title: "学級文庫の貸出カード",
  intro: [
    "夜の廃校。",
    "遠くで、チャイムの余韻。",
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
        { type: "subtitle", text: "廃校前夜の小学校。教室を、見回る。", duration: 5 },
        { type: "objective", text: "学級文庫を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "bunko", label: "学級文庫を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "bunko" }, volume: 0.6 },
        { type: "subtitle", text: "貸出カードの最後の欄に、鉛筆の字。「かえしてください」。インクが、乾いていない。", duration: 5 },
        { type: "objective", text: "児童の机を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "tsukue2", label: "児童の机を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "tsukue2" }, volume: 0.6 },
        { type: "subtitle", text: "児童の机の中に、教科書。全ページ、あなたの似顔絵。", duration: 5 },
        { type: "objective", text: "掲示物を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "keijibutsu", label: "掲示物を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "whisper", at: { node: "keijibutsu" }, volume: 0.6 },
        { type: "subtitle", text: "掲示物の「将来の夢」。全員の欄が、同じ。「ここに　いること」。", duration: 5 },
        { type: "objective", text: "黒板を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "kokuban2", label: "黒板を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "kokuban2" }, volume: 0.6 },
        { type: "subtitle", text: "黒板に、日直の名前。「あなた」。今日の日付は、四十年前。", duration: 5 },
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
        { type: "subtitle", text: "どこかで、上履きの、ぺたり、という足音。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "kodomo", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "教室の隅に、体操服の子ども。後ろ向きに、座り込み、貸出カードを、一枚ずつ、数えている。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "kodomo", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "kodomo", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "kodomo2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "黒板が、びっしりと、あなたの名前で埋まる。子どもの顔が、振り向き、のっぺらぼうの口が、開く。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "kodomo2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "kodomo2", visible: false },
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
        { type: "lights", group: "gb", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "教室の扉が、ひとりでに閉まる。机と椅子が、出口を、塞ぐ。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "gb", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "kodomo2", visible: true },
        { type: "move", target: "kodomo2", to: [0.0, 0.0, 4.95], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "kodomo2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "kodomo2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "kodomo2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "学級文庫の貸出カード",
          text: "「かえして、ね」\n翌朝、取り壊し前の教室の机に、あなたの名札が、置かれていた。",
        },
      ],
    })),
  ],
};
