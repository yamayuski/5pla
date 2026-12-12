import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「歩行者地下道の点灯」の演出データ。
 * interact 連鎖、zone 発火、人影 hokosha / hokosha2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "chikadou-hoko-tsuuro-o2df",
  title: "歩行者地下道の点灯",
  intro: [
    "夜の地下道。",
    "遠くで、足音が、反響する。",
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
        { type: "subtitle", text: "夜の地下道。蛍光灯を、点検して回る。", duration: 5 },
        { type: "objective", text: "分電盤を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "bunden", label: "分電盤を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "buzz", at: { node: "bunden" }, volume: 0.6 },
        { type: "subtitle", text: "分電盤のブレーカーが、一つずつ、落ちる。落ちるたび、通路の奥の闇が、近づく。", duration: 5 },
        { type: "objective", text: "案内板を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "annai", label: "案内板を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "annai" }, volume: 0.6 },
        { type: "subtitle", text: "案内板の矢印が、全て、同じ方向。「出口」は、通路の奥の、暗がり。", duration: 5 },
        { type: "objective", text: "消火器を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "shoukaki", label: "消火器を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "thud", at: { node: "shoukaki" }, volume: 0.6 },
        { type: "subtitle", text: "消火器が、倒れている。誰かが、慌てて、逃げたように。足跡は、途中で、消えている。", duration: 5 },
        { type: "objective", text: "自販機を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "jihanki2", label: "自販機を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "drip", at: { node: "jihanki2" }, volume: 0.6 },
        { type: "subtitle", text: "自販機の釣り銭口から、濡れた小銭。傘の雫が、ぽたぽた、落ちる。", duration: 5 },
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
        { type: "subtitle", text: "通路の奥の灯りが、一つ、ふっと、消える。足音が、一歩、近づく。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "hokosha", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "通路の奥の暗がりに、傘を持った人影。一歩ずつ、歩いてくる。足音は、あなたの足音と、ぴったり、重なる。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "hokosha", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "hokosha", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "hokosha2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "地下道の全ての灯りが、一気に、点く。真っ白な光の中、通路を埋めるほどの、歩行者の影が、一斉に、振り向いた。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "hokosha2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "hokosha2", visible: false },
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
        { type: "lights", group: "cd", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "通路の灯りが、一つずつ、消えていく。出口の標識だけが、遠くで、緑に、光る。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "cd", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "hokosha2", visible: true },
        { type: "move", target: "hokosha2", to: [0.0, 0.0, 6.3], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "hokosha2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "hokosha2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "hokosha2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "歩行者地下道の点灯",
          text: "「いっしょに、いこう」\n翌朝、地下道の通路に、点検員の足跡が、一人分。途中から、二人分に、増えていた。",
        },
      ],
    })),
  ],
};
