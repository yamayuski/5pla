import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「合唱練習室の欠けたパート」の演出データ。
 * ピアノ piano / 指揮台 podium の interact 連鎖、人影 bass / conductor、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "gassho-room-ixw2",
  title: "合唱練習室の欠けたパート",
  intro: [
    "放課後の合唱練習室。",
    "ピアノの蓋が、薄く、光っている。",
  ],
  spawn: { position: [0, 1.6, 1.2], lookAt: [0, 1.4, 8] },
  fog: { color: [0.06, 0.05, 0.05], density: 0.01 },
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
        { type: "subtitle", text: "放課後の合唱練習室。ひとりで残って、パート練習をする。ピアノの蓋が、開いている。", duration: 5 },
        { type: "objective", text: "ピアノを弾く" },
      ],
    },
    {
      id: "p1",
      when: { type: "interact", target: "piano", label: "鍵盤を押す", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "chime", at: { node: "piano" }, volume: 0.6 },
        { type: "subtitle", text: "ソ。音を出すと、半拍遅れて、低いソが、部屋の奥から、重なった。", duration: 5 },
        { type: "objective", text: "もう一度弾く" },
        { type: "heartbeat", bpm: 76 },
      ],
    },
    {
      id: "p2",
      when: { type: "interact", target: "piano", label: "続きを弾く", maxDistance: 3 },
      requires: ["p1"],
      actions: [
        { type: "sound", sound: "whisper", at: { node: "piano" }, volume: 0.7 },
        { type: "subtitle", text: "低音が、メロディの、次の音を、先に歌った。あなたが、まだ弾いていない音を。", duration: 5 },
        { type: "flicker", duration: 0.4 },
        { type: "heartbeat", bpm: 88 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 98 },
      actions: [
        { type: "visible", target: "bass", visible: true },
        { type: "sound", sound: "breath", at: "behind", volume: 0.5 },
        { type: "subtitle", text: "後列に、背の高い人。口を、大きく開けて、声を、出している。", duration: 4 },
        { type: "heartbeat", bpm: 94 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "bass", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "bass", visible: false },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "d1",
      when: { type: "interact", target: "podium", label: "指揮台に立つ", maxDistance: 3 },
      requires: ["p2"],
      actions: [
        { type: "sound", sound: "thud", at: { node: "podium" }, volume: 0.6 },
        { type: "subtitle", text: "楽譜の最後の小節に、書き込み。「全員で、ここへ」。筆跡は、あなたの。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
        { type: "flicker", duration: 0.5 },
      ],
    },
    {
      id: "c1",
      when: { type: "time", at: 140 },
      actions: [
        { type: "visible", target: "conductor", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "指揮台に、黒い燕尾服の人。両腕を、高く、上げている。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "c1-gone",
      when: { type: "lookAway", target: "conductor", minAngleDeg: 70 },
      requires: ["c1"],
      actions: [
        { type: "visible", target: "conductor", visible: false },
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
        { type: "lights", group: "choir", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "ピアノが、ひとりでに、最後の和音を鳴らした。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "choir", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "conductor", visible: true },
        { type: "move", target: "conductor", to: [0, 0, 7], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "conductor", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "conductor" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "conductor" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "合唱練習室の欠けたパート",
          text: "「あなたが、四つ目の声部です」\n翌朝、練習室の録音機には、あなたの声が、四つのパートに分かれて、入っていた。",
        },
      ],
    })),
  ],
};
