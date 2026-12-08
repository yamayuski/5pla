import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「ナイター照明」の演出データ。
 * 照明 group tower-a/b/c、スイッチ switch-a/b/c、人影 p1〜p3 / catcher。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "kasen-ground-h9xg",
  title: "ナイター照明",
  intro: [
    "河川敷の野球場。夜間は無人だが、照明の点検を頼まれた。",
    "スイッチは三つ。順番に、入れていく。",
  ],
  spawn: { position: [0, 1.6, 2.0], lookAt: [0, 1.5, 14] },
  fog: { color: [0.02, 0.03, 0.05], density: 0.01 },
  ambient: { intensity: 0.12, color: [0.8, 0.85, 0.9] },
  flashlight: { enabled: true, intensity: 0.9, angleDeg: 38, range: 14, color: [1, 0.96, 0.88] },
  walkSpeed: 0.085,
  droneLevel: 0.05,
  triggers: [
    {
      id: "intro",
      when: { type: "time", at: 1 },
      actions: [
        { type: "sound", sound: "rumble", at: "player", volume: 0.2 },
        { type: "subtitle", text: "河川敷のグラウンド。照明は手動式で、三基を順番に入れる決まりだ。", duration: 5 },
        { type: "objective", text: "照明塔のスイッチを入れる" },
      ],
    },
    {
      id: "a",
      when: { type: "interact", target: "switch-a", label: "照明Aを入れる", maxDistance: 3 },
      actions: [
        { type: "lights", group: "tower-a", on: true },
        { type: "sound", sound: "thud", at: { node: "switch-a" }, volume: 0.6 },
        { type: "subtitle", text: "バチン、と音がして内野が白く照らされた。誰もいない。", duration: 5 },
      ],
    },
    {
      id: "b",
      when: { type: "interact", target: "switch-b", label: "照明Bを入れる", maxDistance: 3 },
      requires: ["a"],
      actions: [
        { type: "lights", group: "tower-b", on: true },
        { type: "sound", sound: "thud", at: { node: "switch-b" }, volume: 0.6 },
        { type: "visible", target: "p1", visible: true },
        { type: "subtitle", text: "右翼が明るくなった。外野に、人影が一つ。……守備の練習は、ないはず。", duration: 5 },
        { type: "heartbeat", bpm: 78 },
      ],
    },
    {
      id: "p1-move",
      when: { type: "lookAway", target: "p1", minAngleDeg: 70 },
      requires: ["b"],
      actions: [
        { type: "move", target: "p1", to: [-3, 0, 15], duration: 1.5 },
        { type: "sound", sound: "step", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "目を離した間に、人影が内野に近づいた。", duration: 4 },
      ],
    },
    {
      id: "c",
      when: { type: "interact", target: "switch-c", label: "照明Cを入れる", maxDistance: 3 },
      requires: ["b"],
      actions: [
        { type: "lights", group: "tower-c", on: true },
        { type: "sound", sound: "thud", at: { node: "switch-c" }, volume: 0.6 },
        { type: "visible", target: "p2", visible: true },
        { type: "visible", target: "p3", visible: true },
        { type: "subtitle", text: "三基目。外野に、人影が三つ。……さっきより、近い。", duration: 5 },
        { type: "heartbeat", bpm: 95 },
        { type: "objective", text: "照明を切って帰る（Aのスイッチ）" },
      ],
    },
    {
      id: "p-move",
      when: { type: "time", at: 120 },
      requires: ["c"],
      actions: [
        { type: "move", target: "p2", to: [2, 0, 14], duration: 6 },
        { type: "move", target: "p3", to: [0, 0, 18], duration: 6 },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "flicker",
      when: { type: "time", at: 150 },
      actions: [
        { type: "lights", group: "tower-b", on: false },
        { type: "flicker", duration: 0.6 },
        { type: "sound", sound: "buzz", at: "player", volume: 0.5 },
        { type: "drone", level: 0.25 },
        { type: "subtitle", text: "照明Bが落ちた。人影が、二塁ベースの上に並んでいる。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "dark",
      when: { type: "time", at: 190 },
      actions: [
        { type: "lights", group: "tower-a", on: false },
        { type: "lights", group: "tower-c", on: false },
        { type: "sound", sound: "slam", at: "behind", volume: 0.8 },
        { type: "shake", intensity: 0.03, duration: 1.5 },
        { type: "subtitle", text: "残りの照明も、いっせいに落ちた。バックネットの方で、金網を叩く音。", duration: 5 },
        { type: "heartbeat", bpm: 120 },
        { type: "fog", density: 0.05, duration: 3 },
        { type: "objective", text: "スイッチを入れ直す" },
      ],
    },
    {
      id: "relight",
      when: { type: "interact", target: "switch-a", label: "照明Aを入れ直す", maxDistance: 3 },
      requires: ["dark"],
      unless: SCARES,
      actions: [
        { type: "lights", group: "tower-a", on: true },
        { type: "visible", target: "catcher", visible: true },
        { type: "sound", sound: "thud", at: { node: "switch-a" }, volume: 0.8 },
        { type: "heartbeat", bpm: 138 },
        { type: "objective", text: "" },
        { type: "subtitle", text: "バックネット裏に、キャッチャーが一人、しゃがんでこちらを向いている。", duration: 5 },
      ],
    },
    {
      id: "auto-relight",
      when: { type: "after", trigger: "dark", delay: 34 },
      unless: ["relight", "scare-hit", "scare-timeout"],
      actions: [
        { type: "lights", group: "tower-a", on: true },
        { type: "visible", target: "catcher", visible: true },
        { type: "sound", sound: "buzz", at: "player", volume: 0.8 },
        { type: "heartbeat", bpm: 138 },
        { type: "objective", text: "" },
        { type: "subtitle", text: "照明が、ひとりでに点いた。後ろに、キャッチャーがしゃがんでいる。", duration: 5 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "catcher", maxAngleDeg: 25, maxDistance: 16 },
      requiresAny: ["relight", "auto-relight"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "catcher" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 330 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "catcher" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "ナイター照明",
          text: "翌朝、グラウンドの水たまりには、守備位置の数より一つ多い足跡が残っていた。\nキャッチャーの足跡だけは、バックネット裏から、あなたの足跡の隣へ続いていた。",
        },
      ],
    })),
  ],
};
