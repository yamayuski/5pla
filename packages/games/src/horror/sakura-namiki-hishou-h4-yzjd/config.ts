import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「桜並木の夜間ライトアップ」の演出データ。
 * interact 連鎖、zone 発火、人影 sh2-hito / sh2-hito2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "sakura-namiki-hishou-h4-yzjd",
  title: "桜並木の夜間ライトアップ",
  intro: [
    "冬の夜の公園。",
    "遠くの、宴会のざわめき。",
  ],
  spawn: { position: [0, 1.6, 0.9], lookAt: [0, 1.3, 8.0] },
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
        { type: "subtitle", text: "冬のライトアップ。並木道を、ひとり歩く。", duration: 5 },
        { type: "objective", text: "桜の木を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "sakura", label: "桜の木を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "whisper", at: { node: "sakura" }, volume: 0.6 },
        { type: "subtitle", text: "ベンチに、花びらが、積もっている。座ったばかりの、形に、へこむ。", duration: 5 },
        { type: "objective", text: "ベンチを見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "bench", label: "ベンチを見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "buzz", at: { node: "bench" }, volume: 0.6 },
        { type: "subtitle", text: "電飾の制御盤が、勝手に、点滅。電飾が、人の形を、描く。", duration: 5 },
        { type: "objective", text: "電飾の制御盤を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "seigyo", label: "電飾の制御盤を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "giggle", at: { node: "seigyo" }, volume: 0.6 },
        { type: "subtitle", text: "屋台のテントの内側から、宴会の笑い声。誰も、いない。", duration: 5 },
        { type: "objective", text: "屋台のテントを見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "tent", label: "屋台のテントを見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "creak", at: { node: "tent" }, volume: 0.6 },
        { type: "subtitle", text: "桜の幹に、手のひらの、形。たくさん。", duration: 5 },
        { type: "objective", text: "" },
        { type: "heartbeat", bpm: 108 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "z1",
      when: { type: "zone", center: [0, 0, 8.0], radius: 2.0 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "枯れ枝のはずが、花が、咲いている。花びらが、頬に、触れる。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "sh2-hito", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "並木の奥、花見客の人影。ござの上に、ひとりで、座って、盃を掲げる。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "sh2-hito", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "sh2-hito", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "sh2-hito2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "花びらが、一斉に、吹雪く。花見客の人影が、顔のない顔で、駆け寄る。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "sh2-hito2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "sh2-hito2", visible: false },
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
        { type: "lights", group: "sh2", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "並木の電飾が、手前から、順に消える。散った花びらが、足首まで、積もる。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "sh2", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "sh2-hito2", visible: true },
        { type: "move", target: "sh2-hito2", to: [0.0, 0.0, 7.2], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "sh2-hito2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "sh2-hito2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "sh2-hito2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "桜並木の夜間ライトアップ",
          text: "「花見の席、あいてますよ」\n翌朝、公園の清掃員が、ござを一枚、見つける。盃が、二つ。一つは、あなたの手の跡。",
        },
      ],
    })),
  ],
};
