import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「パチンコ店の閉店作業」の演出データ。
 * interact 連鎖、zone 発火、人影 kyaku9 / kyaku10、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "pachinko-kaiten-iymz",
  title: "パチンコ店の閉店作業",
  intro: [
    "閉店後のパチンコ店。",
    "遠くで、玉の転がる音。",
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
        { type: "subtitle", text: "閉店後のパチンコ店。台の玉を、抜く。", duration: 5 },
        { type: "objective", text: "島の台を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "dai", label: "島の台を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "buzz", at: { node: "dai" }, volume: 0.6 },
        { type: "subtitle", text: "奥の台の表示。「大当たり　連続　四千五百回」。手前に、玉が、溢れている。", duration: 5 },
        { type: "objective", text: "玉箱を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "tamabako", label: "玉箱を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "tamabako" }, volume: 0.6 },
        { type: "subtitle", text: "玉箱の玉が、全て、小さな、眼球のよう。転がると、こちらに、止まる。", duration: 5 },
        { type: "objective", text: "景品カウンターを見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "keihin", label: "景品カウンターを見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "keihin" }, volume: 0.6 },
        { type: "subtitle", text: "景品カウンターの交換物。「あなたの時間」。交換数、残り、わずか。", duration: 5 },
        { type: "objective", text: "防犯カメラを見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "bouhan", label: "防犯カメラを見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "static", at: { node: "bouhan" }, volume: 0.6 },
        { type: "subtitle", text: "防犯カメラの映像。満席のホール。全員が、背を向け、あなたの背を、見ている。", duration: 5 },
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
        { type: "subtitle", text: "ホールの全ての台が、一斉に、光る。音だけが、遅れて、鳴る。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "kyaku9", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "台に座る客。閉店したのに、ハンドルを、握ったまま、回し続けている。背中が、微かに、笑っている。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "kyaku9", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "kyaku9", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "kyaku10", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "全ての台が、一斉に、爆音で、大当たり。座席の全ての客が、同時に振り向き、笑顔が、顔から、剥がれ落ちた。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "kyaku10", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "kyaku10", visible: false },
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
        { type: "lights", group: "pk", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "台の音楽が、一つずつ、止まる。静寂の、ホール。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "pk", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "kyaku10", visible: true },
        { type: "move", target: "kyaku10", to: [0.0, 0.0, 5.4], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "kyaku10", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "kyaku10" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "kyaku10" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "パチンコ店の閉店作業",
          text: "「大当たり、おめでとう」\n翌朝、店の全ての台の出玉データに、一人分の、異常な連続記録。座っていた客は、あなたの名前で、記録されていた。",
        },
      ],
    })),
  ],
};
