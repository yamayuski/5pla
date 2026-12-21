import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「配電盤室の遮断器」の演出データ。
 * interact 連鎖、zone 発火、人影 sagyoin / sagyoin2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "haiden-mamoru-5q1g",
  title: "配電盤室の遮断器",
  intro: [
    "停電後の配電室。",
    "変圧器の低い唸り。",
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
        { type: "subtitle", text: "停電後の工場。配電盤室で、復旧作業をする。", duration: 5 },
        { type: "objective", text: "主遮断器を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "shadan", label: "主遮断器を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "buzz", at: { node: "shadan" }, volume: 0.6 },
        { type: "subtitle", text: "遮断器を入れる。遠くで、ドアの開く音。誰もいない第三工場の灯りが、点いた。", duration: 5 },
        { type: "objective", text: "配電盤を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "haiden", label: "配電盤を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "buzz", at: { node: "haiden" }, volume: 0.6 },
        { type: "subtitle", text: "配電盤の表示。「使用中　一名」。この部屋にいるのは、あなた一人のはず。", duration: 5 },
        { type: "objective", text: "非常灯を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "hijo", label: "非常灯を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "heartbeat", at: { node: "hijo" }, volume: 0.6 },
        { type: "subtitle", text: "非常灯が、赤く点滅する。点滅の間隔が、心音と、重なる。", duration: 5 },
        { type: "objective", text: "工具箱を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "kogu", label: "工具箱を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "kogu" }, volume: 0.6 },
        { type: "subtitle", text: "工具箱の絶縁手袋。内側が、濡れている。誰かの汗の、匂い。", duration: 5 },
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
        { type: "subtitle", text: "配電盤の奥で、ばちっ、と火花の音。焦げた匂いが、鼻をつく。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "sagyoin", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "配電盤の間に、作業服の人影。全身が黒く焦げ、遮断器のレバーに、手を伸ばしている。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "sagyoin", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "sagyoin", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "sagyoin2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "全ての遮断器が、一斉に落ちる。暗闇の中、火花が、人の顔の形に、散る。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "sagyoin2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "sagyoin2", visible: false },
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
        { type: "lights", group: "hd", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "主遮断器が、ひとりでに落ちる。部屋が、闇に沈む。非常灯だけが、赤く、残る。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "hd", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "sagyoin2", visible: true },
        { type: "move", target: "sagyoin2", to: [0.0, 0.0, 5.4], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "sagyoin2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "sagyoin2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "sagyoin2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "配電盤室の遮断器",
          text: "「通電、完了」\n翌朝、配電盤の遮断器の一つに、焦げた手形が、残っていた。あなたの手と、同じ大きさだった。",
        },
      ],
    })),
  ],
};
