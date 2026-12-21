import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「夜釣りの防波堤小屋」の演出データ。
 * interact 連鎖、zone 発火、人影 tsuri-hito / tsuri-hito2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "ashiyu-kishi-tsuri-ito-08h8",
  title: "夜釣りの防波堤小屋",
  intro: [
    "夜釣りの小屋。",
    "波の音。",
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
        { type: "subtitle", text: "夜釣りの防波堤。竿を、立てる。", duration: 5 },
        { type: "objective", text: "釣り竿を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "sao", label: "釣り竿を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "thud", at: { node: "sao" }, volume: 0.6 },
        { type: "subtitle", text: "クーラーの中に、靴が、もう一足。今度は、あなたの、サイズ。", duration: 5 },
        { type: "objective", text: "クーラーを見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "cooler", label: "クーラーを見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "bell", at: { node: "cooler" }, volume: 0.6 },
        { type: "subtitle", text: "鈴が、勝手に、鳴る。波の間隔と、合わない。心拍と、合う。", duration: 5 },
        { type: "objective", text: "竿先の鈴を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "suzu", label: "竿先の鈴を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "drip", at: { node: "suzu" }, volume: 0.6 },
        { type: "subtitle", text: "魚籠の水に、人の指が、一本。まだ、動いている。", duration: 5 },
        { type: "objective", text: "魚籠を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "biku", label: "魚籠を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "rumble", at: { node: "biku" }, volume: 0.6 },
        { type: "subtitle", text: "竿が、強く、引かれる。糸の先は、足元の、闇の中。", duration: 5 },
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
        { type: "subtitle", text: "竿先の鈴が、鳴った。引き上げると、針に、靴が、一足。濡れた、男物の。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "tsuri-hito", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "防波堤の先端に、釣り人の人影。竿を、立てたまま、動かない。足元が、水に、浸かっている。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "tsuri-hito", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "tsuri-hito", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "tsuri-hito2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "堤の水が、盛り上がる。釣り人の影が、竿を、引く。引かれているのは、あなた。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "tsuri-hito2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "tsuri-hito2", visible: false },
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
        { type: "lights", group: "at", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "小屋の灯りが、波で、消える。堤の通路が、満潮で、水没する。竿が、あなたを、引く。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "at", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "tsuri-hito2", visible: true },
        { type: "move", target: "tsuri-hito2", to: [0.0, 0.0, 4.5], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "tsuri-hito2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "tsuri-hito2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "tsuri-hito2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "夜釣りの防波堤小屋",
          text: "「つれた、つれた」\n翌朝、防波堤に、靴が、一足、揃えて、置かれていた。針には、釣り糸が、絡み、あなたの名札が、ぶら下がっていた。",
        },
      ],
    })),
  ],
};
