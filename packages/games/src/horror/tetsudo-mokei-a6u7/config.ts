import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「鉄道模型の部屋」の演出データ。
 * interact 連鎖、zone 発火、人影 oji / oji2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "tetsudo-mokei-a6u7",
  title: "鉄道模型の部屋",
  intro: [
    "叔父の鉄道模型室。",
    "遠くで、模型の警笛。",
  ],
  spawn: { position: [0, 1.6, 0.9], lookAt: [0, 1.3, 5.0] },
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
        { type: "subtitle", text: "叔父の鉄道模型室。遺品を、整理する。", duration: 5 },
        { type: "objective", text: "ジオラマを見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "diorama", label: "ジオラマを見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "diorama" }, volume: 0.6 },
        { type: "subtitle", text: "メモ「私の街を、完成させて」。最後の一行。「一体、足りない」。", duration: 5 },
        { type: "objective", text: "制御盤を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "seigyo5", label: "制御盤を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "seigyo5" }, volume: 0.6 },
        { type: "subtitle", text: "ジオラマの町に、あなたの家。二階の窓に、小さな、人形。あなたの、服。", duration: 5 },
        { type: "objective", text: "車両ケースを見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "sharyo", label: "車両ケースを見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "buzz", at: { node: "sharyo" }, volume: 0.6 },
        { type: "subtitle", text: "制御盤のダイヤルが、勝手に、回る。電車が、あなたの家の方へ。", duration: 5 },
        { type: "objective", text: "遺言メモを見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "memo9", label: "遺言メモを見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "thud", at: { node: "memo9" }, volume: 0.6 },
        { type: "subtitle", text: "車両ケースに、一両だけ、空き。ラベルは、あなたの名前。", duration: 5 },
        { type: "objective", text: "" },
        { type: "heartbeat", bpm: 108 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "z1",
      when: { type: "zone", center: [0, 0, 5.0], radius: 2.0 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "ジオラマの電車が、独りでに、走り出す。駅に、警笛。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "oji", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "部屋の隅の椅子に、叔父が、座っている。ジオラマに、顔を、押し付けるように、覗き込んで。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "oji", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "oji", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "oji2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "ジオラマの電車が、轟音を立てて、膨らむ。叔父が、巨大な手で、あなたを、模型の街へ、つまみ上げた。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "oji2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "oji2", visible: false },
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
        { type: "subtitle", text: "ジオラマの中の街灯が、一つずつ、灯る。窓に、人影。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "tm", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "oji2", visible: true },
        { type: "move", target: "oji2", to: [0.0, 0.0, 4.5], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "oji2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "oji2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "oji2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "鉄道模型の部屋",
          text: "「やっと、完成した」\n数年後、叔父の鉄道模型の街に、新しい人形が一体、窓辺に増えていた。服は、あなたが最後に着ていた、ものだった。",
        },
      ],
    })),
  ],
};
