import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「温泉卵の源泉小屋」の演出データ。
 * interact 連鎖、zone 発火、人影 jiisan / jiisan2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "onsen-tamago-gensen-fx8m",
  title: "温泉卵の源泉小屋",
  intro: [
    "山の源泉小屋。",
    "遠くで、湯の湧く音。",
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
        { type: "subtitle", text: "山の源泉小屋。温泉卵の、籠を、引き上げる。", duration: 5 },
        { type: "objective", text: "卵の籠を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "kago2", label: "卵の籠を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "kago2" }, volume: 0.6 },
        { type: "subtitle", text: "籠の卵が、増えている。一つ、割る。黄身に、小さな、赤い糸。", duration: 5 },
        { type: "objective", text: "源泉の池を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "ike", label: "源泉の池を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "drip", at: { node: "ike" }, volume: 0.6 },
        { type: "subtitle", text: "源泉の池の水面に、波紋が、広がる。誰も、触れていない。", duration: 5 },
        { type: "objective", text: "湯気の窓を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "madoG", label: "湯気の窓を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "thud", at: { node: "madoG" }, volume: 0.6 },
        { type: "subtitle", text: "湯気の窓に、手形。内側から、ではなく、外から。", duration: 5 },
        { type: "objective", text: "温度計を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "ondoG", label: "温度計を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "buzz", at: { node: "ondoG" }, volume: 0.6 },
        { type: "subtitle", text: "温度計が、百度を、超える。小屋の中は、凍える寒さ。", duration: 5 },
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
        { type: "subtitle", text: "湯気の向こうで、ぽちゃん、と、何かが、落ちた。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "jiisan", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "池の向こうに、笠の老人。池に、籠を、沈め、引き上げるたびに、卵を、数えている。顔は、湯気の中。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "jiisan", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "jiisan", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "jiisan2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "池の水が、一斉に沸騰する。湯気の中から、無数の卵が、浮かび上がり、全て、同時に、割れる。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "jiisan2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "jiisan2", visible: false },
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
        { type: "lights", group: "og", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "池の水が、せり上がる。足元まで、熱い湯気が、迫る。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "og", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "jiisan2", visible: true },
        { type: "move", target: "jiisan2", to: [0.0, 0.0, 4.5], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "jiisan2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "jiisan2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "jiisan2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "温泉卵の源泉小屋",
          text: "「ゆで加減、どう？」\n翌朝、源泉小屋の籠には、卵が一つ、増えていた。割ると、中に、小さな、あなたの顔が、入っていた。",
        },
      ],
    })),
  ],
};
