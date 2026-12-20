import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「古い映写室の巻き戻し」の演出データ。
 * interact 連鎖、zone 発火、人影 eg-hito / eg-hito2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "kaichi-b-5t11",
  title: "古い映写室の巻き戻し",
  intro: [
    "閉館後の映画館。",
    "フィルムの回る音、空調。",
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
        { type: "subtitle", text: "閉館後の映画館。フィルムの巻き戻しを、任される。", duration: 5 },
        { type: "objective", text: "映写機を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "eishaki", label: "映写機を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "eishaki" }, volume: 0.6 },
        { type: "subtitle", text: "映写機が、からからと、回る。", duration: 5 },
        { type: "objective", text: "フィルム缶を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "can", label: "フィルム缶を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "creak", at: { node: "can" }, volume: 0.6 },
        { type: "subtitle", text: "客席が、ぎいと、鳴る。", duration: 5 },
        { type: "objective", text: "巻き戻し台を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "makimodoshi", label: "巻き戻し台を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "knock", at: { node: "makimodoshi" }, volume: 0.6 },
        { type: "subtitle", text: "フィルムが、ぱちと、切れる。", duration: 5 },
        { type: "objective", text: "客席を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "seki", label: "客席を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "footsteps", at: { node: "seki" }, volume: 0.6 },
        { type: "subtitle", text: "遠くで、拍手が、ぱらぱらと、起きる。", duration: 5 },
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
        { type: "subtitle", text: "フィルム缶の貼り紙。最終上映作品、本日の巡回。上映時間は、あなたの滞在時間と、同じ。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "eg-hito", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "客席の最後列。スクリーンの光を背に、人影が、座ったまま、首だけを、真後ろに、あなたの方へ、回している。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "eg-hito", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "eg-hito", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "eg-hito2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "映写機が、焼き切れ、人影が、スクリーンの光ごと、あなたの前へ、飛び出す。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "eg-hito2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "eg-hito2", visible: false },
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
        { type: "lights", group: "eg", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "非常口が、閉まる。客席の灯りが、手前から、順に、消えていく。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "eg", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "eg-hito2", visible: true },
        { type: "move", target: "eg-hito2", to: [0.0, 0.0, 5.8500000000000005], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "eg-hito2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "eg-hito2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "eg-hito2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "古い映写室の巻き戻し",
          text: "「本日、最終回」\n翌朝、巻き戻した最終コマに、客席を振り返るあなたの顔が、焼き付いている。",
        },
      ],
    })),
  ],
};
