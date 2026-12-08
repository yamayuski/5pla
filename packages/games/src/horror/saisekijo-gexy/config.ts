import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「採石場のサイレン」の演出データ。
 * 発破スイッチ switch の interact とサイレン連動、人影 worker-1/2 / looming、ゲート gate。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "saisekijo-gexy",
  title: "採石場のサイレン",
  intro: [
    "夜の採石場。月明かりに岩壁が白い。",
    "管理小屋の戸締まりをして帰る。",
  ],
  spawn: { position: [0, 1.6, 1.4], lookAt: [0, 1.5, 9] },
  fog: { color: [0.05, 0.05, 0.07], density: 0.012 },
  ambient: { intensity: 0.12, color: [0.8, 0.85, 0.9] },
  flashlight: { enabled: true, intensity: 0.9, angleDeg: 38, range: 14, color: [1, 0.96, 0.88] },
  walkSpeed: 0.085,
  droneLevel: 0.05,
  triggers: [
    {
      id: "intro",
      when: { type: "time", at: 1 },
      actions: [
        { type: "sound", sound: "rumble", at: "player", volume: 0.4 },
        { type: "subtitle", text: "夜の採石場。管理小屋の鍵を閉めに来た。", duration: 5 },
        { type: "objective", text: "発破スイッチを確認する" },
      ],
    },
    {
      id: "sw",
      when: { type: "interact", target: "switch", label: "発破スイッチを確認する", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "knock", at: { node: "switch" }, volume: 0.5 },
        { type: "subtitle", text: "スイッチは、すでに入っている。カウントが、三十から動き出した。", duration: 5 },
        { type: "objective", text: "退避する" },
        { type: "heartbeat", bpm: 76 },
      ],
    },
    {
      id: "s1",
      when: { type: "after", trigger: "sw", delay: 12 },
      requires: ["sw"],
      actions: [
        { type: "sound", sound: "bell", at: "player", volume: 0.9 },
        { type: "subtitle", text: "サイレンが鳴り響く。「発破まで、十五」", duration: 5 },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
        { type: "visible", target: "worker-1", visible: true },
      ],
    },
    {
      id: "w1-gone",
      when: { type: "lookAway", target: "worker-1", minAngleDeg: 70 },
      requires: ["s1"],
      actions: [
        { type: "visible", target: "worker-1", visible: false },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "小屋の前の作業員が消えた。足音だけが、追ってくる。", duration: 5 },
      ],
    },
    {
      id: "s2",
      when: { type: "after", trigger: "sw", delay: 30 },
      requires: ["sw"],
      actions: [
        { type: "sound", sound: "bell", at: "player", volume: 1.0 },
        { type: "subtitle", text: "「発破まで、ゼロ」……何も、爆発しなかった。静寂。", duration: 5 },
        { type: "visible", target: "worker-2", visible: true },
        { type: "heartbeat", bpm: 100 },
        { type: "shake", intensity: 0.03, duration: 1 },
      ],
    },
    {
      id: "w2-gone",
      when: { type: "lookAway", target: "worker-2", minAngleDeg: 70 },
      requires: ["s2"],
      actions: [
        { type: "visible", target: "worker-2", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.5 },
      ],
    },
    {
      id: "idle",
      when: { type: "time", at: 100 },
      unless: ["sw"],
      actions: [
        { type: "sound", sound: "bell", at: "player", volume: 0.7 },
        { type: "subtitle", text: "誰も触っていないのに、サイレンが鳴った。", duration: 5 },
        { type: "heartbeat", bpm: 88 },
      ],
    },
    {
      id: "lock",
      when: { type: "time", at: 168 },
      actions: [
        { type: "door", door: "gate", state: "lock" },
        { type: "sound", sound: "slam", at: { node: "gate" }, volume: 0.8 },
        { type: "shake", intensity: 0.05, duration: 2 },
        { type: "lights", group: "quarry", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 112 },
        { type: "subtitle", text: "岩壁の上から、石が、一つ、転がり落ちた。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "quarry", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "looming", visible: true },
        { type: "move", target: "looming", to: [0, 0, 8], duration: 8 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "looming", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "looming" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "looming" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "採石場のサイレン",
          text: "「発破、完了」\n翌朝、岩壁はどこも崩れていなかった。\n作業日報の欄に、あなたの名前で「現場退避　未完了」と記されていた。",
        },
      ],
    })),
  ],
};
