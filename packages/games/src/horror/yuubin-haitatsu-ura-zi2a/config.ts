import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「郵便配達の仕分け台」の演出データ。
 * interact 連鎖、zone 発火、人影 haitatsu-in / haitatsu-in2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "yuubin-haitatsu-ura-zi2a",
  title: "郵便配達の仕分け台",
  intro: [
    "年末の郵便局。",
    "遠くで、バイクのエンジン音。",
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
        { type: "subtitle", text: "年末の郵便局。深夜の年賀状を、仕分ける。", duration: 5 },
        { type: "objective", text: "仕分け棚を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "shiwake", label: "仕分け棚を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "shiwake" }, volume: 0.6 },
        { type: "subtitle", text: "年賀状の宛先が、全て、あなたの家。差出人は、全員、お葬式に出た人。", duration: 5 },
        { type: "objective", text: "年賀状の束を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "nenga", label: "年賀状の束を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "thud", at: { node: "nenga" }, volume: 0.6 },
        { type: "subtitle", text: "消印が、昨日。何度、押し直しても、日付が、明日に、変わる。", duration: 5 },
        { type: "objective", text: "消印機を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "shouin", label: "消印機を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "shouin" }, volume: 0.6 },
        { type: "subtitle", text: "棚の一つの年賀状。「あけまして、おめでとう。今年は、一緒に」。差出人は、あなた。", duration: 5 },
        { type: "objective", text: "配達用バイクを見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "haitatsu", label: "配達用バイクを見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "rumble", at: { node: "haitatsu" }, volume: 0.6 },
        { type: "subtitle", text: "バイクのエンジンが、勝手に、かかる。ヘッドライトが、あなたを、照らす。", duration: 5 },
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
        { type: "subtitle", text: "仕分け室の奥で、郵便受けの蓋が、ぱたん、と鳴る。続いて、もう一つ。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "haitatsu-in", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "配達員の影。ポストの前で、誰もいない家の郵便受けに、何通も、手紙を、入れ続けている。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "haitatsu-in", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "haitatsu-in", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "haitatsu-in2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "仕分け棚の全ての年賀状が、舞い上がる。無数の手紙の中から、死者の腕が、一斉に、あなたの郵便受けの口を、こじ開けた。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "haitatsu-in2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "haitatsu-in2", visible: false },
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
        { type: "lights", group: "yh", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "仕分け台の上の年賀状が、一枚ずつ、あなたの方へ、滑り寄る。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "yh", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "haitatsu-in2", visible: true },
        { type: "move", target: "haitatsu-in2", to: [0.0, 0.0, 4.5], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "haitatsu-in2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "haitatsu-in2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "haitatsu-in2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "郵便配達の仕分け台",
          text: "「あけましておめでとう」\n元日、あなたの家の郵便受けに、誰も書いていない年賀状が、届いた。差出人は、全員、先立った人。最後の一枚は、あなたの字だった。",
        },
      ],
    })),
  ],
};
