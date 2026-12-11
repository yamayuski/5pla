import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「廃園の幼稚園の遊戯室」の演出データ。
 * ピアノ piano4 → album5 → menko → lockerko の interact 連鎖、zone 発火の合唱、人影 enji / enji2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "youchien-oiwai-d0xb",
  title: "廃園の幼稚園の遊戯室",
  intro: [
    "廃園の幼稚園。",
    "遠くで、ブランコの軋み。",
  ],
  spawn: { position: [0, 1.6, 0.9], lookAt: [0, 1.3, 6] },
  fog: { color: [0.065, 0.06, 0.055], density: 0.025 },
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
        { type: "subtitle", text: "廃園の幼稚園。卒園アルバムを、探す。", duration: 5 },
        { type: "objective", text: "ピアノを見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "piano4", label: "ピアノを見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "chime", at: { node: "piano4" }, volume: 0.6 },
        { type: "subtitle", text: "ピアノの鍵盤が、一つ、勝手に、沈む。同じ童謡の、最初の一小節。", duration: 5 },
        { type: "objective", text: "アルバムを見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "album5", label: "アルバムを見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "album5" }, volume: 0.6 },
        { type: "subtitle", text: "卒園アルバム。「ひまわりぐみ」の集合写真の中に、大人が、一人。あなた。", duration: 5 },
        { type: "objective", text: "お面を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "menko", label: "お面を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "whisper", at: { node: "menko" }, volume: 0.6 },
        { type: "subtitle", text: "お遊戯のお面を裏返すと、「せんせい、かえってきた」。字が、まだ、濡れている。", duration: 5 },
        { type: "objective", text: "ロッカーを見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "lockerko", label: "ロッカーを見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "knock", at: { node: "lockerko" }, volume: 0.6 },
        { type: "subtitle", text: "小さなロッカーの名札が、全て、あなたの名前。扉の内側から、小さな手が、ノックする。", duration: 5 },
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
        { type: "subtitle", text: "遊戯室のスピーカーが、童謡を、鳴らす。園児の合唱が、重なる。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "enji", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "遊戯室の隅に、園児の帽子。ブランコのように、揺れている。帽子の下には、頭が、ない。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "enji", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "enji", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "enji2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "ロッカーの全ての扉が、開き、園児たちが、整列して、並んでいる。全員の名札が、あなたの名前。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "enji2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "enji2", visible: false },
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
        { type: "lights", group: "yo", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "ロッカーの全ての扉が、ゆっくり、開く。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "yo", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "enji2", visible: true },
        { type: "move", target: "enji2", to: [0.0, 0.0, 6.0], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "enji2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "enji2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "enji2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "廃園の幼稚園の遊戯室",
          text: "「せんせい、おかえり」\n翌朝、廃園の遊戯室の壁の掲示に、新しい名札が貼られていた。ひまわりぐみ、担任、あなたの名前だった。",
        },
      ],
    })),
  ],
};
