import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「非常階段の階数表示」の演出データ。
 * interact 連鎖、zone 発火、人影 hk-hito / hk-hito2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "hijoukaidan-kai-m1-ihvf",
  title: "非常階段の階数表示",
  intro: [
    "夜の非常階段。",
    "風の、金属の音。",
  ],
  spawn: { position: [0, 1.6, 0.9], lookAt: [0, 1.3, 8.0] },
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
        { type: "subtitle", text: "ビルの飲み会の帰り。エレベーターが動かず、非常階段で降りる。", duration: 5 },
        { type: "objective", text: "階数表示を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "kaisu", label: "階数表示を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "kaisu" }, volume: 0.6 },
        { type: "subtitle", text: "消火器の位置が、さっきと同じ。同じ傷。", duration: 5 },
        { type: "objective", text: "手すりを見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "tesuri", label: "手すりを見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "bell", at: { node: "tesuri" }, volume: 0.6 },
        { type: "subtitle", text: "非常ベルが、一音だけ、鳴って、止まる。", duration: 5 },
        { type: "objective", text: "消火器を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "shokaki", label: "消火器を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "footsteps", at: { node: "shokaki" }, volume: 0.6 },
        { type: "subtitle", text: "手すりに、ひたひたと、濡れた手の跡が、先に、続く。", duration: 5 },
        { type: "objective", text: "非常ベルを見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "hijobell", label: "非常ベルを見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "step", at: { node: "hijobell" }, volume: 0.6 },
        { type: "subtitle", text: "下から、同じ靴音。こちらの歩調と、ぴったり。", duration: 5 },
        { type: "objective", text: "" },
        { type: "heartbeat", bpm: 108 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "z1",
      when: { type: "zone", center: [0, 0, 8.0], radius: 2.0 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "表示は「7F」。降りたのに、同じ。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "hk-hito", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "階段の下の踊り場、黒い人影。手すりに、両手を置いて、上を、見上げている。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "hk-hito", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "hk-hito", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "hk-hito2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "人影が、階段を、四つん這いで駆け上がる。手すりが、ぎしぎし、鳴る。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "hk-hito2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "hk-hito2", visible: false },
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
        { type: "lights", group: "hk", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "上の扉が、閉まる音。下の踊り場の灯りが、順に、消える。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "hk", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "hk-hito2", visible: true },
        { type: "move", target: "hk-hito2", to: [0.0, 0.0, 7.2], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "hk-hito2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "hk-hito2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "hk-hito2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "非常階段の階数表示",
          text: "「八階です」\n翌朝のビル。非常階段の途中、七階と七階の間に、あなたの、靴が、揃えてある。",
        },
      ],
    })),
  ],
};
