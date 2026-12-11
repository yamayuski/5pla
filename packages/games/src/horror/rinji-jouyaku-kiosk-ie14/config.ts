import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「駅ナカの書店の閉店作業」の演出データ。
 * レジ reji2 → henpin → hiradai → mirror3 の interact 連鎖、zone 発火の本の迫り出し、人影 kyaku7 / kyaku8、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "rinji-jouyaku-kiosk-ie14",
  title: "駅ナカの書店の閉店作業",
  intro: [
    "終電後の駅ナカの書店。",
    "遠くで、改札の閉まる音。",
  ],
  spawn: { position: [0, 1.6, 0.9], lookAt: [0, 1.3, 5] },
  fog: { color: [0.06, 0.055, 0.045], density: 0.03 },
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
        { type: "subtitle", text: "終電後の駅ナカ書店。レジを、締める。", duration: 5 },
        { type: "objective", text: "レジを見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "reji2", label: "レジを見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "reji2" }, volume: 0.6 },
        { type: "subtitle", text: "レジの売上履歴。今夜の最後の客。購入：「あなたの手記」。購入者：あなた。", duration: 5 },
        { type: "objective", text: "返品の山を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "henpin", label: "返品の山を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "henpin" }, volume: 0.6 },
        { type: "subtitle", text: "返品の山の一番上の本。表紙は、あなたの顔写真。帯に「衝撃の最期」。", duration: 5 },
        { type: "objective", text: "平台を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "hiradai", label: "平台を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "hiradai" }, volume: 0.6 },
        { type: "subtitle", text: "平台の新刊の全てが、同じ本。ページを、めくると、あなたの、今夜の行動が、書いてある。", duration: 5 },
        { type: "objective", text: "ミラーを見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "mirror3", label: "ミラーを見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "static", at: { node: "mirror3" }, volume: 0.6 },
        { type: "subtitle", text: "防犯ミラーの中に、書棚の間を歩く、客の人影。振り向くと、誰も、いない。", duration: 5 },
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
        { type: "subtitle", text: "書店の全ての本が、棚から、少しずつ、迫り出す。ページが、ざわめく。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "kyaku7", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "書棚の陰に、立ち読みの客。同じページを、何時間も、開いたまま。頁の影が、顔に落ちている。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "kyaku7", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "kyaku7", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "kyaku8", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "平台の本が、一斉に、ページを開く。書棚の奥から、本を抱えた客が、這うように、近づく。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "kyaku8", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "kyaku8", visible: false },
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
        { type: "lights", group: "ek", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "書棚の間の足音が、レジの前に、集まる。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "ek", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "kyaku8", visible: true },
        { type: "move", target: "kyaku8", to: [0.0, 0.0, 5.0], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "kyaku8", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "kyaku8" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "kyaku8" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "駅ナカの書店の閉店作業",
          text: "「最終章、です」\n翌朝、書店の新刊の平台に、新しい一冊。著者は、あなた。最後の頁は、「完」の一文字で、ちぎれていた。",
        },
      ],
    })),
  ],
};
