import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「投影機の星座解説」の演出データ。
 * interact 連鎖、zone 発火、人影 pl-hito / pl-hito2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "planet-b-g6zn",
  title: "投影機の星座解説",
  intro: [
    "閉館後のプラネタリウム。",
    "空調、解説の低い声。",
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
        { type: "subtitle", text: "閉館後の点検。ドームの照明を、落として、投影を試す。", duration: 5 },
        { type: "objective", text: "投影機を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "toueiki", label: "投影機を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "rumble", at: { node: "toueiki" }, volume: 0.6 },
        { type: "subtitle", text: "投影機が、低く、唸り出す。", duration: 5 },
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
        { type: "sound", sound: "creak", at: { node: "kyakuseki" }, volume: 0.6 },
        { type: "subtitle", text: "客席が、ぎいと、一つ、沈む。", duration: 5 },
        { type: "objective", text: "操作卓を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "sousa", label: "操作卓を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "buzz", at: { node: "sousa" }, volume: 0.6 },
        { type: "subtitle", text: "操作卓の、ボタンが、勝手に、鳴る。", duration: 5 },
        { type: "objective", text: "星座早見盤を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "hayami", label: "星座早見盤を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "whisper", at: { node: "hayami" }, volume: 0.6 },
        { type: "subtitle", text: "ドームの天井で、衣擦れの音。", duration: 5 },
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
        { type: "subtitle", text: "星座早見盤の窓に、今夜の空。あなたの頭上だけ、星が、一つも、ない。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "pl-hito", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "ドームの最後列。シルエットの客が、仰向けのまま、首だけ、あなたへ、ゆっくり、傾けている。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "pl-hito", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "pl-hito", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "pl-hito2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "天井の星が一斉に消え、最後列の影が、座席ごと、あなたの目の前に、倒れ込む。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "pl-hito2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "pl-hito2", visible: false },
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
        { type: "subtitle", text: "非常口が、ロックされる。星が、ひとつずつ、消えていく。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "pl", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "pl-hito2", visible: true },
        { type: "move", target: "pl-hito2", to: [0.0, 0.0, 5.4], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "pl-hito2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "pl-hito2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "pl-hito2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "投影機の星座解説",
          text: "「次の星座は、あなたです」\n翌朝、客席のシートに、あなたの形の、くぼみが、残っている。",
        },
      ],
    })),
  ],
};
