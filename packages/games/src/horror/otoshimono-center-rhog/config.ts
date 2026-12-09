import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「落とし物センターの受取人」の演出データ。
 * 預かり票 slips / 傘立て umbrellas / 棚 shelf の interact 連鎖、人影 owner / passenger、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "otoshimono-center-rhog",
  title: "落とし物センターの受取人",
  intro: [
    "終電後の駅の遺失物取扱所。",
    "蛍光灯の音だけが、静かに、続いている。",
  ],
  spawn: { position: [0, 1.6, 1.0], lookAt: [0, 1.4, 6] },
  fog: { color: [0.06, 0.07, 0.08], density: 0.011 },
  ambient: { intensity: 0.26, color: [0.8, 0.85, 0.9] },
  flashlight: { enabled: true, intensity: 0.9, angleDeg: 38, range: 14, color: [1, 0.96, 0.88] },
  walkSpeed: 0.085,
  droneLevel: 0.05,
  triggers: [
    {
      id: "intro",
      when: { type: "time", at: 1 },
      actions: [
        { type: "sound", sound: "chime", at: "player", volume: 0.3 },
        { type: "subtitle", text: "終電後の遺失物取扱所。明日の引き渡し分を、預かり票の順に並べ直す。", duration: 5 },
        { type: "objective", text: "預かり票を確認する" },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "slips", label: "預かり票を確認する", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "slips" }, volume: 0.5 },
        { type: "subtitle", text: "今夜の日付の票が、十二枚。持ち主の欄は、今夜この駅で降りた人の、人数と、同じ。", duration: 5 },
        { type: "objective", text: "傘立てを見る" },
        { type: "heartbeat", bpm: 76 },
      ],
    },
    {
      id: "u1",
      when: { type: "interact", target: "umbrellas", label: "傘立てを見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "drip", at: { node: "umbrellas" }, volume: 0.6 },
        { type: "subtitle", text: "濡れた傘が、一本ずつ、増える。今夜は、雨は、降っていない。", duration: 5 },
        { type: "objective", text: "棚を見る" },
        { type: "flicker", duration: 0.4 },
        { type: "heartbeat", bpm: 88 },
      ],
    },
    {
      id: "o1",
      when: { type: "time", at: 100 },
      actions: [
        { type: "visible", target: "owner", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "窓口の外に、受取人。無言で、預かり票を、差し出している。名前は、読めない。", duration: 4 },
        { type: "face", target: "owner" },
        { type: "heartbeat", bpm: 94 },
      ],
    },
    {
      id: "o1-gone",
      when: { type: "lookAway", target: "owner", minAngleDeg: 70 },
      requires: ["o1"],
      actions: [
        { type: "visible", target: "owner", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "sh1",
      when: { type: "interact", target: "shelf", label: "棚を見る", maxDistance: 3 },
      requires: ["u1"],
      actions: [
        { type: "sound", sound: "thud", at: { node: "shelf" }, volume: 0.7 },
        { type: "subtitle", text: "最後の一段。定期券。写真は、あなた。有効期限は、今夜の、零時四十七分まで。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
        { type: "flicker", duration: 0.5 },
      ],
    },
    {
      id: "p1",
      when: { type: "time", at: 145 },
      actions: [
        { type: "visible", target: "passenger", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "棚の奥に、背の高い乗客の影。傘を、閉じたまま、床に、水たまりを作っている。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "p1-gone",
      when: { type: "lookAway", target: "passenger", minAngleDeg: 70 },
      requires: ["p1"],
      actions: [
        { type: "visible", target: "passenger", visible: false },
        { type: "sound", sound: "drip", at: "behind", volume: 0.5 },
      ],
    },
    {
      id: "lock",
      when: { type: "time", at: 168 },
      actions: [
        { type: "door", door: "exit-door", state: "lock" },
        { type: "sound", sound: "slam", at: { node: "exit-door" }, volume: 0.8 },
        { type: "shake", intensity: 0.04, duration: 1.5 },
        { type: "lights", group: "lost", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "時計が、0:47で、止まった。窓口の呼び鈴が、鳴る。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "lost", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "passenger", visible: true },
        { type: "move", target: "passenger", to: [-1, 0, 5], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "passenger", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "passenger" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "passenger" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "落とし物センターの受取人",
          text: "「落とし物を、受け取りに来ました」\n翌朝、遺失物取扱所の棚には、あなたの定期券が戻っていた。預かり票の持ち主の欄には、あなたの名前と、署名があった。",
        },
      ],
    })),
  ],
};
