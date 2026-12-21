import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「傘立ての持ち主」の演出データ。
 * 傘立て rack2 → lost → coat → exitsign の interact 連鎖、zone 発火の傘開き、人影 umbrella / rainy、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "kasa-oki-dj6i",
  title: "傘立ての持ち主",
  intro: [
    "雨の夜の百貨店。",
    "遠くの雨樋の音。",
  ],
  spawn: { position: [0, 1.6, 0.9], lookAt: [0, 1.3, 6] },
  fog: { color: [0.04, 0.05, 0.06], density: 0.02 },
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
        { type: "subtitle", text: "雨の閉店後。忘れ傘を、一本ずつ、札に記録する。", duration: 5 },
        { type: "objective", text: "傘立てを見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "rack2", label: "傘立てを見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "thud", at: { node: "rack2" }, volume: 0.6 },
        { type: "subtitle", text: "傘立ての傘が、一本、あなたの方へ、倒れる。柄の名札は、あなたの名前。", duration: 5 },
        { type: "objective", text: "札を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "lost", label: "札を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "lost" }, volume: 0.6 },
        { type: "subtitle", text: "落とし物札の欄。「持ち主不明　七十二本」。受取人の欄には、あなた。", duration: 5 },
        { type: "objective", text: "雨合羽を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "coat", label: "雨合羽を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "drip", at: { node: "coat" }, volume: 0.6 },
        { type: "subtitle", text: "黄色い雨合羽の袖が、濡れている。ポケットに、あなたの家の鍵。", duration: 5 },
        { type: "objective", text: "非常口を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "exitsign", label: "非常口を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "buzz", at: { node: "exitsign" }, volume: 0.6 },
        { type: "subtitle", text: "非常口の緑の光が、傘の影で、一瞬、全部、塞がる。傘は、全て、開いている。", duration: 5 },
        { type: "objective", text: "" },
        { type: "heartbeat", bpm: 108 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "z1",
      when: { type: "zone", center: [0, 0, 6], radius: 2.0 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "売場の傘が、一斉に、開く音。雨音が、屋内に、満ちる。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "umbrella", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "傘を差した人影。屋内なのに、雨の滴りが、傘の縁から、ぽたぽた。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "umbrella", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "umbrella", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "rainy", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "雨合羽の人影が、フードの奥を、見せずに、近づく。足元は、水溜まりだけ。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "rainy", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "rainy", visible: false },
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
        { type: "lights", group: "dep", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "傘を打つ雨音が、売場を、包む。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "dep", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "rainy", visible: true },
        { type: "move", target: "rainy", to: [0.0, 0.0, 5.0], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "rainy", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "rainy" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "rainy" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "傘立ての持ち主",
          text: "「お忘れ物　お預かりしています」\n翌朝、傘立てには、あなたの傘が、一本。持ち手に、まだ、濡れた手の、跡が残っていた。",
        },
      ],
    })),
  ],
};
