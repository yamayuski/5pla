import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「卓球場のラリー」の演出データ。
 * 卓球台 table-a / 受付 desk の interact 連鎖、人影 opponent / referee、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "takkyu-jo-juxj",
  title: "卓球場のラリー",
  intro: [
    "閉店後の町の卓球場。",
    "ボールの跳ねる音だけが、続いている。",
  ],
  spawn: { position: [0, 1.6, 1.2], lookAt: [0, 1.4, 8] },
  fog: { color: [0.05, 0.06, 0.06], density: 0.01 },
  ambient: { intensity: 0.22, color: [0.8, 0.85, 0.9] },
  flashlight: { enabled: true, intensity: 0.9, angleDeg: 38, range: 14, color: [1, 0.96, 0.88] },
  walkSpeed: 0.085,
  droneLevel: 0.05,
  triggers: [
    {
      id: "intro",
      when: { type: "time", at: 1 },
      actions: [
        { type: "sound", sound: "chime", at: "player", volume: 0.3 },
        { type: "subtitle", text: "閉店後の卓球場。忘れたラケットを取りに戻った。台のほうで、球の音がしている。", duration: 5 },
        { type: "objective", text: "台を確かめる" },
      ],
    },
    {
      id: "a1",
      when: { type: "interact", target: "table-a", label: "台に立つ", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "knock", at: { node: "table-a" }, volume: 0.5 },
        { type: "subtitle", text: "コン、コン。ボールが、台の向こうから、ひとりでに、跳ねて返ってきた。", duration: 5 },
        { type: "objective", text: "打ち返す" },
        { type: "heartbeat", bpm: 74 },
      ],
    },
    {
      id: "a2",
      when: { type: "interact", target: "table-a", label: "打ち返す", maxDistance: 3 },
      requires: ["a1"],
      actions: [
        { type: "sound", sound: "knock", at: { node: "table-a" }, volume: 0.8 },
        { type: "subtitle", text: "返球が、速い。次は、もっと速い。相手の台の側に、足音だけがある。", duration: 5 },
        { type: "flicker", duration: 0.4 },
        { type: "heartbeat", bpm: 90 },
      ],
    },
    {
      id: "o1",
      when: { type: "time", at: 98 },
      actions: [
        { type: "visible", target: "opponent", visible: true },
        { type: "sound", sound: "rattle", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "台の向こうに、白いユニフォームの人。ラケットを構えたまま、顔を伏せている。", duration: 4 },
        { type: "heartbeat", bpm: 94 },
      ],
    },
    {
      id: "o1-gone",
      when: { type: "lookAway", target: "opponent", minAngleDeg: 70 },
      requires: ["o1"],
      actions: [
        { type: "visible", target: "opponent", visible: false },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "d1",
      when: { type: "interact", target: "desk", label: "受付を確かめる", maxDistance: 3 },
      requires: ["a2"],
      actions: [
        { type: "sound", sound: "thud", at: { node: "desk" }, volume: 0.6 },
        { type: "subtitle", text: "貸出ノートの最終行。「対戦者　あなた」。時刻は、いまから、五分後。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
        { type: "flicker", duration: 0.5 },
      ],
    },
    {
      id: "r1",
      when: { type: "time", at: 140 },
      actions: [
        { type: "visible", target: "referee", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "審判席に、人影。「０－十一」。スコアが、勝手に、動いている。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "r1-gone",
      when: { type: "lookAway", target: "referee", minAngleDeg: 70 },
      requires: ["r1"],
      actions: [
        { type: "visible", target: "referee", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.5 },
      ],
    },
    {
      id: "lock",
      when: { type: "time", at: 168 },
      actions: [
        { type: "door", door: "exit-door", state: "lock" },
        { type: "sound", sound: "slam", at: { node: "exit-door" }, volume: 0.8 },
        { type: "shake", intensity: 0.04, duration: 1.5 },
        { type: "lights", group: "hall", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "「マッチポイント」", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "hall", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "opponent", visible: true },
        { type: "move", target: "opponent", to: [0, 0, 5], duration: 5 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "opponent", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "opponent" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "opponent" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "卓球場のラリー",
          text: "「サーブ、どうぞ」\n翌朝、卓球場のスコアボードには、「０－十一」と、あなたの名前が、残されていた。",
        },
      ],
    })),
  ],
};
