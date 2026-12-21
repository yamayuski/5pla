import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「港外の灯浮標」の演出データ。
 * interact 連鎖、zone 発火、人影 kaimen-h / kaimen-h2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "tohyou-buoy-meshi-y9c5",
  title: "港外の灯浮標",
  intro: [
    "夜の港外の海。",
    "波の、船腹を叩く音。",
  ],
  spawn: { position: [0, 1.6, 0.9], lookAt: [0, 1.3, 5.5] },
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
        { type: "subtitle", text: "夜の港外。灯浮標を、点検して回る。", duration: 5 },
        { type: "objective", text: "舵輪を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "dasa", label: "舵輪を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "dasa" }, volume: 0.6 },
        { type: "subtitle", text: "舵輪が、勝手に、回る。船の進む先は、灯浮標のない、闇の海。", duration: 5 },
        { type: "objective", text: "海図を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "kaizu2", label: "海図を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "kaizu2" }, volume: 0.6 },
        { type: "subtitle", text: "海図の灯浮標の数が、一つ、多い。増えた一つは、船の真後ろ。", duration: 5 },
        { type: "objective", text: "探照灯を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "tanshoutou", label: "探照灯を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "whisper", at: { node: "tanshoutou" }, volume: 0.6 },
        { type: "subtitle", text: "探照灯が、波間を、照らす。白い顔が、ずらり、と、並んで、こちらを、向いている。", duration: 5 },
        { type: "objective", text: "救命胴衣を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "doui", label: "救命胴衣を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "drip", at: { node: "doui" }, volume: 0.6 },
        { type: "subtitle", text: "救命胴衣が、湿っている。袖口から、水が、滴り、人の腕の形に、膨らんでいる。", duration: 5 },
        { type: "objective", text: "" },
        { type: "heartbeat", bpm: 108 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "z1",
      when: { type: "zone", center: [0, 0, 5.5], radius: 2.0 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "遠くの灯浮標が、一度、点滅する。点滅の間隔が、鼓動と、同じ。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "kaimen-h", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "窓の外の海面に、灯浮標の灯りと共に、浮かぶ人影。灯りが、点くたび、近づく。灯りが、消えると、見えない。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "kaimen-h", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "kaimen-h", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "kaimen-h2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "船が、傾く。窓から、無数の濡れた顔が、のぞく。灯浮標が、一斉に、点滅し、白い手が、船に、這い上がる。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "kaimen-h2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "kaimen-h2", visible: false },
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
        { type: "lights", group: "tb2", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "船のエンジンが、止まる。灯浮標の灯りが、船を、囲むように、並び、点滅を、揃える。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "tb2", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "kaimen-h2", visible: true },
        { type: "move", target: "kaimen-h2", to: [0.0, 0.0, 4.95], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "kaimen-h2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "kaimen-h2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "kaimen-h2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "港外の灯浮標",
          text: "「たすけて」\n翌朝、保守船が、漂流していた。海図には、あなたの字で、「灯りの下に、人」と、書かれていた。",
        },
      ],
    })),
  ],
};
