import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「歯科医院の診察待ち」の演出データ。
 * 画面 yobidashi → uketsuke4 → zasshi7 → shinsatsu の interact 連鎖、zone 発火の振り向き、人影 kanja / ishi、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "shika-machiai-26y5",
  title: "歯科医院の診察待ち",
  intro: [
    "診療時間後の歯科医院。",
    "奥の診察室から、水の流れる音。",
  ],
  spawn: { position: [0, 1.6, 0.9], lookAt: [0, 1.3, 5] },
  fog: { color: [0.07, 0.09, 0.08], density: 0.02 },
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
        { type: "subtitle", text: "診療時間後の待合室。順番を、待つ。", duration: 5 },
        { type: "objective", text: "呼び出し画面を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "yobidashi", label: "呼び出し画面を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "chime", at: { node: "yobidashi" }, volume: 0.6 },
        { type: "subtitle", text: "画面の番号は、あなたの番号。呼び出しの電子音が、鳴り止まない。", duration: 5 },
        { type: "objective", text: "受付を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "uketsuke4", label: "受付を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "uketsuke4" }, volume: 0.6 },
        { type: "subtitle", text: "受付の問診票の主訴の欄に、あなたの筆跡。「奥歯の裏に、誰かが住んでいる」。", duration: 5 },
        { type: "objective", text: "雑誌棚を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "zasshi7", label: "雑誌棚を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "thud", at: { node: "zasshi7" }, volume: 0.6 },
        { type: "subtitle", text: "雑誌の全ての表紙が、大きく開いた口の写真。歯の数が、どれも、多すぎる。", duration: 5 },
        { type: "objective", text: "診察室の窓を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "shinsatsu", label: "診察室の窓を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "buzz", at: { node: "shinsatsu" }, volume: 0.6 },
        { type: "subtitle", text: "窓の向こうで、ドリルが、回り始める。消毒液の匂いに、あなたの口の中の、金属味。", duration: 5 },
        { type: "objective", text: "" },
        { type: "heartbeat", bpm: 108 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "z1",
      when: { type: "zone", center: [0, 0, 5], radius: 2.0 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "待合のソファの患者が、全員、同時に、こちらを向く。ドリルの音が、近づく。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "kanja", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "待合のソファに、口を大きく開けたままの患者。小さな金属音が、口の中から、鳴り続けている。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "kanja", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "kanja", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "ishi", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "診察室の扉の窓に、マスクの医師。両手に、見たことのない、長い器具。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "ishi", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "ishi", visible: false },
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
        { type: "lights", group: "sk", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "診察室の扉が、内側から、ゆっくり、開く。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "sk", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "ishi", visible: true },
        { type: "move", target: "ishi", to: [0.0, 0.0, 5.0], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "ishi", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "ishi" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "ishi" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "歯科医院の診察待ち",
          text: "「ご予約はお電話で」\n翌朝、受付のカルテには、あなたの名前と、「全抜歯、完了」の判子が、押されていた。",
        },
      ],
    })),
  ],
};
