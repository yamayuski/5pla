import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「図書館の返却ポスト」の演出データ。
 * 返却ポスト post2 → kashidashi → shoka → housou4 の interact 連鎖、zone 発火の本の落下、人影 riyousha3 / shisho、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "toshokan-henkyaku-zcgj",
  title: "図書館の返却ポスト",
  intro: [
    "閉館後の図書館。",
    "遠くで、ページをめくる音。",
  ],
  spawn: { position: [0, 1.6, 0.9], lookAt: [0, 1.3, 6] },
  fog: { color: [0.05, 0.04, 0.03], density: 0.03 },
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
        { type: "subtitle", text: "閉館後の図書館。返却ポストの本を、回収する。", duration: 5 },
        { type: "objective", text: "返却ポストを見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "post2", label: "返却ポストを見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "post2" }, volume: 0.6 },
        { type: "subtitle", text: "ポストの本が、全て、同じ題名。『あなたの一日』。貸出票の借り主は、あなた。", duration: 5 },
        { type: "objective", text: "貸出機を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "kashidashi", label: "貸出機を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "buzz", at: { node: "kashidashi" }, volume: 0.6 },
        { type: "subtitle", text: "貸出機の画面。延滞冊数、一。延滞日数、不明。罰則は、「本人の収蔵」。", duration: 5 },
        { type: "objective", text: "書架を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "shoka", label: "書架を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "shoka" }, volume: 0.6 },
        { type: "subtitle", text: "書架の背表紙の題名が、全て、あなたの行動の記録。最後の一冊は、まだ白い。", duration: 5 },
        { type: "objective", text: "館内放送を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "housou4", label: "館内放送を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "static", at: { node: "housou4" }, volume: 0.6 },
        { type: "subtitle", text: "館内放送。「返却期限を、お守りください」。繰り返される声は、あなたの声。", duration: 5 },
        { type: "objective", text: "" },
        { type: "heartbeat", bpm: 108 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "z1",
      when: { type: "zone", center: [0, 0, 6], radius: 2.0 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "図書館中の本が、一斉に、棚から、落ちる。ページのめくれる音が、波になる。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "riyousha3", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "書架の隙間に、閲覧する人影。本を開いたまま、何ページも、めくらない。顔は、本に、隠れている。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "riyousha3", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "riyousha3", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "shisho", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "書架の奥から、本を抱えた司書。貸出票を持った手が、あなたに伸びる。表紙は、全て、あなたの顔。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "shisho", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "shisho", visible: false },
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
        { type: "lights", group: "th", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "書架の間の足音が、貸出カウンターを、囲む。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "th", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "shisho", visible: true },
        { type: "move", target: "shisho", to: [0.0, 0.0, 6.0], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "shisho", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "shisho" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "shisho" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "図書館の返却ポスト",
          text: "「返却期限は、今夜です」\n翌朝、図書館の書架に、新しい一冊が増えていた。背表紙の題名は、あなたの名前。貸出中の札が、かかっていた。",
        },
      ],
    })),
  ],
};
