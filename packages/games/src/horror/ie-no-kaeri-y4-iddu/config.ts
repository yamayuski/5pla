import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「書き込みのある蔵書印」の演出データ。
 * interact 連鎖、zone 発火、人影 ie-hito / ie-hito2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "ie-no-kaeri-y4-iddu",
  title: "書き込みのある蔵書印",
  intro: [
    "閉館後の図書館。",
    "紙の擦れる音、空調の唸り。",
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
        { type: "subtitle", text: "閉館後、図書館の書庫で、借りた本を返却する。", duration: 5 },
        { type: "objective", text: "書架を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "shoka", label: "書架を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "whisper", at: { node: "shoka" }, volume: 0.6 },
        { type: "subtitle", text: "閲覧机に、読みかけの本。栞が、あなたの髪の毛。", duration: 5 },
        { type: "objective", text: "返却カートを見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "cart", label: "返却カートを見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "buzz", at: { node: "cart" }, volume: 0.6 },
        { type: "subtitle", text: "貸出機が、勝手に、あなたの貸出履歴を、印刷し続ける。", duration: 5 },
        { type: "objective", text: "閲覧机を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "tsukue", label: "閲覧机を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "thud", at: { node: "tsukue" }, volume: 0.6 },
        { type: "subtitle", text: "書架の本が、一冊ずつ、奥から、押し出される。", duration: 5 },
        { type: "objective", text: "貸出機を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "kashidashi", label: "貸出機を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "kashidashi" }, volume: 0.6 },
        { type: "subtitle", text: "書架の間から、ページを、めくる音。", duration: 5 },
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
        { type: "subtitle", text: "本の蔵書印。あなたの学籍番号。借りた記録は、十年前。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "ie-hito", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "閉架の鉄扉の前、書架の影。本を抱えた人影が、背表紙を、ひとつずつ、舐めるように、読んでいる。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "ie-hito", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "ie-hito", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "ie-hito2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "全ての本が棚から飛び出し、抱えた本の下から、白い顔が、あなたに噛みつく。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "ie-hito2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "ie-hito2", visible: false },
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
        { type: "lights", group: "ie", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "書庫の灯りが、通路の奥から、消えていく。閉架の鉄扉に、「貸出中」の札が、掛かる。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "ie", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "ie-hito2", visible: true },
        { type: "move", target: "ie-hito2", to: [0.0, 0.0, 5.8500000000000005], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "ie-hito2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "ie-hito2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "ie-hito2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "書き込みのある蔵書印",
          text: "「返却期限は、本日です」\n翌朝の司書が、返却ポストの中に、あなたの学生証を挟んだ、一冊の本を見つける。貸出者の欄は、空白。",
        },
      ],
    })),
  ],
};
