import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「音楽室のピアノ調律」の演出データ。
 * interact 連鎖、zone 発火、人影 ongaku / ongaku2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "renshuu-shitsu-piano-7e53",
  title: "音楽室のピアノ調律",
  intro: [
    "夜の音楽室。",
    "遠くで、ピアノの音。",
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
        { type: "subtitle", text: "夜の音楽室。ピアノを、調律する。", duration: 5 },
        { type: "objective", text: "ピアノを見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "piano", label: "ピアノを見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "buzz", at: { node: "piano" }, volume: 0.6 },
        { type: "subtitle", text: "調律している鍵盤の、一つ下の音が、返ってくる。弦は、震えていない。", duration: 5 },
        { type: "objective", text: "作曲家の肖像を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "sakkyoku", label: "作曲家の肖像を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "whisper", at: { node: "sakkyoku" }, volume: 0.6 },
        { type: "subtitle", text: "作曲家の肖像の目が、ピアノではなく、あなたを、見ている。", duration: 5 },
        { type: "objective", text: "譜面を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "fumen", label: "譜面を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "fumen" }, volume: 0.6 },
        { type: "subtitle", text: "譜面に、書き足された音符。曲は、あなたの足音の、リズム。", duration: 5 },
        { type: "objective", text: "準備室の戸を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "junbi", label: "準備室の戸を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "knock", at: { node: "junbi" }, volume: 0.6 },
        { type: "subtitle", text: "準備室の戸が、内側から、叩かれる。拍子は、ワルツ。", duration: 5 },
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
        { type: "subtitle", text: "ピアノの低音が、ひとりでに、一音、鳴った。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "ongaku", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "準備室の前に、鍵盤に、向かう、制服の生徒。指だけが、鍵盤を、無音で、叩いている。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "ongaku", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "ongaku", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "ongaku2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "ピアノの蓋が、爆発的に、開く。全ての鍵盤が、一斉に、鳴り、生徒の顔が、弦の間から、浮き出る。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "ongaku2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "ongaku2", visible: false },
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
        { type: "lights", group: "on", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "音楽室の扉が、閉まる。ピアノの低音が、部屋の四隅で、鳴り始める。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "on", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "ongaku2", visible: true },
        { type: "move", target: "ongaku2", to: [0.0, 0.0, 5.4], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "ongaku2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "ongaku2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "ongaku2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "音楽室のピアノ調律",
          text: "「次は、あなたの、番」\n翌朝、音楽室のピアノの弦が一本、切れていた。切れた弦に、あなたの髪が、絡まっていた。",
        },
      ],
    })),
  ],
};
