import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「自動車教習所のコース」の演出データ。
 * interact 連鎖、zone 発火、人影 kyo-hito / kyo-hito2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "rensyuujou-ee-d1-dg47",
  title: "自動車教習所のコース",
  intro: [
    "夜の教習所。",
    "エンジン音、遠い警笛。",
  ],
  spawn: { position: [0, 1.6, 0.9], lookAt: [0, 1.3, 10.0] },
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
        { type: "subtitle", text: "閉校後の夜、教習所のコースを、確認する。", duration: 5 },
        { type: "objective", text: "教習車を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "kyoushuu", label: "教習車を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "buzz", at: { node: "kyoushuu" }, volume: 0.6 },
        { type: "subtitle", text: "信号が、赤のまま、点滅し続ける。", duration: 5 },
        { type: "objective", text: "信号を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "shingou2", label: "信号を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "thud", at: { node: "shingou2" }, volume: 0.6 },
        { type: "subtitle", text: "踏切模型が、勝手に、下りる。", duration: 5 },
        { type: "objective", text: "踏切模型を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "fumikiri", label: "踏切模型を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "fumikiri" }, volume: 0.6 },
        { type: "subtitle", text: "コーンが、一つずつ、倒れる。", duration: 5 },
        { type: "objective", text: "コーンを見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "cone", label: "コーンを見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "rumble", at: { node: "cone" }, volume: 0.6 },
        { type: "subtitle", text: "エンジンの、かかる音。", duration: 5 },
        { type: "objective", text: "" },
        { type: "heartbeat", bpm: 108 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "z1",
      when: { type: "zone", center: [0, 0, 10.0], radius: 2.0 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "教習車のライトが、点く。助手席に、人影。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "kyo-hito", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "コースの奥、停まった教習車の助手席に、座る人影。ハンドルを、見えない手が、切っている。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "kyo-hito", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "kyo-hito", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "kyo-hito2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "教習車が急発進し、ライトが一直線にあなたを照らす。助手席の人影が、窓から身を乗り出す。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "kyo-hito2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "kyo-hito2", visible: false },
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
        { type: "lights", group: "kyo", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "出口のゲートが閉まり、コースの全ての灯りが、消える。教習車が、走り出す。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "kyo", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "kyo-hito2", visible: true },
        { type: "move", target: "kyo-hito2", to: [0.0, 0.0, 9.0], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "kyo-hito2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "kyo-hito2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "kyo-hito2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "自動車教習所のコース",
          text: "「路上教習、開始」\n翌朝、教習車の助手席に、あなたの身分証と、「仮免、合格」の印の付いた、学科の用紙。",
        },
      ],
    })),
  ],
};
