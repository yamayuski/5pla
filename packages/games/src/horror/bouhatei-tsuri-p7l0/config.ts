import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「防波堤の夜釣り」の演出データ。
 * 釣竿 rod → cooler → block → post の interact 連鎖、zone 発火の波、人影 tsuribito / ama、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "bouhatei-tsuri-p7l0",
  title: "防波堤の夜釣り",
  intro: [
    "夜の防波堤。",
    "波の音と、遠い汽笛。",
  ],
  spawn: { position: [0, 1.6, 0.9], lookAt: [0, 1.3, 8] },
  fog: { color: [0.04, 0.05, 0.06], density: 0.035 },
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
        { type: "subtitle", text: "深夜の防波堤。先端まで歩いて、釣りを始める。", duration: 5 },
        { type: "objective", text: "釣竿を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "rod", label: "釣竿を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "drip", at: { node: "rod" }, volume: 0.6 },
        { type: "subtitle", text: "竿が、重い。上がってきたのは、あなたの家の鍵。濡れて、錆びている。", duration: 5 },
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
        { type: "sound", sound: "rattle", at: { node: "cooler" }, volume: 0.6 },
        { type: "subtitle", text: "クーラーの中。釣れた覚えのない、片方の靴。濡れた、あなたのサイズ。", duration: 5 },
        { type: "objective", text: "消波ブロックを見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "block", label: "消波ブロックを見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "knock", at: { node: "block" }, volume: 0.6 },
        { type: "subtitle", text: "ブロックの隙間から、手が、波に合わせて、こちらを、招く。", duration: 5 },
        { type: "objective", text: "常夜灯を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "post", label: "常夜灯を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "whisper", at: { node: "post" }, volume: 0.6 },
        { type: "subtitle", text: "常夜灯の根元に、並んだ釣り糸。全部、先が、あなたの足首の方へ。", duration: 5 },
        { type: "objective", text: "" },
        { type: "heartbeat", bpm: 108 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "z1",
      when: { type: "zone", center: [0, 0, 8], radius: 2.0 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "海が、堤防の高さまで、せり上がる。足元の波が、冷たい。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "tsuribito", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "堤防の縁に、釣り人。背中を向けたまま、竿を、ずっと、引いている。", duration: 4 },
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
        { type: "visible", target: "ama", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "海から、ずぶ濡れの人影。釣り糸を、巻き取るように、足音だけが、近づく。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "ama", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "ama", visible: false },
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
        { type: "lights", group: "bt", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "波の音に混じって、堤防を叩く、足音がする。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "bt", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "ama", visible: true },
        { type: "move", target: "ama", to: [0.0, 0.0, 8.0], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "ama", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "ama" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "ama" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "防波堤の夜釣り",
          text: "「大漁ですね」\n翌朝、漁師は堤防の先端で、釣り竿だけを見つけた。糸の先には、あなたの上着が、掛かっていた。",
        },
      ],
    })),
  ],
};
