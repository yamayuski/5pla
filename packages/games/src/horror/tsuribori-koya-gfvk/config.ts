import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「釣り堀の管理小屋」の演出データ。
 * 魚籠 biku → chouka → ikesu → esa の interact 連鎖、zone 発火の水音、人影 tsuribito / mizu、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "tsuribori-koya-gfvk",
  title: "釣り堀の管理小屋",
  intro: [
    "閉園後の釣り堀。",
    "遠くで、魚の跳ねる音。",
  ],
  spawn: { position: [0, 1.6, 0.9], lookAt: [0, 1.3, 5] },
  fog: { color: [0.035, 0.045, 0.04], density: 0.03 },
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
        { type: "subtitle", text: "閉園後の釣り堀。管理小屋で、釣果の記録をつける。", duration: 5 },
        { type: "objective", text: "魚籠を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "biku", label: "魚籠を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "drip", at: { node: "biku" }, volume: 0.6 },
        { type: "subtitle", text: "魚籠の中。魚は、一匹もいない。代わりに、釣り針が、一つ、あなたの名札に、刺さっている。", duration: 5 },
        { type: "objective", text: "釣果帳を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "chouka", label: "釣果帳を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "chouka" }, volume: 0.6 },
        { type: "subtitle", text: "釣果帳。今日の釣果は「一名」。釣り上げたのは、見たことのない、釣り人。", duration: 5 },
        { type: "objective", text: "生簀の窓を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "ikesu", label: "生簀の窓を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "drip", at: { node: "ikesu" }, volume: 0.6 },
        { type: "subtitle", text: "生簀の窓の向こうを、人の形をした影が、群れで、泳いでいく。", duration: 5 },
        { type: "objective", text: "餌箱を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "esa", label: "餌箱を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "breath", at: { node: "esa" }, volume: 0.6 },
        { type: "subtitle", text: "餌箱の中。蠢いているのは、虫ではなく、あなたの髪の毛に似た、糸。", duration: 5 },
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
        { type: "subtitle", text: "生簀の水音が、小屋の中まで、響く。窓の外の釣り糸が、ぴんと、張る。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "tsuribito", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "窓の外の桟橋に、釣り人。竿を垂れ、動かない。糸の先は、小屋の中へ、続いている。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "tsuribito", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "tsuribito", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "mizu", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "生簀の水面から、ずぶ濡れの人影。釣り針を、頬に刺したまま、這い上がる。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "mizu", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "mizu", visible: false },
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
        { type: "lights", group: "tb", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "張った糸が、あなたを、引きずり始める。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "tb", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "mizu", visible: true },
        { type: "move", target: "mizu", to: [0.0, 0.0, 5.0], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "mizu", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "mizu" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "mizu" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "釣り堀の管理小屋",
          text: "「大物、掛かった」\n翌朝、釣り堀の生簀に、見覚えのない魚が、一匹。口に、あなたの名札が、掛かっていた。",
        },
      ],
    })),
  ],
};
