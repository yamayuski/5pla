import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「待合室の番号札」の演出データ。
 * 湯呑み tea / 番号札の机 table の interact 連鎖、人影 relative / attendant、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "kaso-machiai-hdc0",
  title: "待合室の番号札",
  intro: [
    "斎場の待合室。",
    "畳の匂いと、湯気だけが、静かに立っている。",
  ],
  spawn: { position: [0, 1.6, 1.2], lookAt: [0, 1.4, 8] },
  fog: { color: [0.07, 0.07, 0.07], density: 0.01 },
  ambient: { intensity: 0.25, color: [0.8, 0.85, 0.9] },
  flashlight: { enabled: true, intensity: 0.9, angleDeg: 38, range: 14, color: [1, 0.96, 0.88] },
  walkSpeed: 0.085,
  droneLevel: 0.05,
  triggers: [
    {
      id: "intro",
      when: { type: "time", at: 1 },
      actions: [
        { type: "sound", sound: "chime", at: "player", volume: 0.3 },
        { type: "subtitle", text: "斎場の待合室。親族は、あなたひとり。呼び出しまで、待つ。", duration: 5 },
        { type: "objective", text: "お茶を飲んで待つ" },
      ],
    },
    {
      id: "t1",
      when: { type: "interact", target: "tea", label: "お茶をいただく", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "drip", at: { node: "tea" }, volume: 0.5 },
        { type: "subtitle", text: "湯呑みは、三つ並んでいる。どれも、湯気が立っている。自分で淹れたのは、一つだけ。", duration: 5 },
        { type: "objective", text: "呼び出しを待つ" },
        { type: "heartbeat", bpm: 74 },
      ],
    },
    {
      id: "b1",
      when: { type: "interact", target: "table", label: "番号札を見る", maxDistance: 3 },
      requires: ["t1"],
      actions: [
        { type: "sound", sound: "chime", at: { node: "table" }, volume: 0.6 },
        { type: "subtitle", text: "番号札は「七番」。机の端に、もう二枚。「七番」と「七番」。", duration: 5 },
        { type: "flicker", duration: 0.4 },
        { type: "heartbeat", bpm: 86 },
      ],
    },
    {
      id: "r1",
      when: { type: "time", at: 95 },
      actions: [
        { type: "visible", target: "relative", visible: true },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "畳の端に、喪服の人。背を向けて、正座している。さっきまで、誰もいなかった。", duration: 4 },
        { type: "heartbeat", bpm: 94 },
      ],
    },
    {
      id: "r1-gone",
      when: { type: "lookAway", target: "relative", minAngleDeg: 70 },
      requires: ["r1"],
      actions: [
        { type: "visible", target: "relative", visible: false },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "t2",
      when: { type: "interact", target: "tea", label: "湯呑みを確かめる", maxDistance: 3 },
      requires: ["b1"],
      actions: [
        { type: "sound", sound: "thud", at: { node: "tea" }, volume: 0.6 },
        { type: "subtitle", text: "湯呑みが、また一つ、増えている。四つ。湯気は、あなたの方へ、流れる。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
        { type: "flicker", duration: 0.5 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 138 },
      actions: [
        { type: "visible", target: "attendant", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "奥の受付に、係の人。表示は「七番」。こちらを、ずっと見ている。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "attendant", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "attendant", visible: false },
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
        { type: "lights", group: "machiai", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "「七番の方、お呼び出しです」", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "machiai", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "attendant", visible: true },
        { type: "move", target: "attendant", to: [0, 0, 6], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "attendant", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "attendant" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "attendant" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "待合室の番号札",
          text: "「お待たせいたしました」\n翌朝、斎場の受付簿の七番の欄には、あなたの名前が、喪主として、書かれていた。",
        },
      ],
    })),
  ],
};
