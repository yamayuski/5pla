import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「水子地蔵の川べり」の演出データ。
 * interact 連鎖、zone 発火、人影 mz-hito / mz-hito2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "mizugo-d-ysnj",
  title: "水子地蔵の川べり",
  intro: [
    "夕暮れ後の川べり。",
    "水音、遠い烏の声。",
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
        { type: "subtitle", text: "川沿いの散歩の帰り。日が暮れた小道で、地蔵の列を、数える。", duration: 5 },
        { type: "objective", text: "地蔵の列を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "jizo", label: "地蔵の列を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "jizo" }, volume: 0.6 },
        { type: "subtitle", text: "風車が、無風で、からから、回る。", duration: 5 },
        { type: "objective", text: "風車の供え物を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "kazaguruma", label: "風車の供え物を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "creak", at: { node: "kazaguruma" }, volume: 0.6 },
        { type: "subtitle", text: "地蔵の前掛けが、一枚、落ちる。", duration: 5 },
        { type: "objective", text: "小さな祠を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "hokora", label: "小さな祠を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "giggle", at: { node: "hokora" }, volume: 0.6 },
        { type: "subtitle", text: "川面から、子供の笑い声。", duration: 5 },
        { type: "objective", text: "土手の階段を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "dote", label: "土手の階段を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "bell", at: { node: "dote" }, volume: 0.6 },
        { type: "subtitle", text: "祠の鈴が、一度、鳴る。", duration: 5 },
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
        { type: "subtitle", text: "数が、合わない。一体、増えている。増えたのは、あなたに、一番近い。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "mz-hito", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "川べりの先。赤い前掛けの子供の人影が、地蔵の列の端に立ち、同じ姿勢で、あなたを、見つめている。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "mz-hito", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "mz-hito", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "mz-hito2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "子供の影が、地蔵を押し倒し、小さな両手で、あなたの腕に、しがみついてくる。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "mz-hito2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "mz-hito2", visible: false },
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
        { type: "lights", group: "mz", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "帰り道が、川霧に、消える。地蔵が、全員、あなたの方を、向く。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "mz", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "mz-hito2", visible: true },
        { type: "move", target: "mz-hito2", to: [0.0, 0.0, 5.4], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "mz-hito2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "mz-hito2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "mz-hito2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "水子地蔵の川べり",
          text: "「みつけた」\n翌朝、地蔵の列に、新しい一体。前掛けは、あなたの上着と、同じ色。",
        },
      ],
    })),
  ],
};
