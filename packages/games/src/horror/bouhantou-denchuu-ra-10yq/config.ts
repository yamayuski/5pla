import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「防犯灯の取り替え」の演出データ。
 * interact 連鎖、zone 発火、人影 bou-kage / bou-kage2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "bouhantou-denchuu-ra-10yq",
  title: "防犯灯の取り替え",
  intro: [
    "夜の住宅街。",
    "電柱が、じじ、と、鳴る。",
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
        { type: "subtitle", text: "夜の住宅街。防犯灯を、取り替える。", duration: 5 },
        { type: "objective", text: "脚立を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "kyatatsu", label: "脚立を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "kyatatsu" }, volume: 0.6 },
        { type: "subtitle", text: "予備の球の数が、合わない。一つ、すでに、使われている。誰が？", duration: 5 },
        { type: "objective", text: "予備の球を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "tama", label: "予備の球を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "buzz", at: { node: "tama" }, volume: 0.6 },
        { type: "subtitle", text: "町内地図の赤い印が、あなたの現在地に、ぴたりと、付いている。", duration: 5 },
        { type: "objective", text: "町内地図を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "chizu", label: "町内地図を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "knock", at: { node: "chizu" }, volume: 0.6 },
        { type: "subtitle", text: "回覧板の最後の欄に、署名。今夜、まだ、誰も、会っていないはずの、名前。", duration: 5 },
        { type: "objective", text: "回覧板を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "kairan", label: "回覧板を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "creak", at: { node: "kairan" }, volume: 0.6 },
        { type: "subtitle", text: "脚立が、ひとりでに、立つ。誰かが、上って、いく。", duration: 5 },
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
        { type: "subtitle", text: "新しい灯が、ぱち、と、点いた。道の先の電柱の影が、ひとつ、立ち上がった。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "bou-kage", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "街灯の下、長い影だけが、立っている。影を、落とす人が、いない。影が、こちらを、向く。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "bou-kage", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "bou-kage", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "bou-kage2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "街灯が、すべて、消える。真っ暗な道の先から、無数の影が、足音もなく、流れ込む。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "bou-kage2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "bou-kage2", visible: false },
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
        { type: "lights", group: "bd", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "物置の戸が、外から、閉まる。街灯が、順に、消えていく。物置の前で、止まった。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "bd", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "bou-kage2", visible: true },
        { type: "move", target: "bou-kage2", to: [0.0, 0.0, 5.4], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "bou-kage2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "bou-kage2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "bou-kage2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "防犯灯の取り替え",
          text: "「ひとつ、ともして」\n翌朝、町の防犯灯は、一本だけ、点いたままだった。電柱の根元に、あなたの影が、ひとりで、立っていた。",
        },
      ],
    })),
  ],
};
