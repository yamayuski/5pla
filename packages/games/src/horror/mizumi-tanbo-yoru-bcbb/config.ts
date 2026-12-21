import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「田んぼの水見回り」の演出データ。
 * interact 連鎖、zone 発火、人影 mizu-kage / mizu-kage2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "mizumi-tanbo-yoru-bcbb",
  title: "田んぼの水見回り",
  intro: [
    "梅雨の田んぼ。",
    "蛙の声が、遠のく。",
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
        { type: "subtitle", text: "梅雨の夜。水位を、確認する。", duration: 5 },
        { type: "objective", text: "水門ハンドルを見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "suimon", label: "水門ハンドルを見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "drip", at: { node: "suimon" }, volume: 0.6 },
        { type: "subtitle", text: "水位表の数字が、ずれている。水が、小屋の側へ、じわじわ、寄っている。", duration: 5 },
        { type: "objective", text: "長靴を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "nagagutsu", label: "長靴を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "thud", at: { node: "nagagutsu" }, volume: 0.6 },
        { type: "subtitle", text: "長靴が、濡れて、泥だらけ。誰かが、履いて、戻ってきた形跡。", duration: 5 },
        { type: "objective", text: "提灯を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "chochin", label: "提灯を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "buzz", at: { node: "chochin" }, volume: 0.6 },
        { type: "subtitle", text: "提灯の灯りが、田の水面に、映る。映った灯りだけが、動いている。", duration: 5 },
        { type: "objective", text: "水位表を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "suii", label: "水位表を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "creak", at: { node: "suii" }, volume: 0.6 },
        { type: "subtitle", text: "水門のハンドルが、勝手に、回る。誰かが、水を、こちらへ、流している。", duration: 5 },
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
        { type: "subtitle", text: "蛙の声が、ぴたり、と、止んだ。田全体が、息を、潜めた。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "mizu-kage", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "窓の外、田の真ん中に、膝まで水に浸かった、人影。ひたすら、稲を、数えている。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "mizu-kage", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "mizu-kage", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "mizu-kage2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "田の水面から、無数の、白い顔が、ぬう、と、浮く。星のように、全部、こちらを、見る。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "mizu-kage2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "mizu-kage2", visible: false },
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
        { type: "lights", group: "mt", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "小屋の戸の下から、水が、染み込む。田の水面の顔が、畦道を、這い上がってくる。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "mt", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "mizu-kage2", visible: true },
        { type: "move", target: "mizu-kage2", to: [0.0, 0.0, 4.95], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "mizu-kage2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "mizu-kage2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "mizu-kage2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "田んぼの水見回り",
          text: "「ひとつ、たりない」\n翌朝、田の稲は、一株だけ、人の形に、枯れていた。根元に、あなたの長靴が、あった。",
        },
      ],
    })),
  ],
};
