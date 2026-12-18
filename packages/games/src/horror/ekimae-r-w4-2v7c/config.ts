import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「駅前ロータリーの深夜バス」の演出データ。
 * interact 連鎖、zone 発火、人影 er-hito / er-hito2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "ekimae-r-w4-2v7c",
  title: "駅前ロータリーの深夜バス",
  intro: [
    "深夜のロータリー。",
    "アイドリングの音、遠い電車。",
  ],
  spawn: { position: [0, 1.6, 0.9], lookAt: [0, 1.3, 6.5] },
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
        { type: "subtitle", text: "終バス後の帰り道。ロータリーの時刻表を、見る。", duration: 5 },
        { type: "objective", text: "停留所の標識を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "teiryuu", label: "停留所の標識を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "creak", at: { node: "teiryuu" }, volume: 0.6 },
        { type: "subtitle", text: "ベンチの端に、誰かが、座った沈み。", duration: 5 },
        { type: "objective", text: "ベンチを見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "bench", label: "ベンチを見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "bench" }, volume: 0.6 },
        { type: "subtitle", text: "自販機の釣り銭口が、ひとりでに、鳴る。", duration: 5 },
        { type: "objective", text: "自販機を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "jihanki", label: "自販機を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "whisper", at: { node: "jihanki" }, volume: 0.6 },
        { type: "subtitle", text: "バス停の標識が、少し、回転する。", duration: 5 },
        { type: "objective", text: "時刻表を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "jikoku", label: "時刻表を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "rumble", at: { node: "jikoku" }, volume: 0.6 },
        { type: "subtitle", text: "ロータリーを回るエンジン音。", duration: 5 },
        { type: "objective", text: "" },
        { type: "heartbeat", bpm: 108 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "z1",
      when: { type: "zone", center: [0, 0, 6.5], radius: 2.0 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "最終バスの時刻の下に、手書きで、「次便　○○時○○分　あなた」。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "er-hito", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "ロータリーの奥、無灯のバス。後部座席の窓に、何人もの人影。全員が、あなたの方に、顔を、向けている。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "er-hito", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "er-hito", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "er-hito2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "回送のバスが、急ブレーキで、あなたの目の前に、止まり、扉が、開く。全員の人影が、立ち上がる。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "er-hito2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "er-hito2", visible: false },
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
        { type: "lights", group: "er", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "連絡口の自動ドアが、停止する。ロータリーの街灯が、バスの接近に、合わせて、落ちる。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "er", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "er-hito2", visible: true },
        { type: "move", target: "er-hito2", to: [0.0, 0.0, 5.8500000000000005], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "er-hito2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "er-hito2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "er-hito2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "駅前ロータリーの深夜バス",
          text: "「お乗りください」\n翌朝、ロータリーのベンチに、あなたの鞄だけ。時刻表の手書きは、消えている。",
        },
      ],
    })),
  ],
};
