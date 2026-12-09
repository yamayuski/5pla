import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「焼却炉の灰」の演出データ。
 * 照明 group yard/furnace、炉の扉 furnace-door、人影 s1〜s3 / burnt。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "shokyakuro-kwdt",
  title: "焼却炉の灰",
  intro: [
    "学校の裏庭の焼却炉。落ち葉を、最後にくべて、帰る。",
    "夜の校舎は、無人だ。",
  ],
  spawn: { position: [0, 1.6, 1.0], lookAt: [0, 1.5, 12] },
  fog: { color: [0.04, 0.03, 0.03], density: 0.014 },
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
        { type: "subtitle", text: "学校の裏庭。用務員の最後の仕事、焼却炉に落ち葉をくべる。", duration: 5 },
        { type: "objective", text: "落ち葉を炉に入れて、施錠する" },
      ],
    },
    {
      id: "leaves",
      when: { type: "interact", target: "leaves-sign", label: "落ち葉を運ぶ", maxDistance: 3 },
      actions: [
        { type: "sound", sound: "rattle", at: "player", volume: 0.3 },
        { type: "subtitle", text: "落ち葉の山の下から、細い、焦げた、棒切れのようなものが、一本。", duration: 5 },
        { type: "heartbeat", bpm: 72 },
      ],
    },
    {
      id: "furn1",
      when: { type: "interact", target: "sign", label: "炉に火を入れる", maxDistance: 3 },
      requires: ["leaves"],
      actions: [
        { type: "lights", group: "furnace", on: true },
        { type: "door", door: "furnace-door", state: "open" },
        { type: "sound", sound: "rumble", at: { node: "furnace-door" }, volume: 0.6 },
        { type: "subtitle", text: "炉に落ち葉をくべて、扉を閉める。……中から、コン、と、小さな音。", duration: 5 },
        { type: "door", door: "furnace-door", state: "close" },
        { type: "heartbeat", bpm: 80 },
      ],
    },
    {
      id: "knock1",
      when: { type: "after", trigger: "furn1", delay: 6 },
      actions: [
        { type: "sound", sound: "knock", at: { node: "furnace-door" }, volume: 0.7 },
        { type: "subtitle", text: "コン、コン。炉の中から、扉を、叩き返す音。", duration: 4 },
        { type: "heartbeat", bpm: 88 },
      ],
    },
    {
      id: "s1",
      when: { type: "time", at: 90 },
      actions: [
        { type: "visible", target: "s1", visible: true },
        { type: "subtitle", text: "校舎の窓に、人影。夜の学校は、無人のはずだ。", duration: 5 },
        { type: "heartbeat", bpm: 94 },
      ],
    },
    {
      id: "s1-gone",
      when: { type: "lookAway", target: "s1", minAngleDeg: 65 },
      requires: ["s1"],
      actions: [
        { type: "visible", target: "s1", visible: false },
        { type: "sound", sound: "step", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "furn2",
      when: { type: "interact", target: "sign", label: "もう一度、扉を開ける", maxDistance: 3 },
      requires: ["knock1"],
      actions: [
        { type: "door", door: "furnace-door", state: "open" },
        { type: "sound", sound: "rattle", at: { node: "furnace-door" }, volume: 0.8 },
        { type: "visible", target: "s2", visible: true },
        { type: "visible", target: "s3", visible: true },
        { type: "subtitle", text: "扉を開けると、炉の奥は、真っ赤なのに、灰ではなく、制服の、切れ端が、積もっていた。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
        { type: "door", door: "furnace-door", state: "close" },
      ],
    },
    {
      id: "dark",
      when: { type: "time", at: 155 },
      actions: [
        { type: "lights", group: "yard", on: false },
        { type: "sound", sound: "buzz", at: "player", volume: 0.5 },
        { type: "drone", level: 0.3 },
        { type: "subtitle", text: "庭の灯りが、落ちた。炉の赤い光だけが、残る。校舎の窓の人影が、三つ。", duration: 5 },
        { type: "heartbeat", bpm: 112 },
      ],
    },
    {
      id: "dark-on",
      when: { type: "after", trigger: "dark", delay: 5 },
      actions: [
        { type: "lights", group: "yard", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "burnt", visible: true },
        { type: "sound", sound: "knock", at: { node: "furnace-door" }, volume: 1.0 },
        { type: "subtitle", text: "炉の前に、黒く焦げた人影が、立っている。……扉は、内側から、開いている。", duration: 5 },
        { type: "heartbeat", bpm: 128 },
        { type: "objective", text: "炉の扉を閉めて、封じる" },
      ],
    },
    {
      id: "seal",
      when: { type: "interact", target: "sign", label: "炉の扉を閉める", maxDistance: 3 },
      requires: ["dark-on"],
      unless: SCARES,
      actions: [
        { type: "move", target: "burnt", to: [0, 0, 9.5], duration: 0.8 },
        { type: "sound", sound: "rumble", at: { node: "furnace-door" }, volume: 1.0 },
        { type: "shake", intensity: 0.04, duration: 1.5 },
        { type: "heartbeat", bpm: 148 },
        { type: "objective", text: "" },
        { type: "subtitle", text: "閉めた扉の、内側から、無数の手が、押し返す。炉の前の人影が、すっと、距離を詰めた。", duration: 5 },
      ],
    },
    {
      id: "auto",
      when: { type: "after", trigger: "dark-on", delay: 34 },
      unless: ["seal", "scare-hit", "scare-timeout"],
      actions: [
        { type: "move", target: "burnt", to: [0, 0, 9.5], duration: 1.5 },
        { type: "sound", sound: "rumble", at: { node: "furnace-door" }, volume: 0.9 },
        { type: "heartbeat", bpm: 148 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "burnt", maxAngleDeg: 25, maxDistance: 14 },
      requiresAny: ["seal", "auto"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "burnt" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 330 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "burnt" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "焼却炉の灰",
          text: "翌朝、焼却炉の灰からは、制服のボタンが、三十一個、見つかった。\n校長は、「うちの生徒は、全員、元気ですよ」と、答えた。",
        },
      ],
    })),
  ],
};
