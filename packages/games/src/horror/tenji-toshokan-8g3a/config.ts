import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「点字図書室の朗読」の演出データ。
 * 音声リーダー reader の interact 連鎖（実況される朗読）、人影 patron / reader-figure、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "tenji-toshokan-8g3a",
  title: "点字図書室の朗読",
  intro: [
    "閉館後の点字図書室。",
    "黄色い点字ブロックの帯が、奥へ続いている。",
  ],
  spawn: { position: [0, 1.6, 1.2], lookAt: [0, 1.5, 9] },
  fog: { color: [0.06, 0.06, 0.06], density: 0.01 },
  ambient: { intensity: 0.2, color: [0.8, 0.85, 0.9] },
  flashlight: { enabled: true, intensity: 0.9, angleDeg: 38, range: 14, color: [1, 0.96, 0.88] },
  walkSpeed: 0.085,
  droneLevel: 0.05,
  triggers: [
    {
      id: "intro",
      when: { type: "time", at: 1 },
      actions: [
        { type: "sound", sound: "chime", at: "player", volume: 0.3 },
        { type: "subtitle", text: "閉館後の点字図書室。音声リーダーの動作確認を頼まれた。", duration: 5 },
        { type: "objective", text: "音声リーダーを再生する" },
      ],
    },
    {
      id: "r1",
      when: { type: "interact", target: "reader", label: "再生する", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "whisper", at: { node: "reader" }, volume: 0.6 },
        { type: "subtitle", text: "朗読が始まった。「彼は、ゆっくり、入口を振り返った」。……あなたが、いま、そうした。", duration: 5 },
        { type: "objective", text: "朗読を聞く" },
        { type: "heartbeat", bpm: 76 },
      ],
    },
    {
      id: "r2",
      when: { type: "interact", target: "reader", label: "次の章を再生する", maxDistance: 3 },
      requires: ["r1"],
      actions: [
        { type: "sound", sound: "whisper", at: { node: "reader" }, volume: 0.7 },
        { type: "subtitle", text: "「彼は、書架の間を、右へ進んだ。足音は、ない」。あなたの足音は、あるのに。", duration: 5 },
        { type: "flicker", duration: 0.4 },
        { type: "heartbeat", bpm: 88 },
      ],
    },
    {
      id: "p1",
      when: { type: "time", at: 98 },
      actions: [
        { type: "visible", target: "patron", visible: true },
        { type: "sound", sound: "rattle", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "閲覧机に、人影。指先で、何もない机の上を、なぞっている。", duration: 4 },
        { type: "heartbeat", bpm: 94 },
      ],
    },
    {
      id: "p1-gone",
      when: { type: "lookAway", target: "patron", minAngleDeg: 70 },
      requires: ["p1"],
      actions: [
        { type: "visible", target: "patron", visible: false },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "r3",
      when: { type: "interact", target: "reader", label: "続きを再生する", maxDistance: 3 },
      requires: ["r2"],
      actions: [
        { type: "sound", sound: "static", at: { node: "reader" }, volume: 0.7 },
        { type: "subtitle", text: "「彼は、右を向いた。誰かが、立っていた」。あなたは、右を向いていない。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
        { type: "flicker", duration: 0.5 },
      ],
    },
    {
      id: "f1",
      when: { type: "time", at: 140 },
      actions: [
        { type: "visible", target: "reader-figure", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "奥の書架の前に、人影。点字ブロックの帯の先に、立っている。", duration: 5 },
        { type: "heartbeat", bpm: 106 },
      ],
    },
    {
      id: "f1-gone",
      when: { type: "lookAway", target: "reader-figure", minAngleDeg: 70 },
      requires: ["f1"],
      actions: [
        { type: "visible", target: "reader-figure", visible: false },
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
        { type: "lights", group: "lib", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 114 },
        { type: "subtitle", text: "朗読が、止まった。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "lib", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "reader-figure", visible: true },
        { type: "move", target: "reader-figure", to: [0, 0, 6], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "reader-figure", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "reader-figure" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "reader-figure" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "点字図書室の朗読",
          text: "「彼は、ゆっくり、振り返った」\n翌朝、リーダーの再生履歴には、あなたが聞いていない最終章が、録音されていた。",
        },
      ],
    })),
  ],
};
