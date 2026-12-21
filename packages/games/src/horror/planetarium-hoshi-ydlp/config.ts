import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「プラネタリウムの星座解説」の演出データ。
 * 投影機 tooei → kyakuseki → kaisetsu → dome9 の interact 連鎖、zone 発火の拍手、人影 kyaku / kyaku2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "planetarium-hoshi-ydlp",
  title: "プラネタリウムの星座解説",
  intro: [
    "閉館後のドーム。",
    "空調の音だけが、星の下で、続いている。",
  ],
  spawn: { position: [0, 1.6, 0.9], lookAt: [0, 1.3, 5] },
  fog: { color: [0.02, 0.03, 0.07], density: 0.035 },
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
        { type: "subtitle", text: "閉館後のドーム。投影機を点検する。", duration: 5 },
        { type: "objective", text: "投影機を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "tooei", label: "投影機を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "buzz", at: { node: "tooei" }, volume: 0.6 },
        { type: "subtitle", text: "投影機の覗き窓に、星ではなく、小さな目が、無数に光っている。", duration: 5 },
        { type: "objective", text: "客席を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "kyakuseki", label: "客席を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "thud", at: { node: "kyakuseki" }, volume: 0.6 },
        { type: "subtitle", text: "座席の番号札が、一つずつ、光る。光った席には、座った形の、窪み。", duration: 5 },
        { type: "objective", text: "解説台を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "kaisetsu", label: "解説台を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "kaisetsu" }, volume: 0.6 },
        { type: "subtitle", text: "解説原稿の最後の頁。「最後の星座は、あなた」。線が、あなたの頭上で、結ばれている。", duration: 5 },
        { type: "objective", text: "天井を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "dome9", label: "天井を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "rumble", at: { node: "dome9" }, volume: 0.6 },
        { type: "subtitle", text: "天頂の星が、一つ、消える。代わりに、顔が、映り始める。ドーム全体が、息をしている。", duration: 5 },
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
        { type: "subtitle", text: "ドームの音響から、観客の拍手が起こる。誰も、いないのに。やがて、足音。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "kyaku", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "客席の最前列に、一人。頭だけが、真上を向いたまま、動かない。星を、数えている。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "kyaku", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "kyaku", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "kyaku2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "投影機の光の中を、影が歩く。星座の線の上を、なぞるように、こちらへ。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "kyaku2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "kyaku2", visible: false },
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
        { type: "lights", group: "pl", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "星座の線が、床を這って、あなたの足元に伸びる。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "pl", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "kyaku2", visible: true },
        { type: "move", target: "kyaku2", to: [0.0, 0.0, 5.0], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "kyaku2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "kyaku2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "kyaku2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "プラネタリウムの星座解説",
          text: "「最後の星座は、あなた」\n翌週の秋の投影で、新しい星座が、加わっていた。名前は、見る者の頭上で、じっとあなたを見返していた。",
        },
      ],
    })),
  ],
};
