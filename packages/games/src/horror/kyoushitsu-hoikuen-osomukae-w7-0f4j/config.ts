import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「延長保育のお迎え」の演出データ。
 * interact 連鎖、zone 発火、人影 hy-hito / hy-hito2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "kyoushitsu-hoikuen-osomukae-w7-0f4j",
  title: "延長保育のお迎え",
  intro: [
    "夜の保育園。",
    "遠くで、オルゴール。",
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
        { type: "subtitle", text: "延長保育の時間。我が子を、お迎えに、保育室へ。", duration: 5 },
        { type: "objective", text: "ままごとセットを見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "mama", label: "ままごとセットを見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "mama" }, volume: 0.6 },
        { type: "subtitle", text: "ままごとの、お皿に、食べ物の、かわりに、小さな、爪。", duration: 5 },
        { type: "objective", text: "お道具箱を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "odogu", label: "お道具箱を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "creak", at: { node: "odogu" }, volume: 0.6 },
        { type: "subtitle", text: "お道具箱の名前シール。全部、あなたの子の名前。持ち主は、ひとりもいない。", duration: 5 },
        { type: "objective", text: "連絡帳を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "renraku", label: "連絡帳を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "buzz", at: { node: "renraku" }, volume: 0.6 },
        { type: "subtitle", text: "絵本棚の絵本が、全部、あなたの、顔で、表紙になっている。", duration: 5 },
        { type: "objective", text: "絵本棚を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "ehon", label: "絵本棚を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "whisper", at: { node: "ehon" }, volume: 0.6 },
        { type: "subtitle", text: "奥の部屋から、子守唄。保育士の声が、あなたの、母の、声。", duration: 5 },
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
        { type: "subtitle", text: "連絡帳に、「今日も、おむかえ、なし」。あなたの、子ではない。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "hy-hito", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "保育室の奥、お昼寝布団の上に、小さな人影。正座で、背を向けて、動かない。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "hy-hito", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "hy-hito", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "hy-hito2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "小さな人影が、くるりと振り返る。顔が、あなたの、顔。「おむかえ、おそいよ」", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "hy-hito2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "hy-hito2", visible: false },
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
        { type: "lights", group: "hy", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "玄関の鍵が、外から閉まる。園児の人影が、保育室の四隅に、整列し始める。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "hy", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "hy-hito2", visible: true },
        { type: "move", target: "hy-hito2", to: [0.0, 0.0, 5.4], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "hy-hito2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "hy-hito2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "hy-hito2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "延長保育のお迎え",
          text: "「ママ（パパ）、ずっと、いっしょに、あそぼ」\n翌朝、保育園の連絡帳。「今日のお迎え、なし」の下に、あなたの名前が、ずらり、と並んでいた。",
        },
      ],
    })),
  ],
};
