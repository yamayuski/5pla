import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「資源回収センターの選別ライン」の演出データ。
 * interact 連鎖、zone 発火、人影 sentakusha / sentakusha2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "recycle-sentaku-line-3c0n",
  title: "資源回収センターの選別ライン",
  intro: [
    "夜の資源回収センター。",
    "ベルトの、軋む音。",
  ],
  spawn: { position: [0, 1.6, 0.9], lookAt: [0, 1.3, 6.5] },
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
        { type: "subtitle", text: "夜の資源回収センター。ベルトコンベアを、清掃する。", duration: 5 },
        { type: "objective", text: "ベルトコンベアを見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "belt", label: "ベルトコンベアを見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "belt" }, volume: 0.6 },
        { type: "subtitle", text: "ベルトに、見覚えのある、子供用の靴。名前が、油性ペンで、書かれている。あなたの名前。", duration: 5 },
        { type: "objective", text: "廃品の山を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "haihin", label: "廃品の山を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "chime", at: { node: "haihin" }, volume: 0.6 },
        { type: "subtitle", text: "廃品の山から、古いオルゴールの音。小学校で、鳴っていた、あの曲。", duration: 5 },
        { type: "objective", text: "磁選機を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "jisen", label: "磁選機を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "buzz", at: { node: "jisen" }, volume: 0.6 },
        { type: "subtitle", text: "磁選機に、釘が、びっしり。全て、一方向を向いている。あなたの方を。", duration: 5 },
        { type: "objective", text: "操作盤を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "sousa2", label: "操作盤を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "buzz", at: { node: "sousa2" }, volume: 0.6 },
        { type: "subtitle", text: "操作盤の表示。「選別対象　人間　一名」。ベルトが、ゆっくり、動き出す。", duration: 5 },
        { type: "objective", text: "" },
        { type: "heartbeat", bpm: 108 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "z1",
      when: { type: "zone", center: [0, 0, 6.5], radius: 2.0 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "止まっているはずのベルトが、かたん、と、一コマ、動いた。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "sentakusha", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "ベルトの終わりに、人影。流れてくる廃品を、一つずつ、手に取り、「これも、あなたの」と、囁く。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "sentakusha", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "sentakusha", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "sentakusha2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "ベルトコンベアが、一斉に、動き出す。廃品の山が、崩れ、人形のような腕が、あなたを、ベルトへ、引きずる。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "sentakusha2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "sentakusha2", visible: false },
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
        { type: "lights", group: "rc", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "ベルトが、全て、あなたの方向へ、流れ始める。廃品が、出口の前に、積み上がっていく。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "rc", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "sentakusha2", visible: true },
        { type: "move", target: "sentakusha2", to: [0.0, 0.0, 5.8500000000000005], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "sentakusha2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "sentakusha2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "sentakusha2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "資源回収センターの選別ライン",
          text: "「いらないもの、ですね」\n翌朝、選別ラインの最後に、あなたの鞄と靴が、揃えて、置かれていた。分別の札には、「可燃」とあった。",
        },
      ],
    })),
  ],
};
