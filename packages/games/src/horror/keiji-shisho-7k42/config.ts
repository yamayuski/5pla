import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「古いビルの屋上の貯水槽」の演出データ。
 * interact 連鎖、zone 発火、人影 kouji-in / kouji-in2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "keiji-shisho-7k42",
  title: "古いビルの屋上の貯水槽",
  intro: [
    "雑居ビルの屋上。",
    "遠くで、街の、夜の音。",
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
        { type: "subtitle", text: "古い雑居ビルの屋上。貯水槽を、点検する。", duration: 5 },
        { type: "objective", text: "貯水槽を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "chosui", label: "貯水槽を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "thud", at: { node: "chosui" }, volume: 0.6 },
        { type: "subtitle", text: "蓋の裏に、爪痕。水の中から、押し上げた角度。新しい。", duration: 5 },
        { type: "objective", text: "塩素測定器を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "ensoki", label: "塩素測定器を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "buzz", at: { node: "ensoki" }, volume: 0.6 },
        { type: "subtitle", text: "塩素の測定値が、ゼロ。それなのに、水が、生ぬるい。人肌。", duration: 5 },
        { type: "objective", text: "点検記録を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "kiroku5", label: "点検記録を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "kiroku5" }, volume: 0.6 },
        { type: "subtitle", text: "記録簿の前任者の署名。「水の中、満員」。日付が、毎回、同じ。", duration: 5 },
        { type: "objective", text: "ハシゴを見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "hashigo", label: "ハシゴを見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "drip", at: { node: "hashigo" }, volume: 0.6 },
        { type: "subtitle", text: "ハシゴの踏み板が、濡れている。足跡が、水槽へ、向かっている。", duration: 5 },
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
        { type: "subtitle", text: "貯水槽の水が、ごぼ、と泡立つ。蓋が、わずかに、浮く。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "kouji-in", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "梯子の途中に、作業員。貯水槽の蓋に、耳を、当てたまま、一段も、上がらない。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "kouji-in", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "kouji-in", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "kouji-in2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "貯水槽の蓋が、吹き飛ぶ。水と共に、無数の白い手が、あなたの足首を、貯水槽の中へ、引きずり込む。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "kouji-in2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "kouji-in2", visible: false },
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
        { type: "lights", group: "kc", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "蓋が、ずず、と、持ち上がる。水の音が、近い。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "kc", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "kouji-in2", visible: true },
        { type: "move", target: "kouji-in2", to: [0.0, 0.0, 4.5], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "kouji-in2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "kouji-in2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "kouji-in2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "古いビルの屋上の貯水槽",
          text: "「みんな、まってた」\n翌日、ビルの全ての蛇口から、微かに、人の髪の匂いのする水が出た。屋上の点検記録は、あなたの署名で、終わっていた。",
        },
      ],
    })),
  ],
};
