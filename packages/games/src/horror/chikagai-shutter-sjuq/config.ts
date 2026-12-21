import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「地下街の防火シャッター」の演出データ。
 * interact 連鎖、zone 発火、人影 hito10 / hito11、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "chikagai-shutter-sjuq",
  title: "地下街の防火シャッター",
  intro: [
    "閉店後の地下街。",
    "遠くで、靴音の反響。",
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
        { type: "subtitle", text: "閉店後の地下街。防火シャッターを、点検する。", duration: 5 },
        { type: "objective", text: "防火シャッターを見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "shutter2", label: "防火シャッターを見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "thud", at: { node: "shutter2" }, volume: 0.6 },
        { type: "subtitle", text: "シャッターが、一枚、降りている。向こう側から、掌で、叩く音。", duration: 5 },
        { type: "objective", text: "案内図を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "annai", label: "案内図を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "annai" }, volume: 0.6 },
        { type: "subtitle", text: "案内図の現在地が、動く。赤い点が、あなたから、少しずつ、離れていく。", duration: 5 },
        { type: "objective", text: "噴水を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "funsui", label: "噴水を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "drip", at: { node: "funsui" }, volume: 0.6 },
        { type: "subtitle", text: "噴水の水が止まる。水面に映る天井に、逆さまの、人影が、並ぶ。", duration: 5 },
        { type: "objective", text: "ベンチを見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "bench5", label: "ベンチを見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "bench5" }, volume: 0.6 },
        { type: "subtitle", text: "ベンチに、買い物袋。中身は、全て、あなたの持ち物。", duration: 5 },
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
        { type: "subtitle", text: "遠くで、ガラガラ、とシャッターの降りる音。点検は、まだ、始めていない。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "hito10", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "通路の奥に、買い物客の影。立ち尽くしたまま、動かない。シャッターが降りるたび、一歩、近づく。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "hito10", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "hito10", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "hito11", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "全てのシャッターが、轟音とともに降りる。通路の闇から、無数の買い物客が、押し寄せる。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "hito11", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "hito11", visible: false },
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
        { type: "lights", group: "cs2", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "通路の端から、順に、シャッターが、降りていく。出口に、近づく速さで。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "cs2", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "hito11", visible: true },
        { type: "move", target: "hito11", to: [0.0, 0.0, 5.4], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "hito11", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "hito11" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "hito11" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "地下街の防火シャッター",
          text: "「本日は、閉店です」\n翌朝、地下街の防火シャッターの内側に、あなたの手形が、びっしり、残っていた。",
        },
      ],
    })),
  ],
};
