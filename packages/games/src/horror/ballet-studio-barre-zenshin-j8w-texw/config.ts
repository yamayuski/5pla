import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「バレエスタジオの鏡と足音」の演出データ。
 * interact 連鎖、zone 発火、人影 bl-hito / bl-hito2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "ballet-studio-barre-zenshin-j8w-texw",
  title: "バレエスタジオの鏡と足音",
  intro: [
    "夜のスタジオ。",
    "ピアノの、遠い、残響。",
  ],
  spawn: { position: [0, 1.6, 0.9], lookAt: [0, 1.3, 7.0] },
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
        { type: "subtitle", text: "夜のスタジオ。ひとり、バーレッスン。", duration: 5 },
        { type: "objective", text: "バーを見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "bar", label: "バーを見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "step", at: { node: "bar" }, volume: 0.6 },
        { type: "subtitle", text: "大鏡の足もと。映る床に、赤い、足跡。トゥシューズの、先の形。", duration: 5 },
        { type: "objective", text: "大鏡を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "kagami", label: "大鏡を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "chime", at: { node: "kagami" }, volume: 0.6 },
        { type: "subtitle", text: "ピアノの蓋が、ひとりでに、開く。鍵盤が、一つずつ、沈む。曲名は、「あなたの葬送」。", duration: 5 },
        { type: "objective", text: "ピアノを見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "piano", label: "ピアノを見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "drip", at: { node: "piano" }, volume: 0.6 },
        { type: "subtitle", text: "トゥシューズの先端。白い布の下から、赤黒い、にじみ。", duration: 5 },
        { type: "objective", text: "トゥシューズを見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "shoes", label: "トゥシューズを見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "creak", at: { node: "shoes" }, volume: 0.6 },
        { type: "subtitle", text: "バーの上に、手形。あなたの隣の位置に、誰かが、手を、置いている。", duration: 5 },
        { type: "objective", text: "" },
        { type: "heartbeat", bpm: 108 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "z1",
      when: { type: "zone", center: [0, 0, 7.0], radius: 2.0 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "鏡の中の自分だけが、爪先立ちで、止まらずに、くるくる、まわる。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "bl-hito", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "スタジオの奥、白いチュチュの人影。爪先で立ち、動かない。足は、床から、数センチ、浮いている。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "bl-hito", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "bl-hito", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "bl-hito2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "ピアノが、突然、鳴る。人影が、くるくると、回りながら、すべるように、あなたに、迫る。顔は、鏡のような、銀色。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "bl-hito2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "bl-hito2", visible: false },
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
        { type: "lights", group: "bl", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "スタジオの照明が、一列ずつ消える。鏡の中の自分が、こちらへ、手を、伸ばす。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "bl", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "bl-hito2", visible: true },
        { type: "move", target: "bl-hito2", to: [0.0, 0.0, 6.3], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "bl-hito2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "bl-hito2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "bl-hito2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "バレエスタジオの鏡と足音",
          text: "「アンコール」\n翌朝、スタジオの鏡の中に、あなたが、ひとり、残っていた。爪先立ちのまま、微笑み、ずっと、同じ動きを、繰り返していた。",
        },
      ],
    })),
  ],
};
