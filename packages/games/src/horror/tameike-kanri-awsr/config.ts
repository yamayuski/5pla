import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「ため池の管理小屋」の演出データ。
 * interact 連鎖、zone 発火、人影 mizumo / mizumo2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "tameike-kanri-awsr",
  title: "ため池の管理小屋",
  intro: [
    "夜のため池。",
    "蛙の声が、一斉に止む。",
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
        { type: "subtitle", text: "夜のため池。管理小屋で、水門の点検をする。", duration: 5 },
        { type: "objective", text: "水門ハンドルを見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "suimon", label: "水門ハンドルを見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "suimon" }, volume: 0.6 },
        { type: "subtitle", text: "管理日誌の最後の行。「二人で行うこと」。昨夜の担当者は、二名と記録されている。", duration: 5 },
        { type: "objective", text: "管理日誌を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "nisshi", label: "管理日誌を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "rumble", at: { node: "nisshi" }, volume: 0.6 },
        { type: "subtitle", text: "水門ハンドルが、勝手に、回る。池の水位が、小屋の床まで、上がってくる。", duration: 5 },
        { type: "objective", text: "長靴を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "nagagutsu", label: "長靴を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "drip", at: { node: "nagagutsu" }, volume: 0.6 },
        { type: "subtitle", text: "長靴が、濡れている。中から、水草が、はみ出す。", duration: 5 },
        { type: "objective", text: "棚を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "tana2", label: "棚を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "buzz", at: { node: "tana2" }, volume: 0.6 },
        { type: "subtitle", text: "棚の懐中電灯が、全て、池の方向を向いて、点灯している。", duration: 5 },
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
        { type: "subtitle", text: "池の方から、ぽちゃん、と音。重いものが、ゆっくり、水に入った音。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "mizumo", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "小屋の窓の外。池の岸に、ずぶ濡れの人影が、立ち並ぶ。数が、見るたびに、増えている。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "mizumo", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "mizumo", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "mizumo2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "窓も扉も、水に沈む。無数の人影が、小屋に、押し寄せる。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "mizumo2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "mizumo2", visible: false },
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
        { type: "lights", group: "tm", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "水が、床を満たす。出口の扉の前に、水草が、絡まって、固まっていく。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "tm", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "mizumo2", visible: true },
        { type: "move", target: "mizumo2", to: [0.0, 0.0, 5.4], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "mizumo2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "mizumo2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "mizumo2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "ため池の管理小屋",
          text: "「ふたりで、ね」\n翌朝、日誌の担当者欄に、二つの名前があった。一つは、あなた。もう一つは、池から引き揚げられた。",
        },
      ],
    })),
  ],
};
