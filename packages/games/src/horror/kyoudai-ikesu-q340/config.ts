import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「水族館のバックヤード」の演出データ。
 * 餌の記録 esaki → bucket → panel2 → suisou の interact 連鎖、zone 発火の水音、人影 daibaa / mizukage、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "kyoudai-ikesu-q340",
  title: "水族館のバックヤード",
  intro: [
    "閉館後の水族館。",
    "遠くで、水の、循環する音。",
  ],
  spawn: { position: [0, 1.6, 0.9], lookAt: [0, 1.3, 5] },
  fog: { color: [0.02, 0.04, 0.06], density: 0.03 },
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
        { type: "subtitle", text: "閉館後の水族館。餌やりの記録を、つける。", duration: 5 },
        { type: "objective", text: "餌の記録を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "esaki", label: "餌の記録を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "esaki" }, volume: 0.6 },
        { type: "subtitle", text: "記録。「今日の餌：ヒト、一名」。あなたの名前が、給餌対象に、書かれている。", duration: 5 },
        { type: "objective", text: "給餌用バケツを見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "bucket", label: "給餌用バケツを見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "drip", at: { node: "bucket" }, volume: 0.6 },
        { type: "subtitle", text: "バケツの中、冷たい水。底に、あなたの靴の、片方。", duration: 5 },
        { type: "objective", text: "水質パネルを見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "panel2", label: "水質パネルを見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "buzz", at: { node: "panel2" }, volume: 0.6 },
        { type: "subtitle", text: "水質パネル。「在槽数：あなた」。全ての魚が、水槽から、消えている。", duration: 5 },
        { type: "objective", text: "大水槽の窓を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "suisou", label: "大水槽の窓を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "thud", at: { node: "suisou" }, volume: 0.6 },
        { type: "subtitle", text: "大水槽に、無数の人影。全員、ガラスに、手を当てて、あなたを、見ている。", duration: 5 },
        { type: "objective", text: "" },
        { type: "heartbeat", bpm: 108 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "z1",
      when: { type: "zone", center: [0, 0, 5], radius: 2.0 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "水槽の水音が、足元まで、満ちてくる。照明が、青く、揺らぐ。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "daibaa", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "水槽の前に、飼育員。ガラスに、手を当て、水の中の何かと、向き合っている。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "daibaa", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "daibaa", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "mizukage", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "水槽のガラスが、波打つ。水の中の人影が、ガラスを、通り抜けて、這い出す。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "mizukage", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "mizukage", visible: false },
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
        { type: "lights", group: "kd2", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "水槽の水が、ガラスから、溢れ出す。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "kd2", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "mizukage", visible: true },
        { type: "move", target: "mizukage", to: [0.0, 0.0, 5.0], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "mizukage", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "mizukage" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "mizukage" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "水族館のバックヤード",
          text: "「給餌、完了」\n翌朝、大水槽に、新しい展示が、増えていた。解説板には、あなたの名前と、「雑食」と、書かれていた。",
        },
      ],
    })),
  ],
};
