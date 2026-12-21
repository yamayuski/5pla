import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「屋根裏の点検口」の演出データ。
 * interact 連鎖、zone 発火、人影 sumibito / sumibito2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "yaneura-tenken-2efj",
  title: "屋根裏の点検口",
  intro: [
    "築古の家の屋根裏。",
    "梁の軋む音。",
  ],
  spawn: { position: [0, 1.6, 0.9], lookAt: [0, 1.3, 6.0] },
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
        { type: "subtitle", text: "築古の家。屋根裏の配線を、点検する。", duration: 5 },
        { type: "objective", text: "梁を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "hari", label: "梁を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "hari" }, volume: 0.6 },
        { type: "subtitle", text: "梁に、爪で引っかいた線。日付の跡が、数十本。最後の日付は、今日。", duration: 5 },
        { type: "objective", text: "断熱材を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "dannetsu", label: "断熱材を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "thud", at: { node: "dannetsu" }, volume: 0.6 },
        { type: "subtitle", text: "断熱材の下に、子どものおもちゃ。遊んだ跡が、新しい。", duration: 5 },
        { type: "objective", text: "古い行李を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "kori", label: "古い行李を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "kori" }, volume: 0.6 },
        { type: "subtitle", text: "行李の中に、人の髪と、爪。ここで、生活していた、誰かの。", duration: 5 },
        { type: "objective", text: "点検口を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "tenkenkou", label: "点検口を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "thud", at: { node: "tenkenkou" }, volume: 0.6 },
        { type: "subtitle", text: "点検口の蓋が、内側から、ことり、と、持ち上がる。", duration: 5 },
        { type: "objective", text: "" },
        { type: "heartbeat", bpm: 108 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "z1",
      when: { type: "zone", center: [0, 0, 6.0], radius: 2.0 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "真下の部屋で、足音が、あなたと、同じ歩調で、動いている。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "sumibito", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "梁の闇に、這う人影。手足が、不自然に長い。四つん這いで、あなたの真後ろに、ぴたりと、ついてくる。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "sumibito", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "sumibito", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "sumibito2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "天井板が、一斉に抜ける。下の部屋から、無数の顔が、見上げている。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "sumibito2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "sumibito2", visible: false },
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
        { type: "lights", group: "yu", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "屋根裏の梁が、軋む。来た道の点検口が、下から、塞がれた。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "yu", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "sumibito2", visible: true },
        { type: "move", target: "sumibito2", to: [0.0, 0.0, 5.4], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "sumibito2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "sumibito2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "sumibito2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "屋根裏の点検口",
          text: "「ずっと、ここに、いたよ」\n翌朝、屋根裏の梁に、新しい爪痕が、増えていた。あなたの爪の長さと、同じだった。",
        },
      ],
    })),
  ],
};
