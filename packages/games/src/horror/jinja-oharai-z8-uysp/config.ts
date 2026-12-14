import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「遡る賞味期限」の演出データ。
 * interact 連鎖、zone 発火、人影 jo-hito / jo-hito2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "jinja-oharai-z8-uysp",
  title: "遡る賞味期限",
  intro: [
    "夜の国道。",
    "店内放送の、途切れた、BGM。",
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
        { type: "subtitle", text: "深夜のコンビニ。夜勤のレジに、ひとり。", duration: 5 },
        { type: "objective", text: "レジを見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "reji", label: "レジを見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "buzz", at: { node: "reji" }, volume: 0.6 },
        { type: "subtitle", text: "弁当の棚。賞味期限が、昨日、一昨日、一年前。日付が、遡る。", duration: 5 },
        { type: "objective", text: "弁当の棚を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "bentou", label: "弁当の棚を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "creak", at: { node: "bentou" }, volume: 0.6 },
        { type: "subtitle", text: "雑誌の表紙の見出しに、あなたの名前。発売日が、明日。", duration: 5 },
        { type: "objective", text: "雑誌コーナーを見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "zasshi", label: "雑誌コーナーを見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "whisper", at: { node: "zasshi" }, volume: 0.6 },
        { type: "subtitle", text: "冷蔵ケースの中、飲み物が、全て、あなたの方を、向いている。", duration: 5 },
        { type: "objective", text: "冷蔵ケースを見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "reizou", label: "冷蔵ケースを見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "chime", at: { node: "reizou" }, volume: 0.6 },
        { type: "subtitle", text: "レジの履歴に、同じ時刻、同じ商品。購入者は、あなた。", duration: 5 },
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
        { type: "subtitle", text: "来店のチャイム。入口の自動ドアが、開いた。誰も、いない。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "jo-hito", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "雑誌コーナーの前、コートの人影。ずっと、同じページを、見ている。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "jo-hito", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "jo-hito", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "jo-hito2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "店内の全商品が、床に落ちる。コートの人影が、レジに、突進し、「これ、ください」", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "jo-hito2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "jo-hito2", visible: false },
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
        { type: "lights", group: "jo", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "店の自動ドアが、閉まったまま、開かない。蛍光灯が、一本ずつ、点滅して、消える。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "jo", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "jo-hito2", visible: true },
        { type: "move", target: "jo-hito2", to: [0.0, 0.0, 5.4], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "jo-hito2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "jo-hito2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "jo-hito2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "遡る賞味期限",
          text: "「温めますか？」\n翌朝、交代のバイトが、レジの前に、あなたの制服が、畳まれているのを、見つける。名札だけが、温かい。",
        },
      ],
    })),
  ],
};
